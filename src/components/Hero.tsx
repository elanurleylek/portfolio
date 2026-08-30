import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileText, FolderOpen, Sparkles, Code2, MapPin, Layers } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import CvModal from './CvModal';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const domains = [
  { name: 'Full-Stack Development', icon: Code2 },
  { name: 'Mobile Development', icon: Layers },
  { name: 'Geospatial / GIS', icon: MapPin },
  { name: 'AI / Computer Vision', icon: Sparkles },
];

export default function Hero() {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <>
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden z-10"
        aria-label="Hero section"
      >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center flex flex-col items-center"
      >
        {/* Availability Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-mono text-xs mb-6 shadow-lg shadow-emerald-500/5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Available for New Opportunities</span>
        </motion.div>

        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className="text-accent font-mono text-sm md:text-base tracking-wide mb-3"
        >
          Hello, world! I'm
        </motion.p>

        {/* Name with Fantastic Shimmer Gradient */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.08] text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 drop-shadow-2xl"
        >
          Ela Nur Leylek
        </motion.h1>

        {/* Sub-headline */}
        <motion.div variants={itemVariants} className="mt-3 md:mt-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
            Software Engineer
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-slate-mid text-base sm:text-lg max-w-xl mx-auto mt-6 leading-relaxed text-center"
        >
          Crafting modern full-stack web applications, cross-platform mobile solutions, 
          and high-performance geospatial platforms with robust engineering.
        </motion.p>

        {/* Domain Interactive Badges */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center items-center gap-2.5 mt-8 max-w-2xl"
        >
          {domains.map(({ name, icon: Icon }) => (
            <span
              key={name}
              className="glass-pill px-3.5 py-1.5 rounded-full text-xs font-mono text-cyan-300 flex items-center gap-2 border border-cyan-500/20 hover:border-accent/40 hover:bg-accent/10 transition-all duration-300 hover:scale-105"
            >
              <Icon size={13} className="text-accent" />
              {name}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4 mt-10"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-teal-400 to-cyan-500 text-navy-950 font-mono text-sm font-semibold rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all duration-300"
            aria-label="View projects"
          >
            <FolderOpen size={16} className="transition-transform group-hover:scale-110" />
            View Projects
          </a>
          <button
            onClick={() => setIsCvOpen(true)}
            className="group inline-flex items-center gap-2.5 px-8 py-3.5 glass-card-interactive text-slate-light font-mono text-sm rounded-xl hover:text-accent transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            aria-label="View and Download CV"
          >
            <FileText size={16} className="text-accent transition-transform group-hover:scale-110" />
            <span>Curriculum Vitae</span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-accent/15 text-accent border border-accent/20">
              TR / EN
            </span>
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-3.5 mt-8"
        >
          <a
            href="https://github.com/elanurleylek"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl glass-card text-slate-mid hover:text-accent hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/elanurleylek"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl glass-card text-slate-mid hover:text-accent hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={19} />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5 text-slate-dim"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase text-slate-dim">Scroll</span>
          <ArrowDown size={14} className="text-accent" />
        </motion.div>
      </motion.div>
    </section>
    </>
  );
}
