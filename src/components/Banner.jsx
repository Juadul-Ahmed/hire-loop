"use client";

import { MapPin } from "@gravity-ui/icons";
import { Locate, Search } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      {/* Background Glow */}
      {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15),transparent_60%)]" /> */}

      {/* Small particles */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute bottom-20 left-1/4 h-1 w-1 rounded-full bg-indigo-500" />
        <div className="absolute bottom-32 right-1/3 h-1 w-1 rounded-full bg-indigo-400" />
        <div className="absolute bottom-10 right-1/4 h-1 w-1 rounded-full bg-purple-500" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        
        {/* Badge */}
        <div className="mb-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-md">
          <span className="text-lg">💼</span>
          <p className="text-sm font-medium text-gray-300">
            50,000+ NEW JOBS THIS MONTH
          </p>
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Find Your Dream Job Today
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-2xl text-lg text-gray-400">
          HireLoop connects top talent with world-class companies.
          Browse thousands of curated opportunities and land your
          next role — faster.
        </p>

        {/* Search Box */}
        <div className="mt-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl md:flex-row">
          
          {/* Job Input */}
          <div className="flex flex-1 items-center border-b border-white/10 px-5 py-4 md:border-b-0 md:border-r">
            <Search className="mr-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Job title, skill or company"
              className="w-full bg-transparent text-sm text-white placeholder:text-gray-500 focus:outline-none"
            />
          </div>

          {/* Location Input */}
          <div className="flex flex-1 items-center px-5 py-4">
          <MapPin className="mr-3 text-gray-400" size={18}/>
            <input
              type="text"
              placeholder="Location or Remote"
              className="w-full bg-transparent text-sm text-white placeholder:text-gray-500 focus:outline-none"
            />
          </div>

          {/* Search Button */}
          <button className="flex items-center justify-center bg-indigo-600 px-8 py-4 transition hover:bg-indigo-500">
            <Search size={20} />
          </button>
        </div>

        {/* Trending Tags */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm text-gray-500">Trending Position</span>

          {[
            "Product Designer",
            "AI Engineering",
            "DevOps Engineer",
          ].map((item) => (
            <button
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition hover:bg-white/10"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}