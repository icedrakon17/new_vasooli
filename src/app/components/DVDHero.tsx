"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function DVDHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const [angle, setAngle] = useState(45);

    useEffect(() => {
        const calcAngle = () => {
            const rad = Math.atan2(window.innerHeight, window.innerWidth);
            setAngle(rad * (180 / Math.PI));
        };
        calcAngle();
        window.addEventListener('resize', calcAngle);
        return () => window.removeEventListener('resize', calcAngle);
    }, []);

    // --- PHASE 1: DVD Bounce & Friction (0.0 - 0.35) ---
    // The logo leaps wildly, then centers as friction holds it.
    const logoX = useTransform(scrollYProgress,
        [0, 0.08, 0.16, 0.24, 0.35],
        ["0vw", "35vw", "-35vw", "40vw", "0vw"]
    );
    const logoY = useTransform(scrollYProgress,
        [0, 0.08, 0.16, 0.24, 0.35, 1],
        ["0vh", "35vh", "-30vh", "20vh", "0vh", "0vh"]
    );

    // Bouncing logo glows intensely as friction stops it.
    const logoScale = useTransform(scrollYProgress, [0.35, 0.40], [1, 2.5]);
    const logoGlow = useTransform(scrollYProgress, [0.35, 0.40], [
        "brightness(1) drop-shadow(0px 0px 0px rgba(204,255,0,0))",
        "brightness(2) drop-shadow(0px 0px 80px     rgba(255, 199, 44, 0.8))"
    ]);

    // As the doors open, the logo flies through the camera
    const logoScaleFlythrough = useTransform(scrollYProgress, [0.45, 0.60], [2.5, 10]);
    const logoOpacityFlythrough = useTransform(scrollYProgress, [0.45, 0.55], [1, 0]);

    // --- PHASE 2: The Neon Slash (0.40 - 0.45) ---
    const slashScaleX = useTransform(scrollYProgress, [0.40, 0.42, 0.45], [0, 1.5, 0]);
    const slashOpacity = useTransform(scrollYProgress, [0.40, 0.42, 0.45], [0, 1, 0]);

    // --- PHASE 3: Splitting the Screen (0.42 - 0.60) ---
    // Instead of sliding, we rotate them open in 3D Space (Blast Doors)
    const doorPerspective = useTransform(scrollYProgress, [0.42, 0.65], ["1000px", "500px"]);

    // Top-right Door Rotates Up and Right on the X & Y axis
    const topRightRotateX = useTransform(scrollYProgress, [0.42, 0.60], ["0deg", "70deg"]);
    const topRightRotateY = useTransform(scrollYProgress, [0.42, 0.60], ["0deg", "-45deg"]);
    const topRightZ = useTransform(scrollYProgress, [0.42, 0.60], ["0px", "-500px"]);
    const topRightOpacity = useTransform(scrollYProgress, [0.55, 0.65], [1, 0]);

    // Bottom-left Door Rotates Down and Left
    const bottomLeftRotateX = useTransform(scrollYProgress, [0.42, 0.60], ["0deg", "-70deg"]);
    const bottomLeftRotateY = useTransform(scrollYProgress, [0.42, 0.60], ["0deg", "45deg"]);
    const bottomLeftZ = useTransform(scrollYProgress, [0.42, 0.60], ["0px", "-500px"]);
    const bottomLeftOpacity = useTransform(scrollYProgress, [0.55, 0.65], [1, 0]);

    // --- PHASE 4: Revealing Inner 3D Content (0.45 - 0.70) ---
    const gridOpacity = useTransform(scrollYProgress, [0.45, 0.55], [0, 0.8]);
    // Grid zooms from far away towards the camera
    const gridScale = useTransform(scrollYProgress, [0.45, 0.70], [0.5, 1.2]);
    const gridRotateX = useTransform(scrollYProgress, [0.45, 0.70], ["85deg", "65deg"]);

    const titleOpacity = useTransform(scrollYProgress, [0.55, 0.65], [0, 1]);
    const titleScale = useTransform(scrollYProgress, [0.55, 0.70], [0.5, 1]);
    const titleY = useTransform(scrollYProgress, [0.55, 0.70], ["10vh", "0vh"]);
    const titleFilter = useTransform(scrollYProgress, [0.55, 0.65], ["blur(20px)", "blur(0px)"]);

    const sloganOpacity = useTransform(scrollYProgress, [0.65, 0.75], [0, 1]);
    const sloganY = useTransform(scrollYProgress, [0.65, 0.75], ["20px", "0px"]);

    // --- PHASE 5: Dissolve Container (0.85 - 0.95) ---
    const gridMasterOpacity = useTransform(scrollYProgress, [0.85, 0.95], [1, 0]);

    return (
        <section ref={containerRef} className="relative w-full h-[600vh] bg-[#030303] z-20">
            <motion.div
                className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#030303]"
                style={{ perspective: doorPerspective }}
            >

                {/* ========================================================= */}
                {/* BACK LAYER: 3D Grid + ALMMATIX + Slogan (Inside the Void) */}
                {/* ========================================================= */}
                <motion.div
                    style={{ opacity: gridMasterOpacity }}
                    className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none"
                >
                    {/* The Grid coming from the deep Z space */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none perspective-[1500px]">
                        <motion.div
                            style={{ opacity: gridOpacity, scale: gridScale, rotateX: gridRotateX }}
                            className="w-[300vw] h-[300vh] border-t-[3px] border-[#ccff00]/60 origin-top shadow-[0_-20px_100px_rgba(204,255,0,0.4)]"
                        >
                            <div className="w-full h-full bg-[linear-gradient(rgba(204,255,0,0.2)_2px,transparent_2px),linear-gradient(90deg,rgba(204,255,0,0.2)_2px,transparent_2px)] bg-[size:80px_80px] shadow-[inset_0_0_200px_rgba(0,0,0,1)]" />
                        </motion.div>
                    </div>

                    <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none mt-[10vh]">
                        <motion.h1
                            style={{
                                opacity: titleOpacity,
                                scale: titleScale,
                                y: titleY,
                                filter: titleFilter
                            }}
                            className="text-[14vw] leading-none font-black tracking-tighter uppercase text-white drop-shadow-[0_0_60px_rgba(255,255,255,0.4)] mix-blend-screen"
                        >
                            ALMMATIX
                        </motion.h1>
                        <motion.p
                            style={{ opacity: sloganOpacity, y: sloganY }}
                            className="text-[3vw] md:text-3xl text-[#FF7200] font-mono tracking-widest mt-6 drop-shadow-[0_0_25px_rgba(255, 199, 44, 0.8)] uppercase text-center px-4"
                        >
                            THE PREMIER HUB FOR THE CAMPUS ECONOMY.
                        </motion.p>
                    </div>
                </motion.div>

                {/* ========================================================= */}
                {/* FRONT LAYER 1: Top-Right Blast Door                       */}
                {/* ========================================================= */}
                <motion.div
                    className="absolute inset-0 bg-[#030303] pointer-events-none z-30 flex items-center justify-center transform-gpu origin-bottom-left"
                    style={{
                        clipPath: "polygon(0 0, 100% 0, 100% 100%)",
                        rotateX: topRightRotateX,
                        rotateY: topRightRotateY,
                        z: topRightZ,
                        opacity: topRightOpacity
                    }}
                >
                    <motion.div
                        style={{ x: logoX, y: logoY, scale: logoScale, filter: logoGlow }}
                        className="absolute w-[180px] md:w-[250px] aspect-square flex items-center justify-center -mt-[15vh]"
                    >
                        <Image src="/almmatix_logo.png" alt="Almmatix Logo" fill className="object-contain" priority />
                    </motion.div>
                </motion.div>

                {/* ========================================================= */}
                {/* FRONT LAYER 2: Bottom-Left Blast Door                     */}
                {/* ========================================================= */}
                <motion.div
                    className="absolute inset-0 bg-[#030303] pointer-events-none z-30 flex items-center justify-center transform-gpu origin-top-right"
                    style={{
                        clipPath: "polygon(0 0, 100% 100%, 0 100%)",
                        rotateX: bottomLeftRotateX,
                        rotateY: bottomLeftRotateY,
                        z: bottomLeftZ,
                        opacity: bottomLeftOpacity
                    }}
                >
                    {/* The logo is duplicated perfectly on both doors so it rips in half */}
                    <motion.div
                        style={{ x: logoX, y: logoY, scale: logoScale, filter: logoGlow }}
                        className="absolute w-[180px] md:w-[250px] aspect-square flex items-center justify-center -mt-[15vh]"
                    >
                        <Image src="/almmatix_logo.png" alt="Almmatix Logo" fill className="object-contain" priority />
                    </motion.div>
                </motion.div>

                {/* ========================================================= */}
                {/* THE FLYTHROUGH LOGO (Appears as doors open)               */}
                {/* ========================================================= */}
                <div className="absolute inset-0 flex items-center justify-center z-35 pointer-events-none">
                    <motion.div
                        style={{
                            x: logoX,
                            y: logoY,
                            scale: logoScaleFlythrough,
                            opacity: logoOpacityFlythrough,
                            filter: logoGlow
                        }}
                        className="absolute w-[180px] md:w-[250px] aspect-square flex items-center justify-center -mt-[15vh]"
                    >
                        <Image src="/almmatix_logo.png" alt="Almmatix Logo" fill className="object-contain" priority />
                    </motion.div>
                </div>

                {/* ========================================================= */}
                {/* THE SLASH BEAM                                            */}
                {/* ========================================================= */}
                <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none overflow-hidden">
                    <motion.div
                        className="absolute w-[200vw] h-[4px] bg-white shadow-[0_0_80px_#ffffff,0_0_120px_#ffffff]"
                        style={{
                            scaleX: slashScaleX,
                            opacity: slashOpacity,
                            transformOrigin: "center",
                            rotate: angle
                        }}
                    />
                </div>

            </motion.div>
        </section>
    );
}
