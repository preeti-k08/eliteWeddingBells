// Values are trimmed first: a space copied along with an email or number should not make it "invalid".
const t = (v) => String(v ?? '').trim();
const EMAIL = /^\S+@\S+\.\S+$/;
const PHONE = /^[+\d][\d\s-]{7,15}$/;

export const rules = {
  required: (v, label) => (!t(v) ? `${label} is required.` : ''),
  email: (v) => (!EMAIL.test(t(v)) ? 'Enter a valid email address.' : ''),
  phone: (v) => (!PHONE.test(t(v)) ? 'Enter a valid mobile number.' : ''),
  emailOrPhone: (v) => (EMAIL.test(t(v)) || PHONE.test(t(v)) ? '' : 'Enter a valid email or mobile number.'),
  minLength: (v, n, label) => ((v || '').length < n ? `${label} must be at least ${n} characters.` : ''),
};

export const ageFromDob = (dob) => (dob ? (Date.now() - new Date(dob)) / 3.15576e10 : null);
