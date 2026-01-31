"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative h-screen flex flex-col justify-center px-4 md:px-20 z-10 max-w-7xl mx-auto pointer-events-none">

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-left pointer-events-auto"
            >
                <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter mb-4 text-white">
                    Muhammad <br />
                    Syifa Ghazaly
                </h1>
            </motion.div>

            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-lg md:text-xl text-gray-400 italic mb-12 font-serif tracking-wide pointer-events-auto"
            >
                Interactive Software Developer
            </motion.p>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="pointer-events-auto"
            >
                <Link
                    href="#about"
                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-red-600 text-white font-bold tracking-wider hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-red-900/50"
                >
                    About Me
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />

                    {/* Decorative line */}
                    <div className="absolute top-1/2 -right-16 w-12 h-[1px] bg-white hidden md:block opacity-50"></div>
                </Link>
            </motion.div>

            {/* Decor Bottom Center */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto">
                <span className="text-xs uppercase tracking-[0.2em] text-gray-500 font-medium">Works</span>
                {/* Animated Line */}
                <motion.div
                    className="w-[1px] h-12 bg-gray-700 origin-top"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                />
            </div>

        </section>
    );
}
