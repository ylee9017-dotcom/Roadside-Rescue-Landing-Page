import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { ServicesGrid } from './components/ServicesGrid';
import { HowItWorks } from './components/HowItWorks';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ReviewCards } from './components/ReviewCards';
import { ServiceAreasMap } from './components/ServiceAreasMap';
import { PricingTransparency } from './components/PricingTransparency';
import { FAQAccordion } from './components/FAQAccordion';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { StickyCallBar } from './components/StickyCallBar';
import { LegalModal, ModalType } from './components/LegalModals';
import { getActivePhoneNumber } from './utils/tracking';
import { ServiceIssueId } from './types';

export default function App() {
  const [phoneInfo, setPhoneInfo] = useState({
    display: '(512) 883-9247',
    raw: '5128839247',
  });

  const [preselectedIssue, setPreselectedIssue] = useState<ServiceIssueId | null>(null);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  // Initialize Dynamic Number Insertion (DNI) if URL parameters are provided
  useEffect(() => {
    const active = getActivePhoneNumber();
    setPhoneInfo(active);
  }, []);

  const handleSelectService = (serviceId: ServiceIssueId) => {
    setPreselectedIssue(serviceId);
    const formElement = document.getElementById('dispatch-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-slate-100 flex flex-col font-sans selection:bg-[#FFB400] selection:text-black">
      {/* 1. Slim Sticky Header */}
      <Header 
        phoneDisplay={phoneInfo.display} 
        phoneRaw={phoneInfo.raw} 
      />

      <main className="flex-1">
        {/* 2. Hero with Benefit-Driven Copy, CTAs, and Lead Capture Form */}
        <Hero 
          phoneDisplay={phoneInfo.display} 
          phoneRaw={phoneInfo.raw}
          preselectedIssue={preselectedIssue}
        />

        {/* 3. Trust Strip Badges */}
        <TrustStrip />

        {/* 4. Services Grid (8 Services + Action Links) */}
        <ServicesGrid 
          onSelectService={handleSelectService}
          phoneDisplay={phoneInfo.display}
          phoneRaw={phoneInfo.raw}
        />

        {/* 5. How It Works (3 Steps + Fast Dispatch Mechanism) */}
        <HowItWorks 
          phoneDisplay={phoneInfo.display}
          phoneRaw={phoneInfo.raw}
        />

        {/* 6. Why Choose Us (6 Differentiators + Fleet Depot Proof) */}
        <WhyChooseUs />

        {/* 7. Social Proof & Verified Reviews */}
        <ReviewCards />

        {/* 8. Service Areas & Austin Highway Grid Map */}
        <ServiceAreasMap />

        {/* 9. Upfront Pricing Transparency & Insurance Reimbursement */}
        <PricingTransparency />

        {/* 10. Frequently Asked Questions Accordion */}
        <FAQAccordion 
          phoneDisplay={phoneInfo.display}
          phoneRaw={phoneInfo.raw}
        />

        {/* 11. Final Conversion Call To Action */}
        <FinalCTA 
          phoneDisplay={phoneInfo.display}
          phoneRaw={phoneInfo.raw}
        />
      </main>

      {/* 12. Minimal Regulatory & Contact Footer */}
      <Footer 
        phoneDisplay={phoneInfo.display}
        phoneRaw={phoneInfo.raw}
        onOpenModal={(type) => setActiveModal(type)}
      />

      {/* 13. Mobile Sticky Bottom Action Bar (<15% viewport height) */}
      <StickyCallBar 
        phoneDisplay={phoneInfo.display}
        phoneRaw={phoneInfo.raw}
      />

      {/* 14. Compliance / Legal Modal */}
      <LegalModal 
        modalType={activeModal} 
        onClose={() => setActiveModal(null)} 
      />
    </div>
  );
}
