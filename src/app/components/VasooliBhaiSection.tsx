"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const memes = [
    { src: "/vasooli.gif", name: "Vasooli Bhai", label: "Aayee! Tera dost ro raha hai..." },
    { src: "/baburao.gif", name: "Baburao", label: "Arre deva! Khopdi tod saale ka..." },
    { src: "/circuit.gif", name: "Circuit", label: "Aye Mamu! Bole toh tere dost ne bola..." }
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
        <section className="relative w-full min-h-screen bg-[#030303] flex items-center justify-center py-24 md:py-32 overflow-hidden border-t-0">

            {/* Cyber Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center z-10 w-full relative">

                {/* Left Side: The Pitch (Scroll Animated) */}
                <motion.div
                    initial={{ opacity: 0, x: -60, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ type: "spring", stiffness: 80, damping: 20 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col items-start"
                >
                    <div className="mb-6 inline-block bg-[#ccff00]/10 text-[#ccff00] border border-[#ccff00]/30 text-xs font-mono font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                        {"// VASOOLI_PROTOCOL_V1"}
                    </div>

                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-6 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                        Collect with <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-[#00ff66] drop-shadow-[0_0_20px_rgba(204,255,0,0.3)]">
                            Chaos.
                        </span>
                    </h2>

                    <p className="text-xl text-[#a1a1aa] tracking-tight max-w-md font-medium leading-relaxed mb-10 border-l-2 border-[#ccff00]/20 pl-4">
                        Turn micro-debts into a Bollywood comedy scene. We know your friends &quot;forgot&quot; to split the bill. Automate the recovery process.
                    </p>

                    {/* Smooth Hover CTA Button */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => router.push('/vasooli')}
                        className="relative group overflow-hidden rounded-full bg-white text-black px-10 py-4 font-black uppercase tracking-widest text-lg shadow-[0_0_40px_rgba(204,255,0,0.1)] transition-all hover:shadow-[0_0_60px_rgba(204,255,0,0.3)] hover:border-[#ccff00]"
                    >
                        <span className="relative z-10 group-hover:text-black transition-colors">
                            Sign in to Unleash →
                        </span>
                        <div className="absolute inset-0 h-full w-full scale-0 rounded-full bg-[#ccff00] transition-all duration-300 group-hover:scale-100 group-hover:rounded-full"></div>
                    </motion.button>
                </motion.div>

                {/* Right Side: Floating WhatsApp Mockup (Scroll Animated for Entry) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.2 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative w-full max-w-sm mx-auto lg:mx-0"
                >
                    {/* Infinite Float Animation (y: [0, -10, 0]) */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="relative w-full h-full"
                    >
                        {/* Glowing Backdrop */}
                        <div className="absolute -inset-4 bg-[#ccff00]/10 rounded-[3rem] blur-3xl pointer-events-none" />

                        {/* Glassmorphic Phone Frame (Bezel-less Slab) */}
                        <div className="relative bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-[2.5rem] flex flex-col h-[600px] z-10 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]">

                            {/* Header */}
                            <div className="border-b border-white/5 px-4 py-4 flex items-center justify-between bg-white/[0.01] backdrop-blur-md">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-[#ccff00] to-[#00ff66] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(204,255,0,0.4)]">
                                        <span className="text-black font-black text-xl">V</span>
                                    </div>
                                    <div className="overflow-hidden h-[18px]">
                                        {/* Masking Container for Title Swap */}
                                        <AnimatePresence mode="popLayout">
                                            <motion.h3
                                                key={currentMeme.name}
                                                initial={{ y: 20, opacity: 0 }}
                                                animate={{ y: 0, opacity: 1 }}
                                                exit={{ y: -20, opacity: 0 }}
                                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                                className="text-sm font-bold text-white leading-none tracking-wide"
                                            >
                                                {currentMeme.name}
                                            </motion.h3>
                                        </AnimatePresence>
                                        <p className="text-[11px] text-[#ccff00] mt-1 font-medium">typing threat...</p>
                                    </div>
                                </div>
                            </div>

                            {/* Chat Canvas */}
                            <div className="flex-1 p-4 flex flex-col gap-4 overflow-hidden relative">
                                {/* Receiver Message */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, x: 20 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    className="self-end max-w-[85%] bg-white/[0.1] text-white rounded-2xl rounded-tr-sm px-4 py-2 relative z-10 shadow-md border border-white/5 backdrop-blur-md"
                                >
                                    <p className="text-[14px] leading-snug font-medium">Bhai tu itna kyu piche pada hai 500 ke liye? 😭</p>
                                </motion.div>

                                {/* Animated Bot Response */}
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentMemeIndex}
                                        initial={{ opacity: 0, scale: 0.9, y: 20, originX: 0 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
                                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                        className="self-start relative w-[90%] bg-[#ccff00]/10 backdrop-blur-3xl text-white rounded-2xl rounded-tl-sm p-2 z-10 shadow-lg border border-[#ccff00]/20"
                                    >
                                        <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-black mb-2 border border-white/5">
                                            <Image
                                                src={currentMeme.src}
                                                alt="Meme"
                                                fill
                                                unoptimized={true}
                                                className="object-cover"
                                            />
                                        </div>
                                        <p className="text-[14px] leading-snug px-2 pb-2 font-medium">
                                            {currentMeme.label}
                                        </p>
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {/* Input Area */}
                            <div className="px-4 py-3 flex items-center gap-2 border-t border-white/5 bg-white/[0.01] backdrop-blur-md">
                                <div className="flex-1 bg-white/[0.05] border border-white/5 rounded-full px-4 py-2.5 text-white/40 text-sm font-medium">
                                    Message...
                                </div>
                            </div>

                        </div>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}