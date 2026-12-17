/**
 * DEMO ONLY login: accounts live in this browser's localStorage, so anyone using the
 * browser can read or change them. Replace with authService + a real backend before launch.
 */
const USERS = 'ewb_users';
const SESSION = 'ewb_session';

const read = () => { try { return JSON.parse(localStorage.getItem(USERS)) || []; } catch { return []; } };
const digits = (s) => String(s).replace(/\D/g, '').slice(-10);
const clean = (s) => String(s).trim().toLowerCase();
const toHex = (bytes) => Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');

async function hash(password, salt) {
  if (!window.crypto?.subtle) throw new Error('Please open the site over https (or localhost) to use login.');
  return toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}:${password}`)));
}

function startSession(id, remember) {
  endSession();
  (remember ? localStorage : sessionStorage).setItem(SESSION, id);
}

export function endSession() {
  localStorage.removeItem(SESSION);
  sessionStorage.removeItem(SESSION);
}

const toAccount = ({ fullName, email, phone, createdAt }) => ({
  displayName: fullName,
  firstName: fullName.split(/\s+/)[0],
  email,
  phone,
  plan: 'Free plan',
  memberSince: new Date(createdAt).toLocaleString('en-IN', { month: 'long', year: 'numeric' }),
});

export function currentAccount() {
  const id = sessionStorage.getItem(SESSION) || localStorage.getItem(SESSION);
  const found = id && read().find((u) => u.id === id);
  return found ? toAccount(found) : null;
}

export async function registerAccount({ fullName, email, phone, password, profileFor }) {
  const users = read();
  if (users.some((u) => u.id === clean(email))) throw new Error('An account with this email already exists. Please log in.');
  if (users.some((u) => digits(u.phone) === digits(phone))) throw new Error('An account with this mobile number already exists. Please log in.');
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const user = { id: clean(email), fullName: fullName.trim(), email: email.trim(), phone: phone.trim(), profileFor, salt, password: await hash(password, salt), createdAt: Date.now() };
  localStorage.setItem(USERS, JSON.stringify([...users, user]));
  startSession(user.id, true);
  return toAccount(user);
}

export async function loginAccount({ identifier, password, remember }) {
  const id = clean(identifier);
  const user = read().find((u) => (id.includes('@') ? u.id === id : digits(u.phone) === digits(id)));
  if (!user || user.password !== await hash(password, user.salt)) throw new Error('Email/mobile or password is incorrect.');
  startSession(user.id, remember);
  return toAccount(user);
}
