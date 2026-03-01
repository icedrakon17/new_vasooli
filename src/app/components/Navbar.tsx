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
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-black border-b-2 border-white/20 py-4"
                : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="group relative z-10 flex items-center text-white">
                    <Image src="/almmatix_logo.png" alt="Almmatix" width={120} height={40} className="object-contain" />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 z-10">
                    <Link
                        href="#our-product"
                        className="text-sm font-black tracking-tighter uppercase text-white hover:text-[#22c55e] transition-colors"
                    >
                        Our Product
                    </Link>
                    <Link
                        href="#about-us"
                        className="text-sm font-black tracking-tighter uppercase text-white hover:text-[#22c55e] transition-colors"
                    >
                        About Us
                    </Link>
                    <button
                        onClick={handleLogin}
                        className="text-sm font-black tracking-tighter uppercase bg-[#22c55e] text-black px-6 py-2 border-2 border-transparent hover:bg-black hover:text-[#22c55e] hover:border-[#22c55e] transition-all duration-0 shadow-[4px_4px_0_0_#ffffff] hover:shadow-[6px_6px_0_0_#22c55e]"
                    >
                        JOIN ECOSYSTEM
                    </button>
                </div>

                {/* Mobile Menu Button - Minimal */}
                <button className="md:hidden relative z-10 text-white/70 hover:text-white">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-8 h-8"
                    >
                        <path strokeLinecap="square" strokeLinejoin="miter" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                    </svg>
                </button>
            </div>
        </motion.nav>
    );
}
