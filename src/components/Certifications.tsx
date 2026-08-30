import { motion } from 'framer-motion';
import { Award, ShieldCheck, Globe, Link, BookOpen, CheckCircle2 } from 'lucide-react';
import { SectionWrapper, SectionHeader } from './Section';
import { certifications } from '../data/portfolio';

const categoryIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Cybersecurity: ShieldCheck,
  'Web & System': Globe,
  Blockchain: Link,
  Professional: BookOpen,
};

const categoryColors: Record<string, string> = {
  Cybersecurity: 'text-red-400 bg-red-500/10 border-red-500/20',
  'Web & System': 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  Blockchain: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  Professional: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Certifications() {
  return (
    <SectionWrapper id="certifications">
      <SectionHeader
        number="06"
        title="Certifications & Learning"
        subtitle="Continuous learning credentials and verified domain competencies."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl mx-auto"
      >
        {certifications.map((cert) => {
          const Icon = categoryIcons[cert.category] || Award;
          const colorClass = categoryColors[cert.category] || 'text-accent bg-accent/10 border-accent/20';

          return (
            <motion.div
              key={cert.name}
              variants={itemVariants}
              className="glass-card-interactive rounded-2xl p-5 group text-center flex flex-col items-center justify-center gap-3"
            >
              <div className={`p-3 rounded-2xl border shrink-0 ${colorClass}`}>
                <Icon size={20} />
              </div>

              <div className="flex flex-col items-center">
                <div className="inline-flex items-center gap-1.5 mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-navy-900 border border-navy-700 text-slate-dim">
                    {cert.category}
                  </span>
                  <CheckCircle2 size={12} className="text-emerald-400" />
                </div>
                <h4 className="text-slate-light text-sm font-semibold group-hover:text-accent transition-colors leading-snug text-center">
                  {cert.name}
                </h4>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}
