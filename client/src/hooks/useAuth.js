import { useSelector } from 'react-redux';

export default function useAuth() {
  const { user, token, loading, initialized, error } = useSelector((s) => s.auth);
  return {
    user,
    token,
    loading,
    initialized,
    error,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
  };
}
