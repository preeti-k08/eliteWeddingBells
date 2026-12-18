import { User } from '../models/index.js';
import { COOKIE, readToken } from '../utils/session.js';

/** Attaches req.user when a valid login cookie is present. */
export async function loadUser(req, _res, next) {
  try {
    const token = req.cookies?.[COOKIE];
    if (token) req.user = await User.findById(readToken(token));
  } catch { /* invalid or expired token: treated as logged out */ }
  next();
}

export const requireVerified = (req, res, next) => (req.user.emailVerified ? next() : res.status(403).json({ message: 'Please verify your email to continue.', code: 'EMAIL_NOT_VERIFIED' }));

export const requireUser = (req, res, next) => (req.user ? next() : res.status(401).json({ message: 'Please log in to continue.' }));
