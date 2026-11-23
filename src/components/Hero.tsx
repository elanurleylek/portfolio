import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileText, FolderOpen, Code2, MapPin, Smartphone, Workflow } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import CvModal from './CvModal';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const domains = [
  { name: { en: 'Full-Stack Development', tr: 'Full-Stack Web Geliştirme' }, icon: Code2 },
  { name: { en: 'Geospatial (GIS) Systems', tr: 'Konumsal Bilişim (CBS/GIS)' }, icon: MapPin },
  { name: { en: 'Mobile Applications', tr: 'Mobil Uygulama Geliştirme' }, icon: Smartphone },
  { name: { en: 'Business Analysis & QA', tr: 'İş Analizi & QA Test' }, icon: Workflow },
];

export default function Hero() {
  const [isCvOpen, setIsCvOpen] = useState(false);
  const { language } = useLanguage();

  return (
    <>
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
      <section
        id="home"
        className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden z-10"
        aria-label="Hero section"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center flex flex-col items-center"
        >
          {/* Live Availability Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900/90 border border-emerald-500/30 text-emerald-400 font-mono text-xs mb-4 shadow-lg shadow-emerald-500/5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>
              {language === 'tr'
                ? 'Yazılım Pozisyonları İçin Müsait'
                : 'Available for Software Roles & Projects'}
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            variants={itemVariants}
            className="text-accent font-mono text-sm md:text-base tracking-wide mb-2"
          >
            {language === 'tr' ? 'Merhaba, ben' : "Hi, I'm"}
          </motion.p>

          {/* Name with subtle gradient */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text"
          >
            Ela Nur Leylek
          </motion.h1>

          {/* Title */}
          <motion.div variants={itemVariants} className="mt-2 sm:mt-3">
            <h2 className="text-xl sm:text-3xl md:text-4xl font-semibold bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              {language === 'tr' ? 'Yazılım Mühendisi' : 'Software Engineer'}
            </h2>
          </motion.div>

          {/* Narrative */}
          <motion.p
            variants={itemVariants}
            className="text-slate-mid text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-5 leading-relaxed text-center"
          >
            {language === 'tr'
              ? 'Fırat Üniversitesi Yazılım Mühendisliği mezunuyum. Spring Boot, .NET ve React ile full-stack web uygulamaları, PostGIS ve GeoServer ile konumsal bilişim (GIS) sistemleri ve Flutter ile mobil projeler geliştiriyorum.'
              : 'Software Engineering graduate from Fırat University. Building full-stack web applications with Spring Boot, .NET, and React, geospatial (GIS) solutions with PostGIS and GeoServer, and mobile applications with Flutter.'}
          </motion.p>

          {/* Domain Badges with interactive hover animation */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center items-center gap-2 mt-7 max-w-2xl"
          >
            {domains.map(({ name, icon: Icon }) => (
              <span
                key={name.en}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-light bg-navy-900 border border-navy-700/80 hover:border-accent/40 hover:text-accent hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
              >
                <Icon size={14} className="text-accent" />
                {name[language]}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3.5 mt-9"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-400 to-cyan-500 text-navy-950 font-semibold text-sm rounded-xl hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
              aria-label="View projects"
            >
              <FolderOpen size={16} />
              {language === 'tr' ? 'Projeleri İncele' : 'View Projects'}
            </a>
            <button
              onClick={() => setIsCvOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 glass-card-interactive text-white font-medium text-sm rounded-xl hover:text-accent hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
              aria-label="View and Download CV"
            >
              <FileText size={16} className="text-accent" />
              <span>{language === 'tr' ? 'Özgeçmiş (CV)' : 'Curriculum Vitae'}</span>
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-3 mt-7"
          >
            <a
              href="https://github.com/elanurleylek"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass-card-interactive text-slate-mid hover:text-white transition-all duration-200"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/elanurleylek"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass-card-interactive text-slate-mid hover:text-white transition-all duration-200"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1 text-slate-dim"
          >
            <ArrowDown size={14} className="text-slate-dim" />
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
