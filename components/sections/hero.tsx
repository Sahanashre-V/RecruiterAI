"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32 lg:pt-32 lg:pb-40">
            {/* Background gradients */}
            <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[1000px] -translate-x-1/2 opacity-30 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-accent-1 via-primary/20 to-accent-3 blur-[100px]" />
            </div>

            <Container className="relative flex flex-col items-center text-center">
                <Badge variant="brand" className="mb-6 animate-fade-in px-4 py-1.5 text-sm uppercase tracking-wide">
                    New: AI Video Interviews
                </Badge>

                <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl mb-6">
                    Every Hire, <br className="hidden md:block" />
                    <span className="text-primary">Faster and Better</span>
                </h1>

                <p className="max-w-2xl text-lg text-muted-foreground md:text-xl mb-10 leading-relaxed">
                    Stop losing great candidates to slow, manual hiring processes. Let AI handle the heavy lifting while you focus on building your team.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
                    <Button size="lg" className="h-12 px-8 text-lg w-full sm:w-auto">
                        Start Hiring Smarter
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button variant="outline" size="lg" className="h-12 px-8 text-lg w-full sm:w-auto">
                        <PlayCircle className="mr-2 h-5 w-5" />
                        See How It Works
                    </Button>
                </div>

                {/* Conversation Bubbles Visual */}
                <div className="absolute inset-0 -z-10 hidden lg:block pointer-events-none">
                    {/* Top Left - Sarah */}
                    <motion.div
                        initial={{ opacity: 0, x: -50, y: 20 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="absolute top-10 left-10 xl:left-0 max-w-[280px] bg-white/60 dark:bg-black/40 backdrop-blur-md border border-border p-4 rounded-2xl shadow-lg transform -rotate-2"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="size-8 rounded-full bg-accent-1/50 flex items-center justify-center text-xs font-bold text-primary">SK</div>
                            <div>
                                <p className="text-xs font-bold">Sarah K.</p>
                                <p className="text-[10px] text-muted-foreground">Founder</p>
                            </div>
                        </div>
                        <p className="text-xs italic text-muted-foreground">“Candidates wait 3 weeks while I’m juggling everything. We’re losing talent.”</p>
                    </motion.div>

                    {/* Top Right - Rahul */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, y: 20 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        className="absolute top-20 right-10 xl:right-0 max-w-[280px] bg-white/60 dark:bg-black/40 backdrop-blur-md border border-border p-4 rounded-2xl shadow-lg transform rotate-3"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="size-8 rounded-full bg-accent-2/50 flex items-center justify-center text-xs font-bold text-primary">RM</div>
                            <div>
                                <p className="text-xs font-bold">Rahul M.</p>
                                <p className="text-[10px] text-muted-foreground">Hiring Manager</p>
                            </div>
                        </div>
                        <p className="text-xs italic text-muted-foreground">“Got 200 applications. Skimmed 20. Hired on gut feeling. They quit in 2 months.”</p>
                    </motion.div>

                    {/* Bottom Left - Priya */}
                    <motion.div
                        initial={{ opacity: 0, x: -50, y: -20 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                        className="absolute bottom-10 left-20 xl:left-10 max-w-[260px] bg-white/60 dark:bg-black/40 backdrop-blur-md border border-border p-4 rounded-2xl shadow-lg transform rotate-1"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="size-8 rounded-full bg-accent-3/50 flex items-center justify-center text-xs font-bold text-primary">PS</div>
                            <div>
                                <p className="text-xs font-bold">Priya S.</p>
                                <p className="text-[10px] text-muted-foreground">CEO</p>
                            </div>
                        </div>
                        <p className="text-xs italic text-muted-foreground">“I’m product lead AND HR. No time to read 200 resumes.”</p>
                    </motion.div>

                    {/* Bottom Right - Amit */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, y: -20 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 1.1, duration: 0.8 }}
                        className="absolute bottom-20 right-20 xl:right-10 max-w-[260px] bg-white/60 dark:bg-black/40 backdrop-blur-md border border-border p-4 rounded-2xl shadow-lg transform -rotate-1"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">AT</div>
                            <div>
                                <p className="text-xs font-bold">Amit T.</p>
                                <p className="text-[10px] text-muted-foreground">Head of HR</p>
                            </div>
                        </div>
                        <p className="text-xs italic text-muted-foreground">“Candidates accept other offers while we figure out scheduling.”</p>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
