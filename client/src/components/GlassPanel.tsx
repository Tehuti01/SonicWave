import React from 'react';

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassPanel({ children, className = '' }: GlassPanelProps) {
  return (
    <div
      className={`
        bg-gradient-to-br from-white/5 to-white/10
        backdrop-blur-lg
        rounded-2xl
        shadow-2xl
        ring-1 ring-inset ring-white/10
        ${className}
      `}
    >
      {children}
    </div>
  );
}
