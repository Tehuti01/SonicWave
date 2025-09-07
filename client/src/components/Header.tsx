import React from 'react';
import { Link } from 'wouter';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-20 items-center justify-between bg-black/30 px-10 backdrop-blur-md">
      <Link href="/">
        <a className="flex items-center gap-4 cursor-pointer">
          <svg className="h-8 w-8 text-[#00FFFF]" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="#00FFFF"></path>
          </svg>
          <h1 className="text-2xl font-bold tracking-wider text-white">SONIC AI</h1>
        </a>
      </Link>
      <nav className="flex items-center gap-12">
        <Link href="/#features"><a className="nav-link text-sm font-medium uppercase tracking-widest text-gray-300 transition-colors">Features</a></Link>
        <Link href="/pricing"><a className="nav-link text-sm font-medium uppercase tracking-widest text-gray-300 transition-colors">Pricing</a></Link>
        <Link href="/dashboard"><a className="nav-link text-sm font-medium uppercase tracking-widest text-gray-300 transition-colors">Dashboard</a></Link>
      </nav>
      <div className="flex items-center gap-4">
        <button
          onClick={() => alert('Login functionality to be implemented!')}
          className="btn-ghost rounded-lg border-2 border-cyan-400/50 px-6 py-2 text-sm font-bold uppercase tracking-widest text-cyan-400 transition-all"
        >
          Log In
        </button>
        <button
          onClick={() => alert('Sign Up functionality to be implemented!')}
          className="btn-cyan rounded-lg bg-[#00FFFF] px-6 py-2.5 text-sm font-bold uppercase tracking-widest text-black transition-all"
        >
          Sign Up
        </button>
      </div>
    </header>
  );
}
