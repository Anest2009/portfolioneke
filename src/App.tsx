import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TalkSection from './components/TalkSection';
import Home from './pages/Home';
import Projects from './pages/Projects';
import DesignWork from './pages/DesignWork';
import Rove from './pages/Rove';
import Valle from './pages/Valle';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import ScrollToTop from './utils/ScrollToTop';

function Portfolio() {
  const { pathname } = useLocation();
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/design-work" element={<DesignWork />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<Navigate to="/experience" replace />} />
          <Route path="/gear" element={<Navigate to="/projects" replace />} />
          <Route path="/gear/:insightId" element={<Navigate to="/projects" replace />} />
          <Route path="/project/:projectId" element={<Navigate to="/projects" replace />} />
          <Route path="*" element={<div className="not-found"><h1>Page not found</h1><Link to="/">Back home →</Link></div>} />
        </Routes>
        {['/projects', '/design-work', '/experience'].includes(pathname) && <div className="home-page"><TalkSection /></div>}
      </main>
      {pathname !== '/contact' && <Footer />}
      <ScrollToTop />
    </div>
  );
}
export default function App() {
  return (
    <Routes>
      <Route path="/design-work/rove" element={<Rove />} />
      <Route path="/design-work/valle" element={<Valle />} />
      <Route path="*" element={<ThemeProvider><Portfolio /></ThemeProvider>} />
    </Routes>
  );
}
