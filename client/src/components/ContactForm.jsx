import { useState } from 'react';

const EMPTY = { name: '', email: '', message: '' };
const MAX_LENGTH = 2000;

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.message.trim().length < 10) {
      setStatus({ type: 'error', message: 'Message must be at least 10 characters' });
      return;
    }

    setSending(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);

      setStatus({ type: 'success', message: data.message });
      setForm(EMPTY);
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Could not send your message' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <h2>Contact us</h2>
      <p className="muted">Questions about ReviewBot? Send us a message.</p>

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="row">
          <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <textarea
          name="message"
          placeholder="How can we help?"
          rows={5}
          maxLength={MAX_LENGTH}
          value={form.message}
          onChange={handleChange}
          required
        />
        <div className="form-footer">
          <span className="muted counter">
            {form.message.length}/{MAX_LENGTH}
          </span>
          <button className="btn" type="submit" disabled={sending}>
            {sending ? 'Sending...' : 'Send message'}
          </button>
        </div>
      </form>

      {status.message && <p className={`status ${status.type}`}>{status.message}</p>}
    </section>
  );
}
