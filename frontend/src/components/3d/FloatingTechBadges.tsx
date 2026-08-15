import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Layers, Server, Database, Terminal, Code2 } from 'lucide-react';

const badges = [
  { name: 'Java 21', icon: <Coffee className="w-4 h-4 text-amber-500" />, delay: 0, x: -20, y: -40 },
  { name: 'Spring Boot', icon: <Server className="w-4 h-4 text-emerald-500" />, delay: 1, x: 80, y: -60 },
  { name: 'React & TS', icon: <Layers className="w-4 h-4 text-cyan-400" />, delay: 2, x: 100, y: 70 },
  { name: 'MySQL', icon: <Database className="w-4 h-4 text-blue-400" />, delay: 1.5, x: -90, y: 60 },
  { name: 'Linux CLI', icon: <Terminal className="w-4 h-4 text-violet-400" />, delay: 0.5, x: -100, y: -10 },
  { name: 'DSA Mastery', icon: <Code2 className="w-4 h-4 text-rose-400" />, delay: 2.5, x: 60, y: -10 },
];

export const FloatingTechBadges: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden hidden lg:block">
      {badges.map((badge, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0.7, 1, 0.7],
            y: [badge.y, badge.y - 14, badge.y],
            x: [badge.x, badge.x + (idx % 2 === 0 ? 8 : -8), badge.x],
          }}
          transition={{
            duration: 5 + idx,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: badge.delay,
          }}
          style={{
            top: `${50 + (idx % 3) * 15}%`,
            left: `${50 + ((idx * 37) % 70) - 35}%`,
          }}
          className="absolute z-10"
        >
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium font-mono
            bg-white/80 dark:bg-[#12162A]/85 backdrop-blur-xl border border-amber-900/10 dark:border-indigo-500/30
            shadow-lg shadow-indigo-500/10 dark:shadow-indigo-500/20 text-slate-800 dark:text-slate-200">
            {badge.icon}
            <span>{badge.name}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
