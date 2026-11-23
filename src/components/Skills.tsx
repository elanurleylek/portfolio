import { motion } from 'framer-motion';
import {
  Code,
  Layout,
  Server,
  Database,
  Brain,
  Wrench,
} from 'lucide-react';
import { SectionWrapper, SectionHeader } from './Section';
import { skillCategories } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  code: Code,
  layout: Layout,
  server: Server,
  database: Database,
  brain: Brain,
  wrench: Wrench,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function Skills() {
  const { language } = useLanguage();

  return (
    <SectionWrapper id="skills">
      <SectionHeader
        title={language === 'tr' ? 'Yetenekler & Teknolojiler' : 'Skills & Technologies'}
        subtitle={
          language === 'tr'
            ? 'Kullandığım programlama dilleri, frameworkler, CBS araçları ve veritabanları.'
            : 'Programming languages, frameworks, GIS engines, and developer tools I work with.'
        }
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl mx-auto"
      >
        {skillCategories.map((category) => {
          const Icon = iconMap[category.icon] || Code;
          return (
            <motion.div
              key={category.name.en}
              variants={cardVariants}
              className="bg-navy-900/60 rounded-xl p-5 border border-navy-800 flex flex-col text-left"
            >
              <div className="flex items-center gap-2.5 mb-3.5">
                <div className="w-8 h-8 rounded-lg bg-navy-850 border border-navy-700/80 flex items-center justify-center text-accent">
                  <Icon size={16} />
                </div>
                <h3 className="text-white font-semibold text-sm">
                  {category.name[language]}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-navy-850 text-slate-light border border-navy-700/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}
