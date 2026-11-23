import { motion } from 'framer-motion';
import { Briefcase, Users, Calendar, MapPin, Code2 } from 'lucide-react';
import { SectionWrapper, SectionHeader } from './Section';
import { experiences, type Experience as ExperienceType } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

function getTypeIcon(type: ExperienceType['type']) {
  switch (type) {
    case 'work': return <Briefcase size={13} />;
    case 'volunteer': return <Code2 size={13} />;
    case 'program': return <Users size={13} />;
  }
}

function TimelineItem({ exp, index }: { exp: ExperienceType; index: number }) {
  const { language } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative w-full"
    >
      <div className="bg-navy-900/60 rounded-2xl p-6 sm:p-8 border border-navy-800 text-left">
        {/* Header Badges & Dates */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-navy-850 border border-navy-700/80 text-accent font-mono text-xs">
            {getTypeIcon(exp.type)}
            <span>{exp.typeLabel[language]}</span>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-slate-dim text-xs">
            <Calendar size={12} className="text-slate-dim" />
            {exp.period[language]}
          </span>
        </div>

        {/* Company & Role */}
        <h3 className="text-xl font-bold text-white">{exp.company}</h3>
        <p className="text-accent font-medium text-sm mt-0.5 mb-1.5">
          {exp.role[language]}
        </p>

        <span className="inline-flex items-center gap-1 text-slate-dim text-xs mb-4">
          <MapPin size={11} />
          {exp.location[language]}
        </span>

        {/* Bullet Highlights */}
        <ul className="space-y-2 mb-5">
          {exp.highlights[language].map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5 text-slate-mid text-xs sm:text-sm leading-relaxed">
              <span className="text-accent mt-1 shrink-0 text-xs">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-navy-800">
          {exp.technologies.map((tech) => (
            <span key={tech} className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-navy-850 text-slate-light border border-navy-700">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { language } = useLanguage();
  const workExperiences = experiences.filter((e) => e.type === 'work' || e.type === 'program');
  const volunteerExperiences = experiences.filter((e) => e.type === 'volunteer');

  return (
    <SectionWrapper id="experience">
      <SectionHeader
        title={language === 'tr' ? 'Deneyim' : 'Experience'}
        subtitle={
          language === 'tr'
            ? 'Yazılım mühendisliği, iş analizi ve açık kaynak araştırmaları.'
            : 'Software engineering, business analysis, and open source research.'
        }
      />

      <div className="w-full max-w-3xl mx-auto space-y-6">
        {workExperiences.map((exp, index) => (
          <TimelineItem key={exp.id} exp={exp} index={index} />
        ))}

        {volunteerExperiences.length > 0 && (
          <div className="pt-6 space-y-6">
            <h3 className="text-lg font-bold text-slate-light border-b border-navy-800 pb-2">
              {language === 'tr' ? 'Araştırma & Açık Kaynak Çalışmaları' : 'Research & Open Source'}
            </h3>
            {volunteerExperiences.map((exp, index) => (
              <TimelineItem key={exp.id} exp={exp} index={index + workExperiences.length} />
            ))}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
