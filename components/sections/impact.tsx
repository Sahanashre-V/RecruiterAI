"use client";

import { Container } from "@/components/layout/container";
import { motion } from "framer-motion";

export function Impact() {
    const metrics = [
        { label: "Faster Screening", value: "10x", detail: "Screen 200+ resumes in minutes" },
        { label: "Faster Time-to-Hire", value: "70%", detail: "From 42 days to 12 days" },
        { label: "Interview Capacity", value: "25x", detail: "Conduct 50+ async interviews daily" },
        { label: "Application Completion", value: "95%", detail: "Smooth, chat-based experience" },
        { label: "Better Quality", value: "89%", detail: "Data-driven candidate scoring" },
        { label: "Cost Reduction", value: "80%", detail: "Save $1000s per hire" },
    ];

    return (
        <section id="impact" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent-1/20 rounded-full blur-3xl pointer-events-none" />

            <Container className="relative">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-16">
                    {metrics.map((metric, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-4xl md:text-6xl font-extrabold mb-2 tracking-tight text-white/95">
                                {metric.value}
                            </div>
                            <div className="text-lg md:text-xl font-medium text-white/90 mb-1">
                                {metric.label}
                            </div>
                            <div className="text-sm md:text-base text-white/70">
                                {metric.detail}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
