"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "./components/Navbar";
import VasooliBhaiSection from "./components/VasooliBhaiSection";

export default function Home() {
  const scrollToVasooli = () => {
    document.getElementById("vasooli-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-black text-white font-[family-name:var(--font-geist-sans)] selection:bg-[#22c55e] selection:text-black m-0 p-0 w-full relative overflow-x-hidden">

      {/* Global Navigation */}
      <Navbar />

      {/* 
        ====================================================================
        HERO SECTION
        ====================================================================
      */}
      <section className="relative w-full min-h-screen flex items-center justify-center pt-24 pb-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center relative z-10 w-full max-w-7xl flex flex-col items-center justify-center mix-blend-difference"
        >
          <h1 className="text-[12vw] leading-[0.85] font-black tracking-tighter uppercase text-white hover:text-outline-green transition-all duration-300 relative z-20 mix-blend-exclusion">
            ESCAPE THE
            <br />
            <span className="text-[#22c55e] block -mt-[2%]">MATRIX.</span>
          </h1>
          <h1 className="text-[12vw] leading-[0.85] font-black tracking-tighter uppercase text-white mt-[5cqw] lg:-mt-10 lg:ml-[10%] drop-shadow-[10px_10px_0_rgba(34,197,94,1)]">
            ENTER
            <br />
            ALMMATIX.
          </h1>
        </motion.div>
      </section>

      {/* 
        ====================================================================
        THE ECOSYSTEM GRID
        ====================================================================
      */}
      <section id="our-product" className="relative w-full min-h-screen flex items-center justify-center py-24 px-6 bg-black z-10 border-t-4 border-white">
        <div className="max-w-7xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16"
          >
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase text-white">
              <span className="bg-black text-white px-2 py-1 inline-block border-4 border-white mb-2 shadow-[8px_8px_0_0_#22c55e]">THE</span>
              <br />ECOSYSTEM
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            {/* The Hero Card - DoItForMe */}
            <motion.a
              href="https://doitforme.in"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="group md:col-span-8 bg-black border-4 border-white p-8 md:p-12 relative flex flex-col justify-between min-h-[500px] transition-all duration-300 hover:-translate-y-2 hover:-translate-x-2 shadow-[8px_8px_0_0_rgba(255,255,255,1)] hover:shadow-[16px_16px_0_0_#22c55e]"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="bg-[#22c55e] text-black text-xs md:text-sm font-black uppercase tracking-tighter px-4 py-2 border-2 border-black inline-block">
                  #01 / THE HERO
                </div>
                <div className="w-12 h-12 bg-white flex items-center justify-center border-4 border-black group-hover:bg-[#22c55e] transition-colors rounded-full">
                  <span className="text-black font-black text-xl">↗</span>
                </div>
              </div>

              <div className="flex-grow flex items-center justify-center py-10">
                {/* Replace this with Doitforme_logo.png when ready, using a bold placeholder text for now to match brutalism if image fails */}
                <div className="relative w-full max-w-sm h-32 md:h-48">
                  <Image src="/Doitforme_logo.png" alt="DoItForMe" fill className="object-contain filter grayscale invert group-hover:grayscale-0 transition-all duration-500" />
                </div>
              </div>

              <div>
                <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-white group-hover:text-[#22c55e] transition-colors">
                  The Campus Economy.
                </h3>
              </div>
            </motion.a>

            {/* The Viral Star Card - Vasooli */}
            <motion.div
              onClick={scrollToVasooli}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="group cursor-pointer md:col-span-4 bg-black border-4 border-white p-8 relative flex flex-col justify-between min-h-[400px] md:min-h-[500px] transition-all duration-300 hover:-translate-y-2 hover:-translate-x-2 shadow-[8px_8px_0_0_rgba(255,255,255,1)] hover:shadow-[16px_16px_0_0_#ef4444]"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="bg-white text-black text-xs md:text-sm font-black uppercase tracking-tighter px-4 py-2 border-2 border-black inline-block group-hover:bg-[#ef4444] group-hover:text-white transition-colors">
                  #02 / THE VIRAL STAR
                </div>
              </div>

              <div className="flex-grow flex items-center justify-center py-8">
                <h2 className="text-[100px] md:text-[140px] leading-none mb-0 pb-0">💀</h2>
              </div>

              <div>
                <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-white group-hover:text-[#ef4444] transition-colors">
                  Weaponized Nostalgia.
                </h3>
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
      <footer id="about-us" className="border-t-4 border-white bg-black pt-16 pb-8 px-6 relative z-10 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 text-sm text-white mb-12">
          <div>
            <div className="font-black tracking-tighter uppercase text-white hover:text-[#22c55e] transition-colors text-4xl mb-6 inline-block">
              ALMMATIX
            </div>
            <p className="max-w-sm leading-relaxed text-white/50 text-base font-mono">
              The infrastructure for the next generation. Building peer-to-peer marketplaces and aggressive collection systems.
            </p>
          </div>
          <div className="flex flex-col md:items-end justify-center space-y-4 font-mono">
            <p className="font-bold tracking-tighter uppercase text-white text-xl mb-2 border-b-2 border-[#22c55e] inline-block pb-1">CONTACT_US</p>
            <a href="mailto:doitforme.in@gmail.com" className="hover:bg-[#22c55e] hover:text-black px-2 py-1 transition-colors text-white text-lg">
              &gt; doitforme.in@gmail.com
            </a>
            <a href="tel:+919344110272" className="hover:bg-[#22c55e] hover:text-black px-2 py-1 transition-colors text-white text-lg">
              &gt; +91 9344110272
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/20 pt-8 text-xs font-mono tracking-wide uppercase text-white/50">
          <p>&copy; {new Date().getFullYear()} Almmatix. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <span id="terms" className="hover:text-[#22c55e] transition-colors cursor-pointer">TERMS & CONDITIONS</span>
            <span className="hover:text-[#22c55e] transition-colors cursor-pointer">PRIVACY POLICY</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
