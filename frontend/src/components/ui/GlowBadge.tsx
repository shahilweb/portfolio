import React from 'react';

interface GlowBadgeProps {
  children: React.ReactNode;
  variant?: 'green' | 'indigo' | 'cyan' | 'amber' | 'purple' | 'violet' | 'lavender';
  pulse?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export const GlowBadge: React.FC<GlowBadgeProps> = ({
  children,
  variant = 'violet',
  pulse = false,
  className = '',
  icon
}) => {
  const styles = {
    violet: {
      bg: 'bg-violet-500/10',
      text: 'text-violet-200',
      border: 'border-violet-400/25',
      dot: 'bg-violet-400',
      glow: 'shadow-violet-500/15'
    },
    lavender: {
      bg: 'bg-violet-500/10',
      text: 'text-violet-200',
      border: 'border-violet-300/25',
      dot: 'bg-violet-300',
      glow: 'shadow-violet-500/15'
    },
    purple: {
      bg: 'bg-purple-500/10',
      text: 'text-purple-200',
      border: 'border-purple-400/25',
      dot: 'bg-purple-400',
      glow: 'shadow-purple-500/15'
    },
    green: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-300',
      border: 'border-emerald-500/30',
      dot: 'bg-emerald-400',
      glow: 'shadow-emerald-500/20'
    },
    cyan: {
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-300',
      border: 'border-cyan-500/30',
      dot: 'bg-cyan-400',
      glow: 'shadow-cyan-500/20'
    },
    indigo: {
      bg: 'bg-indigo-500/10',
      text: 'text-indigo-200',
      border: 'border-indigo-400/25',
      dot: 'bg-indigo-400',
      glow: 'shadow-indigo-500/15'
    },
    amber: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-300',
      border: 'border-amber-500/30',
      dot: 'bg-amber-400',
      glow: 'shadow-amber-500/20'
    },
  };

  const current = styles[variant as keyof typeof styles] || styles.violet;

  return (
    <span
      className={`
        inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium
        border backdrop-blur-md shadow-sm transition-all duration-200
        ${current.bg} ${current.text} ${current.border} ${current.glow}
        ${className}
      `}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${current.dot} opacity-75`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${current.dot}`} />
        </span>
      )}
      {icon && <span>{icon}</span>}
      <span>{children}</span>
    </span>
  );
};



