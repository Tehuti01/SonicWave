import React from 'react';
import { Link } from 'wouter';

export function MenuBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-40 flex h-16 items-center justify-end bg-black/50 px-10 backdrop-blur-sm border-b border-white/10">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-cyan-400">PRO TIER</span>
          <span className="material-symbols-outlined text-green-400 text-xl">
            verified
          </span>
        </div>

        <button
          onClick={() => alert('Settings page to be implemented!')}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-2xl">
            settings
          </span>
        </button>

        <Link href="/profile">
          <a className="cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="User Profile"
              className="h-10 w-10 rounded-full border-2 border-cyan-400/50 object-cover"
            />
          </a>
        </Link>
      </div>
    </div>
  );
}
