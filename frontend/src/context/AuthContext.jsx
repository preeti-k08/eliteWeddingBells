import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';

/** Login state comes from the server (httpOnly cookie); nothing about the login is kept in the browser's storage. */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    authService.me().then((r) => setUser(r.user)).catch(() => {}).finally(() => setLoading(false));
  }, []);
  const value = useMemo(() => ({
    user,
    account: user,
    loading,
    isAuthenticated: Boolean(user),
    register: async (data) => { const { user: u } = await authService.register(data); setUser(u); return u; },
    login: async (data) => { const { user: u } = await authService.login(data); setUser(u); return u; },
    resendCode: () => authService.sendOtp(),
    verifyEmail: async (code) => setUser((await authService.verifyOtp(code)).user),
    logout: async () => { await authService.logout().catch(() => {}); setUser(null); },
  }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
