import React from 'react';

type BadgeVariant = 'accent' | 'neutral' | 'outline';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const STYLES: Record<BadgeVariant, string> = {
  accent: 'bg-accent/15 text-accent border border-accent/25',
  neutral: 'bg-elevated text-ink/85 border border-transparent',
  outline: 'bg-transparent text-muted border border-line',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${STYLES[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
