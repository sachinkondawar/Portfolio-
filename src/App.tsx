import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import { useLenis } from './hooks/useLenis';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Education } from './sections/Education';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';
import { PERSONAL_INFO } from './data/personal';

const PortfolioShell: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const { effectiveQuality } = useSettings();

  useLenis(loaded);

  return (
    <MotionConfig reducedMotion={effectiveQuality === 'reduced' ? 'always' : 'user'}>
      <Helmet>
        <title>{PERSONAL_INFO.name} — Full-Stack Developer | Java Developer | Software Engineer</title>
        <meta name="description" content={PERSONAL_INFO.introduction} />
        <meta
          property="og:title"
          content={`${PERSONAL_INFO.name} — Full-Stack Developer & Software Engineer`}
        />
        <meta property="og:description" content={PERSONAL_INFO.tagline} />
        <meta property="og:type" content="website" />
      </Helmet>

      {!loaded ? <Preloader onComplete={() => setLoaded(true)} /> : null}
      <CustomCursor />

      <div className="relative min-h-screen bg-[#080808] text-white">
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export function App() {
  return (
    <SettingsProvider>
      <PortfolioShell />
    </SettingsProvider>
  );
}

export default App;
