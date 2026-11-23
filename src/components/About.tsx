import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, GraduationCap, Languages, CheckCircle2, Sparkles } from 'lucide-react';
import { SectionWrapper, SectionHeader } from './Section';
import { educationData, spokenLanguages, getAssetFallbacks } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { language } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [fallbackIndex, setFallbackIndex] = useState(0);

  const fallbackUrls = getAssetFallbacks('images/profile.png');
  const currentImgSrc = fallbackUrls[fallbackIndex] || fallbackUrls[0];

  const handleImageError = () => {
    if (fallbackIndex + 1 < fallbackUrls.length) {
      setFallbackIndex((prev) => prev + 1);
    } else {
      setImgError(true);
    }
  };

  return (
    <SectionWrapper id="about">
      <SectionHeader
        title={language === 'tr' ? 'Hakkımda' : 'About Me'}
        subtitle={
          language === 'tr'
            ? 'Yazılım mühendisliği, konumsal bilişim (GIS) ve kurumsal iş analizi deneyimi.'
            : 'Software engineering, geospatial analytics, and enterprise business analysis.'
        }
      />

      <div className="flex flex-col items-center gap-10 max-w-4xl mx-auto w-full">
        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <div className="relative w-60 sm:w-68 group">
            {/* Ambient Glow */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-500/20 via-cyan-500/25 to-blue-500/20 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative rounded-2xl overflow-hidden glass-card border border-navy-700/80 shadow-2xl transition-all duration-500 group-hover:scale-[1.02] group-hover:border-accent/40 bg-navy-900/90">
              {/* Skeleton loading shimmer */}
              {!imgLoaded && !imgError && (
                <div className="absolute inset-0 bg-navy-850 animate-pulse flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border-2 border-accent/30 border-t-accent animate-spin" />
                </div>
              )}

              {!imgError ? (
                <img
                  src={currentImgSrc}
                  alt="Ela Nur Leylek"
                  className={`w-full aspect-[4/5] object-cover object-top transition-all duration-700 group-hover:scale-105 ${
                    imgLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  loading="lazy"
                  onLoad={() => setImgLoaded(true)}
                  onError={handleImageError}
                />
              ) : (
                <div className="w-full aspect-[4/5] flex flex-col items-center justify-center p-6 bg-navy-900 text-accent">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-cyan-500/10 border border-accent/40 flex items-center justify-center text-3xl font-bold mb-3 shadow-lg shadow-accent/10">
                    EL
                  </div>
                  <p className="text-white font-semibold text-base">Ela Nur Leylek</p>
                  <p className="text-slate-mid text-xs mt-1 font-mono">
                    {language === 'tr' ? 'Yazılım Mühendisi' : 'Software Engineer'}
                  </p>
                  <span className="mt-3 px-3 py-1 rounded-full text-[11px] font-mono bg-navy-850 border border-navy-700 text-accent flex items-center gap-1.5">
                    <Sparkles size={11} /> Fırat Uni '26
                  </span>
                </div>
              )}

              {/* Status pill overlay */}
              <div className="absolute bottom-3 left-3 right-3 py-1.5 px-3 rounded-xl bg-navy-950/85 backdrop-blur-md border border-navy-700/80 flex items-center justify-center gap-2 shadow-lg">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[11px] font-mono text-slate-light font-medium truncate">
                  {language === 'tr' ? 'Yeni Fırsatlara Açık' : 'Open for Opportunities'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Narrative Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card rounded-2xl p-6 sm:p-8 border border-navy-800 space-y-4 text-left max-w-3xl w-full"
        >
          <p className="text-slate-light text-base sm:text-lg leading-relaxed">
            {language === 'tr' ? (
              <>
                <strong className="text-white font-semibold">Fırat Üniversitesi Yazılım Mühendisliği</strong> bölümünden Haziran 2026'da mezun oldum. Web, mobil ve konumsal bilişim (CBS/GIS) sistemleri geliştirme üzerine odaklanıyorum.
              </>
            ) : (
              <>
                I graduated in June 2026 with a Bachelor of Science in Software Engineering from <strong className="text-white font-semibold">Fırat University</strong>. My core technical focus centers on web, mobile, and geospatial (GIS) application development.
              </>
            )}
          </p>

          <p className="text-slate-mid text-sm sm:text-base leading-relaxed">
            {language === 'tr' ? (
              <>
                Backend tarafında <span className="text-slate-light font-medium">Spring Boot & .NET</span>, arayüz tarafında <span className="text-slate-light font-medium">React & Flutter</span>, konumsal veritabanı ve harita katmanlarında ise <span className="text-slate-light font-medium">PostGIS, GeoServer ve OpenLayers</span> ile projeler üretiyorum.
              </>
            ) : (
              <>
                On the backend, I work with <span className="text-slate-light font-medium">Spring Boot & .NET</span>; on client interfaces, with <span className="text-slate-light font-medium">React & Flutter</span>; and for spatial layers, with <span className="text-slate-light font-medium">PostGIS, GeoServer, and OpenLayers</span>.
              </>
            )}
          </p>

          <p className="text-slate-mid text-sm sm:text-base leading-relaxed">
            {language === 'tr' ? (
              <>
                <span className="text-slate-light font-medium">Halkbank</span> bünyesindeki uzun dönem stajımda bankacılık iş süreçlerini BPMN 2.0 ile modelleme, Swagger ile REST API test senaryoları koşturma ve kalite güvence (QA) süreçlerinde yer aldım.
              </>
            ) : (
              <>
                During my internship at <span className="text-slate-light font-medium">Halkbank</span>, I gained experience modeling enterprise workflows using BPMN 2.0, testing RESTful APIs with Swagger, and supporting QA testing pipelines.
              </>
            )}
          </p>
        </motion.div>

        {/* Detailed Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="glass-card rounded-2xl p-6 sm:p-8 border border-navy-800 w-full max-w-3xl text-left"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-navy-800">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                <GraduationCap size={22} />
              </div>
              <div>
                <span className="text-xs font-mono text-accent">
                  {language === 'tr' ? 'Eğitim' : 'Education'}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {educationData.university[language]}
                </h3>
                <p className="text-sm text-slate-mid">
                  {educationData.degree[language]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5">
              <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-semibold">
                {educationData.graduationStatus[language]}
              </span>
              <span className="text-xs font-mono text-slate-dim">
                {educationData.location[language]} · {educationData.period[language]}
              </span>
            </div>
          </div>

          <div className="pt-5 space-y-2.5">
            <p className="text-xs font-mono text-slate-dim uppercase tracking-wider">
              {language === 'tr' ? 'Önemli Projeler & Başarılar' : 'Key Projects & Focus'}
            </p>
            <ul className="space-y-2">
              {educationData.highlights[language].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-mid">
                  <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* 3 Summary Cards with interactive hover */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl"
        >
          {/* Spoken Languages Card */}
          <div className="glass-card-interactive rounded-xl p-5 text-center flex flex-col items-center justify-center">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-2.5">
              <Languages size={18} />
            </div>
            <h4 className="text-white font-semibold text-sm">
              {language === 'tr' ? 'Diller' : 'Languages'}
            </h4>
            <div className="mt-1.5 space-y-0.5">
              {spokenLanguages.map((langItem) => (
                <p key={langItem.language.en} className="text-slate-mid font-mono text-xs">
                  {langItem.language[language]} ({langItem.level[language]})
                </p>
              ))}
            </div>
          </div>

          {/* Focus Areas Card */}
          <div className="glass-card-interactive rounded-xl p-5 text-center flex flex-col items-center justify-center">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-2.5">
              <Briefcase size={18} />
            </div>
            <h4 className="text-white font-semibold text-sm">
              {language === 'tr' ? 'Çalışma Alanları' : 'Focus Areas'}
            </h4>
            <p className="text-slate-mid font-mono text-xs mt-1.5">Full-Stack · GIS · Mobil</p>
          </div>

          {/* Location & Status Card */}
          <div className="glass-card-interactive rounded-xl p-5 text-center flex flex-col items-center justify-center">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-2.5">
              <MapPin size={18} />
            </div>
            <h4 className="text-white font-semibold text-sm">
              {language === 'tr' ? 'Konum & Çalışma' : 'Location & Status'}
            </h4>
            <p className="text-slate-mid font-mono text-xs mt-1.5">
              {language === 'tr' ? 'Türkiye · Uzaktan / Hibrit' : 'Turkey · Remote / Hybrid'}
            </p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
