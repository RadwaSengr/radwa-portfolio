import { useCallback, useState } from 'react';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceCredentialsSection from './sections/ExperienceCredentialsSection';
import ContactFooterSection from './sections/ContactFooterSection';
import DocumentPreviewModal from './components/DocumentPreviewModal.tsx';
import {
  CERTIFICATES_BY_ID,
  CV_DOCUMENT,
  type CertificateItem,
  type PreviewDocument,
} from './data/portfolioData';

export default function App() {
  const [activeDoc, setActiveDoc] = useState<PreviewDocument | null>(null);

  const handleOpenCv = useCallback(() => {
    setActiveDoc(CV_DOCUMENT);
  }, []);

  const handleOpenCertificateById = useCallback((certificateId: string) => {
    const cert = CERTIFICATES_BY_ID[certificateId];
    if (cert) setActiveDoc(cert);
  }, []);

  const handleOpenCertificate = useCallback((cert: CertificateItem) => {
    setActiveDoc(cert);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveDoc(null);
  }, []);

  return (
    <main
      className="bg-[#0C0C0C] min-h-screen w-full"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onOpenCv={handleOpenCv} />
      <MarqueeSection />
      <AboutSection onOpenCv={handleOpenCv} />
      <ServicesSection />
      <ProjectsSection onOpenCertificate={handleOpenCertificateById} />
      <ExperienceCredentialsSection onOpenCertificate={handleOpenCertificate} />
      <ContactFooterSection onOpenCv={handleOpenCv} />

      <DocumentPreviewModal
        documentItem={activeDoc}
        onClose={handleCloseModal}
      />
    </main>
  );
}
