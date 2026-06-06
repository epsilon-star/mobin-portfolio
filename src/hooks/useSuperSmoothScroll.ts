import { useEffect, useRef } from 'react';

export default function useSuperSmoothScroll() {
  const scrollData = useRef({
    targetY: 0,
    currentY: 0,
    animationFrameId: 0,
  });

  useEffect(() => {
    // Only apply momentum scrolling to desktop pointer environments
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const data = scrollData.current;
    data.targetY = window.scrollY;
    data.currentY = window.scrollY;

    const handleWheel = (e: WheelEvent) => {
      // Avoid intercepting if there is an open overlay/popup containing local scrollable areas
      const isScrollableOverlay = (e.target as HTMLElement)?.closest('.cyber-scrollbar, textarea, pre');
      if (isScrollableOverlay) return;

      // Prevent jerky standard instant scroll updates
      e.preventDefault();

      // Retrieve maximum allowed document scroll dimensions
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      // Accumulate target coordinates based on wheel scroll delta with slick multiplier
      data.targetY = Math.max(0, Math.min(maxScroll, data.targetY + e.deltaY * 0.9));

      // Fire physics frame loop if idle
      if (!data.animationFrameId) {
        data.animationFrameId = requestAnimationFrame(updateScrollSmoothly);
      }
    };

    const updateScrollSmoothly = () => {
      const diff = data.targetY - data.currentY;

      // Snap and idle once within close distance
      if (Math.abs(diff) < 0.15) {
        data.currentY = data.targetY;
        window.scrollTo(0, data.currentY);
        data.animationFrameId = 0;
        return;
      }

      // Viscous dampening factor (0.075) for high-end floating momentum
      data.currentY += diff * 0.075;
      window.scrollTo(0, data.currentY);

      data.animationFrameId = requestAnimationFrame(updateScrollSmoothly);
    };

    const handleExternalScroll = () => {
      // Align target trackers when system triggers manual anchor scrollIntoView
      if (!data.animationFrameId) {
        data.targetY = window.scrollY;
        data.currentY = window.scrollY;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleExternalScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleExternalScroll);
      if (data.animationFrameId) {
        cancelAnimationFrame(data.animationFrameId);
      }
    };
  }, []);
}
