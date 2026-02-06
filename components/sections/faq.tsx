"use client";

import { Container } from "@/components/layout/container";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "How does the AI screening actually work?",
        answer: "Our AI analyzes resumes against your job description using natural language processing. It identifies key skills, experience relevance, and potential red flags, ranking candidates by fit score. It mimics human intuition but at scale."
    },
    {
        question: "Can I integrate this with my existing ATS?",
        answer: "Yes! RecruiterAI integrates seamlessly with major ATS platforms like Greenhouse, Lever, Ashby, and Workday. You can sync candidates and statuses bidirectionally."
    },
    {
        question: "How much time does setup take?",
        answer: "You can be up and running in under 15 minutes. Just connect your ATS or email, invite your team, and start building workflows. No complex implementation required."
    },
    {
        question: "Is my candidate data secure?",
        answer: "Absolutely. We are SOC 2 Type II compliant and GDPR ready. Your data is encrypted at rest and in transit, and we never train our public models on your private candidate data."
    },
    {
        question: "What is the pricing model?",
        answer: "We offer simple per-seat pricing or volume-based hiring plans. Start with a free trial to see the value, then scale as your team grows."
    }
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 bg-secondary/30">
            <Container className="max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Frequently Asked Questions</h2>
                    <p className="text-muted-foreground">Everything you need to know about RecruiterAI</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <div key={idx} className="border border-border/50 rounded-lg bg-background overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                className="flex items-center justify-between w-full p-6 text-left"
                            >
                                <span className="text-lg font-medium">{faq.question}</span>
                                {openIndex === idx ? (
                                    <Minus className="h-5 w-5 text-primary shrink-0 ml-4" />
                                ) : (
                                    <Plus className="h-5 w-5 text-muted-foreground shrink-0 ml-4" />
                                )}
                            </button>
                            <AnimatePresence>
                                {openIndex === idx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="px-6 pb-6 text-muted-foreground">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
