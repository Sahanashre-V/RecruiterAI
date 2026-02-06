"use client";

import { Container } from "@/components/ui/layout";
import { motion } from "framer-motion";

const logos = [
    "LinkedIn", "Naukri", "Indeed", "AngelList",
    "Instahyre", "IIMJobs", "Glassdoor", "Monster", "Cutshort"
];

// Duplicate for infinite scroll
const duplicatedLogos = [...logos, ...logos, ...logos];

export function Logos() {
    return (
        <div className="bg-white dark:bg-black py-12 border-y border-gray-100 dark:border-gray-800">
            <Container>
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-brand-dark-primary-bg dark:text-white">
                        Post Once, <span className="text-brand-primary">Reach Everywhere</span>
                    </h2>
                    <p className="text-brand-dark-secondary dark:text-gray-400 mt-2">
                        RecruiterAI syncs your job postings across all major platforms
                    </p>
                </div>

                <div className="relative w-full overflow-hidden mask-linear-gradient">
                    {/* Gradient Masks */}
                    <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white dark:from-black to-transparent z-10"></div>
                    <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white dark:from-black to-transparent z-10"></div>

                    <motion.div
                        className="flex gap-16 items-center whitespace-nowrap"
                        animate={{ x: [0, -1000] }}
                        transition={{
                            repeat: Infinity,
                            duration: 30,
                            ease: "linear"
                        }}
                    >
                        {duplicatedLogos.map((logo, idx) => (
                            <div key={idx} className="text-2xl font-bold text-gray-300 dark:text-gray-700 hover:text-brand-primary dark:hover:text-brand-primary transition-colors cursor-default">
                                {logo}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </Container>
        </div>
    );
}
