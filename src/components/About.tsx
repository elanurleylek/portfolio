import { motion } from 'framer-motion';
import { MapPin, Briefcase, GraduationCap, Code2, Globe2, Sparkles } from 'lucide-react';
import { SectionWrapper, SectionHeader } from './Section';

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeader
        number="01"
        title="About Me"
        subtitle="Bridging software engineering, geospatial analytics, and intuitive user experiences."
      />

      <div className="flex flex-col items-center text-center gap-10 max-w-4xl mx-auto w-full">
        {/* Profile Photo with Cosmic Halo & Floating Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center relative"
        >
          <div className="relative group w-64 sm:w-72">
            {/* Outer Cosmic Halo */}
            <div className="absolute -inset-2.5 rounded-3xl bg-gradient-to-tr from-cyan-500/30 via-accent/20 to-purple-600/30 blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-700 animate-pulse" />

            {/* Photo Container */}
            <div className="relative rounded-2xl overflow-hidden glass-card border border-accent/20 shadow-2xl">
              <img
                src="/images/profile.png"
                alt="Ela Nur Leylek — Software Engineer"
                className="w-full aspect-[4/5] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />

              {/* Overlay Name Tag */}
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <p className="text-white font-bold text-base">Ela Nur Leylek</p>
                <p className="text-accent font-mono text-xs">Software Engineer</p>
              </div>
            </div>

            {/* Floating Mini Badge Left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden sm:flex absolute -left-8 top-8 glass-pill px-3.5 py-1.5 rounded-full items-center gap-1.5 text-[11px] font-mono text-cyan-300 shadow-xl border border-cyan-500/30"
            >
              <Globe2 size={13} className="text-accent" />
              <span>GIS & Full-Stack</span>
            </motion.div>

            {/* Floating Mini Badge Right */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="hidden sm:flex absolute -right-8 bottom-14 glass-pill px-3.5 py-1.5 rounded-full items-center gap-1.5 text-[11px] font-mono text-purple-300 shadow-xl border border-purple-500/30"
            >
              <Sparkles size={13} className="text-purple-400" />
              <span>AI & Mobile</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Centered Narrative Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-3xl p-6 sm:p-10 border border-navy-700/50 space-y-5 text-center max-w-3xl w-full"
        >
          <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-1">
            <Code2 size={14} />
            <span>WHO I AM</span>
          </div>

          <p className="text-slate-light text-base sm:text-lg leading-relaxed">
            I am a Software Engineering graduate from <span className="text-accent font-semibold">Fırat University</span> with hands-on experience in full-stack architecture, cross-platform mobile engineering, geospatial technologies (GIS), and business analysis.
          </p>

          <p className="text-slate-mid text-sm sm:text-base leading-relaxed">
            My technical background centers on building resilient backends with <span className="text-slate-light font-medium">Spring Boot & .NET</span>, modern dynamic frontends with <span className="text-slate-light font-medium">React & Flutter</span>, and specialized spatial systems utilizing <span className="text-cyan-300 font-mono text-xs">PostGIS</span>, <span className="text-cyan-300 font-mono text-xs">GeoServer</span>, and <span className="text-cyan-300 font-mono text-xs">OpenLayers</span>.
          </p>

          <p className="text-slate-mid text-sm sm:text-base leading-relaxed">
            During my internship at <span className="text-slate-light font-medium">Halkbank</span>, I cultivated strong analytical habits in requirement elicitation, BPMN 2.0 process modeling, and API validation. I believe that engineering excellence stems from genuinely understanding the core human and business problems before writing a single line of code.
          </p>
        </motion.div>

        {/* Symmetrical 3 Stat Cards */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full max-w-3xl"
        >
          <div className="glass-card-interactive rounded-2xl p-6 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-3.5 shadow-md shadow-accent/5">
              <GraduationCap size={22} />
            </div>
            <h4 className="text-slate-light font-bold text-base">Education</h4>
            <p className="text-accent font-mono text-xs mt-1">Fırat University</p>
            <p className="text-slate-dim text-xs mt-0.5">Software Engineering (2022–2026)</p>
          </div>

          <div className="glass-card-interactive rounded-2xl p-6 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-3.5 shadow-md shadow-purple-500/5">
              <Briefcase size={22} />
            </div>
            <h4 className="text-slate-light font-bold text-base">Focus Areas</h4>
            <p className="text-purple-300 font-mono text-xs mt-1">Full-Stack · Mobile · GIS</p>
            <p className="text-slate-dim text-xs mt-0.5">AI Models & Spatial Data</p>
          </div>

          <div className="glass-card-interactive rounded-2xl p-6 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3.5 shadow-md shadow-emerald-500/5">
              <MapPin size={22} />
            </div>
            <h4 className="text-slate-light font-bold text-base">Location & Status</h4>
            <p className="text-emerald-400 font-mono text-xs mt-1">Turkey</p>
            <p className="text-slate-dim text-xs mt-0.5">Open for Remote & Onsite Roles</p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
