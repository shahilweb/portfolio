import React from 'react';

interface GlowBadgeProps {
  children: React.ReactNode;
  variant?: 'green' | 'indigo' | 'cyan' | 'amber' | 'purple';
  pulse?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export const GlowBadge: React.FC<GlowBadgeProps> = ({
  children,
  variant = 'indigo',
  pulse = false,
  className = '',
  icon
}) => {
  const styles = {
    green: {
      bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
      text: 'text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-500/30',
      dot: 'bg-emerald-500',
      glow: 'shadow-emerald-500/20'
    },
    indigo: {
      bg: 'bg-indigo-500/10 dark:bg-indigo-500/15',
      text: 'text-indigo-700 dark:text-indigo-300',
      border: 'border-indigo-500/30',
      dot: 'bg-indigo-500',
      glow: 'shadow-indigo-500/20'
    },
    cyan: {
      bg: 'bg-cyan-500/10 dark:bg-cyan-500/15',
      text: 'text-cyan-700 dark:text-cyan-300',
      border: 'border-cyan-500/30',
      dot: 'bg-cyan-500',
      glow: 'shadow-cyan-500/20'
    },
    amber: {
      bg: 'bg-amber-500/10 dark:bg-amber-500/15',
      text: 'text-amber-800 dark:text-amber-300',
      border: 'border-amber-500/30',
      dot: 'bg-amber-500',
      glow: 'shadow-amber-500/20'
    },
    purple: {
      bg: 'bg-purple-500/10 dark:bg-purple-500/15',
      text: 'text-purple-700 dark:text-purple-300',
      border: 'border-purple-500/30',
      dot: 'bg-purple-500',
      glow: 'shadow-purple-500/20'
    }
  };

  const current = styles[variant];

  return (
    <span
      className={`
        inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium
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
