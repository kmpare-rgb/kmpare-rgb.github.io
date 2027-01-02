import { useState, type FormEvent } from 'react';
import { profile } from '../content/profile';

const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

export function ContactSection() {
  return (
    <section className="contact-section container">
      <h2>Contact</h2>
      <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
      <ContactForm />
    </section>
  );
}

function ContactForm() {
  const [widgetSize] = useState(() => window.matchMedia('(max-width: 389px)').matches ? 'compact' : 'flexible');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');
  if (!siteKey) return null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!data.get('cf-turnstile-response')) {
      setStatus('Please complete the security check or use the email link above.');
      return;
    }

    setSending(true);
    setStatus('Sending…');
    try {
      const body = new URLSearchParams();
      data.forEach((value, key) => body.set(key, String(value)));
      const response = await fetch('https://contact.kalenpare.com/submit', {
        method: 'POST', body, signal: AbortSignal.timeout(20000)
      });
      if (!response.ok || !(await response.json()).ok) throw new Error();
      form.reset();
      setStatus('Thanks for getting in touch! Your message has been submitted.');
    } catch {
      setStatus('I couldn’t confirm that your message went through. Please try again or use the email link above.');
    } finally {
      setSending(false);
      (window as Window & { turnstile?: { reset(): void } }).turnstile?.reset();
    }
  }

  return (
    <form onSubmit={submit} aria-describedby="form-status">
      <div className="form-row">
        <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label>Message<textarea name="message" rows={7} maxLength={5000} required /></label>
      <script async src="https://challenges.cloudflare.com/turnstile/v0/api.js" />
      <div className="cf-turnstile" data-sitekey={siteKey} data-action="contact" data-size={widgetSize} />
      <button type="submit" className="button primary" disabled={sending}>Send Message</button>
      <p id="form-status" role="status">{status}</p>
    </form>
  );
}
