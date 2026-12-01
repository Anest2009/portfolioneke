import { megafoni, sanamy, energy, experiences } from './portfolio';

export type PortfolioProject = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  proof?: string;
  tags: readonly string[];
  url: string | null;
  github?: string;
  image?: string;
  status?: string;
};

export const referenceProjects: PortfolioProject[] = [
  { ...sanamy, id: 'sanamy', subtitle: sanamy.role, status: 'Prototype' },
  {
    id: 'kohela', title: 'Kohela', subtitle: 'Freelance Full-Stack Developer',
    description: experiences.find(item => item.company === 'Kohela')!.summary,
    proof: 'Built end-to-end · PostgreSQL & Supabase', tags: ['React', 'PostgreSQL', 'Supabase'],
    url: 'https://kohela.com', image: '/portfolio/kohela.webp', status: 'Client work',
  },
  {
    id: 'tendered', title: 'Tendered', subtitle: 'Freight tendering software',
    description: 'Logistics teams can review tender requirements, price each route, and return a quote in the original spreadsheet.',
    tags: ['Logistics', 'Procurement'], url: 'https://tendered.today/',
    image: '/portfolio/tendered.webp', status: 'Live',
  },
  {
    id: 'spira', title: 'Spira AI', subtitle: 'Social media automation',
    description: 'An AI assistant for creating content and publishing it across social channels.',
    tags: ['AI', 'Social media'], url: 'https://spira.ai/',
    image: '/portfolio/spira.webp', status: 'Live',
  },
  {
    id: 'american-capital', title: 'American Capital', subtitle: 'Private equity firm',
    description: 'Explore the firm’s investment approach, portfolio companies, and partnerships in Albania.',
    tags: ['Finance', 'Investment'], url: 'https://www.americancapital.al/',
    image: '/portfolio/american-capital.webp', status: 'Live',
  },
  {
    id: 'vorssaint',
    title: 'Vorssaint',
    subtitle: 'Swift Developer · Open-source contributor',
    description: 'Want to dim just the left screen? When two monitors share a model name, even that takes guesswork. I built custom display names for Vorssaint so you can label them “Left” and “Right” and pick the right screen in Settings, the menu bar, or the Dynamic Island brightness picker.',
    tags: ['Swift', 'SwiftUI', 'macOS'],
    url: null,
    image: '/portfolio/vorssaint.svg',
    github: 'https://github.com/vorssaint/vorssaint-utils',
  },
  {
    id: 'gjiroclassica', title: 'Gjiroclassica', subtitle: 'Classical music festival',
    description: 'Discover the festival in Gjirokastra, browse concert photos, and explore the international Tempo competition.',
    tags: ['Music', 'Festival'], url: 'https://www.gjiroclassica.com/',
    image: '/portfolio/gjiroclassica.webp', status: 'Live',
  },
  {
    id: 'artcoffe', title: 'ArtCoffe', subtitle: 'Multi-role order tracking system',
    description: 'Order tracking system with separate dashboards for admins, staff, and clients. Real-time order management and role-based access control for restaurant operations.',
    proof: 'Admin, staff, and customer dashboards', tags: ['React', 'Node.js', 'PostgreSQL'],
    url: null, github: 'https://github.com/Anest2009/artcoffejunction', image: '/portfolio/artcoffe.png', status: 'Project',
  },
  { ...energy, id: 'energy', subtitle: energy.role, status: 'Prototype' },
  {
    id: 'nanochat', title: 'Nano Chat', subtitle: 'Private E2EE chat app',
    description: 'An end-to-end encrypted chat application exploring secure messaging with React, Node.js, Socket.IO, and Libsodium.',
    proof: 'In development', tags: ['React', 'Node.js', 'Socket.IO', 'Libsodium'],
    url: null, image: '/portfolio/nanochat.png', status: 'In development',
  },
  { ...megafoni, id: 'megafoni', subtitle: megafoni.role, status: 'Live' },
];

export const technologies = [
  { name: 'JavaScript', category: 'Frontend', icon: 0, color: '#f7df1e', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { name: 'TypeScript', category: 'Frontend', icon: 1, color: '#3178c6', url: 'https://typescriptlang.org/' },
  { name: 'React', category: 'Frontend', icon: 2, color: '#61dafb', url: 'https://react.dev/' },
  { name: 'Next.js', category: 'Frontend', icon: 3, color: 'var(--foreground)', url: 'https://nextjs.org/' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 4, color: '#38bdf8', url: 'https://tailwindcss.com/' },
  { name: 'Node.js', category: 'Backend', icon: 6, color: '#339933', url: 'https://nodejs.org/' },
  { name: 'PostgreSQL', category: 'Backend', icon: 9, color: '#4169e1', url: 'https://postgresql.org/' },
  { name: 'Python', category: 'Backend', icon: null, color: '#ffd43b', url: 'https://python.org/' },
  { name: 'SQL', category: 'Backend', icon: null, color: '#4169e1', url: 'https://www.postgresql.org/docs/current/sql.html' },
  { name: 'Supabase', category: 'Backend', icon: null, color: '#3ecf8e', url: 'https://supabase.com/' },
  { name: 'Git', category: 'Tools', icon: 13, color: '#f05032', url: 'https://git-scm.com/' },
  { name: 'GitHub', category: 'Tools', icon: 14, color: 'var(--foreground)', url: 'https://github.com/Anest2009' },
  { name: 'Vercel', category: 'Tools', icon: 15, color: 'var(--foreground)', url: 'https://vercel.com/' },
  { name: 'Linux', category: 'Tools', icon: null, color: '#f7df1e', url: 'https://kernel.org/' },
  { name: 'n8n', category: 'AI & delivery', icon: null, color: '#ff6d5a', url: 'https://n8n.io/' },
  { name: 'Model Context Protocol', category: 'AI & delivery', icon: null, color: 'var(--foreground)', url: 'https://modelcontextprotocol.io/' },
  { name: 'xAI API', category: 'AI & delivery', icon: null, color: 'var(--foreground)', url: 'https://docs.x.ai/' },
];
