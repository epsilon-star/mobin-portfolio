import React, { useState, useEffect, useRef } from 'react';
import { HARDWARE_DEVICES } from '../data';
import { HardwareDevice } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, RefreshCw, Zap, CircuitBoard, ShieldAlert } from 'lucide-react';

export default function HardwareLab() {
  const [selectedDevice, setSelectedDevice] = useState<HardwareDevice>(HARDWARE_DEVICES[0]);
  const [activeFrequencies, setActiveFrequencies] = useState<Record<string, number>>({
    'dev-rpi': 1.8,
    'dev-mcu': 16,
    'dev-net': 1.2,
  });

  const [diagnosticsLogs, setDiagnosticsLogs] = useState<string[]>([
    'INIT HARDWARE LAB CORELINK...',
    'LOCAL MEMORY ADDR INDEX OK.',
  ]);

  const [isOverlocking, setIsOverlocking] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Run dynamic hardware telemetry plotter (simulated oscilloscopes)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const width = (canvas.width = canvas.parentElement?.clientWidth || 300);
    const height = (canvas.height = 130);

    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw oscilloscope horizontal lines
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.05)';
      ctx.lineWidth = 0.5;
      for (let y = 10; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw primary sinusoidal telemetry curve
      ctx.strokeStyle = '#00E5FF';
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 4;
      ctx.shadowColor = 'rgba(0, 229, 255, 0.5)';
      ctx.beginPath();

      const speedMultiplier = isOverlocking ? 0.2 : 0.08;
      const amplitude = isOverlocking ? 45 : 30;
      offset += speedMultiplier;

      for (let x = 0; x < width; x++) {
        // Draw primary frequency combined sine wave
        const y = height / 2 + Math.sin(x * 0.04 - offset) * amplitude + Math.cos(x * 0.01 + offset) * 5;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Reset shadows
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [selectedDevice, isOverlocking]);

  const runDiagnosticsTest = () => {
    const testLines = [
      `PROBING CHIP [${selectedDevice.name}]...`,
      `VOLTAGE NOMINAL AT [${selectedDevice.voltage}]`,
      `PING TO REGISTER AT NODE SPEED PORT: OPTIMAL`,
      'ALL EMBEDDED CACHES VERIFIED.',
    ];
    let index = 0;
    const interval = setInterval(() => {
      if (index < testLines.length) {
        setDiagnosticsLogs((prev) => [...prev, testLines[index]]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 300);
  };

  const toggleOverclock = () => {
    setIsOverlocking(!isOverlocking);
    const log = isOverlocking 
      ? 'TERMINATING HIGH DENSITY OVERCLOCK PATTERNS...'
      : 'WARNING: BOOSTING MODULE INJECTION VOLTAGE... SPEED BOOSTER ACTIVE!';
    setDiagnosticsLogs((prev) => [...prev, log]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="hardware-lab">
      {/* Device Selection Sidebar Deck */}
      <div className="col-span-1 lg:col-span-4 flex flex-col gap-4">
        {HARDWARE_DEVICES.map((dev) => {
          const active = selectedDevice.id === dev.id;
          return (
            <button
              key={dev.id}
              onClick={() => {
                setSelectedDevice(dev);
                setDiagnosticsLogs([`CHRONO ROUTING SYNCED TO: [${dev.name}]`]);
              }}
              className={`text-left p-5 rounded-2xl border flex flex-col gap-2 relative transition-all duration-300 cursor-pointer ${active ? 'bg-white/10 border-[#00E5FF] shadow-lg shadow-[#00E5FF]/5' : 'bg-white/5 border-white/5 hover:border-white/10'}`}
            >
              {active && (
                <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
              )}
              <span className="text-[8px] font-mono tracking-widest text-[#00E5FF] bg-[#00E5FF]/10 py-0.5 px-2 rounded-md self-start uppercase font-semibold">
                {dev.category}
              </span>
              <h4 className="text-sm font-bold text-white font-display mt-1">{dev.name}</h4>
              <p className="text-[11px] text-slate-400 font-sans line-clamp-1 leading-relaxed">{dev.description}</p>
            </button>
          );
        })}
      </div>

      {/* Main Lab Device Board Visualization */}
      <div className="col-span-1 lg:col-span-8">
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl relative backdrop-blur-lg flex flex-col justify-between h-full min-h-[420px] shadow-2xl shadow-[#00E5FF]/5">
          {/* Interactive lab layout top bar */}
          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4 select-none">
            <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1.5 uppercase">
              <CircuitBoard size={12} className="text-[#00E5FF]" /> // HARDWARE_DIAGNOSTIC_RIG
            </span>
            <span className="text-[8px] text-[#00E5FF] font-mono bg-[#00E5FF]/10 px-2.5 py-1 rounded-full border border-[#00E5FF]/30 font-semibold uppercase tracking-wider">
              STATUS_VAL__{selectedDevice.status.toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Specs detail layout */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold font-display text-white">{selectedDevice.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{selectedDevice.description}</p>
              </div>

              <div className="space-y-2">
                <p className="text-[8px] text-slate-500 font-mono uppercase tracking-wider">// BOARD MODULE CONFIG:</p>
                <div className="flex flex-col gap-1.5 font-mono text-[10px] text-slate-300">
                  {selectedDevice.specs.map((spec, idx) => (
                    <div key={idx} className="flex gap-2 bg-black/20 p-2 border border-white/5 rounded-xl">
                      <Zap size={11} className="text-[#3B82F6]" /> {spec}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                <div className="bg-white/5 p-2.5 border border-white/5 rounded-xl">
                  <p className="text-slate-500 text-[8px] uppercase tracking-wider">VOLT_INDEX</p>
                  <p className="text-white font-bold mt-0.5">{selectedDevice.voltage}</p>
                </div>
                <div className="bg-white/5 p-2.5 border border-white/5 rounded-xl">
                  <p className="text-slate-500 text-[8px] uppercase tracking-wider">LAST_TELEMETRY</p>
                  <p className="text-[#00E5FF] font-bold mt-0.5">{selectedDevice.lastSync}</p>
                </div>
              </div>
            </div>

            {/* Simulated Live Plotter and Diagnostics Terminal */}
            <div className="flex flex-col gap-4 justify-between h-full">
              {/* Telemetry plotter box */}
              <div className="bg-black/40 border border-white/10 rounded-2xl overflow-hidden relative p-1 pb-0 flex flex-col justify-end">
                <div className="absolute top-3 left-3 text-[8px] text-[#00E5FF] font-mono tracking-wider flex items-center gap-1">
                  <Cpu size={10} className="text-[#00E5FF] animate-pulse" /> OSCILLOSCOPE STREAM
                </div>
                {isOverlocking && (
                  <div className="absolute top-3 right-3 text-[8px] text-red-500 font-mono flex items-center gap-1 select-none animate-pulse">
                    <ShieldAlert size={10} /> OVERCLOCKING_WARNING
                  </div>
                )}
                <canvas ref={canvasRef} className="w-full h-[120px] block" />
              </div>

              {/* Dynamic Telemetry log screen */}
              <div className="h-32 bg-black/35 border border-white/5 rounded-2xl p-3 font-mono text-[9px] text-slate-400 overflow-y-auto cyber-scrollbar flex flex-col gap-1 pr-1">
                {diagnosticsLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-1">
                    <span className="text-[#00E5FF]">{`>`}</span>
                    <p>{log}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="flex items-center gap-4 border-t border-white/5 pt-4 mt-6">
            <button
              onClick={runDiagnosticsTest}
              className="flex-1 flex items-center justify-center gap-2 font-mono text-[10px] font-bold tracking-wider py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer"
            >
              <RefreshCw size={13} /> PORT INJECTION TEST
            </button>
            <button
              onClick={toggleOverclock}
              className={`flex-1 flex items-center justify-center gap-2 font-mono text-[10px] py-2.5 border rounded-xl transition-all font-bold cursor-pointer tracking-wider ${isOverlocking ? 'bg-red-500/10 border-red-500/40 text-red-400 shadow-md shadow-red-500/10 animate-pulse' : 'bg-white/5 border-white/10 text-[#00E5FF] hover:bg-white/10'}`}
            >
              <Zap size={13} className={isOverlocking ? 'text-red-400' : 'text-[#8B5CF6]'} /> {isOverlocking ? 'OVERCLOCK ACTIVE' : 'ENGAGE OVERCLOCK'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
