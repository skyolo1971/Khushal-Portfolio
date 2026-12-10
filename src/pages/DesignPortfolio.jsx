import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import ThemeToggle from '../components/ThemeToggle';
import BackgroundEffect from '../components/BackgroundEffect';

const DesignPortfolio = ({ onSwitchMode }) => {
  return (
    <div className="app">
      <BackgroundEffect />
      <ThemeToggle />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />

      {/* Floating Pill Switcher */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
        <button
          onClick={() => onSwitchMode('gateway')}
          className="px-3.5 py-2 rounded-full text-xs font-mono bg-[var(--color-bg-card)]/90 backdrop-blur-md border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] shadow-lg transition-all"
          title="Back to Pill Selection"
        >
          Pills
        </button>
        <button
          onClick={() => onSwitchMode('cyber')}
          className="group flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold bg-[#0B0F10] text-emerald-400 border border-red-500/50 hover:border-red-400 shadow-lg hover:shadow-red-500/20 transition-all"
        >
          Take Red Pill
        </button>
      </div>
    </div>
  );
};

export default DesignPortfolio;
