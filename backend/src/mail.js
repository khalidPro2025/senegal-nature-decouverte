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

export async function notify(subject, text, replyTo) {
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
