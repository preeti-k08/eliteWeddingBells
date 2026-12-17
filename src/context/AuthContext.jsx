import { createContext, useContext, useMemo, useState } from 'react';
import { currentAccount, endSession, loginAccount, registerAccount } from '../services/localAuth';

/**
 * Phase 1: demo login only, stored in the browser (see services/localAuth).
 * Phase 2: swap localAuth for authService.
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(currentAccount);
  const value = useMemo(() => ({
    account,
    user: account,
    isAuthenticated: Boolean(account),
    register: async (data) => setAccount(await registerAccount(data)),
    login: async (data) => setAccount(await loginAccount(data)),
    logout: () => { endSession(); setAccount(null); },
  }), [account]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
