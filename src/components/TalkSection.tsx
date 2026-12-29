import { ArrowRight } from 'lucide-react';

export const bookingUrl = 'https://calendar.app.google/kMgMeeiYA9ZdVd4f9';

export default function TalkSection() {
  return (
    <section className="talk-section"><div className="section-heading"><h2>Scrolled Too Far</h2></div><div className="talk-content"><p>If you've read this far, you might be interested in what I do.</p><a className="pill-button" href={bookingUrl} target="_blank" rel="noopener noreferrer">Let’s Talk <ArrowRight size={18} /></a></div></section>
  );
}
