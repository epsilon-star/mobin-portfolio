import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Terminal, ChevronDown, Rocket } from 'lucide-react';
import { playHoverSound, playClickSound } from '../utils/audio';
import { DICTIONARY } from '../utils/translations';

interface HeroProps {
  onScrollTo: (elementId: string) => void;
  lang?: 'en' | 'fa';
}

export default function Hero({ onScrollTo, lang = 'en' }: HeroProps) {
  const t = DICTIONARY[lang];

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center items-center px-4 select-none">
      {/* Decorative center grid focus lens */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,15,20,0.8)_85%)] pointer-events-none" />

      <div className="w-full max-w-4xl text-center space-y-6 z-10">
        {/* Top small decorative radar check */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#00E5FF]/30 bg-[#00E5FF]/5 text-[#00E5FF] text-[9px] tracking-[0.2em] font-medium uppercase rounded-full select-none"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
          {t.sysProtocol}
        </motion.div>

        {/* Primary display heading */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-slate-400 font-mono text-[9px] tracking-[0.25em] uppercase"
          >
            {t.codename}
          </motion.div>

          <motion.h1
            initial={{ letterSpacing: '0.1em', opacity: 0 }}
            animate={{ letterSpacing: '0.04em', opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tighter text-white leading-none uppercase relative"
          >
            {lang === 'fa' ? (
              <>
                <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#3B82F6]">{t.titleFirst}</span> {t.titleLast}
              </>
            ) : (
              <>
                {t.titleFirst} <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#3B82F6]">{t.titleLast}</span>
              </>
            )}
          </motion.h1>

          {/* Subtitles: Software Engineer, EE Student, Future Technology Builder */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xs sm:text-sm font-mono text-slate-300 max-w-2xl mx-auto flex flex-wrap gap-2 justify-center items-center py-1"
          >
            <span className="text-[#00E5FF]">{t.subtitleRole1}</span>
            <span className="opacity-30 select-none">//</span>
            <span className="text-[#3B82F6]">{t.subtitleRole2}</span>
            <span className="opacity-30 select-none">//</span>
            <span className="text-[#8B5CF6]">{t.subtitleRole3}</span>
          </motion.div>
        </div>

        {/* Narrative */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed"
        >
          {t.heroDescription}
        </motion.p>

        {/* Buttons / CTA Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 font-mono text-[11px]"
        >
          <button
            onClick={() => {
              playClickSound();
              onScrollTo('desktop-os-wrapper');
            }}
            onMouseEnter={playHoverSound}
            className="w-full sm:w-auto px-8 py-3 bg-[#00E5FF] text-[#0B0F14] font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-all hover:brightness-110 shadow-lg shadow-[#00E5FF]/20 flex items-center justify-center gap-2"
          >
            <Terminal size={13} className="text-[#0B0F14]" /> {t.btnBootWorkspace}
          </button>
          <button
            onClick={() => {
              playClickSound();
              onScrollTo('project-network');
            }}
            onMouseEnter={playHoverSound}
            className="w-full sm:w-auto px-8 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-all flex items-center justify-center gap-2"
          >
            <Cpu size={13} className="text-[#00E5FF]" /> {t.btnNetworkTopology}
          </button>
          <button
            onClick={() => {
              playClickSound();
              onScrollTo('contact-terminal');
            }}
            onMouseEnter={playHoverSound}
            className="w-full sm:w-auto px-8 py-3 border border-white/5 hover:border-[#00E5FF]/30 hover:bg-[#00E5FF]/5 text-slate-400 hover:text-[#00E5FF] font-medium uppercase tracking-widest rounded-lg cursor-pointer transition-all flex items-center justify-center gap-2"
          >
            <Rocket size={13} /> {t.btnSecureSynapse}
          </button>
        </motion.div>
      </div>

      {/* Bounce Guide Arrow */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        onClick={() => {
          playClickSound();
          onScrollTo('skills-galaxy');
        }}
        onMouseEnter={playHoverSound}
        className="absolute bottom-6 text-[#00E5FF]/60 hover:text-[#00E5FF] cursor-pointer flex flex-col items-center gap-1.5 focus:outline-none"
      >
        <span className="text-[9px] font-mono tracking-widest uppercase">{lang === 'fa' ? 'حرکت به گرانش کهکشان' : 'GRAVITY RADAR DOWN'}</span>
        <ChevronDown size={14} />
      </motion.div>
    </section>
  );
}

