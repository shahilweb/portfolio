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
      bg-gradient-to-r from-violet-600 via-purple-600 to-violet-500
      hover:from-violet-500 hover:via-purple-500 hover:to-violet-400
      text-white font-semibold shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 
      border border-violet-400/30
    `,
    secondary: `
      bg-[#0D0B1E] hover:bg-[#14122E]
      text-white shadow-md shadow-black/30
      border border-violet-400/25
    `,
    outline: `
      bg-white/[0.045] hover:bg-violet-500/15
      text-slate-100 hover:text-white
      border border-violet-500/25 hover:border-violet-400/40
      backdrop-blur-md shadow-sm
    `,
    glass: `
      bg-white/[0.045] hover:bg-white/[0.08]
      text-slate-100 hover:text-white
      border border-violet-500/20 hover:border-violet-400/35
      backdrop-blur-xl shadow-md hover:shadow-violet-500/15
    `,
    ghost: `
      bg-transparent hover:bg-violet-500/10 
      text-slate-300 hover:text-white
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

