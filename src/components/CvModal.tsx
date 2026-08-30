import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, FileText, X, Globe, Sparkles, CheckCircle2, Eye } from 'lucide-react';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLang?: 'en' | 'tr';
}

export default function CvModal({ isOpen, onClose, initialLang = 'en' }: CvModalProps) {
  const [activeLang, setActiveLang] = useState<'en' | 'tr'>(initialLang);

  useEffect(() => {
    if (isOpen) {
      setActiveLang(initialLang);
    }
  }, [isOpen, initialLang]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const cvFiles = {
    en: {
      path: '/ElaNurLeylek_CV_EN.pdf',
      downloadName: 'Ela_Nur_Leylek_CV_EN.pdf',
      title: 'English Curriculum Vitae',
      subtitle: 'Software Engineer • Full-Stack • GIS • Mobile & AI',
      badge: 'International / English Version',
      highlights: [
        'Firat University — B.S. in Software Engineering (2022–2026)',
        'Halkbank — Business Analyst Intern (BPMN 2.0, REST API Testing)',
        'Basarsoft — GIS Software Intern (PostGIS, PostgreSQL, OpenLayers)',
        'Kolaysoft — Full-Stack Software Intern (React, Spring Boot)',
        'T3 AI — Volunteer Researcher (Turkish LLM Benchmark & R&D)',
        'Driver Drowsiness System & Robosphere (Three.js / Mobile)',
      ],
    },
    tr: {
      path: '/ElaNurLeylek_CV_TR.pdf',
      downloadName: 'Ela_Nur_Leylek_CV_TR.pdf',
      title: 'Türkçe Özgeçmiş (CV)',
      subtitle: 'Yazılım Mühendisi • Full-Stack • CBS/GIS • Mobil & Yapay Zeka',
      badge: 'Ulusal / Türkçe Versiyon',
      highlights: [
        'Fırat Üniversitesi — Yazılım Mühendisliği Lisans (2022–2026)',
        'Halkbank — İş Analisti Stajyeri (BPMN 2.0, 30+ REST API Testi)',
        'Başarsoft — CBS Yazılım Stajyeri (50k+ PostGIS veri yönetimi, OpenLayers)',
        'Kolaysoft — Full-Stack Yazılım Stajyeri (React.js, Spring Boot)',
        'T3 AI — Gönüllü Araştırmacı (10.000+ Komut-Yanıt Türkçe LLM Veri Analizi)',
        'Sürücü Yorgunluk Tespiti & Robosphere 3D Simülasyon Projeleri',
      ],
    },
  };

  const currentCv = cvFiles[activeLang];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/85 backdrop-blur-md transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl glass-card border border-accent/25 shadow-2xl shadow-navy-950/90 overflow-hidden z-10 my-auto"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="relative px-6 py-5 border-b border-navy-700/60 flex items-center justify-between gap-4 bg-navy-900/60 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shadow-sm">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                    Curriculum Vitae
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/25">
                      PDF
                    </span>
                  </h3>
                  <p className="text-xs text-slate-mid font-mono hidden sm:block">
                    Ela Nur Leylek — Software Engineer
                  </p>
                </div>
              </div>

              {/* Language Selector */}
              <div className="flex items-center gap-2">
                <div className="flex items-center p-1 rounded-xl bg-navy-950/80 border border-navy-700/60">
                  <button
                    onClick={() => setActiveLang('en')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
                      activeLang === 'en'
                        ? 'bg-accent text-navy-950 shadow-md font-bold'
                        : 'text-slate-mid hover:text-slate-light'
                    }`}
                  >
                    <Globe size={13} />
                    English
                  </button>
                  <button
                    onClick={() => setActiveLang('tr')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
                      activeLang === 'tr'
                        ? 'bg-accent text-navy-950 shadow-md font-bold'
                        : 'text-slate-mid hover:text-slate-light'
                    }`}
                  >
                    <Globe size={13} />
                    Türkçe
                  </button>
                </div>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-slate-mid hover:text-white hover:bg-navy-800/80 transition-colors"
                  aria-label="Close CV modal"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="relative p-6 sm:p-8 overflow-y-auto flex-1 flex flex-col md:flex-row gap-6">
              {/* Left Column: CV Overview & Highlights */}
              <div className="md:w-1/2 flex flex-col justify-between space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-mono text-xs mb-3">
                    <Sparkles size={12} className="text-accent" />
                    <span>{currentCv.badge}</span>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    {currentCv.title}
                  </h4>
                  <p className="text-sm text-slate-mid leading-relaxed">
                    {currentCv.subtitle}
                  </p>

                  <div className="mt-5 space-y-2.5">
                    <p className="text-xs font-mono text-slate-dim tracking-wider uppercase">
                      {activeLang === 'en' ? 'Core Resume Highlights' : 'Öne Çıkan Başlıklar'}
                    </p>
                    {currentCv.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-light/90">
                        <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-navy-800/60">
                  <a
                    href={currentCv.path}
                    download={currentCv.downloadName}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-teal-400 to-cyan-500 text-navy-950 font-mono text-sm font-bold rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all duration-300"
                  >
                    <Download size={17} />
                    {activeLang === 'en' ? 'Download PDF' : 'PDF İndir'}
                  </a>
                  <a
                    href={currentCv.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 glass-card-interactive text-slate-light font-mono text-sm rounded-xl hover:text-accent transition-all duration-300 hover:scale-[1.02]"
                  >
                    <ExternalLink size={16} className="text-accent" />
                    {activeLang === 'en' ? 'Open in New Tab' : 'Yeni Sekmede Aç'}
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Embedded PDF Viewer Preview */}
              <div className="md:w-1/2 min-h-[360px] md:min-h-[460px] rounded-2xl overflow-hidden border border-navy-700/60 bg-navy-950/60 relative flex flex-col">
                <div className="px-4 py-2.5 bg-navy-900/90 border-b border-navy-800 flex items-center justify-between text-xs font-mono text-slate-mid">
                  <span className="flex items-center gap-2">
                    <Eye size={13} className="text-cyan-400" />
                    {activeLang === 'en' ? 'Live PDF Document Preview' : 'Canlı Belge Önizleme'}
                  </span>
                  <span className="text-[11px] text-slate-dim">1 Page • PDF</span>
                </div>
                <div className="flex-1 relative w-full h-full bg-slate-900">
                  <iframe
                    key={currentCv.path}
                    src={`${currentCv.path}#toolbar=0&navpanes=0`}
                    title="Resume Preview"
                    className="w-full h-full min-h-[380px] border-0"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
