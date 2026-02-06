"use client";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function CTA() {
    return (
        <Section className="py-24 bg-brand-primary dark:bg-brand-dark-primary">
            <Container>
                <div className="bg-brand-primary dark:bg-brand-dark-primary rounded-3xl p-8 md:p-16 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="max-w-3xl mx-auto"
                    >
                        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl mb-6">
                            Ready to Hire Better, Faster?
                        </h2>
                        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                            Join 500+ companies hiring smarter with AI. Start your free trial today and fill your open roles in record time.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                            <Button size="lg" className="bg-white text-brand-primary hover:bg-blue-50 w-full sm:w-auto text-lg px-8 py-6 rounded-full font-bold">
                                Start Free Trial
                            </Button>
                            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 w-full sm:w-auto text-lg px-8 py-6 rounded-full bg-transparent">
                                Schedule Demo
                            </Button>
                        </div>

                        <div className="flex flex-wrap justify-center gap-6 text-blue-100 text-sm font-medium">
                            <span className="flex items-center"><Check className="w-4 h-4 mr-2" /> No credit card required</span>
                            <span className="flex items-center"><Check className="w-4 h-4 mr-2" /> 14-day free trial</span>
                            <span className="flex items-center"><Check className="w-4 h-4 mr-2" /> Cancel anytime</span>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </Section>
    );
}
