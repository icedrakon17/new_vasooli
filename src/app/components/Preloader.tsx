"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
    const [angle, setAngle] = useState(45); // Default to approx 45deg
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Calculate the exact diagonal angle for the slash
        const calcAngle = () => {
            const rad = Math.atan2(window.innerHeight, window.innerWidth);
            setAngle(rad * (180 / Math.PI));
        };
        calcAngle();
        window.addEventListener('resize', calcAngle);

        const timer = setTimeout(() => {
            onComplete();
        }, 2200); // 2.2s sequence

        return () => {
            window.removeEventListener('resize', calcAngle);
            clearTimeout(timer);
        };
    }, [onComplete]);

    if (!isClient) return null;

    return (
        <motion.div
            className="fixed inset-0 z-50 pointer-events-none"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            {/* TOP RIGHT LAYER */}
            <motion.div
                initial={{ x: 0, y: 0 }}
                animate={{ x: "100vw", y: "-100vh" }}
                transition={{ duration: 0.8, delay: 1.2, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-0 bg-[#030303] flex items-center justify-center overflow-hidden"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }}
            >
                <div className="relative w-[300px] md:w-[450px] aspect-square flex items-center justify-center">
                    <motion.div
                        initial={{ filter: "brightness(1) drop-shadow(0px 0px 0px rgba(204,255,0,0))" }}
                        animate={{ filter: "brightness(1.2) drop-shadow(0px 0px 30px rgba(204,255,0,0.3))" }}
                        transition={{ duration: 1.0 }}
                        className="relative w-full h-full"
                    >
                        <Image
                            src="/almmatix_logo.png"
                            alt="Almmatix Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </motion.div>
                </div>
            </motion.div>

            {/* BOTTOM LEFT LAYER */}
            <motion.div
                initial={{ x: 0, y: 0 }}
                animate={{ x: "-100vw", y: "100vh" }}
                transition={{ duration: 0.8, delay: 1.2, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-0 bg-[#030303] flex items-center justify-center overflow-hidden"
                style={{ clipPath: "polygon(0 100%, 100% 100%, 0 0, 0 100%)" }}
            >
                <div className="relative w-[300px] md:w-[450px] aspect-square flex items-center justify-center">
                    <motion.div
                        initial={{ filter: "brightness(1) drop-shadow(0px 0px 0px rgba(204,255,0,0))" }}
                        animate={{ filter: "brightness(1.2) drop-shadow(0px 0px 30px rgba(204,255,0,0.3))" }}
                        transition={{ duration: 1.0 }}
                        className="relative w-full h-full"
                    >
                        <Image
                            src="/almmatix_logo.png"
                            alt="Almmatix Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </motion.div>
                </div>
            </motion.div>

            {/* THE SLASH LINE */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: [0, 1.5, 1.5], opacity: [0, 1, 0] }}
                    transition={{
                        duration: 0.4,
                        delay: 1.0,
                        ease: "easeOut",
                        times: [0, 0.5, 1]
                    }}
                    className="absolute w-[150vw] h-[3px] bg-[#ccff00] shadow-[0_0_30px_#ccff00,0_0_60px_#ccff00]"
                    style={{
                        transformOrigin: "center",
                        rotate: angle
                    }}
                />
            </div>
        </motion.div>
    );
}
