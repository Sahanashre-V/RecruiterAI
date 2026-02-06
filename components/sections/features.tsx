"use client";

import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { FileText, Mail, Calendar, Video, CheckCircle, XCircle, Clock, UserPlus, Send, ArrowRight } from "lucide-react";

const FeatureFlow = ({ title, steps, delay }: { title: string, steps: any[], delay: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="h-full"
        >
            <Card className="h-full border-border/50 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-950/50 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Video className="w-24 h-24" />
                </div>
                <CardHeader>
                    <CardTitle className="text-xl">{title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {steps.map((step, i) => (
                        <div key={i} className="relative flex items-start gap-4 group">
                            {/* Connecting Line */}
                            {i !== steps.length - 1 && (
                                <div className="absolute left-[15px] top-8 bottom-[-16px] w-0.5 bg-border group-last:hidden" />
                            )}

                            <div className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${step.color || 'bg-background border-border'} shadow-sm`}>
                                <step.icon className={`h-4 w-4 ${step.iconColor}`} />
                            </div>
                            <div className="flex-1 pt-1 pb-1">
                                <p className="text-sm font-medium leading-none">{step.label}</p>
                                {step.sub && <p className="mt-1 text-xs text-muted-foreground">{step.sub}</p>}
                            </div>
                            {step.meta && (
                                <Badge variant="secondary" className="text-[10px] h-5">{step.meta}</Badge>
                            )}
                        </div>
                    ))}

                    <div className="mt-6 pt-4 border-t border-border/50">
                        <p className="text-sm font-semibold text-primary flex items-center gap-2">
                            <CheckCircle className="w-4 h-4" />
                            {steps[steps.length - 1].benefit}
                        </p>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export function Features() {
    const flows = [
        {
            title: "Automated Screening",
            steps: [
                { label: "New application", icon: FileText, iconColor: "text-blue-500", benefit: "Screen 250+ in minutes" },
                { label: "AI Resume Screening", icon: CheckCircle, iconColor: "text-purple-500", meta: "Top 20%" },
                { label: "Screening Questions", icon: Mail, iconColor: "text-indigo-500" },
                { label: "Auto-Schedule Interview", icon: Calendar, iconColor: "text-green-500", sub: "Or polite rejection" },
            ]
        },
        {
            title: "Interview Automation",
            steps: [
                { label: "AI Video Interview", icon: Video, iconColor: "text-pink-500", benefit: "Time-to-hire: 12 days" },
                { label: "AI Scoring w/ Rubric", icon: FileText, iconColor: "text-orange-500" },
                { label: "Decision Diamond", icon: ArrowRight, iconColor: "text-yellow-500", meta: "80% Pass" },
                { label: "Round 2 or Reject", icon: Send, iconColor: "text-gray-500" },
            ]
        },
        {
            title: "Passive Re-engagement",
            steps: [
                { label: "Borderline Candidate", icon: UserPlus, iconColor: "text-teal-500", benefit: "Instant Talent Pipeline", meta: "60-74%" },
                { label: "Added to Pool", icon: Clock, iconColor: "text-gray-400" },
                { label: "3-Month Wait", icon: Clock, iconColor: "text-gray-400", sub: "Auto-timer" },
                { label: "Auto Re-engage", icon: Mail, iconColor: "text-blue-500", sub: "When role opens" },
            ]
        }
    ];

    return (
        <section id="features" className="py-20 bg-secondary/50">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <Badge variant="outline" className="mb-4">How It Works</Badge>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                        AI Recruiting Software That Works Like Your Own HR Team
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Build custom hiring workflows in minutes. No coding required.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {flows.map((flow, idx) => (
                        <FeatureFlow key={idx} title={flow.title} steps={flow.steps} delay={idx * 0.2} />
                    ))}
                </div>
            </Container>
        </section>
    );
}
