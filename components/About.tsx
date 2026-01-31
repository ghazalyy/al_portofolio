"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-20 px-8 relative z-10 max-w-5xl mx-auto">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="flex flex-col md:flex-row gap-12 items-start">
                    {/* Left - Title */}
                    <div className="w-full md:w-1/3">
                        <h2 className="text-4xl font-bold mb-4 relative inline-block">
                            About Me
                            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-blue-500"></span>
                        </h2>
                        <div className="mt-8 text-gray-500 text-sm tracking-widest uppercase">
                            Who I am
                        </div>
                    </div>

                    {/* Right - Bio */}
                    <div className="w-full md:w-2/3">
                        <h3 className="text-2xl font-semibold mb-6 text-white">
                            Passionate about learning new technologies and solving real-world problems.
                        </h3>

                        <p className="text-gray-300 leading-relaxed text-lg mb-6">
                            I am a Junior Software Developer with a strong interest in <span className="text-blue-400 font-semibold">Mobile Development</span> and <span className="text-blue-400 font-semibold">Backend Engineering</span>.
                            Actively developing skills in building mobile applications using <span className="text-white">Flutter</span>, as well as backend services using <span className="text-white">Node.js</span> and <span className="text-white">Golang</span>.
                        </p>

                        <p className="text-gray-300 leading-relaxed text-lg mb-6">
                            Experienced in web development with HTML, CSS, JavaScript, PHP, and database management using MySQL.
                            I am comfortable working on both individual and team-based projects, with a strong willingness to grow in fast-paced and evolving development environments.
                        </p>

                        {/* Stats / Highlights - Optional but adds to design */}
                        <div className="grid grid-cols-2 gap-6 mt-8">
                            <div className="p-4 border border-gray-800 rounded bg-[#161822]">
                                <span className="block text-3xl font-bold text-blue-500">Mobile</span>
                                <span className="text-gray-400 text-sm">Flutter Development</span>
                            </div>
                            <div className="p-4 border border-gray-800 rounded bg-[#161822]">
                                <span className="block text-3xl font-bold text-red-500">Backend</span>
                                <span className="text-gray-400 text-sm">Node.js & Golang</span>
                            </div>
                        </div>

                    </div>
                </div>
            </motion.div>
        </section>
    );
}
