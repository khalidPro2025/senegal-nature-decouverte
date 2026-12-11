import nodemailer from 'nodemailer';

const transport = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      requireTLS: Number(process.env.SMTP_PORT || 587) === 587,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  : null;

// Railway bloque souvent le SMTP sortant : si RESEND_API_KEY est défini,
// l'e-mail part par l'API HTTPS de Resend (port 443) au lieu du SMTP.
async function notifyResend(subject, text, replyTo) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || 'Sénégal Nature & Découverte <onboarding@resend.dev>',
      to: process.env.MAIL_TO.split(',').map((a) => a.trim()),
      reply_to: replyTo,
      subject,
      text,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Resend ${response.status}: ${await response.text()}`);
  }
}

export async function notify(subject, text, replyTo) {
  if (process.env.RESEND_API_KEY) {
    if (!process.env.MAIL_TO) {
      throw new Error('Adresse destinataire MAIL_TO absente');
    }
    return notifyResend(subject, text, replyTo);
  }

  if (!transport) {
    throw new Error('Configuration SMTP absente');
  }

  if (!process.env.MAIL_TO) {
    throw new Error('Adresse destinataire MAIL_TO absente');
  }

  await transport.sendMail({
    from: `"Sénégal Nature & Découverte" <${process.env.SMTP_USER}>`,
    to: process.env.MAIL_TO,
    replyTo,
    subject,
    text,
  });
}

// Accusé de réception envoyé au visiteur (Resend uniquement).
// Les réponses du visiteur vont à MAIL_TO.
export async function confirmToVisitor(to, name) {
  if (!process.env.RESEND_API_KEY || !process.env.MAIL_TO) {
    return;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || 'Sénégal Nature & Découverte <onboarding@resend.dev>',
      to: [to],
      reply_to: process.env.MAIL_TO.split(',').map((a) => a.trim()),
      subject: 'Nous avons bien reçu votre demande – Sénégal Nature & Découverte',
      text: [
        `Bonjour ${name},`,
        '',
        'Nous avons bien reçu votre demande et nous vous répondrons sous 24 h avec une proposition personnalisée.',
        '',
        'Vous pouvez répondre directement à ce message pour compléter votre demande.',
        '',
        'Sénégal Nature & Découverte',
      ].join('\n'),
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Resend ${response.status}: ${await response.text()}`);
  }
}
