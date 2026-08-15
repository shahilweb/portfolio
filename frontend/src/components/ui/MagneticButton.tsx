import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  variant?: 'primary' | 'secondary' | 'outline' | 'glass' | 'ghost';
  icon?: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  download,
  variant = 'primary',
  icon
}) => {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.3;
    const y = (clientY - (top + height / 2)) * 0.3;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variants = {
    primary: `
      bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 
      hover:from-indigo-500 hover:via-violet-500 hover:to-indigo-600 
      text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 
      border border-indigo-400/30
    `,
    secondary: `
      bg-gradient-to-r from-amber-600 to-amber-700 dark:from-violet-700 dark:to-indigo-800
      hover:from-amber-500 hover:to-amber-600 dark:hover:from-violet-600 dark:hover:to-indigo-700
      text-white shadow-lg shadow-amber-600/20 dark:shadow-violet-600/30
      border border-amber-400/30 dark:border-violet-400/30
    `,
    outline: `
      bg-white/40 dark:bg-white/5 
      hover:bg-white/80 dark:hover:bg-white/10 
      text-slate-800 dark:text-white 
      border border-amber-900/20 dark:border-indigo-400/30 
      backdrop-blur-md shadow-sm
    `,
    glass: `
      bg-white/60 dark:bg-[#12162A]/70 
      hover:bg-white/90 dark:hover:bg-[#181E38]/90 
      text-slate-900 dark:text-slate-100 
      border border-amber-900/15 dark:border-indigo-500/30 
      backdrop-blur-xl shadow-md hover:shadow-indigo-500/20
    `,
    ghost: `
      bg-transparent hover:bg-slate-500/10 
      text-slate-700 dark:text-slate-300 
      hover:text-slate-900 dark:hover:text-white
    `
  };

  const content = (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 250, damping: 15, mass: 0.2 }}
      className={`
        inline-flex items-center justify-center gap-2.5 px-6 py-3.5 
        rounded-xl font-medium text-sm md:text-base cursor-pointer
        transition-all duration-200 select-none group
        ${variants[variant]}
        ${className}
      `}
      onClick={onClick}
    >
      {icon && <span className="transition-transform group-hover:scale-110 duration-200">{icon}</span>}
      <span>{children}</span>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        download={download}
        className="inline-block"
      >
        {content}
      </a>
    );
  }

  return content;
};
