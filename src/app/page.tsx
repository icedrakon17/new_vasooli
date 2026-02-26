"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 20 }
    },
  };

  const titleWords = "Building hyper-local campus infrastructure.".split(" ");

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] font-[family-name:var(--font-geist-sans)] selection:bg-[#22c55e] selection:text-black overflow-hidden relative">
      {/* Background Ambient Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-[#22c55e] rounded-full mix-blend-screen filter blur-[200px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-[#22c55e]/50 rounded-full mix-blend-screen filter blur-[200px]"
        />
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-24 sm:px-12 md:px-24">
        {/* Hero Section */}
        <motion.div
          className="text-center max-w-4xl mb-24 space-y-8"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/80 tracking-wide backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[#22c55e]" />
            <span>Almmatix Hub</span>
          </motion.div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-white/40 leading-[1.1] pb-4 flex flex-wrap justify-center gap-x-3 gap-y-2">
            {titleWords.map((word, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { type: "spring", stiffness: 100, damping: 20 }
                  }
                }}
                className={word.includes("campus") || word.includes("infrastructure.") ? "text-[#22c55e] drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]" : ""}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p variants={itemVariants} className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto font-[family-name:var(--font-geist-mono)]">
            Connecting students, empowering micro-economies, and unleashing
            the next generation of digital tools for campuses everywhere.
          </motion.p>
        </motion.div>

        {/* Bento Box Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Card 1: DoItForMe */}
          <motion.a
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            href="https://doitforme.in"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col bg-[#0f0f0f] border border-white/10 rounded-[2rem] p-8 overflow-hidden transition-colors duration-500 hover:border-[#22c55e]/50 hover:bg-[#121212]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#22c55e]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="flex justify-between items-start mb-12 relative z-10">
              <motion.div
                className="text-6xl filter drop-shadow-md"
                whileHover={{ y: -10, rotate: -10, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                🦥
              </motion.div>
              <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-[#22c55e]/30 group-hover:bg-[#22c55e]/10 transition-colors duration-300">
                <ArrowRight className="w-6 h-6 text-white/50 group-hover:text-[#22c55e] transition-colors group-hover:-rotate-45" />
              </div>
            </div>

            <div className="mt-auto relative z-10">
              <h2 className="text-3xl font-bold text-white mb-3 tracking-tight group-hover:text-[#22c55e] transition-colors duration-300">DoItForMe</h2>
              <p className="text-white/60 font-[family-name:var(--font-geist-mono)] leading-relaxed text-sm">
                The ultimate campus marketplace. Buy, sell, and trade services with verified students in your ecosystem.
              </p>
            </div>
          </motion.a>

          {/* Card 2: Vasooli.ai */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              href="/vasooli"
              className="group relative flex flex-col h-full bg-[#0f0f0f] border border-white/10 rounded-[2rem] p-8 overflow-hidden transition-colors duration-500 hover:border-[#22c55e]/50 hover:bg-[#121212]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#22c55e]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="flex justify-between items-start mb-12 relative z-10">
                <motion.div
                  className="text-6xl filter drop-shadow-md"
                  whileHover={{ y: -10, rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  🕶️
                </motion.div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-widest text-[#0a0a0a] bg-[#22c55e] rounded-full animate-pulse shadow-[0_0_15px_rgba(34,197,94,0.4)]">
                    NEW
                  </span>
                  <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-[#22c55e]/30 group-hover:bg-[#22c55e]/10 transition-colors duration-300">
                    <ArrowRight className="w-6 h-6 text-white/50 group-hover:text-[#22c55e] transition-colors group-hover:-rotate-45" />
                  </div>
                </div>
              </div>

              <div className="mt-auto relative z-10">
                <h2 className="text-3xl font-bold text-white mb-3 tracking-tight group-hover:text-[#22c55e] transition-colors duration-300">Vasooli.ai</h2>
                <p className="text-white/60 font-[family-name:var(--font-geist-mono)] leading-relaxed text-sm">
                  Meme-powered debt collector. Send the dogs, collect your debts with chaotic good energy.
                </p>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
