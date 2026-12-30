import React, { lazy, Suspense, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { ToastStack } from './components/layout/ToastStack';
import { HeroSection } from './components/sections/HeroSection';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import type { ProjectItem } from './types/portfolio';

const ProjectsSection = lazy(() =>
  import('./components/sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const CaseStudiesSection = lazy(() =>
  import('./components/sections/CaseStudiesSection').then((m) => ({
    default: m.CaseStudiesSection,
  }))
);
const InteractiveLab = lazy(() =>
  import('./components/sections/InteractiveLab').then((m) => ({ default: m.InteractiveLab }))
);
const ExperienceSection = lazy(() =>
  import('./components/sections/ExperienceSection').then((m) => ({
    default: m.ExperienceSection,
  }))
);
const OpenSourceSection = lazy(() =>
  import('./components/sections/OpenSourceSection').then((m) => ({
    default: m.OpenSourceSection,
  }))
);
const SkillsSection = lazy(() =>
  import('./components/sections/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const BeyondCodeSection = lazy(() =>
  import('./components/sections/BeyondCodeSection').then((m) => ({
    default: m.BeyondCodeSection,
  }))
);
const ContactSection = lazy(() =>
  import('./components/sections/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const ProjectModal = lazy(() =>
  import('./components/overlays/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);
const CommandPalette = lazy(() =>
  import('./components/overlays/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const StudioDrawer = lazy(() =>
  import('./components/overlays/StudioDrawer').then((m) => ({ default: m.StudioDrawer }))
);
const PrintableResume = lazy(() =>
  import('./components/overlays/PrintableResume').then((m) => ({ default: m.PrintableResume }))
);

const SectionFallback: React.FC = () => (
  <div className="shell py-16">
    <div className="h-44 animate-pulse rounded-2xl border border-line bg-surface/60" />
  </div>
);

const PortfolioShell: React.FC = () => {
  const { data, commandOpen, studioOpen } = usePortfolio();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <>
      <ScrollProgress />
      <div className="no-print min-h-screen supports-[height:100dvh]:min-h-[100dvh] bg-canvas text-ink transition-colors duration-300">
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <Suspense fallback={<SectionFallback />}>
            <ProjectsSection onSelectProject={setSelectedProject} />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <CaseStudiesSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <InteractiveLab />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ExperienceSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <OpenSourceSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <SkillsSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <BeyondCodeSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ContactSection />
          </Suspense>
        </main>
        <Footer />
      </div>

      <Suspense fallback={null}>
        <PrintableResume />
      </Suspense>

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            allProjects={data.projects}
            onSelectProject={setSelectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}

      {commandOpen && (
        <Suspense fallback={null}>
          <CommandPalette />
        </Suspense>
      )}

      {studioOpen && (
        <Suspense fallback={null}>
          <StudioDrawer />
        </Suspense>
      )}

      <ToastStack />
    </>
  );
};

const App: React.FC = () => {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  );
};

export default App;
