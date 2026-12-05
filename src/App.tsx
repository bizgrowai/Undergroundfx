import { useState } from 'react';
import type { ServiceId } from './data/siteContent';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { VisionSection } from './components/VisionSection';
import { ProcessSection } from './components/ProcessSection';
import { FaqSection } from './components/FaqSection';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceId>('music-video');
  const [quoteReference, setQuoteReference] = useState('');

  const handleSelectService = (serviceId: ServiceId) => {
    setSelectedService(serviceId);
    setQuoteReference('');
    setMobileMenuOpen(false);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('quote')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
      />

      <main id="main">
        <Hero />
        <ServicesSection onSelectService={handleSelectService} />
        <VisionSection />
        <ProcessSection />
        <FaqSection />
        <QuoteSection
          service={selectedService}
          onServiceChange={setSelectedService}
          reference={quoteReference}
          onReferenceChange={setQuoteReference}
        />
      </main>

      <Footer />
    </>
  );
}
