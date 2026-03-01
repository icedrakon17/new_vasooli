"use client";

import { useState } from "react";
import ScrollHook from "./components/ScrollHook";
import VasooliBhaiSection from "./components/VasooliBhaiSection";
import DoItForMeBento from "./components/DoItForMeBento";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import { AnimatePresence } from "framer-motion";

// Removed force-dynamic since we need this to be a pure client page to track state
// export const dynamic = 'force-dynamic';

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <main className="min-h-screen bg-[#000000] text-[#ededed] font-[family-name:var(--font-geist-sans)] selection:bg-[#22c55e] selection:text-black m-0 p-0 w-full relative">

      <AnimatePresence mode="wait">
        {!loadingComplete && (
          <Preloader onComplete={() => setLoadingComplete(true)} />
        )}
      </AnimatePresence>

      {/* Global Navigation */}
      <Navbar />

      {/* 
        ====================================================================
        HOOK & RECORD ARCHITECTURE 
        ====================================================================
        
        PART 1: THE CRED-STYLE HOOK
        Top 400vh tracking sequence powered by Framer Motion. 
        Handled entirely inside the <ScrollHook /> client component.
      */}
      <ScrollHook />

      {/* 
        PART 2: THE RELEASE
        Normal vertical scroll sections with premium UI, glassmorphism, 
        and bespoke FinTech & Z-pattern designs.
      */}
      <div id="our-product">
        <VasooliBhaiSection />
        <DoItForMeBento />
      </div>

      {/* 
        Footer (Updated for Almmatix Parent Shell with Official Contact Info)
      */}
      <footer id="about-us" className="border-t border-white/10 bg-black pt-16 pb-8 px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 text-sm text-white/40 mb-12">
          <div>
            <div className="font-black tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600 text-2xl mb-4 inline-block">
              ALMMATIX
            </div>
            <p className="max-w-xs leading-relaxed text-white/50">
              The infrastructure for the next generation. Building peer-to-peer marketplaces and aggressive collection systems.
            </p>
          </div>
          <div className="flex flex-col md:items-end justify-center space-y-2">
            <p className="font-semibold tracking-widest uppercase text-white/30 text-xs mb-2">Contact Us</p>
            <a href="mailto:doitforme.in@gmail.com" className="hover:text-green-400 transition-colors text-white/70">
              doitforme.in@gmail.com
            </a>
            <a href="tel:+919344110272" className="hover:text-green-400 transition-colors text-white/70">
              +91 9344110272
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/10 pt-8 text-xs font-medium tracking-wide">
          <p>&copy; {new Date().getFullYear()} Almmatix. All rights reserved.</p>
          <div className="flex gap-6">
            <span id="terms" className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</span>
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
