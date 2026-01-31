"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const projects = [
    {
        id: 1,
        title: "Mobile Retail Analytic App",
        category: "Flutter Development",
        description: "Mobile Retail Analytic App to help retail owner manage its store",
        link: "https://github.com/ghazalyy/RetailAnalyticsApp",
        color: "from-blue-600 to-cyan-500",
    },
    {
        id: 2,
        title: "Bad Habit Detection & Management System",
        category: "Node.js, Flutter & Python",
        description: "A comprehensive system to detect bad posture, track activity, and manage digital usage habits using mobile sensors and computer vision.",
        link: "https://github.com/ghazalyy/aplikasi_pendeteksi",
        color: "from-purple-600 to-pink-500",
    },
    {
        id: 3,
        title: "Go Microservices",
        category: "Golang & gRPC",
        description: "High-performance microservices architecture for handling large-scale data processing tasks.",
        link: "https://github.com/ghazalyy/ks_app",
        color: "from-emerald-600 to-teal-500",
    },
    {
        id: 4,
        title: "Portfolio Website",
        category: "Next.js & Tailwind",
        description: "A premium, interactive portfolio website featuring geometric animations and smooth transitions.",
        link: "https://github.com/ghazalyy/al_portofolio",
        color: "from-orange-600 to-red-500",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 px-8 relative z-10 max-w-6xl mx-auto">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="flex items-end justify-between mb-16">
                    <div>
                        <h2 className="text-4xl font-bold mb-4">Case Studies</h2>
                        <div className="w-20 h-1 bg-white"></div>
                    </div>
                    <div className="hidden md:block text-gray-400">
                        Selected Works 2024-2025
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            viewport={{ once: true }}
                            className="group relative block"
                        >
                            <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${project.color} mb-6 overflow-hidden relative`}>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                                {/* Placeholder for project image */}
                                <div className="absolute inset-0 flex items-center justify-center text-white/20 text-9xl font-bold select-none">
                                    {index + 1}
                                </div>
                            </div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block mb-2">{project.category}</span>
                                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gray-300 transition-colors">{project.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed max-w-md">{project.description}</p>
                                </div>
                                <Link href={project.link} className="p-3 rounded-full border border-gray-700 hover:bg-white hover:text-black transition-all">
                                    <ArrowUpRight className="w-5 h-5" />
                                </Link>
                            </div>

                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
