"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@heroui/react";

export default function HeroSection() {
  const trendingPositions = ["Product Designer", "AI Engineering", "Dev-ops Engineer"];
  
  const statsData = [
    { value: "50K", label: "Active Jobs" },
    { value: "12K", label: "Companies" },
    { value: "2M", label: "Job Seekers" },
    { value: "97%", label: "Satisfaction Rate" }
  ];

  return (
    <div className="relative w-full bg-[#000000] text-white flex flex-col items-center justify-between min-h-screen px-6 py-16 font-sans select-none overflow-hidden">
      
      {/* ─── BACKGROUND IMAGE HOLDER ────────────────────────────────────── */}
      {/* This layer controls the background globe exactly according to your screenshots */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <Image
          // ⚠️ REPLACE THIS URL WITH YOUR ACTUAL BACKGROUND PICTURE PATH LATER:
          src="/images/globe.png" 
          alt="Hero background layout"
          fill
          priority
          unoptimized
          className="object-cover object-center brightness-[0.75] contrast-[1.05]"
        />
        {/* Subtle dark linear fade at the very bottom to cleanly blend into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070505] to-transparent" />
      </div>

      {/* ─── MAIN FOREGROUND CONTENT CONTAINER ──────────────────────────── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center flex-1 justify-between gap-16">
        
        {/* TOP HALF: SEARCH HERO ELEMENT */}
        <div className="flex flex-col items-center text-center w-full pt-4">
         
         

         
        </div>

        {/* BOTTOM HALF: SUB-HEADLINE + STATS CARDS */}
        <div className="w-full flex flex-col items-center mt-auto">
          {/* Section Headline centered directly above the cards */}
          <h2 className=" sm:text-[32px] font-normal tracking-tight text-zinc-200/95 text-center leading-tight max-w-2xl mb-12 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            Assisting over <span className="  text-white font-bold">15,000 job seekers</span> <br className="hidden sm:block " /> find their dream positions.
          </h2>

          {/* 4-Column Statistics Grid Board */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full px-2">
            {statsData.map((stat, idx) => (
              <div 
                key={idx} 
                className="flex flex-col items-start justify-end bg-gradient-to-b from-[#0e0a0a]/90 to-[#070505]/95 border border-zinc-900/90 backdrop-blur-md p-6 h-36 rounded-2xl text-left shadow-2xl transition-all duration-300 hover:border-zinc-800/60"
              >
                <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-[11px] font-semibold text-zinc-500 tracking-wider uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}