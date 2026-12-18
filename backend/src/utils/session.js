import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const COOKIE = 'ewb_token';
const cookieBase = { httpOnly: true, secure: env.isProd || env.cookieSameSite === 'none', sameSite: env.cookieSameSite };

/** Logs the user in by setting an httpOnly cookie (JavaScript on the page cannot read it). */
export function startSession(res, userId, remember) {
  const days = remember ? 30 : 1;
  const token = jwt.sign({ sub: String(userId) }, env.jwtSecret, { expiresIn: `${days}d` });
  // Without maxAge the cookie ends when the browser is closed.
  res.cookie(COOKIE, token, { ...cookieBase, ...(remember ? { maxAge: days * 86400000 } : {}) });
}

export const endSession = (res) => res.clearCookie(COOKIE, cookieBase);

export const readToken = (token) => jwt.verify(token, env.jwtSecret).sub;
