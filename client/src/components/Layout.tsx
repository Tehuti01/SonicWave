import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { MenuBar } from './MenuBar';

interface LayoutProps {
  children: React.ReactNode;
  variant?: 'marketing' | 'app';
}

export function Layout({ children, variant = 'marketing' }: LayoutProps) {
  return (
    <div className="relative flex size-full min-h-screen flex-col bg-[#0A0A0A] group/design-root overflow-x-hidden">
      {variant === 'marketing' && <Header />}
      {variant === 'app' && <MenuBar />}

      <main className={`flex-grow ${variant === 'app' ? 'pt-16' : ''}`}>
        {children}
      </main>

      {variant === 'marketing' && <Footer />}
    </div>
  );
}
