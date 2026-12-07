import nodemailer from 'nodemailer';

const transport = process.env.SMTP_HOST
  ? nodemailer.createTransport({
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

export async function notify(subject, text) {
  if (!transport) {
    return console.log(`[mail non configuré] ${subject}\n${text}`);
  }

  await transport.sendMail({
    from: `"SENEGAL NATURE" <${process.env.SMTP_USER}>`,
    to: process.env.MAIL_TO,
    subject,
    text,
  });
}
