import { MotionConfig } from 'motion/react';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { PrivacySection } from './components/PrivacySection';
import { InstallGuideSection } from './components/InstallGuideSection';
import { SupportFooter } from './components/SupportFooter';
import { MobileStickyDownloadBar } from './components/MobileStickyDownloadBar';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] theme-surface">
          <Header />
          <main>
            <HeroSection />
            <FeaturesSection />
            <PrivacySection />
            <InstallGuideSection />
          </main>
          <SupportFooter />
          <MobileStickyDownloadBar />
        </div>
      </AppProvider>
    </MotionConfig>
  );
}
