import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchMe } from './redux/auth/authSlice';
import AppRoutes from './routes';

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem('token')) dispatch(fetchMe());
  }, [dispatch]);

  return <AppRoutes />;
}
