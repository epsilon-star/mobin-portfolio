import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CyberCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Inertial physics settings for a high-tech trailing effect
  const primarySpringConfig = { damping: 24, stiffness: 260, mass: 0.5 };
  const smoothX = useSpring(cursorX, primarySpringConfig);
  const smoothY = useSpring(cursorY, primarySpringConfig);

  useEffect(() => {
    // Detect mobile touch pointer representing coarse coordinates
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (target) {
        // Auto-detect interactive elements to trigger cursor transformation
        const isInteractive = target.closest('a, button, [role="button"], .cursor-pointer, canvas, input, select, textarea') !== null;
        setIsHovered(isInteractive);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Apply global styled cursor hide rule
    document.documentElement.classList.add('cyber-cursor-active');

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.documentElement.classList.remove('cyber-cursor-active');
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* 1. Primary Central Cyber Dot (Immediate tracking with spring) */}
      <motion.div
        className="fixed w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF] pointer-events-none z-50 mix-blend-screen"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isClicking ? 0.6 : isHovered ? 1.4 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* 2. Outer Technical Reticle Ring (Delayed smooth trailing spring) */}
      <motion.div
        className="fixed w-8 h-8 rounded-full border border-cyan-400/30 flex items-center justify-center pointer-events-none z-50 mix-blend-screen"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isClicking ? 0.7 : isHovered ? 1.8 : 1.1,
          rotate: isHovered ? 90 : 0,
          borderColor: isHovered ? 'rgba(0, 229, 255, 0.8)' : 'rgba(0, 229, 255, 0.3)',
        }}
        transition={{
          rotate: { duration: 0.45, ease: 'easeOut' },
          scale: { type: 'spring', damping: 15 },
        }}
      >
        {/* Reticle corner dash tick accents */}
        <span className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-[#00E5FF] opacity-60" />
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-[#00E5FF] opacity-60" />
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-0.5 bg-[#00E5FF] opacity-60" />
        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-0.5 bg-[#00E5FF] opacity-60" />
      </motion.div>

      {/* 3. Immersive Radar Scanning Ring (Rotating outer telemetry tracer) */}
      <motion.div
        className="fixed w-12 h-12 rounded-full border border-dashed border-purple-500/15 pointer-events-none z-49 mix-blend-screen"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          rotate: 360,
          scale: isHovered ? 1.4 : 1,
        }}
        transition={{
          rotate: { repeat: Infinity, duration: 8, ease: 'linear' },
          scale: { duration: 0.3 }
        }}
      />
    </>
  );
}
