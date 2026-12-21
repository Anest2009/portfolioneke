import { FormEvent, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Contact() {
  usePageTitle('Contact');
  const [status, setStatus] = useState<'idle' | 'invalid' | 'sending' | 'waiting' | 'sent' | 'error'>('idle');
  const sending = status === 'sending' || status === 'waiting';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const message = String(data.get('message')).trim();
    if (!name || !message) {
      setStatus('invalid');
      form.querySelector<HTMLElement>(name ? 'textarea' : 'input')?.focus();
      return;
    }

    data.set('_subject', `[Portfolio] New inquiry from ${name}`);
    setStatus('sending');
    const delay = window.setTimeout(() => setStatus('waiting'), 3000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        // FormSubmit activates each page separately. Send only the fixed path, without query parameters.
        referrer: new URL('/contact', window.location.origin).href,
        referrerPolicy: 'no-referrer-when-downgrade',
        headers: { Accept: 'application/json' },
        body: data,
        signal: AbortSignal.timeout(90000),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') throw new Error('Submission failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(delay);
    }
  }

  return (
    <div className="contact-page">
      <div className="contact-top">
        <Link className="back-home" to="/"><ArrowLeft size={12} /> Home</Link>
        <span className="availability">Based in Tirana, Albania</span>
      </div>
      <h1>Let's Connect</h1>
      <p className="contact-subtitle">Let’s talk about your next project</p>
      <form method="post" action="https://formsubmit.co/ajax/anestpetollari44@gmail.com"
        onSubmit={submit} onInput={() => setStatus('idle')}>
        <input type="hidden" name="_template" value="table" />
        <input type="text" hidden name="_honey" autoComplete="off" />
        <label>Name<input name="name" autoComplete="name" placeholder="What should I call you?" required maxLength={120} readOnly={sending} /></label>
        <label>Email<input type="email" name="email" autoComplete="email" placeholder="How can I contact you?" required maxLength={254} readOnly={sending} /></label>
        <label>Message<textarea name="message" placeholder="Tell me about your project..." required maxLength={4000} rows={4} readOnly={sending} /></label>
        <button className="pill-button" type="submit" disabled={sending || status === 'sent'}>
          {status === 'sent' ? <>Message sent <Check size={18} /></>
            : status === 'waiting' ? 'Awaiting confirmation…'
            : sending ? 'Sending…' : <>Send Message <ArrowRight size={18} /></>}
        </button>
        {status === 'waiting' && <p role="status" className="form-status">This can take a minute. Please keep this page open. You only need to send once.</p>}
        {status === 'invalid' && <p role="alert" className="form-status">Please enter your name and a message.</p>}
        {status === 'sent' && <p role="status" className="form-status">Thank you! Your message was sent successfully.</p>}
        {status === 'error' && <p role="alert" className="form-status">Delivery is unconfirmed. Your message may have gone through. If needed, email <a href="mailto:anestpetollari44@gmail.com">anestpetollari44@gmail.com</a>.</p>}
      </form>
    </div>
  );
}
