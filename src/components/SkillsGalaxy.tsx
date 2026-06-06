import React, { useEffect, useRef, useState } from 'react';
import { SKILL_ITEMS } from '../data';
import { OrbitSkill } from '../types';
import { motion } from 'motion/react';
import { Cpu, ShieldCheck, Zap } from 'lucide-react';
import TechnicalProficiencyChart from './TechnicalProficiencyChart';

export default function SkillsGalaxy() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<OrbitSkill | null>(null);
  const [hoveredSkillName, setHoveredSkillName] = useState<string | null>(null);
  const skillsStateRef = useRef(
    SKILL_ITEMS.map((skill) => ({
      ...skill,
      angle: Math.random() * Math.PI * 2, // Assign random starting angle
    }))
  );

  // Initialize selected skill
  useEffect(() => {
    setSelectedSkill(SKILL_ITEMS[0]);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = 420);

    const handleResize = () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = 420;
      }
    };
    window.addEventListener('resize', handleResize);

    const centerX = width / 2;
    const centerY = height / 2;

    // Track mouse position on canvas
    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
      setHoveredSkillName(null);
    };

    const handleCanvasClick = () => {
      if (activeHoveredSkill) {
        setSelectedSkill(activeHoveredSkill);
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleCanvasClick);

    let activeHoveredSkill: OrbitSkill | null = null;

    const render = () => {
      ctx.fillStyle = '#0B0F14';
      ctx.fillRect(0, 0, width, height);

      // Draw reactor grid paths
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let r = 80; r < 240; r += 45) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw dynamic laser core
      const pulse = 1 + Math.sin(Date.now() * 0.003) * 0.08;
      const coreSize = 25 * pulse;
      const radGrad = ctx.createRadialGradient(centerX, centerY, 1, centerX, centerY, coreSize * 1.5);
      radGrad.addColorStop(0, 'rgba(0, 229, 255, 0.95)');
      radGrad.addColorStop(0.3, 'rgba(59, 130, 246, 0.7)');
      radGrad.addColorStop(0.7, 'rgba(139, 92, 246, 0.15)');
      radGrad.addColorStop(1, 'transparent');

      ctx.save();
      ctx.fillStyle = radGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreSize * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Core particle accents
      ctx.strokeStyle = '#00E5FF';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreSize + 8, Date.now() * 0.001, Date.now() * 0.001 + Math.PI * 0.8);
      ctx.stroke();

      ctx.strokeStyle = '#8B5CF6';
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreSize + 14, -Date.now() * 0.0007, -Date.now() * 0.0007 + Math.PI * 0.5);
      ctx.stroke();

      // Orbit computations
      let currentHover: typeof skillsStateRef.current[number] | null = null;
      let minHoverDist = 20; // Hover detection radius

      skillsStateRef.current.forEach((skill) => {
        // Adjust angles for orbit (3D feel)
        const isHovered = hoveredSkillName === skill.name;
        if (!isHovered) {
          skill.angle += 0.008 * skill.speed; // Increment angle
        }

        // Project coordinate math (X axis and compressed Y axis for pseudo-3D pitching perspective)
        const rx = skill.orbitRadius * 1.3;
        const ry = skill.orbitRadius * 0.45; // Flatten circle to ellipse
        const nodeX = centerX + Math.cos(skill.angle) * rx;
        const nodeY = centerY + Math.sin(skill.angle) * ry;

        // Visual depth rendering (size scaling based on distance representation)
        const zValue = Math.sin(skill.angle); // -1 = furthest back, +1 = closest front
        const scaleFactor = 0.7 + (zValue + 1) * 0.35; // Size scale bounds

        // Compute mouse distance
        const dx = mouseX - nodeX;
        const dy = mouseY - nodeY;
        const mouseDist = Math.hypot(dx, dy);

        if (mouseDist < minHoverDist) {
          minHoverDist = mouseDist;
          currentHover = skill;
        }

        // Draw individual orbit tracer paths
        ctx.strokeStyle = isHovered ? 'rgba(0, 229, 255, 0.18)' : 'rgba(59, 130, 246, 0.04)';
        ctx.lineWidth = isHovered ? 1.5 : 1;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Draw orbital connectors back to center core
        if (isHovered) {
          ctx.save();
          ctx.setLineDash([3, 4]);
          ctx.strokeStyle = 'rgba(0, 229, 255, 0.3)';
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.lineTo(nodeX, nodeY);
          ctx.stroke();
          ctx.restore();
        }

        // Draw nodes
        const shadowGlow = isHovered ? 12 : 4;
        ctx.save();
        ctx.shadowBlur = shadowGlow;
        ctx.shadowColor = skill.color;
        ctx.fillStyle = isHovered ? '#00e5ff' : skill.color;

        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 6 * scaleFactor, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Level percentage ring for hovered skills or high depth nodes
        if (scaleFactor > 0.8 || isHovered) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(nodeX, nodeY, (12 * scaleFactor), 0, Math.PI * 2);
          ctx.stroke();
        }

        // Render skill texts with clean mono typography
        ctx.fillStyle = isHovered ? '#F8FAFC' : 'rgba(248, 250, 252, 0.8)';
        ctx.font = isHovered 
          ? `bold 11px "JetBrains Mono", monospace` 
          : `${9 + Math.floor(scaleFactor * 2)}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(skill.name, nodeX, nodeY - 14 * scaleFactor);
      });

      // Update hover hook
      if (currentHover) {
        const item = currentHover as (typeof skillsStateRef.current)[number];
        setHoveredSkillName(item.name);
        activeHoveredSkill = item;
      } else {
        setHoveredSkillName(null);
        activeHoveredSkill = null;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('click', handleCanvasClick);
    };
  }, [hoveredSkillName]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="skills-galaxy">
      {/* 3D Orbiting Galaxy Container */}
      <div className="col-span-1 lg:col-span-7 bg-[#111827]/40 border border-cyan-400/10 rounded-lg p-2 relative overflow-hidden flex flex-col justify-center items-center">
        {/* HUD Overlay Details */}
        <div className="absolute top-4 left-4 text-[10px] text-gray-500 font-mono tracking-widest uppercase flex items-center gap-1.5 pointer-events-none select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
          ACTIVE ORBITAL LAB COMPLIANCE
        </div>

        <div className="absolute bottom-4 left-4 text-[9px] text-[#00E5FF]/60 font-mono pointer-events-none select-none">
          [MOUSE_ACTION]: HOVER NODES TO FREEZE // CLICK TO ANALYZE
        </div>

        <canvas
          ref={canvasRef}
          className="w-full h-[420px] max-w-full block bg-transparent"
        />
      </div>

      {/* Galaxy Selected Tech Diagnostic Side Panel */}
      <div className="col-span-1 lg:col-span-5 h-full flex flex-col justify-between">
        {(() => {
          const displayedSkill = (hoveredSkillName 
            ? SKILL_ITEMS.find((s) => s.name === hoveredSkillName) 
            : null) || selectedSkill || SKILL_ITEMS[0];

          return displayedSkill ? (
            <motion.div
              key={displayedSkill.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card-cyber p-6 rounded-lg border border-cyan-400/20 relative flex flex-col justify-between h-full min-h-[380px]"
            >
              {/* Corner visual tech accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00E5FF]" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#00E5FF]" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#00E5FF]" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00E5FF]" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono py-0.5 px-2 bg-cyan-400/10 border border-cyan-400/20 rounded text-[#00E5FF] uppercase">
                    {displayedSkill.category} System
                  </span>
                  <span className="text-xs text-gray-500 font-mono">ID: {displayedSkill.id.toUpperCase()}</span>
                </div>

                <div>
                  <h3 className="text-xl font-bold font-display text-white tracking-wide">{displayedSkill.name}</h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#3B82F6] font-mono mt-1">
                    <Cpu size={12} /> Embedded Hardware Integration Engine
                  </div>
                </div>

                {/* D3-based Technical Proficiency radar chart representation of skill depth */}
                <div className="flex justify-center border-y border-cyan-400/5 py-1">
                  <TechnicalProficiencyChart skill={displayedSkill} />
                </div>

                {/* Level indicators */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-gray-400">
                    <span>Engine Proficiency</span>
                    <span className="text-[#00E5FF] font-bold">{displayedSkill.level}%</span>
                  </div>
                  <div className="h-1 bg-gray-900 rounded-full overflow-hidden p-[1px] border border-cyan-400/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                      style={{ width: `${displayedSkill.level}%` }}
                    />
                  </div>
                </div>

                {/* Virtual Code diagnostic block */}
                <div className="bg-gray-950/80 p-2.5 rounded border border-gray-900 font-mono text-[9px] text-gray-400 space-y-0.5">
                  <span className="text-gray-600">// active runtime telemetry trace</span>
                  <div>
                    <span className="text-[#00E5FF]">import</span> module_telemetry
                  </div>
                  <div>
                    <span className="text-purple-400">def</span> <span className="text-blue-400">diagnose_system_integrity</span>():
                  </div>
                  <div>
                    &nbsp;&nbsp;core = module_telemetry.<span className="text-yellow-400">inspect</span>(<span className="text-green-300">"{displayedSkill.id}"</span>)
                  </div>
                  <div>
                    &nbsp;&nbsp;<span className="text-[#00E5FF]">return</span> core.status == <span className="text-[#00E5FF]">"STABLE"</span>
                  </div>
                </div>
              </div>

              {/* Micro Specs */}
              <div className="grid grid-cols-2 gap-3 mt-4 border-t border-cyan-400/10 pt-3 text-[10px] font-mono">
                <div className="flex items-center gap-1.5 text-gray-400">
                  <ShieldCheck size={14} className="text-[#00E5FF]" /> Active Security: OK
                </div>
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Zap size={14} className="text-[#3B82F6]" /> Frequency: Stable
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500 font-mono text-xs text-center border border-dashed border-cyan-400/10 rounded-lg p-6">
              Connecting diagnostic analyzer...
            </div>
          );
        })()}
      </div>
    </div>
  );
}
