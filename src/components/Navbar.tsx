import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { navLinks } from '../data/portfolio';
import { useScrollPosition, useActiveSection, useScrollTo } from '../hooks/useAnimations';
import CvModal from './CvModal';

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const { isScrolled } = useScrollPosition();
  const activeSection = useActiveSection();
  const scrollTo = useScrollTo();

  const handleNavClick = (href: string) => {
    scrollTo(href);
    setIsMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-card border-b border-accent/15 shadow-xl shadow-navy-950/80'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 h-16 md:h-20 flex items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
          className="group flex items-center gap-2 text-slate-light font-bold text-lg tracking-tight hover:text-accent transition-colors duration-300"
          aria-label="Go to home"
        >
          <span className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent/20 transition-all duration-300 shadow-md shadow-accent/10">
            <Sparkles size={16} />
          </span>
          <span>
            Ela Nur <span className="text-accent font-mono text-sm font-medium">Leylek</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link, i) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className={`px-3.5 py-1.5 text-xs font-mono font-medium rounded-xl transition-all duration-300 relative ${
                  isActive
                    ? 'text-accent bg-accent/10 border border-accent/25 shadow-sm shadow-accent/10'
                    : 'text-slate-mid hover:text-slate-light hover:bg-navy-800/40'
                }`}
                aria-label={`Navigate to ${link.label}`}
              >
                <span className="text-accent/60 mr-1">0{i + 1}.</span>
                {link.label}
              </a>
            );
          })}

          {/* Resume / CV Button */}
          <button
            onClick={() => setIsCvOpen(true)}
            className="ml-2 px-3.5 py-1.5 text-xs font-mono font-semibold rounded-xl text-accent border border-accent/30 bg-accent/10 hover:bg-accent hover:text-navy-950 hover:shadow-md hover:shadow-accent/20 transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
            aria-label="Open Resume Modal"
          >
            <FileText size={13} />
            <span>Resume</span>
          </button>

          {/* Social Icons */}
          <div className="ml-2 flex items-center gap-3 pl-3 border-l border-navy-700/60">
            <a
              href="https://github.com/elanurleylek"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-mid hover:text-accent transition-colors duration-300 p-1"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/elanurleylek"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-mid hover:text-accent transition-colors duration-300 p-1"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden text-slate-light hover:text-accent transition-colors p-2 rounded-lg bg-navy-850/60 border border-navy-700/50"
          aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileOpen}
        >
          {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass-card border-t border-accent/20 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className={`px-4 py-3 rounded-xl text-sm font-mono font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-accent bg-accent/15 border border-accent/30'
                        : 'text-slate-mid hover:text-slate-light hover:bg-navy-800/50'
                    }`}
                  >
                    <span className="text-accent mr-2">0{i + 1}.</span>
                    {link.label}
                  </a>
                );
              })}

              <button
                onClick={() => {
                  setIsMobileOpen(false);
                  setIsCvOpen(true);
                }}
                className="px-4 py-3 rounded-xl text-sm font-mono font-semibold text-accent bg-accent/10 border border-accent/30 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <FileText size={16} />
                  <span>Curriculum Vitae</span>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent/20 text-accent font-bold">
                  TR / EN
                </span>
              </button>

              <div className="flex items-center gap-4 pt-4 mt-2 border-t border-navy-700/50">
                <a
                  href="https://github.com/elanurleylek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass-card text-slate-mid hover:text-accent transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon size={19} />
                </a>
                <a
                  href="https://www.linkedin.com/in/elanurleylek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass-card text-slate-mid hover:text-accent transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={19} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </motion.header>
  );
}
