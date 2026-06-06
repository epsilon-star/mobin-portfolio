import React, { useState, useEffect, useRef } from 'react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Code, ExternalLink, Activity, Network, Layers, GitFork } from 'lucide-react';

export default function ProjectNetwork() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(PROJECTS_DATA[0]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 350);

    const handleResize = () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight || 350;
      }
    };
    window.addEventListener('resize', handleResize);

    // Coordinate helpers based on state percentage offsets
    const getNodePos = (p: Project) => ({
      x: (p.coordinates.x / 100) * width,
      y: (p.coordinates.y / 100) * height,
    });

    let currentPulseOffset = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      currentPulseOffset += 0.05;

      // Render connected lines (neural connections)
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.1)';
      ctx.lineWidth = 1;

      for (let i = 0; i < PROJECTS_DATA.length; i++) {
        for (let j = i + 1; j < PROJECTS_DATA.length; j++) {
          const p1 = getNodePos(PROJECTS_DATA[i]);
          const p2 = getNodePos(PROJECTS_DATA[j]);

          // Draw neon path
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();

          // Render high-speed traveling energy particle nodes
          const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
          const speedFactor = 0.003;
          const progress = ((Date.now() * speedFactor) % dist) / dist;

          const dotX = p1.x + (p2.x - p1.x) * progress;
          const dotY = p1.y + (p2.y - p1.y) * progress;

          ctx.fillStyle = '#00E5FF';
          ctx.beginPath();
          ctx.arc(dotX, dotY, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw background coordinate reference circles
      PROJECTS_DATA.forEach((proj) => {
        const { x, y } = getNodePos(proj);
        const active = selectedProject?.id === proj.id;

        // Glowing outer pulse ring
        ctx.strokeStyle = active ? 'rgba(0, 229, 255, 0.4)' : 'rgba(59, 130, 246, 0.08)';
        ctx.beginPath();
        const pulseRadius = 15 + Math.sin(currentPulseOffset) * 4;
        ctx.arc(x, y, pulseRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = active ? '#00E5FF' : '#3B82F6';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [selectedProject]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="project-network">
      {/* Network Connectivity Canvas Panel */}
      <div className="col-span-1 lg:col-span-7 bg-[#111827]/40 border border-cyan-400/10 rounded-lg p-4 relative overflow-hidden flex flex-col justify-between min-h-[350px]">
        {/* Holographic scanner layout context */}
        <div className="absolute top-4 left-4 text-[10px] text-gray-500 font-mono tracking-wider uppercase flex items-center gap-2">
          <Network size={12} className="text-[#00E5FF] animate-pulse" /> PROJECTS_INTEGRITY_INDEX
        </div>

        <div className="absolute top-4 right-4 text-[10px] text-gray-500 font-mono">
          SECURE STATUS: DEPLOYED
        </div>

        {/* Hover Click interactive coordinate points */}
        <div className="absolute inset-0 z-10">
          {PROJECTS_DATA.map((proj) => {
            const active = selectedProject?.id === proj.id;
            return (
              <button
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group focus:outline-none cursor-pointer"
                style={{ left: `${proj.coordinates.x}%`, top: `${proj.coordinates.y}%` }}
              >
                {/* Embedded dynamic project tag block */}
                <div className={`absolute bottom-full mb-1 py-1 px-2 font-mono text-[9px] border rounded select-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none duration-150 flex flex-col items-center gap-0.5 ${active ? 'bg-[#0B0F14]/95 border-[#00E5FF] text-white' : 'bg-gray-950/95 border-gray-800 text-gray-400'}`}>
                  <span className="font-semibold">{proj.title}</span>
                  <span className="text-[8px] text-[#00E5FF] opacity-90">⏱ {proj.readingTime || 4} min tech depth</span>
                </div>
              </button>
            );
          })}
        </div>

        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

        {/* Dynamic network metrics */}
        <div className="mt-auto z-10 pt-4 flex justify-between items-center text-[10px] font-mono border-t border-cyan-400/10 text-gray-500 select-none">
          <div>TOPOGRAPHY: SYNAPSE MESH v1.2</div>
          <div>ACTIVE NODES: {PROJECTS_DATA.length}/4</div>
        </div>
      </div>

      {/* Selected Project Technical Telemetry Deck */}
      <div className="col-span-1 lg:col-span-5">
        <AnimatePresence mode="wait">
          {selectedProject && (
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="glass-card-cyber p-6 rounded-lg border border-cyan-400/20 relative flex flex-col justify-between h-full min-h-[350px]"
            >
              {/* Corner tech lines */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00E5FF]" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00E5FF]" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#00E5FF]" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#00E5FF]" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  {/* Status Indicator */}
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded border ${selectedProject.status === 'deployed' ? 'bg-cyan-950/30 border-cyan-400/30 text-[#00E5FF]' : 'bg-purple-950/30 border-purple-400/30 text-purple-400'}`}>
                      ● {selectedProject.status}
                    </span>
                    <span className="text-[9px] font-mono text-[#00E5FF]/80 px-2 py-0.5 bg-cyan-950/25 border border-cyan-500/20 rounded uppercase">
                      ⏱ {selectedProject.readingTime || 4} min depth
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase flex items-center gap-1">
                    <Activity size={10} /> CORE READY
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold font-display text-white tracking-wide">{selectedProject.title}</h3>
                  <p className="text-sm text-gray-400 mt-2 leading-relaxed">{selectedProject.description}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">FIRMWARE REPERTOIRE:</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-mono px-2 py-0.5 bg-gray-900 border border-gray-800 text-gray-300 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.systemSpecs && (
                  <div className="space-y-1 bg-gray-950/40 p-3 rounded border border-gray-800 text-[10px] font-mono mt-4 text-gray-400">
                    <p className="text-[#3B82F6] font-bold flex items-center gap-1">
                      <Layers size={10} /> SYSTEM METRICS:
                    </p>
                    <p>{selectedProject.systemSpecs}</p>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3 border-t border-cyan-400/10 pt-4 mt-6">
                {selectedProject.links.github && (
                  <a
                    href={selectedProject.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 font-mono text-[11px] py-2 bg-gray-900 hover:bg-gray-800 border border-[#00E5FF]/20 text-white rounded transition-colors"
                  >
                    <Code size={13} className="text-[#00E5FF]" /> CODE DIRECTORY
                  </a>
                )}
                <button
                  onClick={() => alert(`Launching system testbed for: ${selectedProject.title}. All local hardware registers responded with status:OK`)}
                  className="flex-1 flex items-center justify-center gap-2 font-mono text-[11px] py-2 bg-gradient-to-right from-cyan-400 to-blue-500 hover:brightness-110 text-[#0B0F14] font-bold rounded transition-colors"
                >
                  <ExternalLink size={13} /> COMMENCE SIM
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
