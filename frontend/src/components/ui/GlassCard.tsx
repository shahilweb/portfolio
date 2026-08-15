import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  glowColor?: 'indigo' | 'violet' | 'cyan' | 'gold';
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glow = false,
  glowColor = 'indigo',
  hoverEffect = true,
  ...props
}) => {
  const glowStyles = {
    indigo: 'hover:shadow-[0_0_30px_rgba(99,102,241,0.25)] hover:border-indigo-500/40',
    violet: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] hover:border-violet-500/40',
    cyan: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.25)] hover:border-cyan-500/40',
    gold: 'hover:shadow-[0_0_30px_rgba(197,155,39,0.25)] hover:border-amber-500/40',
  };

  return (
    <motion.div
      className={`
        relative rounded-2xl overflow-hidden
        bg-white/70 dark:bg-[#0F1322]/75 
        backdrop-blur-xl border border-amber-900/10 dark:border-indigo-500/15
        shadow-sm dark:shadow-2xl
        transition-all duration-300
        ${hoverEffect ? `${glowStyles[glowColor]} hover:-translate-y-1` : ''}
        ${className}
      `}
      {...props}
    >
      {glow && (
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      )}
      {children}
    </motion.div>
  );
};
