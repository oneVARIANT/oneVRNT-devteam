import { AccomplishmentsSection } from './components/AccomplishmentsSection';
import { ContactSection } from './components/ContactSection';
import { EcosystemSection } from './components/EcosystemSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { TeamSection } from './components/TeamSection';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <HeroSection />
          <EcosystemSection />
          <TeamSection />
          <AccomplishmentsSection />
          <PhilosophySection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
