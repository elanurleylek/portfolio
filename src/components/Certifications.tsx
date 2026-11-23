import { motion } from 'framer-motion';
import { Award, ShieldCheck, Globe, Link, BookOpen } from 'lucide-react';
import { SectionWrapper, SectionHeader } from './Section';
import { certifications } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

const categoryIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Cybersecurity: ShieldCheck,
  'Web & Systems': Globe,
  Blockchain: Link,
  Professional: BookOpen,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35 },
  },
};

export default function Certifications() {
  const { language } = useLanguage();

  return (
    <SectionWrapper id="certifications">
      <SectionHeader
        title={language === 'tr' ? 'Sertifikalar' : 'Certifications'}
        subtitle={
          language === 'tr'
            ? 'Tamamlanan eğitimler ve doğrulanmış sertifikalar.'
            : 'Completed courses and verified technical credentials.'
        }
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 w-full max-w-4xl mx-auto"
      >
        {certifications.map((cert) => {
          const categoryKey = cert.category.en;
          const Icon = categoryIcons[categoryKey] || Award;

          return (
            <motion.div
              key={cert.name}
              variants={itemVariants}
              className="bg-navy-900/60 rounded-xl p-4 border border-navy-800 flex items-center gap-3 text-left"
            >
              <div className="p-2 rounded-lg bg-navy-850 border border-navy-700/80 text-accent shrink-0">
                <Icon size={16} />
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-mono text-slate-dim block mb-0.5">
                  {cert.category[language]}
                </span>
                <h4 className="text-white text-xs sm:text-sm font-medium leading-snug">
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
