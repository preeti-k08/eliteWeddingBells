import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ENFORCE_AUTH } from '../constants/config';
import { ROUTES } from '../constants/routes';

export default function ProtectedRoute() {
  const { isAuthenticated, user, loading } = useAuth();
  if (loading) return null;
  if (ENFORCE_AUTH && !isAuthenticated) return <Navigate to={ROUTES.login} replace />;
  if (ENFORCE_AUTH && user && !user.emailVerified) return <Navigate to={ROUTES.verifyEmail} replace />;
  return <Outlet />;
}
