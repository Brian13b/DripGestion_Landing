import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { FeaturesSection } from './components/FeaturesSection';
import { DayOfDeliverySection } from './components/DayOfDeliverySection';
import { VideoDemoSection } from './components/VideoDemoSection';
import { OwnerSection } from './components/OwnerSection';
import { ClientPortalSection } from './components/ClientPortalSection';
import { SavingsCalculatorSection } from './components/SavingsCalculatorSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { WHATSAPP_IS_PLACEHOLDER } from './config/site';

export default function App() {
  useEffect(() => {
    if (import.meta.env.DEV && WHATSAPP_IS_PLACEHOLDER) {
      console.warn('[landing] Falta cargar el número real de WhatsApp en src/config/site.js');
    }
  }, []);

  return (
    <div className="font-sans">
      <a
        href="#que-incluye"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 btn btn-dark"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <FeaturesSection />
        <DayOfDeliverySection />
        <VideoDemoSection />
        <OwnerSection />
        <ClientPortalSection />
        <SavingsCalculatorSection />
        <PricingSection />
        <FaqSection />
      </main>
      <FooterSection />
      <FloatingWhatsApp />
    </div>
  );
}
