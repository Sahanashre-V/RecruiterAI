"use client";

import { Container, Section } from "@/components/ui/layout";
import { motion } from "framer-motion";

const metrics = [
    { value: "10×", label: "Faster Screening", description: "Filter noise instantly" },
    { value: "70%", label: "Faster Time-to-Hire", description: "From 42 days to 12" },
    { value: "25×", label: "Interview Capacity", description: "Scale without headcount" },
    { value: "95%", label: "Completion Rate", description: "Better candidate experience" },
    { value: "89%", label: "Better Quality", description: "Data-driven hiring" },
    { value: "80%", label: "Lower Costs", description: "Reduce agency spend" },
];

export function Impact() {
    return (
        <Section className="bg-brand-primary/5 dark:bg-brand-dark-secondary-bg/10 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-brand-accent1/20 blur-3xl"></div>
                <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-brand-accent3/20 blur-3xl"></div>
            </div>

            <Container className="relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-brand-dark-primary-bg dark:text-white sm:text-4xl">
                        Real Results for <span className="text-brand-primary">Real Companies</span>
                    </h2>
                    <p className="mt-4 text-lg text-brand-dark-secondary dark:text-gray-400">
                        Stop relying on gut feeling. Start hiring with data.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
                    {metrics.map((metric, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            className="text-center p-6 bg-white dark:bg-brand-dark-secondary-bg/40 rounded-2xl shadow-sm border border-brand-primary/10 hover:border-brand-primary/30 transition-all hover:shadow-md"
                        >
                            <div className="text-4xl md:text-5xl font-extrabold text-brand-primary mb-2">
                                {metric.value}
                            </div>
                            <div className="text-sm font-bold uppercase tracking-wider text-brand-dark-secondary dark:text-gray-300 mb-1">
                                {metric.label}
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                {metric.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
