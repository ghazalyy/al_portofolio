"use client";

import { motion } from "framer-motion";

const skills = [
    { name: "Flutter", category: "Mobile", level: "Advanced" },
    { name: "Node.js", category: "Backend", level: "Intermediate" },
    { name: "Golang", category: "Backend", level: "Intermediate" },
    { name: "React / Next.js", category: "Web", level: "Intermediate" },
    { name: "MySQL", category: "Database", level: "Advanced" },
    { name: "PHP", category: "Web", level: "Experienced" },
    { name: "JavaScript", category: "Web", level: "Advanced" },
    { name: "HTML / CSS", category: "Web", level: "Advanced" },
];

export default function Skills() {
    return (
        <section id="skills" className="py-20 px-8 relative z-10 max-w-5xl mx-auto">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl font-bold mb-12 text-center">Tech Stack</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="p-6 bg-[#161822] border border-gray-800 rounded-lg hover:border-blue-500 transition-colors group"
                        >
                            <h3 className="text-xl font-bold text-gray-200 group-hover:text-blue-400 mb-2">{skill.name}</h3>
                            <span className="text-xs text-gray-500 uppercase tracking-wider">{skill.category}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
