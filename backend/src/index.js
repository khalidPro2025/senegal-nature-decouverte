import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';

import { pool } from './db.js';
import { notify } from './mail.js';

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.disable('x-powered-by');

// Le backend est placé derrière Caddy dans Docker.
// À conserver uniquement si Caddy est bien le proxy de confiance.
app.set('trust proxy', 1);

// Sécurité HTTP
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'same-site' },
  })
);

// CORS : définir ALLOWED_ORIGIN avec les origines réellement utilisées.
// Exemple : https://senegalnature.com,http://192.168.1.9
const allowedOrigins = (process.env.ALLOWED_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Les requêtes sans Origin (ex. contrôle interne) sont acceptées.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Origine non autorisée'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
    credentials: false,
    maxAge: 600,
  })
);

app.use(express.json({ limit: '20kb' }));

app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});

// Limitation générale des demandes
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    error: 'Trop de demandes. Veuillez réessayer dans quelques minutes.',
  },
});

// Validation de la date au format YYYY-MM-DD et existence réelle.
const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Format de date invalide')
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }, 'Date invalide');

const inquirySchema = z
  .object({
    type: z.enum(['contact', 'devis']).default('contact'),

    name: z.string().trim().min(2).max(100),

    email: z.string().trim().email().max(150),

    phone: z.string().trim().max(30).optional(),

    circuit: z.string().trim().max(150).optional(),

    travelers: z.coerce.number().int().min(1).max(100).optional(),

    date: dateSchema.optional(),

    message: z.string().trim().min(5).max(3000),

    website: z.string().max(200).optional(),
  })
  .strict();

const newsletterSchema = z
  .object({
    email: z.string().trim().email().max(150),
  })
  .strict();

// Contrôle de disponibilité de l'API et de PostgreSQL
app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');

    res.status(200).json({
      ok: true,
      service: 'senade-api',
      database: 'connected',
    });
  } catch (error) {
    console.error('[SENADE] Health check failed:', error.message);

    res.status(503).json({
      ok: false,
      service: 'senade-api',
      database: 'unavailable',
    });
  }
});

// Demande d'information ou de contact
app.post('/api/inquiries', inquiryLimiter, async (req, res) => {
  const parsed = inquirySchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: 'Données invalides',
      details: parsed.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    });
  }

  const data = parsed.data;

  // Honeypot anti-spam : réponse neutre pour les robots.
  if (data.website) {
    return res.status(201).json({ ok: true });
  }

  try {
    await pool.query(
      `INSERT INTO inquiries
        (type, name, email, phone, circuit, travelers, travel_date, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        data.type,
        data.name,
        data.email,
        data.phone || null,
        data.circuit || null,
        data.travelers ?? null,
        data.date || null,
        data.message,
      ]
    );

    const subject =
      `[SENADE] Nouvelle demande (${data.type}) – ${data.name}`;

    const text = [
      `Nom : ${data.name}`,
      `E-mail : ${data.email}`,
      `Téléphone : ${data.phone || '-'}`,
      `Destination / circuit : ${data.circuit || '-'}`,
      `Voyageurs : ${data.travelers ?? '-'}`,
      `Date envisagée : ${data.date || '-'}`,
      '',
      'Message :',
      data.message,
    ].join('\n');

    // La demande est déjà enregistrée : l'e-mail part en arrière-plan pour ne pas
    // faire attendre le visiteur (un SMTP lent ou bloqué ne doit pas bloquer le formulaire).
    notify(subject, text, data.email).catch((error) => {
      console.error('[SENADE] Notification email failed:', error.message);
    });

    return res.status(201).json({ ok: true });
  }

  try {
    await pool.query(
      `INSERT INTO inquiries
        (type, name, email, phone, circuit, travelers, travel_date, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        data.type,
        data.name,
        data.email,
        data.phone || null,
        data.circuit || null,
        data.travelers ?? null,
        data.date || null,
        data.message,
      ]
    );

    const subject =
      `[SENADE] Nouvelle demande (${data.type}) – ${data.name}`;

    const text = [
      `Nom : ${data.name}`,
      `E-mail : ${data.email}`,
      `Téléphone : ${data.phone || '-'}`,
      `Destination / circuit : ${data.circuit || '-'}`,
      `Voyageurs : ${data.travelers ?? '-'}`,
      `Date envisagée : ${data.date || '-'}`,
      '',
      'Message :',
      data.message,
    ].join('\n');

    // Envoyer la demande par e-mail avant de confirmer au visiteur.
    try {
      await notify(subject, text, data.email);
    } catch (error) {
      console.error('[SENADE] Notification email failed:', error.message);

      return res.status(503).json({
        error: 'Votre demande est enregistrée, mais son envoi par e-mail a échoué. Veuillez nous contacter directement à contact@orognisconsulting.com.',
      });
    }

    return res.status(201).json({ ok: true });
  } catch (error) {
    console.error('[SENADE] Inquiry database error:', error.message);

    return res.status(500).json({
      error: 'Impossible d’enregistrer votre demande pour le moment.',
    });
  }
});

// Inscription à la newsletter
app.post('/api/newsletter', inquiryLimiter, async (req, res) => {
  const parsed = newsletterSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: 'Adresse e-mail invalide',
    });
  }

  try {
    await pool.query(
      `INSERT INTO subscribers (email)
       VALUES ($1)
       ON CONFLICT (email) DO NOTHING`,
      [parsed.data.email]
    );

    return res.status(201).json({ ok: true });
  } catch (error) {
    console.error('[SENADE] Newsletter database error:', error.message);

    return res.status(500).json({
      error: 'Impossible de traiter votre inscription pour le moment.',
    });
  }
});

// Route inconnue
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Route API introuvable' });
});

// Gestion des erreurs CORS et autres erreurs Express
app.use((error, _req, res, _next) => {
  if (error.message === 'Origine non autorisée') {
    return res.status(403).json({ error: 'Origine non autorisée' });
  }

  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ error: 'Corps JSON invalide' });
  }

  console.error('[SENADE] Unexpected API error:', error.message);

  return res.status(500).json({ error: 'Erreur serveur' });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`[SENADE] API prête sur le port ${PORT}`);
});

// Arrêt propre du serveur
async function shutdown(signal) {
  console.log(`[SENADE] Signal ${signal} reçu. Arrêt en cours...`);

  server.close(async () => {
    try {
      await pool.end();
      process.exit(0);
    } catch (error) {
      console.error('[SENADE] Erreur pendant l’arrêt:', error.message);
      process.exit(1);
    }
  });

  setTimeout(() => process.exit(1), 10000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
