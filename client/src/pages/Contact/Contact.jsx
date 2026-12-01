import { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // Hook this up to your own endpoint or an email service
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <SEO title="Contact" description="Get in touch with us." />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
      <h1>Contact us</h1>
      {sent && <p className="success">Thanks! Your message has been noted.</p>}
      <form className="form narrow" onSubmit={submit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={change} required />
        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={change} required />
        <label>Message</label>
        <textarea name="message" rows="5" value={form.message} onChange={change} required />
        <button className="btn btn-primary">Send message</button>
      </form>
    </>
  );
}
