import { currentAccount } from './localAuth';

/** Sample profiles are served only to a logged-in demo account. Remove before launch. */
export const isDemo = () => currentAccount() !== null;
export const later = (v) => Promise.resolve(v);
