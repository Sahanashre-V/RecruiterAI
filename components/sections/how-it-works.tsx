"use client";

import { Container, Section } from "@/components/ui/layout";
import { motion } from "framer-motion";
import {
    FileText,
    Mail,
    Calendar,
    XCircle,
    Video,
    CheckCircle,
    UserPlus,
    Clock,
    RefreshCw,
    ArrowDown
} from "lucide-react";

// Simplified type definition to avoid implicit any errors if props are loose
interface FlowStepProps {
    icon: React.ElementType;
    label: string;
    status?: 'default' | 'success' | 'error' | 'warning';
    last?: boolean;
}

const FlowStep = ({ icon: Icon, label, status = "default", last = false }: FlowStepProps) => (
    <div className="flex flex-col items-center relative z-10 w-full">
        <div className={`
      w-12 h-12 rounded-xl flex items-center justify-center shadow-lg mb-2 relative z-10
      ${status === 'success' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : ''}
      ${status === 'error' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : ''}
      ${status === 'warning' ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400' : ''}
      ${status === 'default' ? 'bg-white text-brand-primary dark:bg-brand-dark-secondary-bg dark:text-brand-accent1' : ''}
    `}>
            <Icon className="w-6 h-6" />
        </div>
        <span className="text-xs font-semibold text-center text-brand-dark-secondary dark:text-gray-300 max-w-[120px]">{label}</span>
        {!last && (
            <div className="h-6 w-0.5 bg-gray-200 dark:bg-gray-700 my-1"></div>
        )}
    </div>
);

interface FlowCardProps {
    title: string;
    benefit: string;
    steps: any[];
    delay: number;
}

const FlowCard = ({ title, benefit, steps, delay }: FlowCardProps) => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="bg-brand-secondary/50 dark:bg-brand-dark-secondary-bg/20 rounded-3xl p-6 sm:p-8 border border-white/50 dark:border-white/5 backdrop-blur-sm hover:shadow-xl hover:bg-brand-secondary/80 dark:hover:bg-brand-dark-secondary-bg/40 transition-all"
    >
        <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-brand-dark-primary-bg dark:text-white mb-2">{title}</h3>
            <p className="text-sm text-brand-primary font-medium">{benefit}</p>
        </div>

        <div className="space-y-0 relative">
            {steps.map((step, idx) => (
                <FlowStep key={idx} {...step} last={idx === steps.length - 1} />
            ))}
        </div>
    </motion.div>
);

export function HowItWorks() {
    const flow1 = [
        { icon: FileText, label: "New Application" },
        { icon: FileText, label: "AI Screening (Top 20%)", status: "success" },
        { icon: Mail, label: "Auto-Email Questions" },
        { icon: CheckCircle, label: "Answers Evaluated" },
        { icon: Calendar, label: "Interview Scheduled", status: "success" },
    ];

    const flow2 = [
        { icon: Video, label: "AI Video Interview" },
        { icon: FileText, label: "AI Scoring & Rubric" },
        { icon: CheckCircle, label: "Passed Threshold (80%)", status: "success" },
        { icon: Calendar, label: "Round 2 Auto-Schedule" },
        { icon: UserPlus, label: "Hire & Offer Sent", status: "success" },
    ];

    const flow3 = [
        { icon: UserPlus, label: "Borderline Candidate" },
        { icon: ArrowDown, label: "Added to Talent Pool", status: "warning" },
        { icon: Clock, label: "3-Month Wait Period", status: "default" },
        { icon: RefreshCw, label: "Role Re-opens" },
        { icon: Mail, label: "Auto Re-engagement", status: "success" },
    ];

    return (
        <Section className="bg-white dark:bg-brand-dark-primary-bg">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-brand-dark-primary-bg dark:text-white sm:text-4xl">
                        AI Recruiting Software That Works Like <span className="text-brand-primary">Your Own HR Team</span>
                    </h2>
                    <p className="mt-4 text-lg text-brand-dark-secondary dark:text-gray-400">
                        Build custom hiring workflows in minutes. No coding required.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FlowCard
                        title="Automated Screening"
                        benefit="Screen 250+ apps in minutes"
                        steps={flow1}
                        delay={0}
                    />
                    <FlowCard
                        title="Interview Automation"
                        benefit="Reduce time-to-hire by 70%"
                        steps={flow2}
                        delay={0.2}
                    />
                    <FlowCard
                        title="Passenger Candidate Re-engagement"
                        benefit="Build pipeline automatically"
                        steps={flow3}
                        delay={0.4}
                    />
                </div>
            </Container>
        </Section>
    );
}
