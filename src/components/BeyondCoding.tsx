import { motion } from 'framer-motion';
import {
  ClipboardList,
  GitBranch,
  Workflow,
  Repeat,
  KanbanSquare,
  TestTube,
  CheckCircle,
} from 'lucide-react';
import { SectionWrapper, SectionHeader } from './Section';
import { businessSkillsData } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'clipboard-list': ClipboardList,
  'git-branch': GitBranch,
  'workflow': Workflow,
  'repeat': Repeat,
  'kanban': KanbanSquare,
  'test-tube': TestTube,
  'check-circle': CheckCircle,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function BeyondCoding() {
  const { language } = useLanguage();

  return (
    <SectionWrapper id="beyond-coding">
      <SectionHeader
        title={language === 'tr' ? 'İş Analizi & Süreç Yönetimi' : 'Business Analysis & Process Management'}
        subtitle={
          language === 'tr'
            ? 'Yazılım geliştirme süreçlerini kurumsal iş analizi, BPMN 2.0 modelleme ve kalite testleriyle birleştiriyorum.'
            : 'Combining software engineering with requirement analysis, BPMN 2.0 process modeling, and quality assurance.'
        }
      />

      <div className="max-w-4xl mx-auto flex flex-col items-center w-full">
        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full"
        >
          {businessSkillsData.map((skill) => {
            const Icon = iconMap[skill.icon] || ClipboardList;
            return (
              <motion.div
                key={skill.name.en}
                variants={itemVariants}
                className="bg-navy-900/60 rounded-xl p-5 border border-navy-800 hover:border-navy-700 transition-colors text-left flex flex-col"
              >
                <div className="w-10 h-10 rounded-lg bg-navy-850 border border-navy-700/80 flex items-center justify-center text-accent mb-3.5">
                  <Icon size={18} />
                </div>
                <h4 className="text-white font-semibold text-sm mb-1.5">
                  {skill.name[language]}
                </h4>
                <p className="text-slate-mid text-xs leading-relaxed">
                  {skill.description[language]}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
