"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-8 md:px-16 pointer-events-auto"
        >
            {/* Logo */}
            <Link href="/" className="group">
                {/* Simple Geometric Logo 'G' */}
                <div className="w-10 h-10 border-2 border-white rounded-tr-xl rounded-bl-xl flex items-center justify-center text-xl font-bold text-white group-hover:border-blue-500 group-hover:text-blue-500 transition-colors">
                    G
                </div>
            </Link>

            {/* Links - Top Right */}
            <div className="hidden md:flex items-center gap-12 font-medium text-sm tracking-widest text-gray-300">
                <Link href="#projects" className="hover:text-white transition-colors">
                    Case Studies
                </Link>
                <Link href="#skills" className="hover:text-white transition-colors">
                    Experiments
                </Link>
                <Link href="#contact" className="hover:text-white transition-colors">
                    Contact
                </Link>

                {/* Theme Toggle (Visual Only for now as requested design is dark) */}
                <div className="w-6 h-6 border rounded-full border-gray-500 flex items-center justify-center cursor-pointer hover:border-white">
                    <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden">
                <button className="text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                    </svg>
                </button>
            </div>

        </motion.nav>
    );
}
