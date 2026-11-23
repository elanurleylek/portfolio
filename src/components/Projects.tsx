import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  X,
  ChevronRight,
  ChevronLeft,
  Image as ImageIcon,
  ArrowUpRight,
  Layers,
  Sparkles,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { SectionWrapper, SectionHeader } from './Section';
import { projects, type Project, getAssetFallbacks } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

/* ========================================
   ROBUST IMAGE COMPONENT WITH FALLBACKS
   ======================================== */

function ProjectImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  aspectClassName = 'aspect-[16/9]',
  fallbackTitle,
  category,
}: {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
  category?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [fallbackIndex, setFallbackIndex] = useState(0);

  const fallbacks = getAssetFallbacks(src);
  const currentSrc = fallbacks[fallbackIndex] || fallbacks[0] || src;

  // Reset states when src changes
  useEffect(() => {
    setLoaded(false);
    setError(false);
    setFallbackIndex(0);
  }, [src]);

  const handleError = () => {
    if (fallbackIndex + 1 < fallbacks.length) {
      setFallbackIndex((i) => i + 1);
    } else {
      setError(true);
    }
  };

  return (
    <div className={`relative w-full ${aspectClassName} bg-navy-950 overflow-hidden flex items-center justify-center`}>
      {/* Skeleton Shimmer */}
      {!loaded && !error && (
        <div className="absolute inset-0 bg-navy-900/90 animate-pulse flex items-center justify-center z-0">
          <div className="w-8 h-8 rounded-full border-2 border-accent/20 border-t-accent animate-spin" />
        </div>
      )}

      {!error ? (
        <img
          key={currentSrc}
          src={currentSrc}
          alt={alt}
          className={`${className} transition-all duration-700 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={handleError}
        />
      ) : (
        <div className="flex flex-col items-center justify-center p-6 text-center text-slate-dim bg-gradient-to-br from-navy-900 to-navy-950 w-full h-full border border-navy-800">
          <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent mb-2">
            <ImageIcon size={22} />
          </div>
          <span className="text-xs font-mono font-medium text-slate-light">
            {fallbackTitle || alt}
          </span>
          {category && (
            <span className="text-[10px] font-mono text-accent mt-0.5">{category}</span>
          )}
        </div>
      )}
    </div>
  );
}

/* ========================================
   FEATURED PROJECT CARD
   ======================================== */

function FeaturedProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const { language } = useLanguage();

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="glass-card rounded-3xl p-6 sm:p-8 md:p-9 border border-navy-800 hover:border-accent/40 transition-all duration-500 flex flex-col items-center text-center w-full max-w-3xl mx-auto shadow-2xl group/card relative"
    >
      {/* Category Tag */}
      <div className="flex items-center gap-2 mb-2.5">
        <span className="px-3 py-1 rounded-full text-xs font-mono text-accent bg-accent/10 border border-accent/25 flex items-center gap-1.5">
          <Sparkles size={11} />
          {project.category[language]}
        </span>
      </div>

      {/* Project Title */}
      <h3
        className="text-2xl sm:text-3xl font-bold text-white cursor-pointer hover:text-accent transition-colors tracking-tight"
        onClick={onOpen}
      >
        {project.title}
      </h3>

      {/* Subtitle */}
      <p className="text-cyan-400/90 font-mono text-xs sm:text-sm mt-1 mb-5 max-w-xl">
        {project.subtitle[language]}
      </p>

      {/* Image Preview Container with Zoom and Hover Overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative w-full aspect-[16/9] max-h-[380px] rounded-2xl overflow-hidden cursor-pointer group border border-navy-800 hover:border-accent/50 mb-6 bg-navy-950 flex items-center justify-center shadow-2xl"
        onClick={onOpen}
      >
        <ProjectImage
          src={project.image}
          alt={project.title}
          fallbackTitle={project.title}
          category={project.category[language]}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent group-hover:opacity-40 transition-opacity duration-300" />

        {/* Hover Action Badge */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="px-5 py-2.5 bg-navy-950/90 text-accent font-mono text-xs font-semibold rounded-full border border-accent/50 flex items-center gap-2 shadow-2xl backdrop-blur-md transform scale-95 group-hover:scale-100 transition-transform duration-300">
            {language === 'tr' ? 'Detayları İncele' : 'View Full Details'}
            <ArrowUpRight size={14} />
          </span>
        </div>
      </motion.div>

      {/* Description Text */}
      <p className="text-slate-mid text-sm leading-relaxed max-w-2xl mx-auto mb-6">
        {project.description[language]}
      </p>

      {/* Tech Stack Tags */}
      <div className="flex flex-wrap justify-center items-center gap-1.5 mb-6 max-w-xl">
        {project.technologies.map((tech) => (
          <span key={tech} className="tech-tag text-xs">
            {tech}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-navy-850 text-slate-light hover:text-white rounded-xl text-xs font-medium border border-navy-700 hover:border-navy-600 transition-all duration-200"
            aria-label={`${project.title} GitHub`}
          >
            <GithubIcon size={15} />
            <span>{language === 'tr' ? 'Kaynak Kod' : 'Source Code'}</span>
          </a>
        )}
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-teal-400 to-cyan-500 text-navy-950 font-semibold text-xs rounded-xl hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
          aria-label={`View ${project.title} details`}
        >
          <span>{language === 'tr' ? 'Detayları İncele' : 'View Details'}</span>
          <ChevronRight size={14} />
        </button>
      </div>
    </motion.article>
  );
}

/* ========================================
   PROJECT MODAL WITH CAROUSEL & SPECS
   ======================================== */

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { language } = useLanguage();
  const [activeImage, setActiveImage] = useState<string>(project.image);
  const images =
    project.gallery && project.gallery.length > 0
      ? [project.image, ...project.gallery]
      : [project.image];

  const currentIdx = images.indexOf(activeImage);

  const prevImage = () => {
    const newIdx = currentIdx > 0 ? currentIdx - 1 : images.length - 1;
    setActiveImage(images[newIdx]);
  };

  const nextImage = () => {
    const newIdx = currentIdx < images.length - 1 ? currentIdx + 1 : 0;
    setActiveImage(images[newIdx]);
  };

  // Keyboard navigation: Escape to close, arrows for gallery
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (images.length > 1) {
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, currentIdx, images.length]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div className="fixed inset-0 bg-navy-950/85 backdrop-blur-md" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 15, scale: 0.96 }}
        transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
        className="relative z-10 w-full max-w-3xl bg-navy-950 rounded-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col border border-navy-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Image Header */}
        <div className="relative aspect-video w-full overflow-hidden shrink-0 bg-navy-950 border-b border-navy-800">
          <ProjectImage
            src={activeImage}
            alt={project.title}
            fallbackTitle={project.title}
            category={project.category[language]}
            className="w-full h-full object-contain md:object-cover"
          />

          {/* Previous / Next buttons if multiple gallery images */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-navy-950/80 hover:bg-navy-900 text-white border border-navy-700/80 transition-all cursor-pointer shadow-lg"
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-navy-950/80 hover:bg-navy-900 text-white border border-navy-700/80 transition-all cursor-pointer shadow-lg"
                aria-label="Next screenshot"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-xl bg-navy-900/90 text-slate-mid hover:text-white border border-navy-700 transition-colors cursor-pointer shadow-lg"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Gallery Thumbnails */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="flex items-center justify-center gap-2 px-6 py-2.5 bg-navy-900 border-b border-navy-800 overflow-x-auto">
            {images.map((imgSrc, idx) => (
              <button
                key={imgSrc}
                onClick={() => setActiveImage(imgSrc)}
                className={`relative rounded-lg overflow-hidden w-16 h-10 shrink-0 border transition-all cursor-pointer ${
                  activeImage === imgSrc
                    ? 'border-accent ring-2 ring-accent/30 scale-105'
                    : 'border-navy-700 opacity-60 hover:opacity-100'
                }`}
              >
                <ProjectImage
                  src={imgSrc}
                  alt={`Thumbnail ${idx + 1}`}
                  aspectClassName="aspect-auto h-full"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-5 overflow-y-auto text-left flex flex-col">
          <div>
            <span className="text-xs font-mono text-accent block mb-1">
              {project.category[language]}
            </span>
            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            <p className="text-sm text-cyan-400 font-mono mt-0.5">
              {project.subtitle[language]}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-1.5">
              {language === 'tr' ? 'Genel Bakış' : 'Overview'}
            </h4>
            <p className="text-slate-mid text-sm leading-relaxed">
              {project.description[language]}
            </p>
          </div>

          <div className="space-y-2 bg-navy-900/80 p-4 rounded-xl border border-navy-800">
            <p className="text-slate-mid text-sm leading-relaxed">
              <strong className="text-white font-medium">
                {language === 'tr' ? 'Problem: ' : 'Problem: '}
              </strong>
              {project.problem[language]}
            </p>
            <p className="text-slate-mid text-sm leading-relaxed">
              <strong className="text-white font-medium">
                {language === 'tr' ? 'Çözüm: ' : 'Solution: '}
              </strong>
              {project.solution[language]}
            </p>
          </div>

          {project.architecture && (
            <div>
              <h4 className="text-sm font-semibold text-white mb-1.5">
                {language === 'tr' ? 'Mimari Yapı' : 'Architecture'}
              </h4>
              <p className="text-slate-mid text-sm leading-relaxed">
                {project.architecture[language]}
              </p>
            </div>
          )}

          <div>
            <h4 className="text-sm font-semibold text-white mb-2">
              {language === 'tr' ? 'Temel Yetenekler' : 'Key Capabilities'}
            </h4>
            <ul className="space-y-1.5">
              {project.keyFeatures[language].map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-slate-mid text-xs sm:text-sm">
                  <span className="text-accent shrink-0 mt-0.5">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-2">
              {language === 'tr' ? 'Kullanılan Teknolojiler' : 'Technologies Used'}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag text-xs">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-navy-800">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-navy-850 border border-navy-700 text-slate-light hover:text-white font-mono text-xs rounded-xl transition-colors"
              >
                <GithubIcon size={15} />{' '}
                {language === 'tr' ? "GitHub'da İncele" : 'View on GitHub'}
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-400 to-cyan-500 text-navy-950 font-semibold text-xs rounded-xl hover:shadow-md hover:scale-[1.02] transition-all"
              >
                <ExternalLink size={15} />{' '}
                {language === 'tr' ? 'Canlı Demo' : 'Live Demo'}
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ========================================
   MAIN PROJECTS SECTION WITH CATEGORY FILTER
   ======================================== */

type CategoryFilter = 'all' | 'gis' | 'mobile' | 'fullstack';

export default function Projects() {
  const { language } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const filterCategory = (p: Project, filter: CategoryFilter): boolean => {
    if (filter === 'all') return true;
    const catEn = p.category.en.toLowerCase();
    const catTr = p.category.tr.toLowerCase();

    if (filter === 'gis') {
      return catEn.includes('gis') || catEn.includes('geospatial') || catTr.includes('cbs') || catTr.includes('konumsal');
    }
    if (filter === 'mobile') {
      return catEn.includes('mobile') || catEn.includes('ai') || catTr.includes('mobil') || catTr.includes('yapay');
    }
    if (filter === 'fullstack') {
      return catEn.includes('stack') || catEn.includes('web') || catTr.includes('stack') || catTr.includes('kurumsal');
    }
    return true;
  };

  const filteredProjects = projects.filter((p) => filterCategory(p, activeFilter));
  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const otherProjects = filteredProjects.filter((p) => !p.featured);

  const filterButtons: { key: CategoryFilter; label: { en: string; tr: string }; count: number }[] = [
    {
      key: 'all',
      label: { en: 'All Projects', tr: 'Tüm Projeler' },
      count: projects.length,
    },
    {
      key: 'gis',
      label: { en: 'Geospatial (GIS)', tr: 'Konumsal Bilişim (CBS/GIS)' },
      count: projects.filter((p) => filterCategory(p, 'gis')).length,
    },
    {
      key: 'mobile',
      label: { en: 'Mobile & AI', tr: 'Mobil & Yapay Zeka' },
      count: projects.filter((p) => filterCategory(p, 'mobile')).length,
    },
    {
      key: 'fullstack',
      label: { en: 'Full-Stack Web', tr: 'Full-Stack Web' },
      count: projects.filter((p) => filterCategory(p, 'fullstack')).length,
    },
  ];

  return (
    <SectionWrapper id="projects">
      <SectionHeader
        title={language === 'tr' ? 'Projeler' : 'Featured Projects'}
        subtitle={
          language === 'tr'
            ? 'Konumsal Bilişim (GIS), Mobil Uygulamalar ve Full-Stack mühendislik çalışmaları.'
            : 'Engineering projects in GIS, Mobile Applications, and Full-Stack development.'
        }
      />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-3xl mx-auto">
        {filterButtons.map((btn) => {
          const isActive = activeFilter === btn.key;
          return (
            <button
              key={btn.key}
              onClick={() => setActiveFilter(btn.key)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                isActive
                  ? 'bg-accent text-navy-950 font-bold shadow-lg shadow-accent/20 scale-105'
                  : 'bg-navy-900/80 text-slate-mid hover:text-white border border-navy-800 hover:border-navy-700'
              }`}
            >
              <span>{btn.label[language]}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                  isActive ? 'bg-navy-950/20 text-navy-950 font-extrabold' : 'bg-navy-850 text-slate-dim'
                }`}
              >
                {btn.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Featured Projects Cards */}
      <div className="space-y-10 w-full flex flex-col items-center">
        {featuredProjects.map((project, index) => (
          <FeaturedProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpen={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {/* Other Projects Section with Thumbnail Previews */}
      {otherProjects.length > 0 && (
        <div className="mt-16 w-full max-w-3xl">
          <div className="flex items-center gap-2.5 mb-6 border-b border-navy-800 pb-2">
            <Layers size={18} className="text-accent" />
            <h3 className="text-lg font-bold text-slate-light">
              {language === 'tr' ? 'Diğer Çalışmalar' : 'Other Notable Works'}
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-4 w-full">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-card-interactive rounded-2xl overflow-hidden cursor-pointer flex flex-col text-left group border border-navy-800 hover:border-accent/40"
                onClick={() => setSelectedProject(project)}
              >
                {/* Thumbnail Preview */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-950 border-b border-navy-800">
                  <ProjectImage
                    src={project.image}
                    alt={project.title}
                    fallbackTitle={project.title}
                    category={project.category[language]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2.5 right-2.5">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-navy-950/80 backdrop-blur-sm text-slate-dim hover:text-white border border-navy-700 transition-colors inline-block"
                        onClick={(e) => e.stopPropagation()}
                        aria-label="GitHub"
                      >
                        <GithubIcon size={14} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] font-mono text-accent mb-1">
                    {project.category[language]}
                  </span>
                  <h4 className="text-base font-bold text-white mb-1.5 group-hover:text-accent transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-slate-mid text-xs leading-relaxed mb-4 flex-1 line-clamp-3">
                    {project.description[language]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-navy-800/80">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="tech-tag text-[10px] py-0.5 px-2">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="tech-tag text-[10px] py-0.5 px-1.5 text-accent">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
