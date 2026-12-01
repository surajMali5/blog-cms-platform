import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { registerUser, clearError } from '../../redux/auth/authSlice';
import useAuth from '../../hooks/useAuth';
import SEO from '../../components/SEO/SEO';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (user) navigate('/', { replace: true });
  }, [user, navigate]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    dispatch(registerUser(form));
  };

  return (
    <>
      <SEO title="Sign up" />
      <form className="form narrow auth-card" onSubmit={submit}>
        <h1>Create account</h1>
        {error && <p className="error">{error}</p>}
        <label>Name</label>
        <input name="name" value={form.name} onChange={change} required />
        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={change} required />
        <label>Password</label>
        <input type="password" name="password" minLength={6} value={form.password} onChange={change} required />
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Sign up'}</button>
        <p className="muted">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </>
  );
}
