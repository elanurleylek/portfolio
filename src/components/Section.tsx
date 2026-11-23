import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

export const containerClass = 'w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col items-center';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center mb-10 sm:mb-14 w-full">
      {/* Main Title */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="relative flex flex-col items-center"
      >
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-center">
          {title}
        </h2>
        <div className="h-1 w-12 mx-auto mt-3 bg-accent rounded-full" />
      </motion.div>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-slate-mid text-sm sm:text-base max-w-xl mx-auto mt-3 leading-relaxed text-center"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function SectionWrapper({ id, children, className = '' }: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`py-16 md:py-24 relative z-10 w-full flex flex-col items-center justify-center scroll-mt-20 md:scroll-mt-24 ${className}`}
    >
      <div className={containerClass}>
        {children}
      </div>
    </motion.section>
  );
}

export function SectionDivider() {
  return (
    <div className="relative z-10 py-4 w-full flex justify-center">
      <div className="w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-navy-700/60 to-transparent" />
    </div>
  );
}
