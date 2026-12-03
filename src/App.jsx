import React, { useMemo } from 'react';
import { certificationsList } from './data/certifications';
import { navigationLinks, profileData } from './data/profile';
import { useAssetAvailability } from './hooks/useAssetAvailability';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Responsibilities from './components/Responsibilities';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => navigationLinks.map((link) => link.id), []);
  const activeSection = useScrollSpy(sectionIds);

  const assetPaths = useMemo(
    () => [
      profileData.resumePath,
      ...certificationsList.map((cert) => `/certificates/${cert.fileName}`),
    ],
    []
  );

  const assetAvailability = useAssetAvailability(assetPaths);
  const resumeAvailable = Boolean(assetAvailability[profileData.resumePath]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-navy-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero resumeAvailable={resumeAvailable} />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Certifications assetAvailability={assetAvailability} />
        <Responsibilities />
        <Contact resumeAvailable={resumeAvailable} />
      </main>

      <Footer />
    </div>
  );
}
