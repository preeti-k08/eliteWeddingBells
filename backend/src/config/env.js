/** Reads and checks environment variables once, at startup. Values come from backend/.env (or the host's settings). */
const { MONGODB_URI, JWT_SECRET, PORT, CLIENT_ORIGIN, NODE_ENV, COOKIE_SAMESITE, UPLOADS_DIR, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, TRUST_PROXY } = process.env;

if (!MONGODB_URI) throw new Error('Missing MONGODB_URI. Add it to backend/.env');
if (NODE_ENV === 'production' && !SMTP_HOST) throw new Error('Missing SMTP_HOST. Email OTP needs an email account in production. See backend/.env.example');
if (!JWT_SECRET || JWT_SECRET.length < 16) throw new Error('Missing or short JWT_SECRET. Add a long random value to backend/.env');

export const env = {
  isProd: NODE_ENV === 'production',
  trustProxy: Number(TRUST_PROXY) || 1, // how many proxies sit in front of the API (used for the visitor's real IP)
  port: Number(PORT) || 5000,
  mongoUri: MONGODB_URI,
  jwtSecret: JWT_SECRET,
  clientOrigins: (CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim()),
  cookieSameSite: COOKIE_SAMESITE || 'lax',
  dbName: process.env.MONGODB_DB || undefined, // optional: overrides the database name in MONGODB_URI
  smtp: SMTP_HOST ? { host: SMTP_HOST, port: Number(SMTP_PORT) || 465, user: SMTP_USER, pass: SMTP_PASS } : null,
  mailFrom: MAIL_FROM || (SMTP_USER ? `"Elite Wedding Bells" <${SMTP_USER}>` : '"Elite Wedding Bells" <noreply@localhost>'),
  uploadsDir: UPLOADS_DIR || null, // default is backend/uploads (see utils/photos.js)
};
