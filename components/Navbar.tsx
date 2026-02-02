"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Menu, X, Github, Linkedin, Instagram, Mail } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const menuVariants = {
        closed: {
            opacity: 0,
            x: "100%",
            transition: {
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1] as const
            }
        },
        open: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1] as const
            }
        }
    };

    const linkVariants = {
        closed: { y: 20, opacity: 0 },
        open: (i: number) => ({
            y: 0,
            opacity: 1,
            transition: {
                delay: 0.3 + i * 0.1,
                duration: 0.5,
                ease: "easeOut" as const
            }
        })
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-8 md:px-16 pointer-events-auto bg-gradient-to-b from-[#0F111A] to-transparent"
            >
                {/* Logo */}
                <Link href="/" className="group z-50" onClick={() => setIsOpen(false)}>
                    {/* Simple Geometric Logo 'G' */}
                    <div className="w-10 h-10 border-2 border-white rounded-tr-xl rounded-bl-xl flex items-center justify-center text-xl font-bold text-white group-hover:border-blue-500 group-hover:text-blue-500 transition-colors bg-[#0F111A]">
                        G
                    </div>
                </Link>

                {/* Desktop Links */}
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

                    {/* Theme Toggle (Visual Only) */}
                    <div className="w-6 h-6 border rounded-full border-gray-500 flex items-center justify-center cursor-pointer hover:border-white">
                        <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden z-50">
                    <button onClick={toggleMenu} className="text-white focus:outline-none">
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>

            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 z-40 bg-[#0F111A] flex flex-col items-center justify-center md:hidden"
                    >
                        <div className="flex flex-col gap-8 text-center">
                            {[
                                { name: "Case Studies", href: "#projects" },
                                { name: "Experiments", href: "#skills" },
                                { name: "Contact", href: "#contact" }
                            ].map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    custom={i}
                                    variants={linkVariants}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={toggleMenu}
                                        className="text-3xl font-bold text-white hover:text-blue-500 transition-colors tracking-tight"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {/* Mobile Social Links */}
                        <motion.div
                            variants={linkVariants}
                            custom={3}
                            className="mt-16 flex gap-8"
                        >
                            <a href="https://www.instagram.com/ghazaly_10?igsh=MW1nenExcmw3NDdicQ==" className="text-gray-400 hover:text-white transition-colors">
                                <Instagram className="w-6 h-6" />
                            </a>
                            <a href="https://www.linkedin.com/in/ghazalyyy10" className="text-gray-400 hover:text-white transition-colors">
                                <Linkedin className="w-6 h-6" />
                            </a>
                            <a href="https://github.com/ghazalyy" className="text-gray-400 hover:text-white transition-colors">
                                <Github className="w-6 h-6" />
                            </a>
                            <a href="mailto:ghazalysyifa70@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                                <Mail className="w-6 h-6" />
                            </a>
                        </motion.div>

                        {/* Decorative Circle */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="absolute bottom-10 right-10 w-24 h-24 border decoration-slate-800 rounded-full opacity-10"
                        />

                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
