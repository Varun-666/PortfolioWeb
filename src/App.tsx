import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { MlDemosSection } from './components/MlDemosSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { QualificationsSection } from './components/QualificationsSection';
import { PortfolioProvider } from './context/PortfolioContext';

export function PortfolioAppContent() {
  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 hud-grid-bg">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <MlDemosSection />
        <BlogSection />
        <QualificationsSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioAppContent />
    </PortfolioProvider>
  );
}
