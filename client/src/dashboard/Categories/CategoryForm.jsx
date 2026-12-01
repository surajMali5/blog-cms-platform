import { useEffect, useState } from 'react';

export default function CategoryForm({ initial, onSubmit, submitting, error, submitLabel = 'Save' }) {
  const [form, setForm] = useState({ name: '', description: '' });

  useEffect(() => {
    if (initial) setForm({ name: initial.name || '', description: initial.description || '' });
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="form narrow" onSubmit={submit}>
      {error && <p className="error">{error}</p>}
      <label>Name</label>
      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <label>Description</label>
      <textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <button className="btn btn-primary" disabled={submitting}>{submitting ? 'Saving...' : submitLabel}</button>
    </form>
  );
}
