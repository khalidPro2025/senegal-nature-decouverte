import pg from 'pg';

export const pool = new pg.Pool({
  host: process.env.PGHOST || 'db',
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

// Gestion des erreurs inattendues des connexions PostgreSQL inactives
pool.on('error', (error) => {
  console.error(
    '[SENADE] Erreur inattendue du pool PostgreSQL :',
    error.message
  );
});

// Crée les tables si elles n'existent pas (db/init.sql n'est exécuté que par docker-compose,
// pas par une base PostgreSQL gérée comme celle de Railway).
const SCHEMA = `
CREATE TABLE IF NOT EXISTS inquiries (
  id         SERIAL PRIMARY KEY,
  type       TEXT NOT NULL DEFAULT 'contact',
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  circuit    TEXT,
  travelers  INT,
  travel_date DATE,
  message    TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS subscribers (
  id         SERIAL PRIMARY KEY,
  email      TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);`;

export const schemaReady = pool.query(SCHEMA).catch((error) => {
  console.error('[SENADE] Création du schéma impossible :', error.message);
});
