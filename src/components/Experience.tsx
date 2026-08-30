import { motion } from 'framer-motion';
import { Briefcase, BookOpen, Users, Calendar, MapPin, Sparkles } from 'lucide-react';
import { SectionWrapper, SectionHeader } from './Section';
import { experiences, type Experience as ExperienceType } from '../data/portfolio';

function getTypeIcon(type: ExperienceType['type']) {
  switch (type) {
    case 'work': return <Briefcase size={14} />;
    case 'volunteer': return <Sparkles size={14} />;
    case 'program': return <Users size={14} />;
  }
}

function getTypeLabel(type: ExperienceType['type']) {
  switch (type) {
    case 'work': return 'Internship / Work';
    case 'volunteer': return 'Research & Volunteer';
    case 'program': return 'Fellowship / Program';
  }
}

function TimelineItem({ exp, index }: { exp: ExperienceType; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pb-10 last:pb-2 group w-full"
    >
      {/* Card Body */}
      <div className="glass-card-interactive rounded-3xl p-6 sm:p-8 border border-navy-700/60 shadow-xl flex flex-col items-center text-center">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent font-mono text-xs">
            {getTypeIcon(exp.type)}
            <span>{getTypeLabel(exp.type)}</span>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-cyan-300 text-xs bg-navy-900/90 px-3 py-1 rounded-full border border-cyan-500/25">
            <Calendar size={12} className="text-accent" />
            {exp.period}
          </span>
        </div>

        {/* Company & Role */}
        <h3 className="text-2xl font-bold text-white tracking-tight">{exp.company}</h3>
        <p className="text-accent font-medium text-sm sm:text-base mt-0.5 mb-2">{exp.role}</p>

        <span className="inline-flex items-center gap-1 text-slate-dim text-xs mb-6">
          <MapPin size={11} />
          {exp.location}
        </span>

        {/* Bullet Highlights */}
        <ul className="space-y-2.5 mb-6 max-w-xl mx-auto text-left">
          {exp.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-3 text-slate-mid text-sm leading-relaxed">
              <span className="text-accent mt-1 shrink-0 text-xs">▹</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {/* Technologies Footnote */}
        <div className="flex flex-wrap justify-center gap-2 pt-4 border-t border-navy-700/40 w-full">
          {exp.technologies.map((tech) => (
            <span key={tech} className="tech-tag text-[11px] px-2.5 py-1">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const workExperiences = experiences.filter((e) => e.type === 'work' || e.type === 'program');
  const volunteerExperiences = experiences.filter((e) => e.type === 'volunteer');

  return (
    <SectionWrapper id="experience">
      <SectionHeader
        number="03"
        title="Experience"
        subtitle="My professional journey across software engineering, business analysis, and AI research."
      />

      <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
        {/* Main Work Cards */}
        <div className="w-full space-y-8">
          {workExperiences.map((exp, index) => (
            <TimelineItem key={exp.id} exp={exp} index={index} />
          ))}
        </div>

        {/* AI & Research Volunteer Segment */}
        {volunteerExperiences.length > 0 && (
          <div className="mt-16 w-full flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center mb-8"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-400 font-mono text-xs mb-2">
                <BookOpen size={13} />
                <span>R&D & COMMUNITY</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-light">AI & Research Contributions</h3>
              <div className="h-0.5 w-16 mx-auto mt-2 bg-purple-500/40 rounded-full" />
            </motion.div>

            <div className="w-full space-y-8">
              {volunteerExperiences.map((exp, index) => (
                <TimelineItem key={exp.id} exp={exp} index={index + workExperiences.length} />
              ))}
            </div>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
