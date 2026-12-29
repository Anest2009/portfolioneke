import { ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { usePageTitle } from '../hooks/usePageTitle';

const designs = [
  {
    title: 'Forma',
    alt: 'Wearables dashboard showing heart rate, recovery, activity, and sleep on a dark blue background',
    image: '/portfolio/forma.webp',
    href: 'https://dribbble.com/shots/28021619-Forma-Wearables-Dashboard',
  },
  {
    title: 'Rove',
    alt: 'Travel search with a row of photographs from Mount Fuji to the Swiss Alps',
    image: '/portfolio/rove.webp',
    href: 'https://dribbble.com/shots/28015970-Rove-Trip-Hero-Design',
  },
  {
    title: 'Valle',
    alt: 'Alpine walking guide with a split view of the Italian Dolomites',
    image: '/portfolio/valle.webp',
    href: 'https://dribbble.com/shots/28015971-Valle-Website-Design',
  },
  {
    title: 'Marea',
    alt: 'Seaside hotel footer with a sailboat off the coast of Dhërmi',
    image: '/portfolio/marea.webp',
    href: 'https://dribbble.com/shots/28015950-MAREA-BEACH-FOOTER-DESIGN',
  },
  {
    title: 'Alto Rail',
    alt: 'Railway footer with a red train crossing an Alpine viaduct',
    image: '/portfolio/alto-rail.webp',
    href: 'https://dribbble.com/shots/28015952-Alto-Rail-Footer-Redesign',
  },
  {
    title: 'Tsuru',
    alt: 'Stationery shop footer with cranes flying over a misty lake',
    image: '/portfolio/tsuru.webp',
    href: 'https://dribbble.com/shots/28015955-TSURU-Footer-Desgin',
  },
  {
    title: 'Bliss Therapy',
    alt: 'AI Twin landing page with a phone chat preview against a grassy hillside and blue sky',
    image: '/portfolio/bliss-therapy.webp',
    href: 'https://blisstherapy.ai/ai-twin',
  },
  {
    title: 'Solara',
    alt: 'Retreat planner with a carousel of destinations against a blue sky',
    image: '/portfolio/solara.webp',
    href: 'https://dribbble.com/shots/27928380-Solara-Trip-Planner',
  },
  {
    title: 'Anna.B',
    alt: 'Black and white landing page with bold typography beside a portrait',
    image: '/portfolio/anna-b.webp',
    href: 'https://dribbble.com/shots/25704855-Ana-Brewing-Web-Design',
  },
  {
    title: 'Architectural Portfolio',
    alt: 'Monochrome architecture website with a curved white building',
    image: '/portfolio/architectural-portfolio.webp',
    href: 'https://dribbble.com/shots/25699407-Minimalistic-Web-development',
  },
  {
    title: 'Portfolio',
    alt: 'Creative developer homepage in red, black, and white',
    image: '/portfolio/developer-portfolio.webp',
    href: 'https://dribbble.com/shots/25699404-Creative-Developer-Web-Design',
  },
  {
    title: 'Gala Of Hope',
    alt: 'Event registration page with white lettering over dark green foliage',
    image: '/portfolio/gala-of-hope.webp',
    href: 'https://dribbble.com/shots/25699511-Gala-of-Hope',
  },
  {
    title: 'Red House',
    alt: 'Landing page with a red balloon floating over green hills',
    image: '/portfolio/red-house.webp',
    href: 'https://dribbble.com/shots/25733675-Season-Red-BANZANIA',
  },
];

export default function DesignWork() {
  usePageTitle('Design Work');
  return (
    <div className="inner-page">
      <PageHeader title="Design Work" description="Dashboards, illustrated footers, and website concepts." />
      <div className="projects-grid full-projects">
        {designs.map(({ title, alt, image, href }) => (
          <a key={title} className="design-frame" href={href} target="_blank" rel="noreferrer">
            <img src={image} alt={alt} loading="lazy" />
            <span>{title}<ArrowUpRight size={16} aria-hidden="true" /></span>
          </a>
        ))}
      </div>
    </div>
  );
}
