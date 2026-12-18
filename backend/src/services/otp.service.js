import crypto from 'node:crypto';
import { env } from '../config/env.js';
import { Otp } from '../models/index.js';
import { sendMail } from './mail.service.js';

const TTL_MINUTES = 10;
const RESEND_SECONDS = 60;
const MAX_ATTEMPTS = 5;

const hash = (userId, code) => crypto.createHmac('sha256', env.jwtSecret).update(`${userId}:${code}`).digest('hex');
const same = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** Creates a 6 digit code, stores only its hash, and emails the code. Returns { ok } or { wait } (seconds to wait). */
export async function sendEmailOtp(user) {
  const existing = await Otp.findOne({ user: user._id });
  if (existing) {
    const wait = RESEND_SECONDS - Math.floor((Date.now() - existing.sentAt.getTime()) / 1000);
    if (wait > 0) return { wait };
  }
  const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  await Otp.findOneAndUpdate(
    { user: user._id },
    { codeHash: hash(user._id, code), expiresAt: new Date(Date.now() + TTL_MINUTES * 60000), attempts: 0, sentAt: new Date() },
    { upsert: true },
  );
  await sendMail({
    to: user.email,
    subject: `${code} is your Elite Wedding Bells verification code`,
    text: `Your Elite Wedding Bells verification code is ${code}.\n\nIt is valid for ${TTL_MINUTES} minutes. If you did not create an account, you can ignore this email.`,
    html: `<div style="font-family:Georgia,serif;max-width:480px;margin:auto;padding:28px;border:1px solid #e6d9f0;border-top:5px solid #C9A24B">
      <h2 style="color:#3C1166;margin:0 0 6px">Elite Wedding Bells</h2>
      <p style="color:#555;margin:0 0 18px">Verify your email address</p>
      <p style="font-size:15px;color:#222">Your verification code is</p>
      <p style="font-size:34px;letter-spacing:8px;font-weight:bold;color:#3C1166;margin:8px 0 18px">${code}</p>
      <p style="font-size:13px;color:#666">It is valid for ${TTL_MINUTES} minutes. If you did not create an account, you can ignore this email.</p></div>`,
  });
  return { ok: true };
}

/** Checks a code. Returns 'ok', 'expired', 'wrong' or 'locked'. A used or locked code is deleted. */
export async function checkEmailOtp(user, code) {
  const otp = await Otp.findOne({ user: user._id });
  if (!otp || otp.expiresAt < new Date()) return 'expired';
  if (otp.attempts >= MAX_ATTEMPTS) { await otp.deleteOne(); return 'locked'; }
  if (!same(otp.codeHash, hash(user._id, code))) {
    otp.attempts += 1;
    await otp.save();
    if (otp.attempts >= MAX_ATTEMPTS) { await otp.deleteOne(); return 'locked'; }
    return 'wrong';
  }
  await otp.deleteOne();
  return 'ok';
}
