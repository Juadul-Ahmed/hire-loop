"use client";

import React, { useState } from "react";
import { Button, Link } from "@heroui/react";

export default function JobNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-zinc-950/40 backdrop-blur-md border-b border-zinc-800/50 sticky top-0 z-50 px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left Side: Logo/Brand Section */}
        <div className="flex items-center gap-2">
          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="sm:hidden text-zinc-400 hover:text-white p-1"
            aria-label="Toggle Navigation Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Programming Hero Custom Logo */}
          <Link href="/" className="flex items-center gap-2 group decoration-transparent">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-fuchsia-500 flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-fuchsia-500/20">
              P
            </div>
            <div className="flex flex-col leading-none text-white">
              <span className="text-xs font-semibold tracking-wide text-zinc-300">Programming</span>
              <span className="text-base font-bold tracking-tight">Hero</span>
            </div>
          </Link>
        </div>

        {/* Right-Aligned Navigation & Action Section */}
        <div className="hidden sm:flex items-center gap-5 ml-auto">
          
          {/* Floating Capsule Navigation Box */}
          <ul className="flex items-center gap-6 bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl px-6 py-2 rounded-full list-none m-0">
            <li>
              <Link className="text-zinc-300 hover:text-white text-sm font-medium transition-colors" href="/browse-jobs">
                Browse Jobs
              </Link>
            </li>
            <li>
              <Link className="text-zinc-300 hover:text-white text-sm font-medium transition-colors" href="/company">
                Company
              </Link>
            </li>
            <li>
              <Link className="text-zinc-300 hover:text-white text-sm font-medium transition-colors" href="/pricing">
                Pricing
              </Link>
            </li>
          </ul>

          {/* Visual Vertical Divider */}
          <div className="h-4 w-[1px] bg-zinc-800 mx-1" />
          
          {/* Sign In Link */}
          <Link className="text-violet-400 hover:text-violet-300 text-sm font-medium transition-colors" href="/signin">
            Sign In
          </Link>
          
          {/* Get Started CTA Button */}
          <Button 
            as={Link} 
            href="/get-started" 
            className="bg-rose-50 text-zinc-900 font-semibold px-5 py-2 rounded-xl hover:bg-rose-100 transition-all text-sm"
          >
            Get Started
          </Button>
        </div>

        {/* Action Button for Mobile views */}
        <div className="sm:hidden flex items-center">
          <Button 
            as={Link} 
            href="/get-started" 
            size="sm"
            className="bg-rose-50 text-zinc-900 font-medium rounded-lg text-xs"
          >
            Get Started
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Panel */}
      {isMenuOpen && (
        <div className="sm:hidden absolute top-full left-0 w-full bg-zinc-950/95 backdrop-blur-lg border-b border-zinc-800/80 p-6 flex flex-col gap-4">
          <Link className="text-zinc-300 text-base py-1" href="/browse-jobs">Browse Jobs</Link>
          <Link className="text-zinc-300 text-base py-1" href="/company">Company</Link>
          <Link className="text-zinc-300 text-base py-1" href="/pricing">Pricing</Link>
          <div className="h-[1px] w-full bg-zinc-800 my-1" />
          <Link className="text-violet-400 text-base py-1" href="/signin">Sign In</Link>
        </div>
      )}
    </nav>
  );
}