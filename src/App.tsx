/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ShowreelModal from './components/ShowreelModal.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Testimonials from './pages/Testimonials.jsx';
import Contact from './pages/Contact.jsx';

const VALID_PAGES = new Set(['home', 'about', 'portfolio', 'testimonials', 'contact']);

function getInitialPage(): string {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_PAGES.has(hash) ? hash : 'home';
}

const PAGE_TRANSITION = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] as const },
};

export default function App() {
  const [activePage, setActivePage] = useState<string>(getInitialPage);
  const [portfolioCategory, setPortfolioCategory] = useState<string>('All');
  const [contactInterest, setContactInterest] = useState<string>('');
  const [activeProject, setActiveProject] = useState<any>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialPage();
      setActivePage(next);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (pageId: string) => {
    const safePage = VALID_PAGES.has(pageId) ? pageId : 'home';
    setActivePage(safePage);
    if (window.location.hash !== `#${safePage}`) {
      window.history.pushState(null, '', `#${safePage}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: string) => {
    setPortfolioCategory(category);
    navigateTo('portfolio');
  };

  const handleBookSimilar = (category: string) => {
    setContactInterest(category);
    navigateTo('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#050505] text-[#F4F4F6]">
        <Navbar activePage={activePage} onNavigate={navigateTo} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={PAGE_TRANSITION.initial}
              animate={PAGE_TRANSITION.animate}
              exit={PAGE_TRANSITION.exit}
              transition={PAGE_TRANSITION.transition}
            >
              {activePage === 'home' && (
                <Home
                  onNavigate={navigateTo}
                  onOpenProject={setActiveProject}
                  onSelectCategory={handleSelectCategory}
                />
              )}
              {activePage === 'about' && (
                <About
                  onNavigate={navigateTo}
                  onSelectCategory={handleSelectCategory}
                />
              )}
              {activePage === 'portfolio' && (
                <Portfolio
                  initialCategory={portfolioCategory}
                  onOpenProject={setActiveProject}
                  onNavigate={navigateTo}
                />
              )}
              {activePage === 'testimonials' && (
                <Testimonials onNavigate={navigateTo} />
              )}
              {activePage === 'contact' && (
                <Contact prefilledInterest={contactInterest} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigateTo} />

        <ShowreelModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onBookSimilar={handleBookSimilar}
        />
      </div>
    </MotionConfig>
  );
}
