"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const words = ["HUSTLE", "RENT", "TRADE", "VASOOLI", "ALMMATIX"];

export default function Preloader({ onComplete }: { onComplete: () => void }) {
    const [index, setIndex] = useState(0);
    const [showLogo, setShowLogo] = useState(false);
    const [wordsFinished, setWordsFinished] = useState(false);

    useEffect(() => {
        // Disable scrolling when preloader is active
        document.body.style.overflow = "hidden";

        const interval = setInterval(() => {
            setIndex((prev) => {
                if (prev === words.length - 1) {
                    clearInterval(interval);
                    setShowLogo(true);
                    setWordsFinished(true); // Signal that cycling is done
                    return prev;
                }
                return prev + 1;
            });
        }, 250); // Slightly slower to build tension

        return () => {
            clearInterval(interval);
            document.body.style.overflow = ""; // Re-enable scrolling on unmount
        };
    }, []);

    // Final trigger: Exit preloader when done
    useEffect(() => {
        if (wordsFinished) {
            const timer = setTimeout(() => {
                document.body.style.overflow = ""; // Re-enable scroll early
                onComplete();
            }, 1200); // Wait on final ALMMATIX screen before dissolving
            return () => clearTimeout(timer);
        }
    }, [wordsFinished, onComplete]);

    return (
        <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
            className="fixed inset-0 z-[99999] bg-[#000000] flex items-center justify-center overflow-hidden"
        >
            {/* Noise filter background for premium feel */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-0">
                <svg className="w-full h-full">
                    <filter id="noiseFilterPreloader">
                        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noiseFilterPreloader)" />
                </svg>
            </div>

            <AnimatePresence mode="wait">
                {!showLogo ? (
                    <motion.h1
                        key={index}
                        initial={{ opacity: 0, scale: 1.1, filter: "blur(8px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
                        transition={{ duration: 0.2 }}
                        className={`text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase relative z-10 ${words[index] === "VASOOLI" ? "text-green-500" : "text-white/80"
                            }`}
                    >
                        {words[index]}
                    </motion.h1>
                ) : (
                    <motion.div
                        initial={{ scale: 1.2, opacity: 0, filter: "blur(20px)" }}
                        animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                        className="relative flex flex-col items-center z-10"
                    >
                        <h1 className="text-5xl md:text-8xl lg:text-[10rem] font-black text-white tracking-tighter leading-none mb-4 uppercase drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                            ALMMATIX
                        </h1>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
                            className="h-[2px] bg-gradient-to-r from-transparent via-white/80 to-transparent w-full shadow-[0_0_20px_rgba(255,255,255,0.8)]"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
