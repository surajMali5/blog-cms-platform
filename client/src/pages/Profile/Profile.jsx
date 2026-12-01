import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateProfile } from '../../redux/auth/authSlice';
import useAuth from '../../hooks/useAuth';
import ImageUploader from '../../components/ImageUploader/ImageUploader';
import SEO from '../../components/SEO/SEO';

export default function Profile() {
  const dispatch = useDispatch();
  const { user, loading, error } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
    password: '',
  });
  const [saved, setSaved] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const body = { name: form.name, bio: form.bio, avatar: form.avatar };
    if (form.password) body.password = form.password;
    const res = await dispatch(updateProfile(body));
    if (updateProfile.fulfilled.match(res)) {
      setSaved(true);
      setForm((f) => ({ ...f, password: '' }));
      setTimeout(() => setSaved(false), 2500);
    }
  };

  return (
    <>
      <SEO title="My profile" />
      <h1>My profile</h1>
      <form className="form narrow" onSubmit={submit}>
        {saved && <p className="success">Profile updated.</p>}
        {error && <p className="error">{error}</p>}
        <ImageUploader label="Avatar" value={form.avatar} onChange={(url) => setForm({ ...form, avatar: url })} />
        <label>Name</label>
        <input name="name" value={form.name} onChange={change} required />
        <label>Email</label>
        <input value={user?.email || ''} disabled />
        <label>Bio</label>
        <textarea name="bio" rows="3" maxLength={300} value={form.bio} onChange={change} />
        <label>New password (optional)</label>
        <input type="password" name="password" minLength={6} value={form.password} onChange={change} />
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save changes'}</button>
      </form>
    </>
  );
}
