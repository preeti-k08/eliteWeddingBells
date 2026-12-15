import { createContext, useContext, useMemo, useState } from 'react';
import { ENABLE_PREVIEW_SWITCH } from '../constants/config';
import { DEMO_ACCOUNT } from '../data/demoData';

/**
 * Phase 1 placeholder — there is no real authentication.
 * `isAuthenticated` is only true when the testing "member preview" switch is on.
 * Phase 2: hydrate `user` from authService.currentUser() and expose login/logout.
 */
const AuthContext = createContext(null);
const KEY = 'ewb_preview_member';

export function AuthProvider({ children }) {
  const [preview, setPreview] = useState(() => ENABLE_PREVIEW_SWITCH && localStorage.getItem(KEY) === '1');
  const setPreviewMember = (on) => { setPreview(on); localStorage.setItem(KEY, on ? '1' : '0'); };
  const value = useMemo(() => ({
    user: preview ? DEMO_ACCOUNT : null,
    isAuthenticated: preview,
    previewMember: preview,
    setPreviewMember,
  }), [preview]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
