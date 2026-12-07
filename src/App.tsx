import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ClinicalCasesSection } from './components/ClinicalCasesSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FloatingConversion } from './components/FloatingConversion';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ImplantsSection } from './components/ImplantsSection';
import { LgpdBanner } from './components/LgpdBanner';
import { PrivacyModal } from './components/PrivacyModal';
import { VeneersSection } from './components/VeneersSection';
import {
  ConsentStatus,
  captureAndPersistUtms,
  getStoredConsent,
  initializeAnalyticsTags,
  setStoredConsent,
  trackEvent,
} from './utils/tracking';

export default function App() {
  const [consentStatus, setConsentStatus] = useState<ConsentStatus>('essential_only');
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    captureAndPersistUtms();
    const initialConsent = getStoredConsent();
    setConsentStatus(initialConsent);
    if (initialConsent === 'accepted') {
      initializeAnalyticsTags();
    }

    // Rastreamento de profundidade de rolagem (25%, 50%, 75%, 90%)
    const milestones = [25, 50, 75, 90];
    const fired = new Set<number>();

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const percent = Math.round((window.scrollY / docHeight) * 100);
      for (const m of milestones) {
        if (percent >= m && !fired.has(m)) {
          fired.add(m);
          trackEvent('scroll_depth', { depth_percent: m });
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAcceptConsent = () => {
    setStoredConsent('accepted');
    setConsentStatus('accepted');
  };

  const handleEssentialOnly = () => {
    setStoredConsent('essential_only');
    setConsentStatus('essential_only');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#101010]">
        <Header />

        <main className="flex-1">
          <HeroSection />
          <ImplantsSection />
          <VeneersSection />
          <ClinicalCasesSection />
          <AboutSection />
          <FaqSection />
          <FinalCtaSection />
        </main>

        <Footer
          onOpenPrivacy={() => setPrivacyOpen(true)}
          onResetConsent={() => setConsentStatus('pending')}
        />

        <FloatingConversion />

        <LgpdBanner
          consentStatus={consentStatus}
          onAccept={handleAcceptConsent}
          onEssentialOnly={handleEssentialOnly}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />

        <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      </div>
    </MotionConfig>
  );
}
