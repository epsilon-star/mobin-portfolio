import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Shield, Zap, RefreshCw, X } from 'lucide-react';
import { playHoverSound, playClickSound } from '../utils/audio';

interface CommandPaletteProps {
  onNavigate: (sectionId: string) => void;
  lang?: 'en' | 'fa';
}

const PALETTE_COMMANDS = [
  { name: '/goto skills', desc: 'Warp camera to 3D Orbiting Galaxy' },
  { name: '/goto network', desc: 'Scan Neural Software Nodes' },
  { name: '/goto lab', desc: 'Access Embedded Hardware Lab' },
  { name: '/goto timeline', desc: 'Sync Chronicles timeline history' },
  { name: '/goto desktop', desc: 'Load Retro OS workspace' },
  { name: '/goto contact', desc: 'Route Secure SMTP coordinates' },
  { name: '/hack mainframe', desc: 'Execute hidden security bypass sequence' },
  { name: '/author', desc: 'Check identity logs of Mobin Baratian' }
];

export default function CommandPalette({ onNavigate, lang = 'en' }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [cmdText, setCmdText] = useState('');
  const [diagnosticMsg, setDiagnosticMsg] = useState('CMD_LINE STANDBY. INPUT SLASH ACTION.');
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if user is typing in a text field
      const activeEl = document.activeElement;
      const isTyping = activeEl && (
        activeEl.tagName === 'INPUT' || 
        activeEl.tagName === 'TEXTAREA' || 
        (activeEl as any).isContentEditable
      );
      
      if (isTyping && e.key === '/') {
        return;
      }

      // Listen for '/' or 'Ctrl+K' keys globally
      if (((e.key === '/' && !isOpen) || (e.ctrlKey && e.key.toLowerCase() === 'k')) && !isOpen) {
        e.preventDefault();
        playClickSound();
        setIsOpen(true);
        setCmdText('');
      } else if (e.key === 'Escape' && isOpen) {
        playClickSound();
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const filteredSuggestions = PALETTE_COMMANDS.filter((cmd) =>
    cmd.name.toLowerCase().startsWith(cmdText.toLowerCase())
  );

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      playHoverSound();
      if (history.length > 0) {
        const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setCmdText(history[nextIndex]);
      } else {
        // Fallback: cycle through filtered suggestions
        if (filteredSuggestions.length > 0) {
          const nextIndex = activeSuggestionIndex === 0 ? filteredSuggestions.length - 1 : activeSuggestionIndex - 1;
          setActiveSuggestionIndex(nextIndex);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      playHoverSound();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex >= history.length) {
          setHistoryIndex(-1);
          setCmdText('');
        } else {
          setHistoryIndex(nextIndex);
          setCmdText(history[nextIndex]);
        }
      } else {
        // Fallback: cycle suggestions
        if (filteredSuggestions.length > 0) {
          const nextIndex = (activeSuggestionIndex + 1) % filteredSuggestions.length;
          setActiveSuggestionIndex(nextIndex);
        }
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    const cleanCmd = cmdText.trim().toLowerCase();

    if (cleanCmd) {
      // Add unique commands to history tracker
      setHistory((prev) => {
        const filtered = prev.filter((h) => h !== cleanCmd);
        return [...filtered, cleanCmd];
      });
      setHistoryIndex(-1);
    }

    if (cleanCmd.startsWith('/goto ')) {
      const sectionId = cleanCmd.replace('/goto ', '');
      let elId = '';
      if (sectionId === 'skills') elId = 'skills-galaxy';
      else if (sectionId === 'network') elId = 'project-network';
      else if (sectionId === 'lab') elId = 'hardware-lab';
      else if (sectionId === 'timeline') elId = 'journey-timeline';
      else if (sectionId === 'desktop') elId = 'desktop-os-wrapper';
      else if (sectionId === 'contact') elId = 'contact-terminal';

      if (elId) {
        onNavigate(elId);
        setDiagnosticMsg(`WARPNODE DETECTED: BOOTING LINK TO ${sectionId.toUpperCase()}`);
        setTimeout(() => setIsOpen(false), 800);
      } else {
        setDiagnosticMsg(`COORDINATE INDEX FOR "${sectionId}" UNRECOGNIZED.`);
      }
    } else if (cleanCmd === '/hack mainframe') {
      setDiagnosticMsg('ALERT: BREACH IN PROGRESS... ALL REGISTERS RESPOND COMPLIANT. MAIN SECURE SHELL BYPASSED.');
    } else if (cleanCmd === '/author') {
      setDiagnosticMsg('MOBIN BARATIAN // SOFTWARE + EMBEDDED SYSTEMS EXPERT');
    } else {
      // Find matching suggestion
      const match = filteredSuggestions[activeSuggestionIndex];
      if (match) {
        setCmdText(match.name);
        setDiagnosticMsg(`SUGGESTION ACCORD: COMMAND PRE-SET FOR "${match.name}"`);
      } else {
        setDiagnosticMsg(`COMMAND DIALECT ERROR: "${cmdText}" NOT SUPPORTED.`);
      }
    }
  };

  return (
    <>
      {/* Floating Button activator */}
      <button
        onClick={() => {
          playClickSound();
          setIsOpen(true);
          setCmdText('');
        }}
        onMouseEnter={playHoverSound}
        className="fixed bottom-6 right-6 z-40 p-3.5 bg-gray-900 border border-cyan-400/40 rounded-full hover:neon-border-cyan cursor-pointer text-[#00E5FF] transition-all hover:scale-105 shadow-[0_0_15px_rgba(0,229,255,0.15)] flex items-center justify-center"
        title={lang === 'fa' ? 'صفحه کلید میانبر (Ctrl+K)' : 'Command center (Ctrl+K or /)'}
      >
        <Terminal size={18} className="animate-pulse" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-gray-950/80 backdrop-blur-md">
            {/* Modal Glass wrapper */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20, skewX: 0 }}
              animate={{
                opacity: [0, 0.95, 0.4, 1, 0.85, 1],
                scale: [0.95, 1.03, 0.97, 1.01, 0.99, 1],
                y: [-25, 6, -4, 2, -1, 0],
                skewX: [0, 12, -12, 6, -3, 0],
                boxShadow: [
                  "0 0 0px rgba(0,229,255,0)",
                  "8px -6px 20px rgba(255,0,85,0.45)",
                  "-8px 6px 20px rgba(0,229,255,0.45)",
                  "3px -3px 12px rgba(255,0,85,0.25)",
                  "0 0 30px rgba(0,229,255,0.15)"
                ]
              }}
              transition={{
                duration: 0.45,
                times: [0, 0.12, 0.24, 0.36, 0.48, 1],
                ease: "easeInOut"
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: -15,
                skewX: 10,
                transition: { duration: 0.2 }
              }}
              className="w-full max-w-xl glass-panel border border-[#00E5FF]/30 rounded-lg p-5 flex flex-col relative shadow-[0_0_30px_rgba(0,229,255,0.15)] scanline"
            >
              {/* Corner tech details */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00E5FF]" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#00E5FF]" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#00E5FF]" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00E5FF]" />

              <div className="flex justify-between items-center pb-3 border-b border-cyan-400/10 mb-4 select-none">
                <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-mono">
                  <Shield size={12} className="text-[#00E5FF]" /> {lang === 'fa' ? 'پنل اجرای فرامین امن [ESC برای خروج]' : 'SECURE CMD PALETTE [ESC CLOSE / ARROWS CYCLE]'}
                </div>
                <button
                  onClick={() => {
                    playClickSound();
                    setIsOpen(false);
                  }}
                  onMouseEnter={playHoverSound}
                  className="text-gray-500 hover:text-white cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Form Input */}
              <form onSubmit={handleSubmit} className="flex gap-3 items-center bg-[#0B0F14] border border-gray-800 rounded p-3 mb-4">
                <span className="text-[#00E5FF] font-mono font-bold font-display text-sm">{`>`}</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={cmdText}
                  onKeyDown={handleInputKeyDown}
                  onChange={(e) => {
                    setCmdText(e.target.value);
                    setActiveSuggestionIndex(0);
                  }}
                  className="flex-1 bg-transparent font-mono text-sm text-white border-none outline-none focus:ring-0"
                  placeholder={lang === 'fa' ? 'دستوری بنویسید (مثلا skills/)...' : 'Type a cyber command (e.g. /goto skills)...'}
                />
              </form>

              {/* Suggestion matrix coordinates */}
              <div className="space-y-1.5 mb-4 max-h-48 overflow-y-auto pr-1">
                <p className="text-[9px] text-[#3B82F6] font-mono select-none uppercase tracking-widest pl-1 mb-2">
                  {lang === 'fa' ? 'فهرست دستورات شناسایی شده سیستم:' : 'CHRONO DIRECTIVES FOUND (USE UP/DOWN ARROWS):'}
                </p>
                {filteredSuggestions.length > 0 ? (
                  filteredSuggestions.map((cmd, idx) => {
                    const active = idx === activeSuggestionIndex;
                    return (
                      <button
                        key={cmd.name}
                        onClick={() => {
                          playClickSound();
                          setCmdText(cmd.name);
                          inputRef.current?.focus();
                        }}
                        onMouseEnter={playHoverSound}
                        className={`w-full text-left p-2.5 rounded font-mono text-[11px] border flex justify-between items-center transition-all cursor-pointer ${active ? 'bg-cyan-950/20 border-cyan-400/40 text-white' : 'bg-transparent border-transparent text-gray-400 hover:bg-gray-900/40'}`}
                      >
                        <span>{cmd.name}</span>
                        <span className="text-[10px] text-gray-500">{cmd.desc}</span>
                      </button>
                    );
                  })
                ) : (
                  <p className="text-[10px] text-gray-500 font-mono italic pl-1">
                    {lang === 'fa' ? 'دستور مطابقی یافت نشد.' : 'No matching direct keys discovered.'}
                  </p>
                )}
              </div>

              {/* Feed Status log */}
              <div className="bg-gray-950/80 p-3 border border-gray-900 rounded flex gap-2 items-center text-[10px] font-mono">
                <RefreshCw size={12} className="text-[#8B5CF6] animate-spin" />
                <span className="text-gray-500">TERMINAL REG:</span>
                <span className="text-[#00E5FF] font-medium">{diagnosticMsg}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

