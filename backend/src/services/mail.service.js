import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let transport;
const getTransport = () => (transport ||= nodemailer.createTransport({
  host: env.smtp.host,
  port: env.smtp.port,
  secure: env.smtp.port === 465,
  auth: env.smtp.user ? { user: env.smtp.user, pass: env.smtp.pass } : undefined,
}));

/** Sends an email. With no SMTP account (local development only) the message is printed in the terminal instead. */
export async function sendMail({ to, subject, text, html }) {
  if (!env.smtp) {
    console.log(`\n[DEV EMAIL - no SMTP configured] To: ${to}\n${subject}\n${text}\n`);
    return;
  }
  await getTransport().sendMail({ from: env.mailFrom, to, subject, text, html });
}
