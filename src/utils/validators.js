export const rules = {
  required: (v, label) => (!String(v ?? '').trim() ? `${label} is required.` : ''),
  email: (v) => (!/^\S+@\S+\.\S+$/.test(v || '') ? 'Enter a valid email address.' : ''),
  phone: (v) => (!/^[+\d][\d\s-]{7,15}$/.test(v || '') ? 'Enter a valid mobile number.' : ''),
  emailOrPhone: (v) => (/^\S+@\S+\.\S+$/.test(v || '') || /^[+\d][\d\s-]{7,15}$/.test(v || '') ? '' : 'Enter a valid email or mobile number.'),
  minLength: (v, n, label) => ((v || '').length < n ? `${label} must be at least ${n} characters.` : ''),
};

export const ageFromDob = (dob) => (dob ? (Date.now() - new Date(dob)) / 3.15576e10 : null);
