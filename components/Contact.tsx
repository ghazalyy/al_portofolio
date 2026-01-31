"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Instagram } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-32 px-8 relative z-10">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="text-center"
            >
                <span className="text-blue-500 font-bold tracking-widest uppercase mb-4 block">Get in Touch</span>
                <h2 className="text-5xl md:text-7xl font-bold mb-12 text-white">Let's Work Together</h2>

                <a
                    href="mailto:ghazalysyifa70@gmail.com"
                    className="inline-block px-10 py-5 border items-center justify-center border-white hover:bg-white hover:text-black hover:scale-105 rounded-full transition-all duration-300 text-xl font-medium"
                >
                    Say Hello
                </a>

                <div className="flex justify-center gap-8 mt-20">
                    {/* Social Links */}
                    <a href="https://github.com/ghazalyy" className="text-gray-400 hover:text-white transition-colors">
                        <Github className="w-8 h-8" />
                    </a>
                    <a href="https://www.linkedin.com/in/ghazalyyy10" className="text-gray-400 hover:text-blue-500 transition-colors">
                        <Linkedin className="w-8 h-8" />
                    </a>
                    <a href="https://www.instagram.com/ghazaly_10?igsh=MW1nenExcmw3NDdicQ==" className="text-gray-400 hover:text-sky-400 transition-colors">
                        <Instagram className="w-8 h-8" />
                    </a>
                    <a href="mailto:ghazalysyifa70@gmail.com" className="text-gray-400 hover:text-red-500 transition-colors">
                        <Mail className="w-8 h-8" />
                    </a>
                </div>

                <footer className="mt-32 text-gray-600 text-sm">
                    © {new Date().getFullYear()} Muhammad Syifa Ghazaly. All rights reserved.
                </footer>

            </motion.div>
        </section>
    );
}
