import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ENFORCE_AUTH } from '../constants/config';
import { ROUTES } from '../constants/routes';

/** Enforcement is disabled in Phase 1 (see constants/config.js). */
export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  if (ENFORCE_AUTH && !isAuthenticated) return <Navigate to={ROUTES.login} replace />;
  return <Outlet />;
}
