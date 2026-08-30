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
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionHeader
        number="05"
        title="Skills & Technologies"
        subtitle="A comprehensive overview of programming languages, frameworks, GIS engines, and developer tools."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl mx-auto"
      >
        {skillCategories.map((category) => {
          const Icon = iconMap[category.icon] || Code;
          return (
            <motion.div
              key={category.name}
              variants={cardVariants}
              className="glass-card-interactive rounded-2xl p-6 group text-center flex flex-col items-center"
            >
              <div className="flex flex-col items-center gap-2 mb-5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent border border-accent/20 group-hover:bg-accent/20 transition-all duration-300">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base tracking-tight">{category.name}</h3>
                  <span className="text-slate-dim font-mono text-[11px]">
                    {category.skills.length} technologies
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2 mt-auto">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="tech-tag text-[11px]"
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
