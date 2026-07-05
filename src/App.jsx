import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import FeatureStrip from './components/FeatureStrip.jsx';
import Tools from './components/Tools.jsx';
import About from './components/About.jsx';
import CtaBand from './components/CtaBand.jsx';
import Footer from './components/Footer.jsx';
import { useTheme } from './hooks/useTheme.js';
import { useReveals } from './hooks/useReveals.js';

export default function App() {
  const { theme, toggle } = useTheme();
  useReveals();

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <FeatureStrip />
        <Tools />
        <About />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
