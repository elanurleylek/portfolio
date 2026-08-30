import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import BeyondCoding from './components/BeyondCoding';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundCanvas from './components/BackgroundCanvas';
import { SectionDivider } from './components/Section';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950 text-slate-light relative selection:bg-accent selection:text-navy-950">
      {/* Fantastic Interactive Cosmic Background */}
      <BackgroundCanvas />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <BeyondCoding />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Certifications />
        <SectionDivider />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
