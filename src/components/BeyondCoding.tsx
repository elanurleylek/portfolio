import { motion } from 'framer-motion';
import {
  ClipboardList,
  GitBranch,
  Workflow,
  Repeat,
  KanbanSquare,
  TestTube,
  CheckCircle,
  Lightbulb,
} from 'lucide-react';
import { SectionWrapper, SectionHeader } from './Section';

const businessSkillsData = [
  { name: 'Requirement Analysis', icon: ClipboardList, description: 'Eliciting, structuring, and documenting business and functional specifications' },
  { name: 'Business Process Analysis', icon: GitBranch, description: 'Mapping complex workflows and pinpointing architectural optimization opportunities' },
  { name: 'BPMN 2.0 Modeling', icon: Workflow, description: 'Visualizing enterprise business processes using standard notation' },
  { name: 'SDLC Mastery', icon: Repeat, description: 'End-to-end understanding of software engineering lifecycles and delivery stages' },
  { name: 'Agile & Scrum', icon: KanbanSquare, description: 'Sprint planning, daily standups, backlog refinement, and iterative delivery' },
  { name: 'API & Service Testing', icon: TestTube, description: 'RESTful endpoint validation and contract testing with Swagger' },
  { name: 'Functional QA & Testing', icon: CheckCircle, description: 'Rigorous test case execution, issue tracking, and quality assurance' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function BeyondCoding() {
  return (
    <SectionWrapper id="beyond-coding">
      <SectionHeader
        number="04"
        title="Beyond Coding"
        subtitle="Bridging the gap between software development and deep business analysis."
      />

      <div className="max-w-4xl mx-auto flex flex-col items-center w-full">
        {/* Centered Message Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-8 md:p-10 mb-12 border border-navy-700/60 text-center max-w-3xl w-full relative overflow-hidden flex flex-col items-center shadow-2xl"
        >
          {/* Ambient Glow */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-accent/15 rounded-full blur-3xl pointer-events-none" />

          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-accent/10 text-accent mb-4 border border-accent/20">
            <Lightbulb size={24} />
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 text-center">
            I don't just write code —{' '}
            <span className="bg-gradient-to-r from-teal-300 via-cyan-400 to-accent bg-clip-text text-transparent">
              I analyze the core business problem.
            </span>
          </h3>

          <p className="text-slate-mid text-sm sm:text-base leading-relaxed max-w-xl mx-auto text-center">
            Grounded by enterprise internship experience at Halkbank, I combine structured requirement elicitation, process modeling, and API validation with modern software engineering.
          </p>
        </motion.div>

        {/* Skills Grid - Centered Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full"
        >
          {businessSkillsData.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                className="glass-card-interactive rounded-2xl p-6 group text-center flex flex-col items-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent mb-4 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300 border border-accent/20">
                  <Icon size={20} />
                </div>
                <h4 className="text-white font-bold text-base mb-2 group-hover:text-accent transition-colors text-center">
                  {skill.name}
                </h4>
                <p className="text-slate-mid text-xs sm:text-sm leading-relaxed text-center">
                  {skill.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
