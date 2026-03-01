"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function DoItForMeBento() {
    return (
        <section className="relative w-full min-h-screen bg-[#000000] flex items-center justify-center py-24 md:py-32 overflow-hidden border-t border-white/5 isolate">

            {/* Ambient Base Noise */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-0">
                <svg className="w-full h-full">
                    <filter id="noiseFilterBento">
                        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noiseFilterBento)" />
                </svg>
            </div>

            {/* Subtle Gradient Blooms */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-center mb-20 flex flex-col items-center"
                >
                    <div className="mb-6 inline-flex border border-purple-500/30 bg-purple-500/10 rounded-full px-5 py-2 backdrop-blur-md">
                        <span className="text-xs font-bold tracking-[0.2em] uppercase text-purple-400">
                            DoItForMe Eco-System
                        </span>
                    </div>
                    <div className="relative w-24 h-24 md:w-32 md:h-32 mb-6">
                        <Image src="/Doitforme_logo.png" alt="DoItForMe Logo" fill className="object-contain drop-shadow-[0_0_40px_rgba(168,85,247,0.5)]" />
                    </div>
                    <h2 className="text-4xl md:text-7xl font-black tracking-[-0.04em] uppercase text-white mb-6">
                        The Student <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500">Supermarket.</span>
                    </h2>
                    <p className="text-lg md:text-xl text-white/50 max-w-2xl font-light tracking-wide">
                        More than just gigs. A completely unhinged local economy operating within your campus walls.
                    </p>
                </motion.div>

                {/* The Split Deck (Bento Grid) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">

                    {/* CARD 1: THE GIG MARKETPLACE */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="group relative h-full"
                    >
                        <div className="absolute -inset-0.5 bg-gradient-to-br from-indigo-500/30 via-transparent to-transparent rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition duration-700" />
                        <div className="relative h-full bg-[#050505] border border-white/5 rounded-3xl p-8 md:p-12 overflow-hidden shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
                            {/* Card Ambient Glow */}
                            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />

                            <div className="relative z-10 flex flex-col h-full">
                                <h3 className="text-3xl md:text-5xl font-black tracking-[-0.04em] uppercase text-white mb-4">
                                    Gig <span className="text-indigo-400">Marketplace</span>
                                </h3>
                                <p className="text-white/60 mb-12 text-lg font-medium">
                                    Why do your own assignments? Hire top-tier seniors to build, write, and hustle for you. Or become the supplier.
                                </p>

                                <div className="mt-auto relative w-full h-48 md:h-64 flex items-center justify-center isolate">
                                    <motion.div
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                        className="relative w-full h-full z-10"
                                    >
                                        <Image src="/tasksloth.png" alt="Task Sloth" fill className="object-contain drop-shadow-[0_20px_40px_rgba(79,70,229,0.3)]" />
                                    </motion.div>
                                    <div className="absolute bottom-0 right-10 bg-black/60 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-xl shadow-2xl z-20">
                                        <span className="text-xs font-bold text-white uppercase tracking-widest">+ ₹1,200</span>
                                        <span className="block text-[10px] text-white/50">Assignment Delivered</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* CARD 2: STUDENT OLX */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="group relative h-full"
                    >
                        <div className="absolute -inset-0.5 bg-gradient-to-bl from-pink-500/30 via-transparent to-transparent rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition duration-700" />
                        <div className="relative h-full bg-[#050505] border border-white/5 rounded-3xl p-8 md:p-12 overflow-hidden shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
                            {/* Card Ambient Glow */}
                            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-pink-500/20 rounded-full blur-[100px] pointer-events-none" />

                            <div className="relative z-10 flex flex-col h-full">
                                <h3 className="text-3xl md:text-5xl font-black tracking-[-0.04em] uppercase text-white mb-4">
                                    Student <span className="text-pink-400">OLX</span>
                                </h3>
                                <p className="text-white/60 mb-12 text-lg font-medium">
                                    Buy, sell, and rent used items. From drafters to PS5s, rotate your assets locally without shipping fees.
                                </p>

                                <div className="mt-auto relative w-full h-48 md:h-64 flex items-center justify-center isolate">
                                    <motion.div
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                        className="relative w-full h-full z-10"
                                    >
                                        <Image src="/marketsloth.png" alt="Market Sloth" fill className="object-contain drop-shadow-[0_20px_40px_rgba(236,72,153,0.3)]" />
                                    </motion.div>
                                    <div className="absolute top-10 left-10 bg-black/60 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-xl shadow-2xl z-20">
                                        <span className="text-xs font-bold text-white uppercase tracking-widest">- ₹4,500</span>
                                        <span className="block text-[10px] text-white/50">PS5 Rented (Weekend)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>

            </div>
        </section>
    );
}
