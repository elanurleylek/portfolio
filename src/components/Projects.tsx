import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, ChevronRight, Layers, ArrowUpRight, Code } from 'lucide-react';
import { GithubIcon } from './Icons';
import { SectionWrapper, SectionHeader } from './Section';
import { projects, type Project } from '../data/portfolio';

function FeaturedProjectCard({ project, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 border border-navy-700/60 hover:border-accent/30 transition-all duration-500 flex flex-col items-center text-center w-full max-w-3xl mx-auto shadow-2xl"
    >
      {/* Category Pill */}
      <span className="tech-tag text-xs mb-3 font-mono">
        {project.category}
      </span>

      {/* Project Title */}
      <h3
        className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-light cursor-pointer hover:text-accent transition-colors duration-300 tracking-tight"
        onClick={onOpen}
      >
        {project.title}
      </h3>

      {/* Subtitle */}
      <p className="text-cyan-400 font-mono text-xs sm:text-sm mt-1.5 mb-6 max-w-xl">
        {project.subtitle}
      </p>

      {/* Centered Image Preview Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative w-full aspect-[16/9] max-h-[380px] rounded-2xl overflow-hidden cursor-pointer group shadow-xl border border-navy-700/60 group-hover:border-accent/40 mb-6"
        onClick={onOpen}
      >
        <img
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-navy-950/20 group-hover:bg-transparent transition-all duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />

        {/* Hover Action Badge */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="px-5 py-2.5 glass-pill rounded-full text-accent font-mono text-xs font-medium flex items-center gap-2 shadow-2xl border border-accent/40 scale-95 group-hover:scale-100 transition-transform duration-300">
            Explore Project Details <ArrowUpRight size={14} />
          </span>
        </div>
      </motion.div>

      {/* Centered Description Text */}
      <p className="text-slate-mid text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-6">
        {project.description}
      </p>

      {/* Centered Tech Stack Tags */}
      <div className="flex flex-wrap justify-center items-center gap-2 mb-6 max-w-xl">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="font-mono text-cyan-300/90 text-xs bg-navy-850/80 px-3 py-1 rounded-lg border border-cyan-500/15"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Centered Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 glass-pill text-slate-light hover:text-accent rounded-xl text-xs font-mono transition-colors"
            aria-label={`${project.title} GitHub`}
          >
            <GithubIcon size={16} />
            <span>Source Code</span>
          </a>
        )}
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-accent/10 border border-accent/30 text-accent text-xs font-mono font-medium rounded-xl hover:bg-accent hover:text-navy-950 transition-all duration-300"
          aria-label={`View ${project.title} details`}
        >
          <span>Learn More</span>
          <ChevronRight size={14} />
        </button>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [activeImage, setActiveImage] = useState<string>(project.image);
  const images = project.gallery && project.gallery.length > 0 ? [project.image, ...project.gallery] : [project.image];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div className="fixed inset-0 bg-navy-950/85 backdrop-blur-xl" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-3xl glass-card rounded-3xl overflow-hidden my-auto max-h-[90vh] flex flex-col border border-accent/25 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Image Header */}
        <div className="relative aspect-video w-full overflow-hidden shrink-0 bg-navy-950">
          <img src={activeImage} alt={project.title} className="w-full h-full object-contain md:object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent pointer-events-none" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-navy-950/80 text-slate-light hover:text-accent border border-navy-700/60 transition-colors z-20"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
          <div className="absolute bottom-4 left-6 right-6 text-center z-10">
            <span className="tech-tag mb-1.5 inline-block text-[10px]">{project.category}</span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">{project.title}</h3>
            <p className="text-cyan-300 font-mono text-xs sm:text-sm mt-0.5">{project.subtitle}</p>
          </div>
        </div>

        {/* Gallery Thumbnails (if available) */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="flex items-center justify-center gap-2.5 px-6 py-3 bg-navy-900/90 border-b border-navy-700/50 overflow-x-auto">
            {images.map((imgSrc, idx) => (
              <button
                key={imgSrc}
                onClick={() => setActiveImage(imgSrc)}
                className={`relative rounded-lg overflow-hidden w-16 h-10 shrink-0 border transition-all duration-200 ${
                  activeImage === imgSrc
                    ? 'border-accent ring-2 ring-accent/30 scale-105'
                    : 'border-navy-700/70 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={imgSrc} alt={`Screenshot ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto text-center flex flex-col items-center">
          <ModalSection title="Overview" icon={<Layers size={16} />}>
            <p className="text-slate-mid text-sm leading-relaxed">{project.description}</p>
          </ModalSection>

          <ModalSection title="Problem & Solution" icon={<Code size={16} />}>
            <div className="space-y-2.5 text-center">
              <p className="text-slate-mid text-sm leading-relaxed">
                <strong className="text-slate-light">Problem: </strong>
                {project.problem}
              </p>
              <p className="text-slate-mid text-sm leading-relaxed">
                <strong className="text-slate-light">Solution: </strong>
                {project.solution}
              </p>
            </div>
          </ModalSection>

          {project.architecture && (
            <ModalSection title="Architecture">
              <p className="text-slate-mid text-sm leading-relaxed">{project.architecture}</p>
            </ModalSection>
          )}

          <ModalSection title="Key Capabilities">
            <ul className="space-y-2 max-w-md mx-auto text-left">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-slate-mid text-sm">
                  <ChevronRight size={14} className="text-accent mt-0.5 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </ModalSection>

          <ModalSection title="Technologies Used">
            <div className="flex flex-wrap justify-center gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag text-xs">{tech}</span>
              ))}
            </div>
          </ModalSection>

          <div className="flex flex-wrap justify-center items-center gap-4 pt-4 border-t border-navy-700/60 w-full">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-accent/40 text-accent font-mono text-sm rounded-xl hover:bg-accent/10 transition-all duration-300"
              >
                <GithubIcon size={16} /> View on GitHub
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-400 to-cyan-500 text-navy-950 font-mono text-sm font-semibold rounded-xl hover:opacity-90 transition-all duration-300"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ModalSection({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="w-full flex flex-col items-center">
      <h4 className="flex items-center justify-center gap-2 text-slate-light font-bold text-sm mb-2.5">
        {icon && <span className="text-accent">{icon}</span>}
        <span>{title}</span>
      </h4>
      <div className="w-full">{children}</div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <SectionWrapper id="projects">
      <SectionHeader
        number="02"
        title="Featured Projects"
        subtitle="Selected engineering projects in GIS, Mobile AI, and Enterprise Full-Stack development."
      />

      {/* Featured Projects Centered Cards */}
      <div className="space-y-12 md:space-y-16 w-full flex flex-col items-center">
        {featuredProjects.map((project, index) => (
          <FeaturedProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpen={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {/* Other Projects Centered Section */}
      {otherProjects.length > 0 && (
        <div className="mt-20 w-full flex flex-col items-center">
          <div className="text-center mb-10 flex flex-col items-center">
            <h3 className="text-2xl font-bold text-slate-light">Other Notable Works</h3>
            <div className="h-0.5 w-16 mx-auto mt-2 bg-accent/40 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className="glass-card-interactive rounded-2xl p-6 group cursor-pointer text-center flex flex-col items-center h-full"
                onClick={() => setSelectedProject(project)}
              >
                <div className="flex items-center justify-between w-full mb-4">
                  <span className="tech-tag text-[10px]">{project.category}</span>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-dim hover:text-accent transition-colors p-1"
                      onClick={(e) => e.stopPropagation()}
                      aria-label="GitHub"
                    >
                      <GithubIcon size={17} />
                    </a>
                  )}
                </div>
                <h4 className="text-lg font-bold text-slate-light group-hover:text-accent transition-colors duration-300 mb-2">
                  {project.title}
                </h4>
                <p className="text-slate-mid text-sm leading-relaxed mb-6 flex-1 text-center">
                  {project.description}
                </p>
                <div className="flex flex-wrap justify-center gap-1.5 mt-auto pt-4 border-t border-navy-700/40 w-full">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="font-mono text-cyan-400/80 text-[11px]">
                      #{tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
