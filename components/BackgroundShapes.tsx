"use client";

import { motion } from "framer-motion";

export default function BackgroundShapes() {
    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">

            {/* Large Watermark Letter 'M' or 'G' - Centered Behind Text */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute top-[40%] left-[50%] md:left-[45%] transform -translate-x-1/2 -translate-y-1/2 text-[20rem] md:text-[35rem] lg:text-[45rem] font-bold text-[#1a1d2d] leading-none select-none -z-10 mix-blend-overlay"
            >
                G
            </motion.div>

            {/* Yellow Triangle - Top Center/Right */}
            <motion.svg
                width="30"
                height="30"
                viewBox="0 0 30 30"
                className="absolute top-[20%] right-[30%] text-[#fcd34d]"
                animate={{
                    y: [0, -15, 0],
                    rotate: [0, 10, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <path d="M15 0 L30 30 L0 30 Z" fill="none" stroke="currentColor" strokeWidth="3" />
            </motion.svg>

            {/* Red Triangle - Right Side floating */}
            <motion.svg
                width="20"
                height="20"
                viewBox="0 0 30 30"
                className="absolute top-[35%] right-[15%] text-red-500"
                animate={{
                    y: [0, 20, 0],
                    rotate: [0, -30, 0],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                }}
            >
                <path d="M15 0 L30 30 L0 30 Z" fill="none" stroke="currentColor" strokeWidth="3" />
            </motion.svg>

            {/* Cyan Arc - Top Right */}
            <motion.div
                className="absolute top-[10%] right-[5%] w-10 h-10 border-4 border-cyan-400 rounded-full border-t-transparent border-l-transparent rotate-12"
                animate={{ rotate: 372 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />

            {/* Small Cyan Line - Top Left */}
            <motion.div
                className="absolute top-[8%] left-[25%] w-[3px] h-10 bg-cyan-400 -rotate-12"
                animate={{ opacity: [0.4, 1, 0.4], height: ["40px", "60px", "40px"] }}
                transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Bottom Left Semi Circle */}
            <motion.div
                className="absolute bottom-[20%] left-[10%] w-8 h-8 border-4 border-cyan-400 rounded-full border-b-transparent border-r-transparent"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />

            {/* Bottom Center Abstract Swirl */}
            <motion.svg
                width="40"
                height="80"
                viewBox="0 0 40 80"
                className="absolute bottom-[10%] left-[45%] text-orange-500"
                animate={{
                    y: [0, 10, 0],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <path d="M20 0 C 40 20 0 40 20 60" fill="none" stroke="currentColor" strokeWidth="3" />
            </motion.svg>

        </div>
    );
}
