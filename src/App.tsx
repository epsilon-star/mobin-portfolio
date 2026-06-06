import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ParticleBackground from './components/ParticleBackground';
import StartupLoader from './components/StartupLoader';
import Hero from './components/Hero';
import SkillsGalaxy from './components/SkillsGalaxy';
import ProjectNetwork from './components/ProjectNetwork';
import HardwareLab from './components/HardwareLab';
import Timeline from './components/Timeline';
import DesktopEnvironment from './components/DesktopEnvironment';
import ContactHUD from './components/ContactHUD';
import CommandPalette from './components/CommandPalette';
import SectionDivider from './components/SectionDivider';
import { Cpu, Terminal, Menu, X, Wifi, Layers, RefreshCw, ChevronUp, ShieldAlert } from 'lucide-react';

// Custom sound and translation engine imports
import { playHoverSound, playClickSound, playBootUpSound, isMuted, toggleMute } from './utils/audio';
import { getSavedLanguage, saveLanguage, DICTIONARY, Language } from './utils/translations';

// Cyber cursor & smooth scrolling imports
import CyberCursor from './components/CyberCursor';
import useSuperSmoothScroll from './hooks/useSuperSmoothScroll';

export default function App() {
  // Trigger momentum inertia smooth scrolling globally
  useSuperSmoothScroll();

  const [isBooted, setIsBooted] = useState<boolean>(false);
  const [activeAnchor, setActiveAnchor] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Sound and Language settings
  const [lang, setLang] = useState<Language>(getSavedLanguage());
  const [muted, setMuted] = useState<boolean>(isMuted());
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [overrideTriggered, setOverrideTriggered] = useState<boolean>(false);

  // Quick lookup dictionary shortcut
  const t = DICTIONARY[lang];

  // 1. Monitor layout scroll progression dynamically
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const percent = (window.scrollY / totalScroll) * 100;
        setScrollPercent(percent);
      }
      setShowBackToTop(window.scrollY > window.innerHeight * 0.75);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Konami Code sequence input detection
  useEffect(() => {
    const konamiSequence = [
      'ArrowUp', 'ArrowUp',
      'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight',
      'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ];
    let index = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isTyping = activeEl && (
        activeEl.tagName === 'INPUT' || 
        activeEl.tagName === 'TEXTAREA' || 
        (activeEl as any).isContentEditable
      );
      if (isTyping) return; // ignore when user is typing inside interactive text controls

      if (e.key === konamiSequence[index]) {
        index++;
        if (index === konamiSequence.length) {
          playClickSound();
          setOverrideTriggered(true);
          index = 0;
          
          // Shunt back to normal automatically after 7 seconds
          setTimeout(() => {
            setOverrideTriggered(false);
          }, 7000);
        }
      } else {
        index = e.key === konamiSequence[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 2. Play bootup chime once system bootloader sequences complete
  useEffect(() => {
    if (isBooted) {
      // Small timeout to allow render and sound browser activation
      setTimeout(() => {
        playBootUpSound();
      }, 150);
    }
  }, [isBooted]);

  // 3. Register global keyboard accessibility shortcuts
  useEffect(() => {
    const handleGlobalShortcuts = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isTyping = activeEl && (
        activeEl.tagName === 'INPUT' || 
        activeEl.tagName === 'TEXTAREA' || 
        (activeEl as any).isContentEditable
      );

      // 'M' or 'm' toggles mute when not currently typing inside inputs
      if (!isTyping && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        const nextMute = toggleMute();
        setMuted(nextMute);
        if (!nextMute) {
          playClickSound(); // Confirm audio state
        }
      }
    };

    window.addEventListener('keydown', handleGlobalShortcuts);
    return () => window.removeEventListener('keydown', handleGlobalShortcuts);
  }, []);

  // Smooth scroll handler helper
  const handleScrollTo = (id: string) => {
    playClickSound();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div 
      className="bg-[#0B0F14] text-white font-sans min-h-screen relative selection:bg-cyan-500/30 selection:text-white"
      dir={lang === 'fa' ? 'rtl' : 'ltr'}
    >
      {/* Dynamic technical trailing cyber cursor reticle (only visible on desktop mice environments) */}
      <CyberCursor />
      
      {/* 4. Top neon-cyan progress indicator */}
      <div 
        className="fixed top-0 left-0 h-1 bg-[#00E5FF] shadow-[0_0_12px_#00E5FF] z-50 transition-all duration-75 origin-left"
        style={{ width: `${scrollPercent}%` }}
      />

      {/* Immersive Startup Sequences */}
      <AnimatePresence>
        {!isBooted && (
          <StartupLoader key="loader" lang={lang} onComplete={() => setIsBooted(true)} />
        )}
      </AnimatePresence>

      {/* Render Main Workspace once System boots successfully */}
      {isBooted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen flex flex-col justify-between"
        >
          {/* Static interactive backgrounds and lens grids */}
          <ParticleBackground />
          <div className="fixed inset-0 cyber-grid opacity-10 pointer-events-none z-0" />
          <div className="fixed inset-0 scanline opacity-20 pointer-events-none z-40" />

          {/* Glowing background circles representing Sleek layout */}
          <div className="fixed top-[-100px] left-[-100px] w-[400px] h-[400px] glow-cyan-disk pointer-events-none z-0" />
          <div className="fixed bottom-[-100px] right-[-100px] w-[400px] h-[400px] glow-purple-disk pointer-events-none z-0" />

          {/* Premium Tech Header */}
          <header className="sticky top-0 z-40 bg-[#0B0F14]/60 backdrop-blur-md border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between select-none">
              
              {/* Brand Logo HUD indicator */}
              <div
                onClick={() => handleScrollTo('root')}
                onMouseEnter={playHoverSound}
                className="flex items-center gap-3.5 cursor-pointer hover:opacity-85"
                id="brand-logo-hud"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-[#00E5FF] to-[#8B5CF6] rounded-sm rotate-45 flex items-center justify-center shadow-lg shadow-[#00E5FF]/10">
                  <span className="text-[#0B0F14] font-bold text-xs -rotate-44 font-display">MB</span>
                </div>
                <div>
                  <h2 className="text-[12px] font-semibold tracking-[0.3em] text-[#F8FAFC]">
                    {t.brandName}
                  </h2>
                  <p className="text-[8px] font-mono text-[#00E5FF]/70 tracking-wider font-semibold">{t.systemOnline}</p>
                </div>
              </div>

              {/* Desktop anchor buttons */}
              <nav className="hidden lg:flex items-center gap-8 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-300">
                <button
                  onClick={() => handleScrollTo('skills-galaxy')}
                  onMouseEnter={playHoverSound}
                  className="hover:text-[#00E5FF] transition-all cursor-pointer py-1 font-mono hover:opacity-100 opacity-60 text-white focus:outline-none"
                  id="nav-btn-galaxy"
                >
                  {t.navGalaxy}
                </button>
                <button
                  onClick={() => handleScrollTo('project-network')}
                  onMouseEnter={playHoverSound}
                  className="hover:text-[#00E5FF] transition-all cursor-pointer py-1 font-mono hover:opacity-100 opacity-60 text-white focus:outline-none"
                  id="nav-btn-projects"
                >
                  {t.navProjects}
                </button>
                <button
                  onClick={() => handleScrollTo('hardware-lab')}
                  onMouseEnter={playHoverSound}
                  className="hover:text-[#00E5FF] transition-all cursor-pointer py-1 font-mono hover:opacity-100 opacity-60 text-white focus:outline-none"
                  id="nav-btn-lab"
                >
                  {t.navLab}
                </button>
                <button
                  onClick={() => handleScrollTo('journey-timeline')}
                  onMouseEnter={playHoverSound}
                  className="hover:text-[#00E5FF] transition-all cursor-pointer py-1 font-mono hover:opacity-100 opacity-60 text-white focus:outline-none"
                  id="nav-btn-chronicles"
                >
                  {t.navChronicles}
                </button>
                <button
                  onClick={() => handleScrollTo('desktop-os-wrapper')}
                  onMouseEnter={playHoverSound}
                  className="hover:text-[#00E5FF] transition-all cursor-pointer py-1 font-mono hover:opacity-100 opacity-60 text-white focus:outline-none"
                  id="nav-btn-retro"
                >
                  {t.navRetro}
                </button>
                <button
                  onClick={() => handleScrollTo('contact-terminal')}
                  onMouseEnter={playHoverSound}
                  className="px-4 py-1.5 border border-[#00E5FF]/20 bg-[#00E5FF]/5 rounded-full hover:bg-[#00E5FF]/10 text-[#00E5FF] transition-all text-[9px] font-mono cursor-pointer"
                  id="nav-btn-route"
                >
                  {t.navLink}
                </button>
              </nav>

              {/* Reset BIOS trigger button */}
              <div className="hidden lg:flex items-center gap-4">
                <button
                  onClick={() => {
                    playClickSound();
                    setIsBooted(false);
                  }}
                  onMouseEnter={playHoverSound}
                  className="p-1.5 px-3 rounded-lg border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-[9.5px] font-mono flex items-center gap-1.5 cursor-pointer uppercase"
                  id="btn-reboot-bios"
                >
                  <RefreshCw size={11} className="text-[#00E5FF]" /> {t.rebootBios}
                </button>
              </div>

              {/* Mobile hamburger trigger */}
              <button
                onClick={() => {
                  playClickSound();
                  setMobileMenuOpen(!mobileMenuOpen);
                }}
                className="lg:hidden p-2 text-gray-400 hover:text-white cursor-pointer"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

            {/* Mobile Expanded menu overlay list */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden bg-[#0B0F14]/95 border-b border-cyan-400/10 px-4 py-4 space-y-3 font-mono text-[11px] uppercase"
                >
                  {[
                    { label: t.navGalaxy, id: 'skills-galaxy' },
                    { label: t.navProjects, id: 'project-network' },
                    { label: t.navLab, id: 'hardware-lab' },
                    { label: t.navChronicles, id: 'journey-timeline' },
                    { label: t.navRetro, id: 'desktop-os-wrapper' },
                    { label: t.navLink, id: 'contact-terminal' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        handleScrollTo(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full text-left py-2 px-3 rounded hover:bg-cyan-500/10 hover:text-white text-gray-400 cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      playClickSound();
                      setIsBooted(false);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left py-2 px-3 rounded text-[#00E5FF] bg-cyan-400/5 hover:bg-[#00E5FF]/10 font-bold flex items-center gap-2 cursor-pointer"
                  >
                    <RefreshCw size={12} /> {t.rebootBios}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          {/* Primary View Modules Scroll container */}
          <main className="flex-1 relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-20 pb-20">
            {/* Landing Hero */}
            <Hero onScrollTo={handleScrollTo} lang={lang} />

            <SectionDivider />

            {/* Section 1: 3D Skills Galaxy */}
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-[#00E5FF] rounded-full" />
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                    {t.secGalaxySub}
                  </span>
                  <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-white">
                    {t.secGalaxyTitle}
                  </h2>
                </div>
              </div>
              <SkillsGalaxy />
            </section>

            <SectionDivider />

            {/* Section 2: Project Network */}
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-[#3B82F6] rounded-full" />
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                    {t.secProjectsSub}
                  </span>
                  <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-white">
                    {t.secProjectsTitle}
                  </h2>
                </div>
              </div>
              <ProjectNetwork />
            </section>

            <SectionDivider />

            {/* Section 3: Hardware Laboratory */}
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-[#8B5CF6] rounded-full" />
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                    {t.secLabSub}
                  </span>
                  <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-white">
                    {t.secLabTitle}
                  </h2>
                </div>
              </div>
              <HardwareLab />
            </section>

            <SectionDivider />

            {/* Section 4: Project Desktop Environment */}
            <section className="space-y-8" id="desktop-os-wrapper">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-[#00E5FF] rounded-full" />
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                    {t.secDesktopSub}
                  </span>
                  <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-white">
                    {t.secDesktopTitle}
                  </h2>
                </div>
              </div>
              <DesktopEnvironment />
            </section>

            <SectionDivider />

            {/* Section 5: Chronicles Journey Timeline */}
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-[#3B82F6] rounded-full" />
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                    {t.secChroniclesSub}
                  </span>
                  <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-white">
                    {t.secChroniclesTitle}
                  </h2>
                </div>
              </div>
              <Timeline />
            </section>

            <SectionDivider />

            {/* Section 6: Contact HUD Form */}
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-[#8B5CF6] rounded-full" />
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                    {t.secContactSub}
                  </span>
                  <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-white">
                    {t.secContactTitle}
                  </h2>
                </div>
              </div>
              <ContactHUD lang={lang} />
            </section>
          </main>

          {/* Premium footer status bar */}
          <footer className="relative z-10 w-full border-t border-cyan-400/10 py-6 bg-[#0B0F14] select-none text-[10px] font-mono text-gray-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
                <p className="tracking-wide">{t.footerSecurity}</p>
              </div>

              {/* Utility controls and Language SWITCHER */}
              <div className="flex items-center gap-3 flex-wrap">
                {/* Visual Audio Controller toggler */}
                <button
                  onClick={() => {
                    playClickSound();
                    const state = toggleMute();
                    setMuted(state);
                  }}
                  onMouseEnter={playHoverSound}
                  className="p-1 px-3 border border-white/5 bg-white/5 text-slate-400 hover:text-white rounded-lg cursor-pointer transition-all hover:scale-105 active:scale-95"
                >
                  {muted ? '🔇 ' + t.unmuteShort : '🔊 ' + t.muteShort}
                </button>

                {/* 5. Language Switcher Button Option */}
                <button
                  onClick={() => {
                    playClickSound();
                    const nextLang = lang === 'en' ? 'fa' : 'en';
                    setLang(nextLang);
                    saveLanguage(nextLang);
                    // Reboot BIOS loader with new language to trigger first loading beautifully
                    setIsBooted(false);
                  }}
                  onMouseEnter={playHoverSound}
                  className="p-1 px-3 border border-[#00E5FF]/20 bg-[#00E5FF]/5 text-[#00E5FF] hover:bg-[#00E5FF]/10 rounded-lg cursor-pointer transition-all hover:scale-105 active:scale-95 text-[10px] font-semibold"
                >
                  🌐 {t.langToggle}
                </button>
              </div>

              <div className="flex items-center gap-4 text-gray-400">
                <a
                  href="https://github.com/mobinbaratian"
                  className="hover:text-[#00E5FF] transition-colors"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.footerGithubIndex}
                </a>
                <span>|</span>
                <span className="text-gray-500">{t.footerCopyright}</span>
              </div>
            </div>
          </footer>

          {/* Secret / command global palette center logic */}
          <CommandPalette onNavigate={handleScrollTo} lang={lang} />

          {/* Floating Return to Top Button */}
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 15 }}
                onClick={() => {
                  playClickSound();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onMouseEnter={playHoverSound}
                className="fixed bottom-22 right-6 z-40 p-3 bg-[#0B0F14] border border-[#00E5FF]/40 rounded-full hover:neon-border-cyan cursor-pointer text-[#00E5FF] hover:scale-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,229,255,0.25)] flex items-center justify-center group"
                title={lang === 'fa' ? 'بازگشت به ابتدای صفحه' : 'Signal Lift to Zenith'}
              >
                <ChevronUp size={16} className="text-[#00E5FF] group-hover:-translate-y-0.5 transition-transform duration-200" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Secret Konami Code Overriding Overlay */}
          <AnimatePresence>
            {overrideTriggered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-[#070a0e]/95 font-mono text-[#00E5FF] select-none flex flex-col items-center justify-center p-6 overflow-hidden"
              >
                {/* Visual sci-fi scanlines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] opacity-40 pointer-events-none" />
                
                {/* Animated Cyber Pulsar background */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

                <motion.div
                  initial={{ scale: 0.95, y: 30 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: -30 }}
                  className="max-w-2xl text-center space-y-6 relative border border-[#00E5FF]/30 p-8 md:p-12 bg-slate-950/90 rounded-lg shadow-[0_0_40px_rgba(0,229,255,0.2)] overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00E5FF]" />
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#00E5FF]" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#00E5FF]" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00E5FF]" />

                  {/* Icon Area */}
                  <div className="flex justify-center">
                    <div className="relative p-3.5 rounded-full border border-[#00E5FF]/20 bg-cyan-500/5 shadow-[0_0_20px_rgba(0,229,255,0.15)]">
                      <ShieldAlert size={44} className="text-[#00E5FF] animate-pulse" />
                    </div>
                  </div>

                  {/* Header info */}
                  <div className="space-y-1.5">
                    <h1 className="text-2xl md:text-3xl font-extrabold tracking-widest text-[#00E5FF] uppercase animate-pulse">
                      MAINFRAME OVERRIDE DETECTED
                    </h1>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                      SYSTEM CORRUPTED BY SECURE GUEST_CREDENTIALS v4.11
                    </p>
                  </div>

                  {/* Diagnostic logs feed */}
                  <div className="h-32 bg-black/80 border border-cyan-400/10 p-3 rounded text-[10px] text-left space-y-1 overflow-y-auto select-none font-mono">
                    <p className="text-[#00E5FF] font-bold">» INJECTING CORE SYSTEM BYPASS OVERLAY...</p>
                    <p className="text-gray-500">» HARDWARE STACK TRACE: 0xDEADBEEF 0x00E5FF 0x3B82F6</p>
                    <p className="text-gray-500">» BYPASS STATUS: ROOT LEVEL SUCCESS</p>
                    <p className="text-[#00E5FF]/80">» RE-ROUTING SECURE SMTP TRANS-PORT MAINFRAMES...</p>
                    <p className="text-green-400 font-semibold">» HELLO HUMAN GUEST. MOBIN BARATIAN'S PORTFOLIO OS DECLARES YOU CHAMPION OF RETRO KERNELS.</p>
                    <p className="text-red-400 animate-pulse font-medium">» COMPILING BACKDOOR ACCESS. AUTOMATIC RESTORE CYCLE TRIGGERS IN 7.0 SECONDS.</p>
                  </div>

                  {/* Action button */}
                  <button
                    onClick={() => setOverrideTriggered(false)}
                    onMouseEnter={playHoverSound}
                    className="px-6 py-2 border border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#0B0F14] font-bold text-xs uppercase tracking-widest rounded transition-all duration-200 cursor-pointer shadow-[0_0_15px_rgba(0,229,255,0.1)]"
                  >
                    RESET SYSTEM CORES
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
