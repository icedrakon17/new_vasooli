"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-black/60 backdrop-blur-xl border-b border-white/10 py-4 shadow-lg"
                    : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="group relative z-10 flex items-center gap-2 text-white">
                    <span className="text-xl md:text-2xl font-black tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 group-hover:from-green-400 group-hover:to-emerald-400 transition-colors duration-300">
                        ALMMATIX
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 z-10">
                    <Link
                        href="#our-product"
                        className="text-sm font-semibold tracking-widest uppercase text-white/70 hover:text-white transition-colors"
                    >
                        Our Product
                    </Link>
                    <Link
                        href="#about-us"
                        className="text-sm font-semibold tracking-widest uppercase text-white/70 hover:text-white transition-colors"
                    >
                        About Us
                    </Link>
                    <Link
                        href="#terms"
                        className="text-sm font-semibold tracking-widest uppercase text-white/70 hover:text-white transition-colors"
                    >
                        Terms
                    </Link>
                </div>

                {/* Mobile Menu Button - Minimal */}
                <button className="md:hidden relative z-10 text-white/70 hover:text-white">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-6 h-6"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                    </svg>
                </button>
            </div>
        </motion.nav>
    );
}
