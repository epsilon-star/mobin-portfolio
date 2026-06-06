import React from 'react';
import { motion } from 'motion/react';

export default function SectionDivider() {
  return (
    <div className="relative w-full py-16 flex items-center justify-center overflow-hidden select-none">
      {/* Circuit board vector traces */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <svg width="100%" height="40" className="w-full text-cyan-500/30" preserveAspectRatio="none">
          {/* Main bus network line */}
          <line x1="0" y1="20" x2="100%" y2="20" stroke="currentColor" strokeWidth="1" />
          
          {/* Auxiliary traces left branching */}
          <path d="M 12% 20 L 15% 8 L 22% 8" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M 32% 20 L 34% 32 L 39% 32" fill="none" stroke="currentColor" strokeWidth="1" />
          
          {/* Auxiliary traces right branching */}
          <path d="M 68% 20 L 71% 8 L 78% 8" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M 85% 20 L 87% 32 L 92% 32" fill="none" stroke="currentColor" strokeWidth="1" />
          
          {/* Terminating circuit micro-nodes */}
          <circle cx="22%" cy="8" r="2.5" className="fill-cyan-400 animate-pulse" />
          <circle cx="39%" cy="32" r="2.5" className="fill-blue-400" />
          <circle cx="78%" cy="8" r="2.5" className="fill-purple-400" />
          <circle cx="92%" cy="32" r="2.5" className="fill-[#00E5FF] animate-pulse" />
        </svg>
      </div>

      {/* Glowing physical capacitor diamond in the middle */}
      <div className="relative z-10 flex items-center gap-6">
        <div className="w-20 md:w-40 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-500/40 to-cyan-400" />
        
        <div className="relative w-8 h-8 flex items-center justify-center">
          {/* Multi-layered sci-fi pulse rings */}
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 rounded-full bg-[#00E5FF]/20 blur-sm"
          />
          <motion.div
            animate={{
              scale: [1, 1.8, 1],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: 1.5,
              ease: "easeInOut",
            }}
            className="absolute inset-[-4px] rounded-full bg-blue-500/10 blur-md pointer-events-none"
          />
          {/* Main Core microchip node representing system power flow */}
          <div className="w-3.5 h-3.5 bg-[#0b0f14] border-2 border-[#00E5FF] rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.6)]">
            <div className="w-1 h-1 bg-[#00E5FF] rounded-full animate-ping" />
          </div>
        </div>

        <div className="w-20 md:w-40 h-[1.5px] bg-gradient-to-l from-transparent via-cyan-500/40 to-cyan-400" />
      </div>

      {/* High-speed signal scanline sweeping continuously */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1.5px] pointer-events-none">
        <motion.div
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-1/5 h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#00E5FF]"
        />
      </div>
    </div>
  );
}
