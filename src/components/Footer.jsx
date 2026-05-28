import React from "react";
import { Link } from "@heroui/react";

export default function JobFooter() {
  return (
    <footer className="w-full bg-[#0d0909] text-zinc-400 border-t border-zinc-900/60 pt-16 pb-8 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Grid: Info block on the left, Links on the right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-4 pb-16">
          
          {/* Brand and Description Block */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <Link href="#" className="flex items-center gap-2 decoration-transparent">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-fuchsia-500 flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-fuchsia-500/20">
                P
              </div>
              <div className="flex flex-col leading-none text-white">
                <span className="text-xs font-semibold tracking-wide text-zinc-300">Programming</span>
                <span className="text-base font-bold tracking-tight">Hero</span>
              </div>
            </Link>
            
            <p className="text-sm text-zinc-500 max-w-sm leading-relaxed">
              The AI-native career platform. Built for people who take their work seriously.
            </p>
          </div>

          {/* Spacer column to push links to the right */}
          <div className="hidden md:block md:col-span-1" />

          {/* Links Grid Section */}
          <div className="md:col-span-6 grid grid-cols-3 gap-6">
            
            {/* Column 1: Product */}
            <div className="flex flex-col gap-4">
              <h4 className="text-violet-500 text-sm font-semibold tracking-wide">Product</h4>
              <ul className="flex flex-col gap-3 list-none p-0 m-0 text-xs">
                <li><Link href="#" className="text-zinc-500 hover:text-zinc-300 text-xs">Job discovery</Link></li>
                <li><Link href="#" className="text-zinc-500 hover:text-zinc-300 text-xs">Worker AI</Link></li>
                <li><Link href="#" className="text-zinc-500 hover:text-zinc-300 text-xs">Companies</Link></li>
                <li><Link href="#" className="text-zinc-500 hover:text-zinc-300 text-xs">Salary data</Link></li>
              </ul>
            </div>

            {/* Column 2: Navigations */}
            <div className="flex flex-col gap-4">
              <h4 className="text-violet-500 text-sm font-semibold tracking-wide">Navigations</h4>
              <ul className="flex flex-col gap-3 list-none p-0 m-0 text-xs">
                <li><Link href="#" className="text-zinc-500 hover:text-zinc-300 text-xs">Help center</Link></li>
                <li><Link href="#" className="text-zinc-500 hover:text-zinc-300 text-xs">Career library</Link></li>
                <li><Link href="#" className="text-zinc-500 hover:text-zinc-300 text-xs">Contact</Link></li>
              </ul>
            </div>

            {/* Column 3: Resources */}
            <div className="flex flex-col gap-4">
              <h4 className="text-violet-500 text-sm font-semibold tracking-wide">Resources</h4>
              <ul className="flex flex-col gap-3 list-none p-0 m-0 text-xs">
                <li><Link href="#" className="text-zinc-500 hover:text-zinc-300 text-xs">Brand Guideline</Link></li>
                <li><Link href="#" className="text-zinc-500 hover:text-zinc-300 text-xs">Newsroom</Link></li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Row: Social Icons and Meta links */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-zinc-900/40 gap-4">
          
          {/* Social Icons Container */}
          <div className="flex items-center gap-3">
            {/* Facebook */}
            <a href="#" className="w-8 h-8 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 flex items-center justify-center text-white text-sm transition-colors">
              <span className="font-bold">f</span>
            </a>
            {/* Custom Purple Icon (Pinterest/Hero Community icon mix) */}
            <a href="#" className="w-8 h-8 rounded-lg bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center text-white text-sm transition-colors shadow-sm shadow-indigo-600/30">
              <span className="font-serif italic font-bold">p</span>
            </a>
            {/* LinkedIn */}
            <a href="#" className="w-8 h-8 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 flex items-center justify-center text-white text-xs font-semibold transition-colors">
              in
            </a>
          </div>

          {/* Copyright and Policies text matched exactly to screen */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-600">
            <span>Copyright 2024 —Programming Hero</span>
            <div className="flex gap-2">
              <Link href="#" className="text-zinc-600 hover:text-zinc-400 text-xs">Terms & Policy</Link>
              <span>-</span>
              <Link href="#" className="text-zinc-600 hover:text-zinc-400 text-xs">Privacy Guideline</Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}