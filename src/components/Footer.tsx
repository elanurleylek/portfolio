import { GithubIcon, LinkedinIcon } from './Icons';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { language } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 py-12 border-t border-navy-800/60 bg-navy-950/80 backdrop-blur-md" role="contentinfo">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6 flex flex-col items-center">
        {/* Scroll To Top Button */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-full glass-card text-accent hover:border-accent/50 hover:scale-110 transition-all duration-300 shadow-lg shadow-accent/5 cursor-pointer"
          aria-label={language === 'tr' ? 'Sayfa Başına Dön' : 'Back to top'}
        >
          <ArrowUp size={18} />
        </button>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://github.com/elanurleylek"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-dim hover:text-accent transition-colors duration-300 p-1"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/elanurleylek"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-dim hover:text-accent transition-colors duration-300 p-1"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
        </div>

        {/* Copyright */}
        <div className="space-y-1">
          <p className="text-slate-light font-medium text-sm">
            Ela Nur Leylek · {language === 'tr' ? 'Yazılım Mühendisi' : 'Software Engineer'}
          </p>
          <p className="text-slate-dim text-xs font-mono">
            {language === 'tr'
              ? 'React, TypeScript & Tailwind CSS ile Tasarlandı ve Geliştirildi'
              : 'Designed & Engineered with React, TypeScript & Tailwind CSS'}
          </p>
        </div>
      </div>
    </footer>
  );
}
