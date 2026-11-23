import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, FileText, X, Globe, CheckCircle2, Eye } from 'lucide-react';
import { getAssetUrl } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLang?: 'en' | 'tr';
}

export default function CvModal({ isOpen, onClose, initialLang }: CvModalProps) {
  const { language: currentGlobalLang } = useLanguage();
  const [activeLang, setActiveLang] = useState<'en' | 'tr'>(initialLang || currentGlobalLang);

  useEffect(() => {
    if (isOpen) {
      setActiveLang(initialLang || currentGlobalLang);
    }
  }, [isOpen, initialLang, currentGlobalLang]);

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
      path: getAssetUrl('ElaNurLeylek_CV_EN.pdf'),
      downloadName: 'Ela_Nur_Leylek_CV_EN.pdf',
      title: 'English Curriculum Vitae',
      subtitle: 'Software Engineer • Full-Stack • GIS • Mobile',
      badge: 'English Version',
      highlights: [
        'Fırat University — B.S. in Software Engineering (Graduated: June 2026)',
        'Halkbank — Business Analysis / Software Intern (BPMN 2.0, 30+ REST APIs)',
        'Başarsoft — GIS Software Intern (PostGIS, PostgreSQL, OpenLayers)',
        'Kolaysoft — Full-Stack Software Intern (React, Spring Boot)',
        'T3 AI — Volunteer Researcher (Turkish LLM Benchmark & R&D)',
        'Featured: Driver Fatigue Detection (Computer Vision / Flutter) & GEZENTI (GIS / .NET)',
      ],
    },
    tr: {
      path: getAssetUrl('ElaNurLeylek_CV_TR.pdf'),
      downloadName: 'Ela_Nur_Leylek_CV_TR.pdf',
      title: 'Türkçe Özgeçmiş (CV)',
      subtitle: 'Yazılım Mühendisi • Full-Stack • CBS/GIS • Mobil',
      badge: 'Türkçe Versiyon',
      highlights: [
        'Fırat Üniversitesi — Yazılım Mühendisliği Lisans (Mezuniyet: Haziran 2026)',
        'Halkbank — İş Analisti / Yazılım Stajyeri (BPMN 2.0, 30+ REST API Testi)',
        'Başarsoft — CBS Yazılım Stajyeri (50.000+ PostGIS veri yönetimi, OpenLayers)',
        'Kolaysoft — Full-Stack Yazılım Stajyeri (React.js, Spring Boot)',
        'T3 AI — Gönüllü Araştırmacı (10.000+ Komut-Yanıt Türkçe LLM Veri Analizi)',
        'Öne Çıkan: Sürücü Yorgunluk Tespiti (Bilgisayarlı Görü / Flutter) & GEZENTI (CBS / .NET)',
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
            className="fixed inset-0 bg-navy-950/85 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 15 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-navy-950 border border-navy-800 shadow-2xl overflow-hidden z-10 my-auto"
          >
            {/* Header */}
            <div className="relative px-6 py-4 border-b border-navy-800 flex items-center justify-between gap-4 bg-navy-900">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-navy-850 border border-navy-700 flex items-center justify-center text-accent">
                  <FileText size={18} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                    Curriculum Vitae
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-navy-850 text-accent border border-navy-700">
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
                <div className="flex items-center p-1 rounded-lg bg-navy-850 border border-navy-700">
                  <button
                    onClick={() => setActiveLang('en')}
                    className={`px-2.5 py-1 rounded text-xs font-mono font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                      activeLang === 'en'
                        ? 'bg-accent text-navy-950 font-bold'
                        : 'text-slate-mid hover:text-white'
                    }`}
                  >
                    <Globe size={12} />
                    EN
                  </button>
                  <button
                    onClick={() => setActiveLang('tr')}
                    className={`px-2.5 py-1 rounded text-xs font-mono font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                      activeLang === 'tr'
                        ? 'bg-accent text-navy-950 font-bold'
                        : 'text-slate-mid hover:text-white'
                    }`}
                  >
                    <Globe size={12} />
                    TR
                  </button>
                </div>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-mid hover:text-white hover:bg-navy-800 transition-colors cursor-pointer"
                  aria-label="Close CV modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="relative p-6 sm:p-8 overflow-y-auto flex-1 flex flex-col md:flex-row gap-6">
              {/* Left Column */}
              <div className="md:w-1/2 flex flex-col justify-between space-y-5 text-left">
                <div>
                  <span className="text-xs font-mono text-accent block mb-1">
                    {currentCv.badge}
                  </span>
                  <h4 className="text-xl font-bold text-white mb-1">
                    {currentCv.title}
                  </h4>
                  <p className="text-xs text-slate-mid">
                    {currentCv.subtitle}
                  </p>

                  <div className="mt-5 space-y-2">
                    <p className="text-xs font-mono text-slate-dim uppercase tracking-wider">
                      {activeLang === 'en' ? 'Key Highlights' : 'Öne Çıkanlar'}
                    </p>
                    {currentCv.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs sm:text-sm text-slate-mid">
                        <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-4 border-t border-navy-800">
                  <a
                    href={currentCv.path}
                    download={currentCv.downloadName}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-accent text-navy-950 font-medium text-xs rounded-xl shadow-sm hover:bg-accent/90 transition-colors"
                  >
                    <Download size={15} />
                    {activeLang === 'en' ? 'Download PDF' : 'PDF İndir'}
                  </a>
                  <a
                    href={currentCv.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-navy-850 border border-navy-700 text-slate-light font-medium text-xs rounded-xl hover:text-white transition-colors"
                  >
                    <ExternalLink size={14} />
                    {activeLang === 'en' ? 'Open Tab' : 'Sekmede Aç'}
                  </a>
                </div>
              </div>

              {/* Right Column: PDF Preview */}
              <div className="md:w-1/2 min-h-[340px] md:min-h-[420px] rounded-xl overflow-hidden border border-navy-800 bg-navy-900 relative flex flex-col">
                <div className="px-3.5 py-2 bg-navy-900 border-b border-navy-800 flex items-center justify-between text-xs font-mono text-slate-mid">
                  <span className="flex items-center gap-1.5">
                    <Eye size={12} className="text-accent" />
                    {activeLang === 'en' ? 'Preview' : 'Önizleme'}
                  </span>
                  <span className="text-[11px] text-slate-dim">PDF</span>
                </div>
                <div className="flex-1 relative w-full h-full bg-slate-900">
                  <iframe
                    key={currentCv.path}
                    src={`${currentCv.path}#toolbar=0&navpanes=0`}
                    title="Resume Preview"
                    className="w-full h-full min-h-[350px] border-0"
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
