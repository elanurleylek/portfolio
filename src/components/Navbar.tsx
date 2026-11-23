import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, Globe, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { navLinks } from '../data/portfolio';
import { useScrollPosition, useActiveSection, useScrollTo } from '../hooks/useAnimations';
import { useLanguage } from '../context/LanguageContext';
import CvModal from './CvModal';

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const { isScrolled } = useScrollPosition();
  const activeSection = useActiveSection();
  const scrollTo = useScrollTo();
  const { language, toggleLanguage } = useLanguage();

  const handleNavClick = (href: string) => {
    scrollTo(href);
    setIsMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-navy-950/85 backdrop-blur-md border-b border-navy-800/80 shadow-lg shadow-black/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 h-16 md:h-18 flex items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
          className="group flex items-center gap-2.5 text-white font-bold text-base md:text-lg tracking-tight hover:text-accent transition-colors duration-200"
          aria-label="Ela Nur Leylek"
        >
          <span className="w-8 h-8 rounded-lg bg-navy-850 border border-navy-700 flex items-center justify-center text-accent text-xs font-mono font-bold group-hover:border-accent/50 transition-colors">
            <Terminal size={14} />
          </span>
          <span className="font-sans">
            Ela Nur <span className="text-accent font-medium">Leylek</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            const labelText = link.label[language];
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'text-accent bg-accent/10 font-semibold'
                    : 'text-slate-mid hover:text-white hover:bg-navy-850/60'
                }`}
                aria-label={`Navigate to ${labelText}`}
              >
                {labelText}
              </a>
            );
          })}

          {/* TR / EN Switcher */}
          <button
            onClick={toggleLanguage}
            className="ml-3 px-2.5 py-1 rounded-lg text-xs font-mono font-semibold flex items-center gap-1.5 text-slate-light bg-navy-850 border border-navy-700/80 hover:border-accent/40 hover:text-accent transition-all cursor-pointer"
            aria-label="Toggle language"
            title={language === 'en' ? 'Türkçe' : 'English'}
          >
            <Globe size={12} className="text-accent" />
            <span>{language.toUpperCase()}</span>
          </button>

          {/* Resume / CV Button */}
          <button
            onClick={() => setIsCvOpen(true)}
            className="ml-2 px-3.5 py-1.5 text-xs font-medium rounded-lg text-accent border border-accent/40 bg-accent/5 hover:bg-accent hover:text-navy-950 transition-all duration-200 flex items-center gap-1.5 cursor-pointer font-mono"
            aria-label="Open Resume Modal"
          >
            <FileText size={13} />
            <span>{language === 'tr' ? 'Özgeçmiş' : 'CV / Resume'}</span>
          </button>

          {/* Social Icons */}
          <div className="ml-3 flex items-center gap-2 pl-3 border-l border-navy-800">
            <a
              href="https://github.com/elanurleylek"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-dim hover:text-white transition-colors p-1"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/elanurleylek"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-dim hover:text-white transition-colors p-1"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={17} />
            </a>
          </div>
        </div>

        {/* Mobile Action Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleLanguage}
            className="px-2 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1 text-slate-light bg-navy-850 border border-navy-700"
            aria-label="Toggle language"
          >
            <Globe size={12} className="text-accent" />
            <span>{language.toUpperCase()}</span>
          </button>

          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="text-slate-light hover:text-accent transition-colors p-1.5 rounded-lg bg-navy-850 border border-navy-700 cursor-pointer"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-navy-950/95 border-b border-navy-800 px-6 py-4 overflow-hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                const labelText = link.label[language];
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-accent bg-accent/10'
                        : 'text-slate-mid hover:text-white hover:bg-navy-850'
                    }`}
                  >
                    {labelText}
                  </a>
                );
              })}

              <button
                onClick={() => {
                  setIsMobileOpen(false);
                  setIsCvOpen(true);
                }}
                className="mt-2 px-3 py-2.5 rounded-lg text-sm font-mono font-semibold text-accent bg-accent/10 border border-accent/20 flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <FileText size={15} />
                  <span>{language === 'tr' ? 'Özgeçmiş (CV)' : 'Curriculum Vitae'}</span>
                </div>
                <span className="text-[10px] text-accent">PDF</span>
              </button>

              <div className="flex items-center justify-between pt-3 mt-2 border-t border-navy-800">
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/elanurleylek"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-navy-850 text-slate-dim hover:text-white"
                    aria-label="GitHub"
                  >
                    <GithubIcon size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/elanurleylek"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-navy-850 text-slate-dim hover:text-white"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon size={18} />
                  </a>
                </div>

                <button
                  onClick={toggleLanguage}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-light bg-navy-850 border border-navy-700 flex items-center gap-1.5"
                >
                  <Globe size={13} className="text-accent" />
                  <span>{language === 'en' ? 'Türkçe' : 'English'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </motion.header>
  );
}
