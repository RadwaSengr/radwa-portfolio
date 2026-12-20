import { useEffect, useState } from 'react';
import About from './About';
import Certificates from './Certificates';
import Contact from './Contact';
import CvPreviewModal from './components/CvPreviewModal';
import DocumentPreviewModal from './components/DocumentPreviewModal';
import { CERTIFICATIONS_BY_ID } from './data/certifications';
import Education from './Education';
import Experience from './Experience';
import Footer from './Footer';
import Home from './Home';
import Navbar from './Navbar';
import Projects from './Projects';
import ScrollToTop from './ScrollToTop';
import Skills from './Skills';

function getSystemTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function getStoredTheme() {
  try {
    const stored = localStorage.getItem('theme');
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null;
  }
}

function App() {
  const [storedTheme, setStoredTheme] = useState(getStoredTheme);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState(null);

  const openCvModal = () => setIsCvOpen(true);
  const closeCvModal = () => setIsCvOpen(false);
  const openCertificateModal = (certOrId) => {
    const resolved =
      typeof certOrId === 'string' ? CERTIFICATIONS_BY_ID[certOrId] : certOrId;
    if (resolved) setActiveCertificate(resolved);
  };
  const closeCertificateModal = () => setActiveCertificate(null);

  const resolvedTheme = storedTheme ?? systemTheme;

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!media) return;
    const onMediaChange = (e) => setSystemTheme(e.matches ? 'dark' : 'light');
    media.addEventListener('change', onMediaChange);
    return () => media.removeEventListener('change', onMediaChange);
  }, []);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'theme') {
        setStoredTheme(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.content = storedTheme ?? 'light dark';
    }
    document.documentElement.setAttribute('data-bs-theme', resolvedTheme);
    if (resolvedTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'en';
  }, [storedTheme, resolvedTheme]);

  const toggleTheme = () => {
    const target = resolvedTheme === 'dark' ? 'light' : 'dark';
    try {
      if (target === systemTheme) {
        localStorage.removeItem('theme');
        setStoredTheme(null);
      } else {
        localStorage.setItem('theme', target);
        setStoredTheme(target);
      }
    } catch {
      setStoredTheme(target);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar theme={resolvedTheme} toggleTheme={toggleTheme} />

      <main id="main-content" className="container flex-grow-1" style={{ maxWidth: '1160px' }}>
        <Home onOpenCv={openCvModal} />
        <About onOpenCv={openCvModal} />
        <Experience onOpenCertificate={openCertificateModal} />
        <Projects onOpenCertificate={openCertificateModal} />
        <Skills />
        <Education />
        <Certificates onOpenCertificate={openCertificateModal} />
        <Contact onOpenCv={openCvModal} />
      </main>

      <CvPreviewModal isOpen={isCvOpen} onClose={closeCvModal} />
      <DocumentPreviewModal
        isOpen={Boolean(activeCertificate)}
        onClose={closeCertificateModal}
        documentItem={activeCertificate}
      />
      <ScrollToTop />
      <Footer />
    </div>
  );
}

export default App;
