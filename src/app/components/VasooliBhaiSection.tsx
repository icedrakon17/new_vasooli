"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function VasooliBhaiSection() {
    return (
        <section className="relative w-full min-h-screen bg-black flex items-center justify-center py-24 md:py-32 overflow-hidden border-t border-white/5">
            {/* Ambient Noise overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-0">
                <svg className="w-full h-full">
                    <filter id="noiseFilterBody">
                        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noiseFilterBody)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center z-10 w-full">

                {/* Left Side: Z-Pattern Text Payload */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col items-start"
                >
                    <div className="mb-6 inline-flex border border-green-500/30 bg-green-500/10 rounded-full px-4 py-1.5 backdrop-blur-md">
                        <span className="text-xs font-bold tracking-[0.2em] uppercase text-green-400 shadow-green-500/50 drop-shadow-md">
                            Vasooli API
                        </span>
                    </div>

                    <h2 className="text-5xl md:text-7xl font-black tracking-[-0.04em] uppercase leading-[1.1] mb-6 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                        Collect with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#16a34a]">Chaos</span>.
                    </h2>
                    <p className="text-xl text-white/60 tracking-tight max-w-md font-medium leading-relaxed">
                        We know your friends &quot;forgot&quot; to split the bill. Automate the recovery process with aggressive meme notifications directly on WhatsApp.
                    </p>

                    {/* Glowing CTA Button */}
                    <button className="group relative mt-10">
                        <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-emerald-600 rounded-full blur-xl opacity-40 group-hover:opacity-75 transition duration-500" />
                        <div className="relative px-8 py-4 bg-black border border-green-500/50 hover:border-green-400 rounded-full transition-colors backdrop-blur-xl flex items-center gap-3">
                            <span className="text-sm font-bold uppercase tracking-widest text-green-400 group-hover:text-green-300">
                                Generate Vasooli Link
                            </span>
                            <span className="text-xl group-hover:translate-x-1 transition-transform text-green-400">→</span>
                        </div>
                    </button>
                </motion.div>

                {/* Right Side: The WhatsApp Meme Frame */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative w-full max-w-sm mx-auto lg:mx-0"
                >
                    {/* Shadow behind phone frame */}
                    <div className="absolute -inset-4 bg-green-500/20 rounded-[3rem] blur-3xl" />

                    {/* Phone Frame */}
                    <div className="relative bg-[#0b141a] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] rounded-[2.5rem] overflow-hidden flex flex-col h-[550px]">

                        {/* WhatsApp Header */}
                        <div className="bg-[#202c33] px-4 py-3 flex items-center gap-3 border-b border-white/5 z-10 shadow-md">
                            <button className="text-[#aebac1]">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                    <path fillRule="evenodd" d="M11.03 3.97a.75.75 0 0 1 0 1.06l-6.22 6.22H21a.75.75 0 0 1 0 1.5H4.81l6.22 6.22a.75.75 0 1 1-1.06 1.06l-7.5-7.5a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 0 1 1.06 0Z" clipRule="evenodd" />
                                </svg>
                            </button>
                            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-black flex-shrink-0">
                                <Image src="/vasooli_bhai.png" alt="Vasooli Bhai" fill className="object-cover" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-[#e9edef] leading-tight">Vasooli Bhai</h3>
                                <p className="text-xs text-[#8696a0]">online</p>
                            </div>
                        </div>

                        {/* WhatsApp Chat Canvas */}
                        <div className="flex-1 bg-[#0b141a] p-4 flex flex-col gap-3 overflow-y-auto relative styled-scrollbar">
                            {/* WhatsApp Background Pattern Overlay (Subtle) */}
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #202c33 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>

                            {/* Date Badge */}
                            <div className="flex justify-center mb-2">
                                <div className="bg-[#182229] text-[#8696a0] text-[11px] px-3 py-1 rounded-lg uppercase tracking-wider shadow-sm border border-white/5">
                                    Today
                                </div>
                            </div>

                            {/* Receiver Message (The Friend) */}
                            <div className="self-end max-w-[85%] bg-[#005c4b] text-[#e9edef] rounded-lg rounded-tr-none px-3 py-2 shadow-sm relative z-10">
                                <p className="text-[15px] leading-snug">Bhai tu itna kyu piche pada hai 5000 ke liye? 😭</p>
                                <div className="flex justify-end items-center gap-1 mt-1">
                                    <span className="text-[10px] text-[#8696a0]">12:41 PM</span>
                                    {/* Double Blue Ticks */}
                                    <svg viewBox="0 0 16 16" width="16" height="15" className="text-[#53bdeb] fill-current opacity-100">
                                        <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.064-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z"></path>
                                    </svg>
                                </div>
                            </div>

                            {/* Sender Message (Vasooli Bhai with Meme) */}
                            <div className="self-start relative max-w-[85%] bg-[#202c33] text-[#e9edef] rounded-lg rounded-tl-none p-1 shadow-sm mt-1 z-10 border border-white/5">
                                {/* Meme Image Placeholder / Box */}
                                <div className="relative w-full aspect-square bg-[#0b141a] rounded-md overflow-hidden mb-1 flex items-center justify-center isolate">
                                    <div className="absolute inset-0 bg-gradient-to-br from-green-900/40 to-black pointer-events-none z-10"></div>
                                    <h4 className="absolute z-20 text-center text-lg md:text-xl font-black uppercase tracking-tighter leading-none px-4 text-white drop-shadow-[0_4px_4px_rgba(0,0,0,1)]">
                                        AAJ MERE PAAS <br /><span className="text-green-500">BANGLA HAI</span>, <br /><span className="text-emerald-500">GAADI HAI</span>... <br /><br />
                                        <span className="text-xl">BAS WOH PAISE NAHI HAI JO TUNE LIYE THE</span>
                                    </h4>
                                    <Image src="/moneysloth.png" alt="Meme Background" fill className="object-cover opacity-20 mix-blend-luminosity" />
                                </div>

                                <p className="text-[14px] leading-snug px-2 pt-1 pb-4">
                                    Link bhej diya hai. Pay kar warna sach mein screenhots viral kar dunga. 🏏
                                </p>
                                <span className="absolute bottom-1 right-2 text-[10px] text-[#8696a0]">12:42 PM</span>
                            </div>

                        </div>

                        {/* WhatsApp Input Area */}
                        <div className="bg-[#202c33] px-3 py-3 flex items-center gap-2 z-10 border-t border-white/5">
                            <div className="text-[#8696a0] p-1.5 cursor-not-allowed">
                                <svg viewBox="0 0 24 24" width="24" height="24" className="fill-current"><path d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z"></path></svg>
                            </div>
                            <div className="flex-1 bg-[#2a3942] rounded-lg px-4 py-2 text-[#8696a0] text-sm">
                                Message
                            </div>
                            <div className="bg-[#00a884] rounded-full p-2.5 text-white flex-shrink-0 shadow-sm ml-1 cursor-not-allowed">
                                <svg viewBox="0 0 24 24" width="18" height="18" className="fill-current"><path d="M11.999 14.942c2.001 0 3.531-1.53 3.531-3.531V4.35c0-2.001-1.53-3.531-3.531-3.531S8.468 2.349 8.468 4.35v7.061c0 2.001 1.53 3.531 3.531 3.531zM8.966 6.002h6.066v5.41h-6.066v-5.41z"></path><path d="M18.825 8.358l-1.09 1.09a5.952 5.952 0 0 1-5.736 1.706 6.06 6.06 0 0 1-4.144-4.23 5.925 5.925 0 0 1-.035-1.588L6.73 4.246c-1.528 2.327-1.196 5.568.967 7.731 2.213 2.213 5.86 2.213 8.073 0a5.967 5.967 0 0 0 3.055-3.619z"></path></svg>
                            </div>
                        </div>

                    </div>
                </motion.div>

            </div>
        </section>
    );
}
