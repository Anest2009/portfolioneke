import { ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { usePageTitle } from '../hooks/usePageTitle';

const designs = [
  {
    title: 'Marea',
    alt: 'Seaside hotel footer with a sailboat off the coast of Dhërmi',
    image: '/portfolio/marea.webp',
    dribbble: 'https://dribbble.com/shots/28015950-MAREA-BEACH-FOOTER-DESIGN',
  },
  {
    title: 'Alto Rail',
    alt: 'Railway footer with a red train crossing an Alpine viaduct',
    image: '/portfolio/alto-rail.webp',
    dribbble: 'https://dribbble.com/shots/28015952-Alto-Rail-Footer-Redesign',
  },
  {
    title: 'Tsuru',
    alt: 'Stationery shop footer with cranes flying over a misty lake',
    image: '/portfolio/tsuru.webp',
    dribbble: 'https://dribbble.com/shots/28015955-TSURU-Footer-Desgin',
  },
  {
    title: 'Solara',
    alt: 'Retreat planner with a carousel of destinations against a blue sky',
    image: '/portfolio/solara.webp',
    dribbble: 'https://dribbble.com/shots/27928380-Solara-Trip-Planner',
  },
  {
    title: 'Anna.B',
    alt: 'Black and white landing page with bold typography beside a portrait',
    image: '/portfolio/anna-b.webp',
    dribbble: 'https://dribbble.com/shots/25704855-Ana-Brewing-Web-Design',
  },
  {
    title: 'Architectural Portfolio',
    alt: 'Monochrome architecture website with a curved white building',
    image: '/portfolio/architectural-portfolio.webp',
    dribbble: 'https://dribbble.com/shots/25699407-Minimalistic-Web-development',
  },
  {
    title: 'Portfolio',
    alt: 'Creative developer homepage in red, black, and white',
    image: '/portfolio/developer-portfolio.webp',
    dribbble: 'https://dribbble.com/shots/25699404-Creative-Developer-Web-Design',
  },
  {
    title: 'Gala Of Hope',
    alt: 'Event registration page with white lettering over dark green foliage',
    image: '/portfolio/gala-of-hope.webp',
    dribbble: 'https://dribbble.com/shots/25699511-Gala-of-Hope',
  },
  {
    title: 'Red House',
    alt: 'Landing page with a red balloon floating over green hills',
    image: '/portfolio/red-house.webp',
    dribbble: 'https://dribbble.com/shots/25733675-Season-Red-BANZANIA',
  },
];

export default function DesignWork() {
  usePageTitle('Design Work');
  return (
    <div className="inner-page">
      <PageHeader title="Design Work" description="Illustrated footers and website concepts." />
      <div className="projects-grid full-projects">
        {designs.map(({ title, alt, image, dribbble }) => (
          <a key={title} className="design-frame" href={dribbble} target="_blank" rel="noreferrer">
            <img src={image} alt={alt} loading="lazy" />
            <span>{title}<ArrowUpRight size={16} aria-hidden="true" /></span>
          </a>
        ))}
      </div>
    </div>
  );
}
