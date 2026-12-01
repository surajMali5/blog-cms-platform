import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Loader from '../Loader/Loader';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, initialized, isAdmin } = useAuth();
  const location = useLocation();

  if (!initialized) return <Loader fullPage />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (adminOnly && !isAdmin) return <Navigate to="/" replace />;

  return children;
}
