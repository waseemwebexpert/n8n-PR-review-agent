import { useEffect, useState } from 'react';
import ContactForm from './components/ContactForm.jsx';

const features = [
  {
    title: 'Inline comments',
    text: 'Every changed line is reviewed and feedback lands right where the code is.',
  },
  {
    title: 'Runs on every PR',
    text: 'A GitHub webhook triggers the review the moment a pull request is opened.',
  },
  {
    title: 'MERN aware',
    text: 'Understands React, Express, Node and MongoDB patterns, not just syntax.',
  },
];

const steps = [
  'Open a pull request on GitHub',
  'n8n fetches the diff and sends it to the AI',
  'Review comments appear on your PR in seconds',
];

export default function App() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(null);

  useEffect(() => {
    fetch('/api/subscribers/count')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data && setCount(data.count))
      .catch(() => {});
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setStatus({ type: 'success', message: data.message });
      setForm({ name: '', email: '' });
      setCount((c) => (c === null ? c : c + 1));
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Could not join the waitlist' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="nav">
        <span className="logo">ReviewBot</span>
        <nav className="nav-links">
          <a href="#contact">Contact</a>
          <a href="#waitlist" className="btn btn-small">Join waitlist</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>Code reviews that never sleep</h1>
          <p>
            An AI reviewer for your GitHub pull requests. Catch bugs, security issues and
            bad patterns before a human ever looks at the diff.
          </p>
          <a href="#waitlist" className="btn">Get early access</a>
        </section>

        <section className="features">
          {features.map((f) => (
            <article key={f.title} className="card">
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </section>

        <section className="steps">
          <h2>How it works</h2>
          <ol>
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        <section id="waitlist" className="waitlist">
          <h2>Join the waitlist</h2>
          {count !== null && <p className="muted">{count} developers already joined</p>}
          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
            />
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
            <button className="btn" type="submit" disabled={loading}>
              {loading ? 'Joining...' : 'Join'}
            </button>
          </form>
          {status.message && <p className={`status ${status.type}`}>{status.message}</p>}
        </section>

        <ContactForm />
      </main>

      <footer className="footer">© {new Date().getFullYear()} ReviewBot. Built with MERN.</footer>
    </>
  );
}
