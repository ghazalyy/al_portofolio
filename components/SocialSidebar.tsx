"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";

export default function SocialSidebar() {
    return (
        <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="fixed right-8 bottom-0 top-0 flex flex-col justify-center gap-8 z-40 hidden md:flex"
        >
            <div className="flex flex-col gap-6 items-center text-gray-500">
                <a href="https://www.instagram.com/ghazaly_10?igsh=MW1nenExcmw3NDdicQ==" className="hover:text-white hover:-translate-x-1 transition-all duration-300">
                    <Instagram className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/ghazalyyy10" className="hover:text-white hover:-translate-x-1 transition-all duration-300">
                    <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://github.com/ghazalyy" className="hover:text-white hover:-translate-x-1 transition-all duration-300">
                    <Github className="w-5 h-5" />
                </a>
                <a href="mailto:ghazalysyifa70@gmail.com" className="hover:text-white hover:-translate-x-1 transition-all duration-300">
                    <Mail className="w-5 h-5" />
                </a>
            </div>

            {/* Yellow Semi-circle decoration near the bottom right */}
            <div className="absolute bottom-20 -right-4 w-6 h-6 border-2 border-yellow-500 rounded-full border-b-transparent border-r-transparent rotate-45"></div>

        </motion.div>
    );
}
