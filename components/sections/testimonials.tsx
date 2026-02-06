"use client";

import { Container, Section } from "@/components/ui/layout";
import { motion } from "framer-motion";

const testimonials = [
    {
        content: "We used to spend 20 hours a week screening resumes. Now RecruiterAI does it in 10 minutes. The quality of candidates has actually gone up.",
        author: "Elena R.",
        role: "VP of Engineering",
        company: "TechFlow",
        initials: "ER",
        color: "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
    },
    {
        content: "The automated scheduling alone saved us hiring a coordinator. It pays for itself in the first week of every month.",
        author: "Mark D.",
        role: "Founder",
        company: "GrowthLabs",
        initials: "MD",
        color: "bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300"
    },
    {
        content: "Candidates love the fast responses. Our offer acceptance rate went from 60% to 85% because we move faster than competitors.",
        author: "Sarah J.",
        role: "Head of People",
        company: "FinStart",
        initials: "SJ",
        color: "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
    }
];

export function Testimonials() {
    return (
        <Section className="bg-white dark:bg-black">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-brand-dark-primary-bg dark:text-white sm:text-4xl">
                        Trusted by Modern <span className="text-brand-primary">Recruiting Teams</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="bg-brand-secondary/30 dark:bg-brand-dark-secondary-bg/20 p-8 rounded-2xl relative"
                        >
                            {/* Quote Icon decorative */}
                            <div className="absolute top-6 right-8 text-6xl text-brand-primary/10 font-serif leading-none">"</div>

                            <p className="text-brand-dark-secondary dark:text-gray-300 text-lg mb-8 relative z-10 leading-relaxed">
                                "{t.content}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${t.color}`}>
                                    {t.initials}
                                </div>
                                <div>
                                    <p className="font-bold text-brand-dark-primary-bg dark:text-white">{t.author}</p>
                                    <p className="text-sm text-brand-dark-secondary dark:text-gray-400">{t.role}, {t.company}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
