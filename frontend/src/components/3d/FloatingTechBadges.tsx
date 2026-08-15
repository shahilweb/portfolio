import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Server, Code2, Cloud, FileCode2, Container } from 'lucide-react';

const badges = [
  { name: 'Python Dev', icon: <FileCode2 className="w-3.5 h-3.5 text-violet-400" />, delay: 0, x: -35, y: -45 },
  { name: 'AWS & Cloud', icon: <Cloud className="w-3.5 h-3.5 text-indigo-400" />, delay: 1, x: 85, y: -65 },
  { name: 'Spring Boot', icon: <Server className="w-3.5 h-3.5 text-purple-400" />, delay: 1.8, x: -90, y: 55 },
  { name: 'React & TS', icon: <Layers className="w-3.5 h-3.5 text-violet-300" />, delay: 2.2, x: 95, y: 65 },
  { name: 'Docker / Linux', icon: <Container className="w-3.5 h-3.5 text-cyan-400" />, delay: 0.6, x: -100, y: -10 },
  { name: 'DSA Mastery', icon: <Code2 className="w-3.5 h-3.5 text-indigo-300" />, delay: 2.6, x: 65, y: -5 },
];

export const FloatingTechBadges: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden hidden xl:block">
      {badges.map((badge, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0.5, 0.8, 0.5],
            y: [badge.y, badge.y - 10, badge.y],
            x: [badge.x, badge.x + (idx % 2 === 0 ? 5 : -5), badge.x],
          }}
          transition={{
            duration: 6.0 + idx,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: badge.delay,
          }}
          style={{
            top: `${50 + (idx % 3) * 15}%`,
            left: `${50 + ((idx * 37) % 70) - 35}%`,
            willChange: 'transform, opacity',
          }}
          className="absolute z-10"
        >
          <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium font-mono
            bg-[#0C0B1B]/80 backdrop-blur-md border border-violet-400/25
            shadow-lg shadow-black/40 text-slate-200">
            {badge.icon}
            <span>{badge.name}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};



