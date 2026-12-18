// Editable legal sections. `body` stays empty until the client/legal team supplies approved wording.
const s = (title) => ({ title, body: '' });

export const PRIVACY_SECTIONS = ['Information collected', 'How information is used', 'Profile visibility', 'Data security', 'User privacy rights', 'Contact information'].map(s);
export const TERMS_SECTIONS = ['Account registration', 'User responsibilities', 'Profile accuracy', 'Platform usage', 'Privacy and safety', 'Membership terms', 'Account restrictions and termination'].map(s);
