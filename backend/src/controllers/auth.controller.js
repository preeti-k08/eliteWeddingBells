import bcrypt from 'bcryptjs';
import { User } from '../models/index.js';
import { endSession, startSession } from '../utils/session.js';
import { accountOf } from '../utils/serializers.js';
import { sendEmailOtp, checkEmailOtp } from '../services/otp.service.js';
import { digits, firstError, loginSchema, otpSchema, registerSchema } from '../validators/auth.validators.js';

// A fixed hash, so a wrong email takes as long to answer as a wrong password.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);

export async function register(req, res) {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: firstError(parsed.error) });
  const { fullName, email, phone, password, profileFor } = parsed.data;
  if (await User.exists({ email: email.toLowerCase() })) return res.status(409).json({ message: 'An account with this email already exists. Please log in.' });
  if (await User.exists({ phoneDigits: digits(phone) })) return res.status(409).json({ message: 'An account with this mobile number already exists. Please log in.' });
  const user = await User.create({ fullName, email, phone, phoneDigits: digits(phone), profileFor, passwordHash: await bcrypt.hash(password, 12) });
  startSession(res, user._id, true);
  await sendEmailOtp(user).catch((err) => console.error('OTP email failed:', err.message)); // the member can ask for a new code
  res.status(201).json({ user: accountOf(user) });
}

export async function login(req, res) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: 'Enter your email or mobile number and password.' });
  const { identifier, password, remember } = parsed.data;
  const user = await User.findOne(identifier.includes('@') ? { email: identifier.toLowerCase() } : { phoneDigits: digits(identifier) });
  const ok = await bcrypt.compare(password, user?.passwordHash || DUMMY_HASH);
  if (!user || !ok) return res.status(401).json({ message: 'Email/mobile or password is incorrect.' });
  startSession(res, user._id, Boolean(remember));
  res.json({ user: accountOf(user) });
}

export function logout(_req, res) {
  endSession(res);
  res.json({ ok: true });
}

export const me = (req, res) => res.json({ user: accountOf(req.user) });

export async function sendOtp(req, res) {
  if (req.user.emailVerified) return res.json({ user: accountOf(req.user) });
  try {
    const r = await sendEmailOtp(req.user);
    if (r.wait) return res.status(429).json({ message: `Please wait ${r.wait} seconds before asking for a new code.`, retryAfter: r.wait });
  } catch (err) {
    console.error('OTP email failed:', err.message);
    return res.status(502).json({ message: 'We could not send the email. Please try again in a moment.' });
  }
  res.json({ ok: true });
}

export async function verifyOtp(req, res) {
  if (req.user.emailVerified) return res.json({ user: accountOf(req.user) });
  const parsed = otpSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: firstError(parsed.error) });
  const result = await checkEmailOtp(req.user, parsed.data.code);
  const messages = {
    expired: 'This code has expired. Please ask for a new one.',
    wrong: 'That code is not correct. Please check and try again.',
    locked: 'Too many wrong attempts. Please ask for a new code.',
  };
  if (result !== 'ok') return res.status(400).json({ message: messages[result] });
  req.user.emailVerified = true;
  await req.user.save();
  res.json({ user: accountOf(req.user) });
}
