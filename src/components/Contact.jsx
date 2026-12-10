import { useState } from 'react';
import {
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE,
  LINKEDIN_URL,
  openMailDraft,
} from '../utils/contact';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    openMailDraft({ ...form, source: 'Design Portfolio' });
    setSentNotice(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback not needed; mailto remains available
    }
  };

  return (
    <section id="contact" className="section pb-32">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Let&apos;s Connect</h2>
        <div className="h-1 w-24 bg-accent"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 md:gap-24">
        {/* Contact Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full bg-[var(--color-bg-card)] border border-primary/10 rounded-lg px-6 py-4 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-primary/40"
              required
            />
          </div>
          <div>
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              className="w-full bg-[var(--color-bg-card)] border border-primary/10 rounded-lg px-6 py-4 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-primary/40"
              required
            />
          </div>
          <div>
            <textarea
              rows="5"
              placeholder="Your Message"
              value={form.message}
              onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              className="w-full bg-[var(--color-bg-card)] border border-primary/10 rounded-lg px-6 py-4 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-primary/40 resize-none"
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full btn btn-primary py-4 text-lg font-bold shadow-md hover:shadow-orange-900/20"
          >
            Send Message
          </button>

          {sentNotice && (
            <div className="p-4 rounded-lg bg-[var(--color-bg-card)] border border-accent/40 text-sm text-primary flex flex-wrap items-center justify-between gap-2">
              <span>Mail draft opened for {CONTACT_EMAIL}.</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-mono text-xs text-accent underline"
              >
                {copied ? 'Email Copied!' : 'Copy Email Instead'}
              </button>
            </div>
          )}
        </form>

        {/* Contact Details */}
        <div className="space-y-8 pt-4">
          <h3 className="text-2xl font-serif font-bold text-primary">Contact Details</h3>

          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-primary/40 uppercase tracking-widest">Name</span>
            <p className="text-lg text-primary font-medium">S Khushal</p>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-primary/40 uppercase tracking-widest">Email</span>
            <div className="flex items-center gap-3">
              <p className="text-lg text-primary font-medium hover:text-accent transition-colors">
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="text-xs font-mono px-2.5 py-1 rounded border border-primary/15 text-primary/70 hover:text-accent hover:border-accent/40 transition-colors"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-primary/40 uppercase tracking-widest">LinkedIn</span>
            <p className="text-lg text-primary font-medium hover:text-accent transition-colors">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/khushal-s-cs ↗
              </a>
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-primary/40 uppercase tracking-widest">Phone</span>
            <p className="text-lg text-primary font-medium">{CONTACT_PHONE}</p>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-primary/40 uppercase tracking-widest">Location</span>
            <p className="text-lg text-primary font-medium">{CONTACT_LOCATION}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
