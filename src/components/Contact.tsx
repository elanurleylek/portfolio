import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Copy, Check, Send, Sparkles, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { SectionWrapper, SectionHeader } from './Section';
import CvModal from './CvModal';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const email = 'elaleylek44@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SectionWrapper id="contact">
      <SectionHeader
        number="07"
        title="Get In Touch"
        subtitle="Have a project in mind, an opportunity to discuss, or just want to say hi?"
      />

      <div className="max-w-2xl mx-auto text-center">
        {/* Glowing Contact Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-8 sm:p-12 border border-accent/25 shadow-2xl relative overflow-hidden flex flex-col items-center"
        >
          {/* Top Cosmic Glow */}
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent font-mono text-xs mb-6">
            <Sparkles size={13} />
            <span>LET'S CONNECT</span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
            Let's build something{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-accent bg-clip-text text-transparent">
              extraordinary together.
            </span>
          </h3>

          <p className="text-slate-mid text-sm sm:text-base mb-8 leading-relaxed max-w-md mx-auto">
            I am currently open to full-time roles, software projects, and engineering collaborations. Feel free to reach out directly.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 w-full">
            <a
              href={`mailto:${email}`}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-teal-400 to-cyan-500 text-navy-950 font-mono text-sm font-semibold rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all duration-300"
              aria-label="Send direct email"
            >
              <Send size={16} />
              Say Hello
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <button
              onClick={() => setIsCvOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 glass-card-interactive text-slate-light font-mono text-sm rounded-xl hover:text-accent transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              aria-label="View Resume / CV"
            >
              <FileText size={16} className="text-accent" />
              <span>Resume / CV</span>
            </button>

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-6 py-3.5 glass-card-interactive text-slate-light font-mono text-sm rounded-xl hover:text-accent transition-all duration-300 cursor-pointer"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={16} className="text-accent" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Social Links & Direct Email Display */}
          <div className="mt-10 pt-8 border-t border-navy-700/50 w-full flex flex-col items-center gap-4">
            <div className="flex items-center justify-center gap-3">
              <a
                href="https://github.com/elanurleylek"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-card text-slate-mid hover:text-accent hover:border-accent/40 transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/elanurleylek"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-card text-slate-mid hover:text-accent hover:border-accent/40 transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={19} />
              </a>
            </div>

            <p className="font-mono text-cyan-400/90 text-xs tracking-wider">
              {email}
            </p>
          </div>
        </motion.div>
      </div>
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </SectionWrapper>
  );
}
