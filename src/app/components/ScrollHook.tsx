"use client";

import { useScroll, useTransform, useSpring, motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function ScrollHook() {
    const hookRef = useRef<HTMLDivElement>(null);

    // Scroll tracking exactly bound to the 400vh parent
    const { scrollYProgress } = useScroll({
        target: hookRef,
        offset: ["start start", "end start"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 60,
        damping: 20,
        restDelta: 0.001,
    });

    // ==================== PHASE 1: ALMMATIX (0 → 0.33) ====================
    const phase1Opacity = useTransform(smoothProgress, [0, 0.1, 0.3, 0.33], [0, 1, 1, 0]);
    const phase1LogoScale = useTransform(smoothProgress, [0, 0.15, 0.3], [0.6, 1, 0.95]);
    const phase1TextOpacity = useTransform(smoothProgress, [0.1, 0.18, 0.3, 0.33], [0, 1, 1, 0]);
    const phase1BgOpacity = useTransform(smoothProgress, [0, 0.15, 0.3, 0.35], [0, 0.5, 0.5, 0]);

    // ==================== PHASE 2: VASOOLI BHAI (0.33 → 0.66) ====================
    const phase2Opacity = useTransform(smoothProgress, [0.3, 0.38, 0.63, 0.66], [0, 1, 1, 0]);
    const phase2CharScale = useTransform(smoothProgress, [0.33, 0.42], [0.5, 1]);
    const phase2CharX = useTransform(smoothProgress, [0.33, 0.42], [-100, 0]);
    const phase2TextOpacity = useTransform(smoothProgress, [0.4, 0.46, 0.63, 0.66], [0, 1, 1, 0]);
    const phase2BgOpacity = useTransform(smoothProgress, [0.3, 0.38, 0.63, 0.68], [0, 0.6, 0.6, 0]);

    // Flash effect between phases (Subtle Premium Glow)
    const flashGreen = useTransform(smoothProgress, [0.32, 0.34, 0.36], [0, 0.2, 0]);

    // ==================== PHASE 3: DOITFORME (0.66 → 1) ====================
    const phase3Opacity = useTransform(smoothProgress, [0.63, 0.7, 1], [0, 1, 1]);
    const phase3LogoScale = useTransform(smoothProgress, [0.66, 0.75], [1.2, 1]);
    const phase3LogoY = useTransform(smoothProgress, [0.66, 0.75], [-100, -60]);
    const phase3TextOpacity = useTransform(smoothProgress, [0.72, 0.78, 1], [0, 1, 1]);
    const phase3BgOpacity = useTransform(smoothProgress, [0.63, 0.7, 1], [0, 0.7, 0.7]);

    const flashPurple = useTransform(smoothProgress, [0.64, 0.66, 0.68], [0, 0.2, 0]);

    return (
        <div className="relative w-full bg-black">
            {/* 
        Ultra-Subtle Film Grain 
        Elevates the "rookie" flat black to a physical, cinematic texture.
      */}
            <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.035] mix-blend-overlay">
                <svg className="w-full h-full">
                    <filter id="noiseFilter">
                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" />
                        <feColorMatrix type="saturate" values="0" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noiseFilter)" />
                </svg>
            </div>

            {/* ============================================ */}
            {/* 400vh Tracking Parent Container */}
            {/* ============================================ */}
            <div ref={hookRef} className="relative h-[400vh] w-full">

                {/* Sticky viewport child - Locks exactly to the screen while scrolling through the 400vh parent */}
                <div className="sticky top-0 left-0 w-full h-screen flex items-center justify-center overflow-hidden">

                    {/* Background layers maps */}
                    <motion.div
                        style={{ opacity: phase1BgOpacity }}
                        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,_rgba(255,255,255,0.08)_0%,_transparent_65%)]"
                    />
                    <motion.div
                        style={{ opacity: phase2BgOpacity }}
                        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,_rgba(0,255,135,0.15)_0%,_rgba(0,255,65,0.05)_35%,_transparent_60%)]"
                    />
                    <motion.div
                        style={{ opacity: phase3BgOpacity }}
                        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_45%,_rgba(102,126,234,0.15)_0%,_rgba(118,75,162,0.1)_40%,_transparent_68%)]"
                    />

                    {/* Flash transitions */}
                    <motion.div style={{ opacity: flashGreen }} className="absolute inset-0 bg-green-400 mix-blend-screen" />
                    <motion.div style={{ opacity: flashPurple }} className="absolute inset-0 bg-purple-500 mix-blend-screen" />

                    {/* =============== PHASE 1: ALMMATIX OMEGA INTRO =============== */}
                    <motion.div
                        style={{ opacity: phase1Opacity }}
                        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                    >
                        <motion.div
                            style={{
                                scale: phase1LogoScale,
                            }}
                            className="relative w-[300px] md:w-[450px] aspect-square flex items-center justify-center mb-8"
                        >
                            <div className="absolute inset-0 blur-[100px] bg-gradient-to-br from-neutral-600 to-zinc-800 opacity-50 mix-blend-screen" />
                            <Image
                                src="/almmatix_logo.png"
                                alt="Almmatix"
                                fill
                                className="object-contain"
                                priority
                                style={{
                                    filter: 'drop-shadow(0 0 80px rgba(255,255,255,0.3))',
                                }}
                            />
                        </motion.div>

                        <motion.div style={{ opacity: phase1TextOpacity }} className="text-center">
                            <h1 className="text-5xl md:text-8xl font-black tracking-[-0.04em] uppercase mb-4 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
                                ALMMATIX
                            </h1>
                            <p className="text-xl md:text-3xl tracking-[0.2em] text-white/70 font-light uppercase">
                                The Infrastructure.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* =============== PHASE 2: VASOOLI BHAI =============== */}
                    <motion.div
                        style={{ opacity: phase2Opacity }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 max-w-7xl px-8 w-full justify-center">

                            <motion.div
                                style={{ scale: phase2CharScale, x: phase2CharX }}
                                className="relative w-[280px] md:w-[450px] h-[280px] md:h-[450px] flex items-center justify-center"
                            >
                                <motion.div
                                    className="absolute inset-0 blur-[100px] bg-gradient-to-br from-green-400/40 via-emerald-500/30 to-lime-400/20"
                                    animate={{ scale: [1, 1.2, 1], opacity: [0.7, 0.9, 0.7] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                />
                                <Image
                                    src="/vasooli_bhai.png"
                                    alt="Vasooli Bhai"
                                    fill
                                    className="object-contain"
                                    style={{ filter: 'drop-shadow(0 0 80px rgba(0,255,135,0.6))' }}
                                />
                            </motion.div>

                            <div className="flex flex-col items-center md:items-start text-center md:text-left">
                                <motion.div style={{ opacity: phase2TextOpacity }}>
                                    <h2 className="text-4xl md:text-7xl font-black tracking-[-0.04em] uppercase mb-6 leading-[1.1] text-white">
                                        Get your money back.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-emerald-300 to-lime-300">No awkwardness.</span>
                                    </h2>
                                </motion.div>
                            </div>

                        </div>
                    </motion.div>

                    {/* =============== PHASE 3: DOITFORME =============== */}
                    <motion.div
                        style={{ opacity: phase3Opacity }}
                        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                    >
                        <motion.div
                            style={{ scale: phase3LogoScale, y: phase3LogoY }}
                            className="relative w-[300px] md:w-[480px] aspect-square flex items-center justify-center mb-6"
                        >
                            <div className="absolute inset-0 blur-[120px] bg-gradient-to-br from-indigo-500/50 via-purple-500/50 to-pink-500/50 opacity-70" />
                            <Image
                                src="/Doitforme_logo.png"
                                alt="DoItForMe"
                                fill
                                className="object-contain"
                                style={{
                                    filter: 'drop-shadow(0 0 100px rgba(139,92,246,0.8))',
                                }}
                            />
                        </motion.div>

                        <motion.div style={{ opacity: phase3TextOpacity }} className="text-center z-10">
                            <h2 className="text-5xl md:text-8xl font-black tracking-[-0.05em] uppercase mb-4 leading-none text-white drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
                                Hustle on <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">Campus.</span>
                            </h2>
                            <p className="text-xl md:text-3xl tracking-[0.2em] text-purple-200/90 font-light">
                                Buy, sell, rent.
                            </p>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
