import React from 'react';
import { TIMELINE_MILESTONES } from '../data';
import { Milestone } from '../types';
import { motion } from 'motion/react';
import { Calendar, Award, Star, BookOpen } from 'lucide-react';

export default function Timeline() {
  return (
    <div className="relative py-4" id="journey-timeline">
      {/* Background vertical high-contrast line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-bottom from-[#00E5FF] via-[#3B82F6] to-[#8B5CF6] opacity-35" />

      {/* Map Milestones */}
      <div className="space-y-12">
        {TIMELINE_MILESTONES.map((milestone, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div
              key={milestone.id}
              className={`flex flex-col md:flex-row items-stretch justify-between relative ${isEven ? 'md:flex-row-reverse' : ''}`}
            >
               {/* Centered blinking node on timeline line */}
              <div className="absolute left-4 md:left-1/2 -translate-x-[7px] top-6 w-3.5 h-3.5 rounded-full bg-[#0B0F14] border-2 border-[#00E5FF] shadow-[0_0_10px_#00E5FF] z-10" />

              {/* Grid content box */}
              <div className="w-full md:w-[46%] pl-10 md:pl-0">
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-white/5 border border-white/10 p-6 rounded-3xl relative backdrop-blur-lg shadow-xl shadow-[#00E5FF]/5"
                >
                  {/* Header metadata block */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3 mb-4 select-none">
                    <span className="flex items-center gap-1.5 text-[11px] font-mono text-[#00E5FF] font-medium">
                      <Calendar size={13} /> {milestone.date}
                    </span>
                    <span className="text-[9px] font-mono tracking-[0.1em] text-[#3B82F6] uppercase bg-[#3B82F6]/10 px-2.5 py-0.5 rounded-full border border-blue-500/20 font-semibold">
                      {milestone.organization}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div>
                    <h3 className="text-base font-bold font-display text-white tracking-wide flex items-center gap-2">
                      {milestone.type === 'education' ? (
                        <BookOpen size={16} className="text-[#8B5CF6]" />
                      ) : (
                        <Star size={16} className="text-[#00E5FF]" />
                      )}
                      {milestone.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-sans mt-2.5 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>

                  {/* Key checklist bullet details */}
                  <ul className="mt-4 space-y-2.5 pt-3 border-t border-white/5">
                    {milestone.details.map((detail, index) => (
                      <li key={index} className="flex gap-2 text-[11px] font-mono text-slate-350 leading-relaxed">
                        <span className="text-[#00E5FF] select-none opacity-60">{`//`}</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Achievement Metric Tag */}
                  {milestone.achievementMetric && (
                    <div className="mt-4 bg-[#00E5FF]/5 px-3 py-2.5 rounded-xl border border-[#00E5FF]/10 flex items-center gap-2.5 text-[10px] font-mono select-none">
                      <Award size={14} className="text-[#00E5FF]" />
                      <span className="text-slate-400 font-medium">ACHIEVEMENT METRIC:</span>
                      <span className="text-white font-bold">{milestone.achievementMetric}</span>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Space compensator for desktop grid layout */}
              <div className="hidden md:block w-[46%]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
