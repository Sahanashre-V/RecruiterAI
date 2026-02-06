"use client";

import { Container, Section } from "@/components/ui/layout";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "How does the AI screening actually work?",
        answer: "Our AI analyzes resumes against your job descriptions using natural language processing. It looks for skills, experience relevance, and indicators of success—not just keywords. It scores candidates and highlights the top matches instantly."
    },
    {
        question: "Does it integrate with my existing ATS?",
        answer: "Yes! RecruiterAI integrates seamlessly with Greenhouse, Lever, Workday, and other major ATS platforms. You can sync jobs and candidates bi-directionally with a few clicks."
    },
    {
        question: "How long does setup take?",
        answer: "Most teams are up and running in less than 15 minutes. You can import your current job postings, set up your screening criteria, and start inviting candidates immediately."
    },
    {
        question: "Is candidate data secure?",
        answer: "Absolutely. We are SOC 2 Type II compliant and GDPR ready. Your data is encrypted at rest and in transit. We prioritize candidate privacy and data security above all else."
    },
    {
        question: "What is the pricing model?",
        answer: "We offer flexible pricing based on your hiring volume. Start with our Free tier for 1 active job, or upgrade to Pro for unlimited roles and advanced automation features."
    }
];

interface AccordionItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

const AccordionItem = ({ question, answer, isOpen, onClick }: AccordionItemProps) => {
    return (
        <div className="border-b border-gray-200 dark:border-gray-800">
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
            >
                <span className="text-lg font-medium text-brand-dark-primary-bg dark:text-white group-hover:text-brand-primary transition-colors">
                    {question}
                </span>
                <span className="ml-6 flex-shrink-0 text-brand-primary">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-brand-dark-secondary dark:text-gray-400 leading-relaxed">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <Section className="bg-white dark:bg-black">
            <Container className="max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-brand-dark-primary-bg dark:text-white sm:text-4xl">
                        Frequently Asked <span className="text-brand-primary">Questions</span>
                    </h2>
                </div>

                <div className="space-y-1">
                    {faqs.map((faq, idx) => (
                        <AccordionItem
                            key={idx}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === idx}
                            onClick={() => setOpenIndex(isOpen => isOpen === idx ? null : idx)}
                        />
                    ))}
                </div>
            </Container>
        </Section>
    );
}
