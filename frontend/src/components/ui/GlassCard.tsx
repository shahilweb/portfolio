import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  glowColor?: 'indigo' | 'violet' | 'lavender' | 'cyan';
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glow = false,
  glowColor = 'violet',
  hoverEffect = true,
  ...props
}) => {
  const glowStyles = {
    violet: 'hover:shadow-[0_0_30px_rgba(167,139,250,0.16)] hover:border-violet-400/35',
    lavender: 'hover:shadow-[0_0_30px_rgba(196,181,253,0.18)] hover:border-violet-300/35',
    indigo: 'hover:shadow-[0_0_30px_rgba(129,140,248,0.16)] hover:border-indigo-400/35',
    cyan: 'hover:shadow-[0_0_30px_rgba(56,189,248,0.18)] hover:border-cyan-400/35',
  };

  return (
    <motion.div
      className={`
        relative rounded-2xl overflow-hidden
        bg-white/[0.045]
        backdrop-blur-xl border border-violet-500/15 dark:border-violet-400/20
        shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]
        transition-all duration-300
        ${hoverEffect ? `${glowStyles[glowColor]} hover:-translate-y-1 hover:bg-white/[0.065]` : ''}
        ${className}
      `}
      {...props}
    >
      {glow && (
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
      )}
      {children}
    </motion.div>
  );
};




