"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabaseBrowser";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogin = async () => {
        const supabase = createClient();
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/vasooli`,
            },
        });
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            /* FIX 1: Reduced py-2 to py-1 (unscrolled) 
               FIX 2: Scrolled state uses py-0.5 to bring that white line as high as possible
            */
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
                ? "bg-[#030303]/95 backdrop-blur-xl border-b border-white/10 py-1 shadow-md"
                : "bg-transparent py-2"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* FIX 3: Removed pt-1 to completely center the logo vertically */}
                <Link href="/" className="group relative z-10 flex items-center justify-center text-white">
                    <Image src="/almmatix_logo.png" alt="Almmatix" width={85} height={26} className="object-contain" />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 z-10">
                    <Link
                        href="#our-product"
                        className="text-[11px] font-bold tracking-tighter uppercase text-white hover:text-[#ccff00] transition-colors"
                    >
                        Our Product
                    </Link>
                    <Link
                        href="#about-us"
                        className="text-[11px] font-bold tracking-tighter uppercase text-white hover:text-[#ccff00] transition-colors"
                    >
                        About Us
                    </Link>

                    {/* FIX 4: Reduced button py-1.5 to py-1 
                       FIX 5: Adjusted shadow to 2px to keep it slim
                    */}
                    <button
                        onClick={handleLogin}
                        className="text-[10px] font-black tracking-tighter uppercase bg-[#ccff00] text-black px-4 py-1 border-2 border-transparent hover:bg-black hover:text-[#ccff00] hover:border-[#ccff00] transition-all duration-0 shadow-[2px_2px_0_0_#ffffff] hover:shadow-[3px_3px_0_0_#ccff00]"
                    >
                        JOIN ECOSYSTEM
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden relative z-10 text-white/70 hover:text-white">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-5 h-5"
                    >
                        <path strokeLinecap="square" strokeLinejoin="miter" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                    </svg>
                </button>
            </div>
        </motion.nav>
    );
}   