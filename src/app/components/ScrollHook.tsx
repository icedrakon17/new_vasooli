"use client";

import { useScroll, useTransform, useSpring, motion } from "framer-motion";
import { useRef } from "react";

export default function ScrollHook() {
    const hookRef = useRef<HTMLDivElement>(null);

    // Track scroll over the 400vh container
    const { scrollYProgress } = useScroll({
        target: hookRef,
        offset: ["start start", "end start"],
    });

    // Extremely smooth spring to eliminate any stuttering
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    // ==========================================
    // PHASE 1: "ESCAPE THE MATRIX." (0% - 50%)
    // ==========================================
    // 0-25%: Scales up from 0.8 to 1, fades in.
    // 25-50%: Fades out and slides up.

    const phase1Opacity = useTransform(smoothProgress, [0, 0.15, 0.25, 0.4], [0, 1, 1, 0]);
    const phase1Scale = useTransform(smoothProgress, [0, 0.25], [0.8, 1]);
    const phase1Y = useTransform(smoothProgress, [0.25, 0.5], [0, -150]);

    // ==========================================
    // PHASE 2: "ENTER ALMMATIX." (50% - 100%)
    // ==========================================
    // 40-50%: Fades in 
    // 50-75%: Scales up to 1, glows green.
    // 75-100%: Continues subtle scale, fades out slightly at the very end to transition.

    const phase2Opacity = useTransform(smoothProgress, [0.45, 0.55, 0.85, 1], [0, 1, 1, 0]);
    const phase2Scale = useTransform(smoothProgress, [0.45, 0.75, 1], [0.85, 1, 1.05]);

    // Background transition
    // At 75%-100%, background slowly begins to fade its opacity or reveal next sections.
    // (removed unused bgOpacity)

    return (
        <div className="relative w-full bg-[#000000]">
            {/* Ambient Ultra-Premium Grain */}
            <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.02] mix-blend-screen">
                <svg className="w-full h-full">
                    <filter id="cinematicNoise">
                        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" />
                        <feColorMatrix type="saturate" values="0" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#cinematicNoise)" />
                </svg>
            </div>

            {/* 400vh Tracking Parent Container */}
            <div ref={hookRef} className="relative h-[400vh] w-full">

                {/* Sticky viewport child */}
                <div className="sticky top-0 left-0 w-full h-screen flex items-center justify-center overflow-hidden bg-black">

                    {/* Deep Radial Void */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.03)_0%,_transparent_60%)] pointer-events-none" />

                    {/* PHASE 1 TEXT */}
                    <motion.div
                        style={{
                            opacity: phase1Opacity,
                            scale: phase1Scale,
                            y: phase1Y,
                        }}
                        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                    >
                        <h1 className="text-[10vw] md:text-[6vw] font-black tracking-tighter uppercase leading-[0.85] text-white/90 text-center mix-blend-exclusion px-4">
                            ESCAPE THE
                            <br />
                            <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">MATRIX.</span>
                        </h1>
                    </motion.div>

                    {/* PHASE 2 TEXT */}
                    <motion.div
                        style={{
                            opacity: phase2Opacity,
                            scale: phase2Scale,
                        }}
                        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                    >
                        {/* Glow Behind Text */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-[#22c55e] rounded-full blur-[120px] opacity-20 mix-blend-screen" />
                        </div>

                        <h1 className="relative z-10 text-[12vw] md:text-[8vw] font-black tracking-tighter uppercase leading-[0.85] text-white text-center drop-shadow-[0px_0px_30px_rgba(34,197,94,0.3)] px-4">
                            ENTER
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#22c55e] to-green-700">ALMMATIX.</span>
                        </h1>
                    </motion.div>

                    {/* Smooth Transition Overlay at the very end of the scroll hook */}
                    <motion.div
                        style={{ opacity: useTransform(smoothProgress, [0.9, 1], [0, 1]) }}
                        className="absolute inset-0 bg-black pointer-events-none z-20"
                    />
                </div>
            </div>
        </div>
    );
}
