"use client";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const bubbles = [
    {
        name: "Sarah K.",
        role: "Founder",
        text: "Candidates wait 3 weeks for replies while I’m juggling everything. We’re losing great talent.",
        position: "top-10 left-0 md:-left-4 lg:left-0",
        delay: 0,
    },
    {
        name: "Rahul M.",
        role: "Hiring Manager",
        text: "Got 200 applications. Skimmed 20. Hired on gut feeling. They quit in 2 months.",
        position: "top-20 right-0 md:-right-10 lg:right-0",
        delay: 2,
    },
    {
        name: "Priya S.",
        role: "CEO",
        text: "I’m the CEO, product lead, AND doing HR. No time to read 200 resumes.",
        position: "bottom-20 left-4 md:left-10",
        delay: 4,
    },
    {
        name: "Amit T.",
        role: "Head of HR",
        text: "Our best candidate accepted another offer while we were still scheduling interviews.",
        position: "bottom-10 right-4 md:right-20",
        delay: 1,
    },
];

export function Hero() {
    return (
        <Section className="relative overflow-hidden pt-32 pb-40 md:pt-48 md:pb-60 bg-gradient-to-b from-brand-primary-bg/50 to-white dark:from-brand-dark-secondary-bg dark:to-brand-dark-primary-bg">
            <Container className="relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto max-w-4xl"
                >
                    <h1 className="text-4xl font-extrabold tracking-tight text-brand-dark-primary-bg dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
                        Every Hire, <span className="text-brand-primary">Faster and Better</span>
                    </h1>
                    <p className="mt-6 text-xl text-brand-dark-secondary dark:text-gray-300 max-w-2xl mx-auto">
                        Stop losing great candidates to slow, manual hiring processes. Let AI handle the heavy lifting while you focus on building your team.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="rounded-full px-8 text-lg shadow-lg shadow-brand-primary/20">
                            Start Hiring Smarter <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button variant="outline" size="lg" className="rounded-full px-8 text-lg">
                            <Play className="mr-2 h-5 w-5 fill-current" /> See How It Works
                        </Button>
                    </div>
                </motion.div>
            </Container>

            {/* Decorative Bubbles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {bubbles.map((bubble, idx) => (
                    <motion.div
                        key={idx}
                        className={`absolute ${bubble.position} hidden lg:block max-w-xs`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: [0, -10, 0],
                        }}
                        transition={{
                            opacity: { duration: 0.5, delay: 0.5 + idx * 0.1 },
                            scale: { duration: 0.5, delay: 0.5 + idx * 0.1 },
                            y: {
                                repeat: Infinity,
                                duration: 4 + idx,
                                ease: "easeInOut",
                                delay: idx
                            }
                        }}
                    >
                        <div className="bg-white/80 dark:bg-brand-dark-secondary-bg/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/20 dark:border-white/10 text-left">
                            <p className="text-sm text-brand-dark-primary-bg dark:text-gray-200 font-medium leading-snug">"{bubble.text}"</p>
                            <div className="mt-2 flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-brand-accent2 flex items-center justify-center text-xs font-bold text-brand-primary">
                                    {bubble.name[0]}
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-brand-dark-primary-bg dark:text-white">{bubble.name}</p>
                                    <p className="text-[10px] text-brand-dark-secondary dark:text-gray-400">{bubble.role}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
