import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

export const containerClass = 'w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col items-center';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center mb-12 sm:mb-16 w-full">
      {/* Badge with number */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent font-mono text-xs mb-4 shadow-sm shadow-accent/10"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        <span>SECTION {number}</span>
      </motion.div>

      {/* Main Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative flex flex-col items-center"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-slate-light via-white to-slate-mid bg-clip-text text-transparent text-center">
          {title}
        </h2>
        <div className="h-0.5 w-24 mx-auto mt-4 bg-gradient-to-r from-transparent via-accent/60 to-transparent rounded-full" />
      </motion.div>

      {/* Optional Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-slate-mid text-sm sm:text-base max-w-xl mx-auto mt-3.5 leading-relaxed text-center"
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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`py-20 md:py-28 relative z-10 w-full flex flex-col items-center justify-center ${className}`}
    >
      <div className={containerClass}>
        {children}
      </div>
    </motion.section>
  );
}

export function SectionDivider() {
  return (
    <div className="relative z-10 py-6 w-full flex justify-center">
      <div className="section-divider w-full" />
    </div>
  );
}
