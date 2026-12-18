import {useCallback, useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {CaseStudyModal} from './components/CaseStudyModal';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {PortfolioSection} from './components/PortfolioSection';
import {ProcessSection} from './components/ProcessSection';
import {ServicesSection} from './components/ServicesSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {PROJECTS} from './data/siteConfig';
import type {Project, ProjectTypeOption} from './types/portfolio';
import {getAdjacentProjectId} from './utils/portfolioLogic';

type ThemeMode = 'dark' | 'light';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [selectedProjectType, setSelectedProjectType] = useState<ProjectTypeOption>(
    'Full Business Website'
  );
  const [selectionRevision, setSelectionRevision] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('northbridge-theme', theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const activeProject =
    activeProjectId !== null
      ? PROJECTS.find((p) => p.id === activeProjectId) ?? null
      : null;

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth', block: 'start'});
      window.setTimeout(() => {
        const nameInput = document.getElementById('inquiry-name');
        if (nameInput instanceof HTMLInputElement) {
          nameInput.focus({preventScroll: true});
        }
      }, 450);
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleSelectProject = useCallback((project: Project) => {
    setActiveProjectId(project.id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveProjectId(null);
  }, []);

  const handleNavigateModal = useCallback(
    (direction: 'prev' | 'next') => {
      if (!activeProjectId) {
        return;
      }
      const nextId = getAdjacentProjectId(PROJECTS, activeProjectId, direction);
      if (nextId) {
        setActiveProjectId(nextId);
      }
    },
    [activeProjectId]
  );

  const handleSelectService = useCallback(
    (projectType: ProjectTypeOption) => {
      setSelectedProjectType(projectType);
      setSelectionRevision((prev) => prev + 1);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleRequestSimilar = useCallback(
    (project: Project) => {
      setActiveProjectId(null);
      setSelectedProjectType(project.projectTypeSuggestion);
      setSelectionRevision((prev) => prev + 1);
      window.setTimeout(() => {
        scrollToContact();
      }, 120);
    },
    [scrollToContact]
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111113] transition-colors duration-200 dark:bg-[#0A0A0B] dark:text-[#F4F4F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onStartProject={scrollToContact}
      />

      <main id="main-content">
        <HeroSection onStartProject={scrollToContact} />
        <PortfolioSection onSelectProject={handleSelectProject} />
        <ServicesSection onSelectService={handleSelectService} />
        <ProcessSection />
        <AboutSection />
        <TestimonialsSection />
        <ContactSection
          selectedProjectType={selectedProjectType}
          selectionRevision={selectionRevision}
          onProjectTypeChange={setSelectedProjectType}
        />
      </main>

      <Footer />

      <CaseStudyModal
        project={activeProject}
        onClose={handleCloseModal}
        onNavigate={handleNavigateModal}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}
