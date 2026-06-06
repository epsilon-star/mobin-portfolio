import React, { useState, useRef, useEffect } from 'react';
import { INITIAL_FILES } from '../data';
import { DesktopFile } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Terminal, Cpu, Minimize2, Square, X, RefreshCw, Layers } from 'lucide-react';
import { playHoverSound, playClickSound } from '../utils/audio';

export default function DesktopEnvironment() {
  const [files, setFiles] = useState<DesktopFile[]>(INITIAL_FILES);
  const [activeWindow, setActiveWindow] = useState<string>('f-readme');
  const [shMatrixText, setShMatrixText] = useState<string>('SYSTEM ONLINE. INTERRUPT OK.');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'AETHER CORE CONSOLE v1.0.0',
    'TYPE /help TO RETRIEVE SYSTEMS INDEX.',
    ''
  ]);
  const [cmdInput, setCmdInput] = useState<string>('');
  const desktopRef = useRef<HTMLDivElement | null>(null);

  // Dragging states
  const [dragInfo, setDragInfo] = useState<{
    fileId: string;
    startX: number;
    startY: number;
    startPos: { x: number; y: number };
  } | null>(null);

  // Focus Window
  const handleFocus = (id: string) => {
    setActiveWindow(id);
    const updated = files.map((f) => (f.id === id ? { ...f, isMinimized: false } : f));
    setFiles(updated);
  };

  // Toggle Window State
  const toggleOpen = (id: string, isOpen: boolean) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, isOpen, isMinimized: false } : f))
    );
    if (isOpen) {
      setActiveWindow(id);
    }
  };

  const toggleMinimize = (id: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, isMinimized: !f.isMinimized } : f))
    );
  };

  const toggleMaximize = (id: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, isMaximized: !f.isMaximized } : f))
    );
  };

  // Esc key down: closes the active focused window
  useEffect(() => {
    const handleGlobalEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeWindow) {
        const activeFile = files.find((f) => f.id === activeWindow && f.isOpen && !f.isMinimized);
        if (activeFile) {
          playClickSound();
          toggleOpen(activeWindow, false);
        }
      }
    };
    window.addEventListener('keydown', handleGlobalEsc);
    return () => window.removeEventListener('keydown', handleGlobalEsc);
  }, [activeWindow, files]);

  // Dragging event triggers
  const handleHeaderMouseDown = (e: React.MouseEvent, fileId: string) => {
    e.preventDefault();
    const file = files.find((f) => f.id === fileId);
    if (!file || file.isMaximized) return;

    setActiveWindow(fileId);
    setDragInfo({
      fileId,
      startX: e.clientX,
      startY: e.clientY,
      startPos: { ...file.position }
    });
  };


  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!dragInfo) return;

      const deltaX = e.clientX - dragInfo.startX;
      const deltaY = e.clientY - dragInfo.startY;

      // Bound files within desktop size
      const maxW = desktopRef.current?.clientWidth || window.innerWidth;
      const maxH = desktopRef.current?.clientHeight || 500;

      const newX = Math.max(0, Math.min(maxW - 300, dragInfo.startPos.x + deltaX));
      const newY = Math.max(0, Math.min(maxH - 150, dragInfo.startPos.y + deltaY));

      setFiles((prev) =>
        prev.map((f) =>
          f.id === dragInfo.fileId
            ? { ...f, position: { x: newX, y: newY } }
            : f
        )
      );
    };

    const handleMouseUp = () => {
      if (dragInfo) {
        setDragInfo(null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragInfo]);

  // Terminal commands interpreter
  const handleTerminalCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = cmdInput.trim();
    if (!trimmed) return;

    const newLogs = [...terminalLogs, `guest@aether:~$ ${trimmed}`];
    const cmdParts = trimmed.toLowerCase().split(' ');
    const baseCommand = cmdParts[0];

    let response = '';

    switch (baseCommand) {
      case '/help':
        response = `AVAILABLE COMMANDS:
  /about       Query professional profile
  /help        Reveal system controls
  /skills      Execute list of neural skills
  /hack        Initiate mainframe cyber sweep
  /clear       Clear current display logs`;
        break;
      case '/about':
        response = `MOBIN BARATIAN // PORTFOLIO CODENAME: "AETHER"
ROLE: Software Engineer & EE Student
FOCUS: Bridging hardware, C++, and advanced python control layers.`;
        break;
      case '/skills':
        response = `SKILLS DEPLOYED: C++, Python, Django, Linux OS, Networking, Arduino, Raspberry Pi, Android Dev`;
        break;
      case '/hack':
        response = 'ACCESS GRANTED. DECRYPTING MAINFRAME... OK. EASTER_EGG: Congratulations user! Target secured.';
        break;
      case '/clear':
        setTerminalLogs([]);
        setCmdInput('');
        return;
      default:
        response = `SHELL ERROR: COMMAND "${trimmed}" NOT DETECTED. TYPE /help FOR INDEX.`;
        break;
    }

    setTerminalLogs([...newLogs, response, '']);
    setCmdInput('');
  };

  return (
    <div
      ref={desktopRef}
      className="w-full h-[620px] bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden flex flex-col justify-between p-5 backdrop-blur-sm shadow-2xl shadow-[#00E5FF]/5 select-none"
      id="desktop-os-sandbox"
    >
      {/* Decorative background grid */}
      <div className="absolute inset-0 opacity-5 pointer-events-none cyber-grid" />

      {/* Desktop HUD Header Details */}
      <div className="absolute top-4 left-5 text-[10px] text-slate-400 font-mono tracking-[0.1em] uppercase pointer-events-none flex items-center gap-2">
        <Layers size={12} className="text-[#00E5FF] animate-pulse" /> V_DECK_ACTIVE_SHELL
      </div>

      <div className="absolute top-4 right-5 text-[9px] text-[#00E5FF]/50 font-mono pointer-events-none">
        [SYS_ADDR: 0xF8FAFC]
      </div>

      {/* Grid of Launcher Icons on the desktop background */}
      <div className="flex flex-col gap-6 items-start z-10 pt-10">
        {files.map((file) => {
          return (
            <button
              key={file.id}
              onDoubleClick={() => {
                playClickSound();
                toggleOpen(file.id, true);
              }}
              onClick={() => {
                playClickSound();
                handleFocus(file.id);
              }}
              onMouseEnter={playHoverSound}
              className="flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer p-2.5 rounded-xl hover:bg-white/5 group text-center transition-all"
            >
              <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-[#00E5FF] group-hover:border-[#00E5FF]/40 group-hover:scale-105 transition-all shadow-lg group-hover:shadow-[#00E5FF]/10">
                {file.type === 'file' && <FileText size={18} />}
                {file.type === 'terminal' && <Terminal size={18} />}
                {file.type === 'lab' && <Cpu size={18} />}
              </div>
              <span className="text-[10px] font-mono text-slate-300 group-hover:text-white mt-1">
                {file.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Windows Overlay Deck container */}
      <div className="absolute inset-0 pointer-events-none">
        {files.map((file) => {
          if (!file.isOpen || file.isMinimized) return null;

          const isFocused = activeWindow === file.id;

          return (
            <div
              key={file.id}
              className={`absolute pointer-events-auto flex flex-col glass-card-sleek border rounded-2xl overflow-hidden transition-shadow ${isFocused ? 'z-30 border-[#00E5FF]/30 shadow-[0_12px_40px_rgba(0,229,255,0.08)]' : 'z-20 border-white/5 opacity-90'}`}
              style={
                file.isMaximized
                  ? { left: 4, top: 4, right: 4, bottom: 4 }
                  : {
                      left: file.position.x,
                      top: file.position.y,
                      width: file.size.width,
                      height: file.size.height
                    }
              }
              onClick={() => {
                playClickSound();
                handleFocus(file.id);
              }}
            >
              {/* Custom cyber window header */}
              <div
                className={`py-2 px-4 flex items-center justify-between border-b cursor-move ${isFocused ? 'bg-white/5 border-white/10' : 'bg-transparent border-white/5'}`}
                onMouseDown={(e) => handleHeaderMouseDown(e, file.id)}
              >
                <div className="flex items-center gap-2">
                  <div className="flex space-x-1.5 mr-1 bg-transparent py-0.5">
                    <div className="w-2 h-2 rounded-full bg-[#FF5F56] opacity-80" />
                    <div className="w-2 h-2 rounded-full bg-[#FFBD2E] opacity-80" />
                    <div className="w-2 h-2 rounded-full bg-[#27C93F] opacity-80" />
                  </div>
                  <p className={`text-[10px] font-mono ${isFocused ? 'text-white font-bold' : 'text-slate-400'}`}>
                    {file.name}
                  </p>
                </div>

                {/* Window Actions */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playClickSound();
                      toggleMinimize(file.id);
                    }}
                    onMouseEnter={playHoverSound}
                    className="p-1 hover:bg-white/5 text-slate-400 hover:text-[#00E5FF] rounded focus:outline-none cursor-pointer"
                  >
                    <Minimize2 size={10} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playClickSound();
                      toggleMaximize(file.id);
                    }}
                    onMouseEnter={playHoverSound}
                    className="p-1 hover:bg-white/5 text-slate-400 hover:text-[#3B82F6] rounded focus:outline-none cursor-pointer"
                  >
                    <Square size={10} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playClickSound();
                      toggleOpen(file.id, false);
                    }}
                    onMouseEnter={playHoverSound}
                    className="p-1 hover:bg-red-500/10 text-slate-400 hover:text-red-400 rounded focus:outline-none cursor-pointer"
                  >
                    <X size={10} />
                  </button>
                </div>
              </div>

              {/* Window Body Sandbox */}
              <div className="flex-1 bg-[#0B0F14]/90 text-[11px] font-mono text-slate-300 overflow-y-auto p-4 flex flex-col justify-between cyber-scrollbar select-text">
                {file.type === 'file' && (
                  <pre className="whitespace-pre-wrap leading-relaxed select-text font-sans text-xs">
                    {file.content}
                  </pre>
                )}

                {file.type === 'terminal' && (
                  <div className="flex-1 flex flex-col justify-between h-full">
                    {/* Log Terminal Screen content representation */}
                    <div className="flex-1 overflow-y-auto space-y-1 cyber-scrollbar select-text pr-1 mb-3">
                      {terminalLogs.map((log, idx) => (
                        <div key={idx} className="leading-normal">
                          {log}
                        </div>
                      ))}
                    </div>

                    {/* Integrated Form command entry bar */}
                    <form onSubmit={handleTerminalCommand} className="flex gap-2 items-center border-t border-white/5 pt-2 bg-transparent">
                      <span className="text-[#00E5FF] font-bold">visitor@baratian:~$</span>
                      <input
                        type="text"
                        value={cmdInput}
                        onChange={(e) => setCmdInput(e.target.value)}
                        className="flex-1 bg-transparent text-white border-none outline-none focus:ring-0 px-0"
                        placeholder="Type command (/help...)"
                        autoFocus
                      />
                    </form>
                  </div>
                )}

                {/* Micro Diagnostic schematic simulation inside lab application representation */}
                {file.type === 'lab' && (
                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <p className="text-[#FFBD2E] font-bold">EMBEDDED MATRIX CORE</p>
                        <p className="text-slate-500">ID: MODULE_NODE_08</p>
                      </div>

                      <div className="p-3 bg-white/5 border border-white/5 rounded-xl font-mono text-[10px] text-slate-400 flex flex-col gap-1.5">
                        <div className="flex justify-between">
                          <span>SYSTEM FREQUENCY:</span>
                          <span className="text-white font-semibold">16.0 MHz nominal</span>
                        </div>
                        <div className="flex justify-between">
                          <span>SERIAL CONNECTED:</span>
                          <span className="text-[#00E5FF] font-semibold">ONLINE [OK]</span>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-[10px] text-[#3B82F6]">
                        <p className="font-semibold">// DIRECT HARDWARE CONTROLS:</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setShMatrixText('LED TRIGGER HIGH. RELAY 08 CLOSED.')}
                            className="bg-white/5 hover:bg-white/10 text-white border border-white/5 px-3 py-1.5 rounded-lg cursor-pointer transition-all"
                          >
                            TGL LED PIN 13
                          </button>
                          <button
                            onClick={() => setShMatrixText('SAMPLING SENSORS: 4.85 Volts measured.')}
                            className="bg-white/5 hover:bg-white/10 text-white border border-white/5 px-3 py-1.5 rounded-lg cursor-pointer transition-all"
                          >
                            READ ANALOG CH0
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="text-[9px] text-[#00E5FF] p-2 bg-[#00E5FF]/5 border border-[#00E5FF]/20 rounded-lg">
                      TELEMETRY STATUS: {shMatrixText}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* OS Footer Status Indicator */}
      <div className="mt-auto z-10 pt-4 flex justify-between items-center text-[9px] font-mono border-t border-white/5 text-slate-400 pointer-events-none">
        <div>CODENAME: AETHER CLIENT V1.28</div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" /> SYSTEM NOMINAL
        </div>
      </div>
    </div>
  );
}
