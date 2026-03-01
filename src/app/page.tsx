"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "./components/Navbar";
import ScrollHook from "./components/ScrollHook";
import VasooliBhaiSection from "./components/VasooliBhaiSection";

export default function Home() {
  const scrollToVasooli = () => {
    document.getElementById("vasooli-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#000000] text-[#a1a1aa] font-[family-name:var(--font-geist-sans)] selection:bg-[#22c55e] selection:text-black m-0 p-0 w-full relative overflow-x-hidden">

      {/* Global Navigation */}
      <Navbar />

      {/* 
        ====================================================================
        THE CRED-STYLE HOOK (400vh Sequence)
        ====================================================================
      */}
      <ScrollHook />

      {/* 
        ====================================================================
        THE ECOSYSTEM BENTO GRID
        ====================================================================
      */}
      <section id="our-product" className="relative w-full min-h-screen flex items-center justify-center py-24 px-6 bg-black z-10 border-t border-white/[0.05]">
        {/* Deep Radial Glow for Bento Grid Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,_rgba(34,197,94,0.03)_0%,_transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl w-full mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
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
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="group md:col-span-8 bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] rounded-3xl p-8 md:p-12 relative flex flex-col justify-between min-h-[500px] overflow-hidden transition-all duration-500 shadow-[0_0_0_rgba(255,255,255,0)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.05)] hover:border-white/[0.1]"
            >
              {/* Inner ambient glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className="text-[#a1a1aa] text-xs font-mono uppercase tracking-[0.2em] border border-white/[0.1] px-4 py-2 rounded-full backdrop-blur-md">
                  THE HERO
                </div>
                <div className="w-12 h-12 bg-white/[0.05] flex items-center justify-center rounded-full border border-white/[0.1] group-hover:bg-white group-hover:text-black transition-all duration-500">
                  <span className="font-light text-xl">↗</span>
                </div>
              </div>

              <div className="flex-grow flex items-center justify-center py-10 relative z-10 w-full h-[200px] md:h-auto">
                <div className="relative w-full max-w-sm h-32 md:h-48">
                  <Image
                    src="/Doitforme_logo.png"
                    alt="DoItForMe"
                    fill
                    className="object-contain filter grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                  />
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white group-hover:text-shadow-glow transition-colors duration-500">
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
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer md:col-span-4 bg-[#0a0f0d] border border-[#22c55e]/10 rounded-3xl p-8 relative flex flex-col justify-between min-h-[400px] md:min-h-[500px] overflow-hidden transition-all duration-500 shadow-[0_0_0_rgba(34,197,94,0)] hover:shadow-[0_20px_60px_rgba(34,197,94,0.15)] hover:border-[#22c55e]/30"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_100%,_rgba(34,197,94,0.1)_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className="text-[#22c55e] text-xs font-mono uppercase tracking-[0.2em] border border-[#22c55e]/20 px-4 py-2 rounded-full backdrop-blur-md">
                  THE VIRAL STAR
                </div>
              </div>

              <div className="flex-grow flex items-center justify-center py-8 relative z-10">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="text-[100px] md:text-[140px] leading-none mb-0 pb-0 drop-shadow-[0_0_30px_rgba(34,197,94,0.2)]"
                >
                  💀
                </motion.div>
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white group-hover:text-[#22c55e] transition-colors duration-500">
                  Weaponized Nostalgia.
                </h3>
                <p className="mt-4 text-[#a1a1aa] font-medium">
                  Automate debt collection with chaos.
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
      <footer id="about-us" className="bg-black pt-24 pb-8 px-6 relative z-10 border-t border-white/[0.05]">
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
            <a href="mailto:doitforme.in@gmail.com" className="hover:text-white transition-colors text-lg font-light tracking-wide">
              doitforme.in@gmail.com
            </a>
            <a href="tel:+919344110272" className="hover:text-white transition-colors text-lg font-light tracking-wide">
              +91 9344110272
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/[0.05] pt-8 text-[10px] font-mono tracking-[0.2em] uppercase text-[#a1a1aa]/40">
          <p>&copy; {new Date().getFullYear()} Almmatix. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <span id="terms" className="hover:text-white transition-colors cursor-pointer">TERMS</span>
            <span className="hover:text-white transition-colors cursor-pointer">PRIVACY</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
