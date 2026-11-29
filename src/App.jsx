import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Industries from './components/Industries';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileCTA from './components/MobileCTA';
import LegalPage from './components/LegalPage';

import './styles/global.css';
import './styles/components.css';

// Scroll-reveal: observe elements with class "rv" and add "in" when visible
function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

export default function App() {
  const [solidNav, setSolidNav] = useState(false);
  // 'home' | 'privacy' | 'terms'
  const [page, setPage] = useState(() => {
    const h = window.location.hash.slice(1);
    return h === 'privacy' || h === 'terms' ? h : 'home';
  });

  // Solid nav on scroll or on legal pages
  useEffect(() => {
    function handleScroll() {
      setSolidNav(window.scrollY > 30 || page !== 'home');
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page]);

  // Keep URL hash in sync with page state
  useEffect(() => {
    if (page === 'home') {
      document.title = 'D.K. Security Service & Manpower Supply | Security Guards in Lucknow';
    } else {
      const title = page === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions';
      document.title = `${title} | D.K. Security Service`;
      window.history.replaceState(null, '', `#${page}`);
      window.scrollTo(0, 0);
    }
  }, [page]);

  // Handle browser back/forward & hash links for legal pages
  useEffect(() => {
    function onHashChange() {
      const h = window.location.hash.slice(1);
      if (h === 'privacy' || h === 'terms') setPage(h);
      else setPage('home');
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  function handleLegalNav(which) {
    setPage(which);
  }

  function handleBack() {
    setPage('home');
    window.history.replaceState(null, '', '#home');
    window.scrollTo(0, 0);
  }

  // Run scroll reveal whenever main page content renders
  useScrollReveal();

  if (page !== 'home') {
    return (
      <>
        <Navbar solidBg={true} />
        <main>
          <LegalPage page={page} onBack={handleBack} />
        </main>
        <Footer onLegalNav={handleLegalNav} />
      </>
    );
  }

  return (
    <>
      <Navbar solidBg={solidNav} />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <WhyChooseUs />
        <Industries />
        <Contact />
      </main>
      <Footer onLegalNav={handleLegalNav} />
      <MobileCTA />
    </>
  );
}

