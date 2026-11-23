import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Send, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { SectionWrapper, SectionHeader } from './Section';
import { useLanguage } from '../context/LanguageContext';
import CvModal from './CvModal';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const { language } = useLanguage();
  const email = 'elaleylek44@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SectionWrapper id="contact">
      <SectionHeader
        title={language === 'tr' ? 'İletişim' : 'Contact'}
        subtitle={
          language === 'tr'
            ? 'İş fırsatları, yazılım projeleri veya iş birliği için bana ulaşabilirsiniz.'
            : 'Feel free to reach out for software projects, career opportunities, or collaborations.'
        }
      />

      <div className="max-w-xl mx-auto text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-6 sm:p-10 border border-navy-800 shadow-xl flex flex-col items-center"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
            {language === 'tr' ? 'Benimle İletişime Geçin' : 'Get In Touch'}
          </h3>

          <p className="text-slate-mid text-sm mb-7 leading-relaxed max-w-md">
            {language === 'tr'
              ? 'Yazılım geliştirme pozisyonları ve projeler için e-posta gönderebilir veya özgeçmişimi inceleyebilirsiniz.'
              : 'I am open to software engineering roles and project collaborations. Feel free to drop an email or view my CV.'}
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-teal-400 to-cyan-500 text-navy-950 font-semibold text-sm rounded-xl hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.02] active:scale-95 transition-all"
              aria-label="Send direct email"
            >
              <Send size={15} />
              <span>{language === 'tr' ? 'E-Posta Gönder' : 'Send Email'}</span>
            </a>

            <button
              onClick={() => setIsCvOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 glass-card-interactive text-slate-light font-medium text-sm rounded-xl hover:text-accent hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
              aria-label="View Resume / CV"
            >
              <FileText size={15} className="text-accent" />
              <span>{language === 'tr' ? 'Özgeçmiş (CV)' : 'View Resume'}</span>
            </button>

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-5 py-2.5 glass-card-interactive text-slate-light font-medium text-sm rounded-xl hover:text-accent hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check size={15} className="text-emerald-400" />
                  <span className="text-emerald-400">{language === 'tr' ? 'Kopyalandı' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy size={15} className="text-slate-dim" />
                  <span>{language === 'tr' ? 'Kopyala' : 'Copy'}</span>
                </>
              )}
            </button>
          </div>

          {/* Email and Socials */}
          <div className="mt-8 pt-6 border-t border-navy-800/80 w-full flex flex-col items-center gap-3">
            <p className="font-mono text-slate-light text-xs sm:text-sm">
              {email}
            </p>

            <div className="flex items-center justify-center gap-3 mt-1">
              <a
                href="https://github.com/elanurleylek"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg glass-card-interactive text-slate-dim hover:text-white transition-all"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/elanurleylek"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg glass-card-interactive text-slate-dim hover:text-white transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={17} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </SectionWrapper>
  );
}
