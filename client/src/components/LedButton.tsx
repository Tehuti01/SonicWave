import React from 'react';

interface LedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  active?: boolean;
}

export function LedButton({ children, className = '', active = false, ...props }: LedButtonProps) {
  return (
    <button
      className={`
        font-bold text-white
        py-3 px-8 rounded-full
        transition-all duration-300
        border
        shadow-lg

        relative

        hover:scale-105
        active:scale-100 active:shadow-inner

        group
        ${active ? 'border-blue-300/50 animate-none' : 'border-blue-400/30 animate-pulse-glow'}
        ${className}
      `}
      {...props}
    >
      <span
        className={`
          absolute inset-0 rounded-full
          bg-gradient-to-b
          group-hover:animate-none
          ${active ? 'from-blue-400/90 to-blue-600/90 animate-none' : 'from-blue-500/80 to-blue-700/80 animate-breathing-led'}
        `}
      ></span>
      <span className="absolute inset-0 shadow-inner rounded-full opacity-50"></span>
      <span className="relative">
        {children}
      </span>
    </button>
  );
}
