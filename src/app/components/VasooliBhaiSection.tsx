"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const memes = [
    { src: "/vasooli.gif", label: "Aayee! Tera dost ro raha hai..." },
    { src: "/baburao.gif", label: "Arre deva! Khopdi tod saale ka..." },
    { src: "/circuit.gif", label: "Aye Mamu! Bole toh tere dost ne bola..." }
];

export default function VasooliBhaiSection() {
    const router = useRouter();
    const [currentMemeIndex, setCurrentMemeIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentMemeIndex((prev) => (prev + 1) % memes.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const currentMeme = memes[currentMemeIndex];

    return (
        <section className="relative w-full min-h-screen bg-black flex items-center justify-center py-24 md:py-32 overflow-hidden border-t-4 border-white">
            {/* Ambient Noise overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-0">
                <svg className="w-full h-full">
                    <filter id="noiseFilterBody">
                        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noiseFilterBody)" />
                </svg>
            </div>

            {/* Brutalist Grid Background overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center z-10 w-full relative">

                {/* Left Side: Z-Pattern Text Payload & Brutalism */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col items-start"
                >
                    <div className="mb-6 inline-block bg-white text-black text-xs md:text-sm font-black uppercase tracking-tighter px-4 py-2 border-2 border-transparent relative shadow-[4px_4px_0_0_#22c55e]">
                        VASOOLI_PROTOCOL_V1
                    </div>

                    <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9] mb-8 text-white">
                        Collect with <span className="bg-[#22c55e] text-black px-2 font-mono italic inline-block mt-2">Chaos.</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-white/80 tracking-tighter max-w-md font-bold leading-tight mb-12 border-l-4 border-[#22c55e] pl-4">
                        Turn micro-debts into a Bollywood comedy scene. We know your friends &quot;forgot&quot; to split the bill.
                    </p>

                    {/* Brutalist CTA Button */}
                    <button
                        onClick={() => router.push('/vasooli')}
                        className="group bg-black border-4 border-[#22c55e] text-[#22c55e] px-8 py-4 text-xl md:text-2xl font-black uppercase tracking-tighter hover:bg-[#22c55e] hover:text-black transition-all duration-0 shadow-[8px_8px_0_0_#ffffff] hover:shadow-[12px_12px_0_0_#ffffff] active:translate-x-1 active:translate-y-1 active:shadow-[4px_4px_0_0_#ffffff]"
                    >
                        Sign in to Unleash
                    </button>
                </motion.div>

                {/* Right Side: The WhatsApp Meme Frame */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative w-full max-w-sm mx-auto lg:mx-0"
                >
                    {/* Shadow behind phone frame -> Brutalist Block */}
                    <div className="absolute inset-0 bg-[#22c55e] translate-x-4 translate-y-4" />

                    {/* Terminal / Neo-Brutalist Frame */}
                    <div className="relative bg-[#000000] border-4 border-white flex flex-col h-[600px] z-10 overflow-hidden">
                        {/* Terminal Header */}
                        <div className="border-b-4 border-white px-4 py-3 flex items-center justify-between bg-black">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                    <span className="text-black font-black text-xl leading-none -mt-1">V</span>
                                </div>
                                <div>
                                    <h3 className="text-sm font-black uppercase text-white tracking-widest leading-none">TARGET: FRIEND</h3>
                                    <p className="text-[10px] text-[#22c55e] font-mono mt-1">STATUS: ONLINE / EVADING</p>
                                </div>
                            </div>
                        </div>

                        {/* WhatsApp Chat Canvas */}
                        <div className="flex-1 bg-black p-4 flex flex-col gap-4 overflow-hidden relative">

                            {/* Receiver Message */}
                            <div className="self-end max-w-[85%] bg-white text-black border-2 border-white px-3 py-2 relative z-10 shadow-[4px_4px_0_0_#22c55e]">
                                <p className="text-[15px] font-bold leading-snug">Bhai tu itna kyu piche pada hai 500 ke liye? 😭</p>
                            </div>

                            {/* Sender Message (Vasooli Bhai with Meme) */}
                            <div className="self-start relative w-[90%] bg-black text-white border-2 border-white p-2 mt-4 z-10 shadow-[4px_4px_0_0_#ef4444]">
                                <div className="text-[10px] text-white/50 font-mono mb-2">SYSTEM_OVERRIDE // AUTO_RESPONDER</div>

                                {/* Meme Carousel */}
                                <div className="relative w-full aspect-square border-2 border-white overflow-hidden bg-[#22c55e] mb-2 flex flex-col">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={currentMemeIndex}
                                            initial={{ opacity: 0, scale: 1.05 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.3 }}
                                            className="absolute inset-0 flex flex-col"
                                        >
                                            <div className="relative flex-1">
                                                <Image
                                                    src={currentMeme.src}
                                                    alt="Vasooli Meme"
                                                    fill
                                                    unoptimized={true}
                                                    className="object-cover mix-blend-luminosity opacity-80"
                                                />
                                            </div>
                                            <div className="bg-black text-[#22c55e] font-black text-xs md:text-sm p-2 uppercase tracking-tighter text-center leading-tight border-t-2 border-white">
                                                {currentMeme.label}
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>

                                <p className="text-[14px] font-bold leading-snug px-1 pb-1">
                                    Link bhej diya hai. Pay kar warna sach mein screenhots viral kar dunga. 🏏
                                </p>
                            </div>

                        </div>

                        {/* Input Area */}
                        <div className="px-3 py-4 flex items-center gap-2 border-t-4 border-white bg-[#22c55e]">
                            <div className="flex-1 bg-black border-2 border-white px-4 py-2 text-white font-mono text-xs uppercase opacity-70">
                                ENCRYPTED_CONNECTION...
                            </div>
                        </div>

                    </div>
                </motion.div>

            </div>
        </section>
    );
}
