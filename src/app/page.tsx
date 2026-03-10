"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import VasooliBhaiSection from "./components/VasooliBhaiSection";
import DVDHero from "./components/DVDHero";
import Preloader from "./components/Preloader";

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  // When loading completes, we ensure user is at top of screen for scroll hook
  useEffect(() => {
    if (loadingComplete) {
      window.scrollTo(0, 0);
    }
  }, [loadingComplete]);

  const scrollToVasooli = () => {
    document.getElementById("vasooli-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className={`min-h-screen bg-[#030303] text-[#a1a1aa] font-[family-name:var(--font-geist-sans)] selection:bg-[#FF7200] selection:text-black m-0 p-0 w-full relative ${!loadingComplete ? "h-screen overflow-y-hidden" : ""}`}>

      <AnimatePresence>
        {!loadingComplete && (
          <Preloader onComplete={() => setLoadingComplete(true)} />
        )}
      </AnimatePresence>

      {/* Global Navigation */}
      <Navbar />

      {loadingComplete && (
        <>
          {/* 
            ====================================================================
            DVD 3D SCROLL SEQUENCE
            ====================================================================
          */}
          <DVDHero />

          {/* 
        ====================================================================
        THE ECOSYSTEM BENTO GRID
        ====================================================================
      */}
          <section id="our-product" className="relative w-full min-h-screen flex items-center justify-center py-24 px-6 bg-[#030303] z-10 border-t border-white/5">
            <div className="max-w-7xl w-full mx-auto relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className="mb-16 text-center"
              >
                <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  THE ECOSYSTEM
                </h2>
                <p className="mt-4 text-xl tracking-widest uppercase font-mono text-[#a1a1aa]">
                  Peer-to-peer / Debt Collection
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                {/* The Hero Card - DoItForMe */}
                <motion.a
                  href="https://doitforme.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="group md:col-span-8 bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-3xl p-8 md:p-12 relative flex flex-col justify-between min-h-[500px] overflow-hidden transition-all duration-500 hover:shadow-[0_20px_60px_rgba(255,114,0,0.1)] hover:border-[#FF7200]"
                >
                  <div className="flex justify-between items-start mb-8 relative z-10">
                    <div className="text-[#a1a1aa] group-hover:text-[#FF7200] text-xs font-mono uppercase tracking-[0.2em] border border-white/10 group-hover:border-[#FF7200]/50 px-4 py-2 rounded-full backdrop-blur-md transition-colors duration-500">
                      THE HERO
                    </div>
                    <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-full border border-white/10 group-hover:bg-[#FF7200] group-hover:text-black transition-all duration-500">
                      <span className="font-light text-xl">↗</span>
                    </div>
                  </div>

                  <div className="flex-grow flex items-center justify-center py-10 relative z-10 w-full h-[200px] md:h-auto">
                    <div className="relative w-full max-w-sm h-32 md:h-48">
                      <Image
                        src="/Doitforme_logo.png"
                        alt="DoItForMe"
                        fill
                        className="object-contain filter grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)] group-hover:drop-shadow-[0_0_30px_rgba(204,255,0,0.3)]"
                      />
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white group-hover:text-[#FF7200] transition-colors duration-500">
                      The Campus Economy.
                    </h3>
                    <p className="mt-4 text-[#a1a1aa] font-medium max-w-lg">
                      The premier marketplace infrastructure for student transactions.
                    </p>
                  </div>
                </motion.a>

                {/* The Viral Star Card - Vasooli */}
                <motion.div
                  onClick={scrollToVasooli}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="group cursor-pointer md:col-span-4 bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-3xl p-8 relative flex flex-col justify-between min-h-[400px] md:min-h-[500px] overflow-hidden transition-all duration-500 hover:shadow-[0_20px_60px_rgba(255,114,0,0.1)] hover:border-[#FF7200]"
                >
                  <div className="flex justify-between items-start mb-8 relative z-10">
                    <div className="text-[#FF7200] text-xs font-mono uppercase tracking-[0.2em] border border-[#FF7200]/20 px-4 py-2 rounded-full backdrop-blur-md">
                      THE VIRAL STAR
                    </div>
                  </div>

                  <div className="flex-grow flex items-center justify-center py-8 relative z-10">
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="relative w-32 h-32 md:w-40 md:h-40 drop-shadow-[0_0_30px_rgba(255,114,0,0.2)] group-hover:drop-shadow-[0_0_40px_rgba(255,114,0,0.5)] transition-all duration-500"
                    >
                      <Image src="/vasooli_bhai.png" alt="Vasooli Bhai" fill className="object-contain" unoptimized />
                    </motion.div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white group-hover:text-[#FF7200] transition-colors duration-500">
                      Upgrade Nostalgia.
                    </h3>
                    <p className="mt-4 text-[#a1a1aa] font-medium">
                      Automate debt collection with pure chaos.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 
        ====================================================================
        VASOOLI SECTION
        ====================================================================
      */}
          <div id="vasooli-section">
            <VasooliBhaiSection />
          </div>

          {/* 
        ====================================================================
        FOOTER
        ====================================================================
      */}
          <footer id="about-us" className="bg-[#030303] pt-24 pb-8 px-6 relative z-10 border-t border-white/5">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 text-sm text-[#a1a1aa] mb-12">
              <div>
                <div className="font-black tracking-tighter uppercase text-white text-3xl mb-6 inline-block opacity-80 hover:opacity-100 transition-opacity">
                  ALMMATIX
                </div>
                <p className="max-w-sm leading-relaxed text-[#a1a1aa]/80 text-base font-medium">
                  The definitive infrastructure for the next generation. Designing peer-to-peer marketplaces and high-leverage protocol systems.
                </p>
              </div>
              <div className="flex flex-col md:items-end justify-center space-y-4">
                <p className="font-mono tracking-[0.2em] uppercase text-white/50 text-xs mb-2">CONTACT_</p>
                <a href="mailto:doitforme.in@gmail.com" className="hover:text-[#FF7200] transition-colors text-lg font-light tracking-wide">
                  doitforme.in@gmail.com
                </a>
                <a href="tel:+919344110272" className="hover:text-[#ccff00] transition-colors text-lg font-light tracking-wide">
                  +91 (934)411-0272
                </a>
              </div>
            </div>

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 pt-8 text-[10px] font-mono tracking-[0.2em] uppercase text-[#a1a1aa]/40">
              <p>&copy; {new Date().getFullYear()} Almmatix. ALL RIGHTS RESERVED.</p>
              <div className="flex gap-8">
                <span id="terms" className="hover:text-white transition-colors cursor-pointer">TERMS</span>
                <span className="hover:text-white transition-colors cursor-pointer">PRIVACY</span>
              </div>
            </div>
          </footer>
        </>
      )}
    </main>
  );
}
