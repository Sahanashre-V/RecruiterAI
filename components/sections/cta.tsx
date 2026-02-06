"use client";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-primary -z-10">
                <div className="absolute inset-0 bg-grid-white/[0.1] bg-[size:32px_32px]" />
                <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            <Container className="text-center text-white">
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
                    Ready to Hire Better, Faster?
                </h2>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                    Join 500+ companies hiring smarter with AI. Start your 14-day free trial today.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" variant="secondary" className="h-14 px-8 text-lg w-full sm:w-auto text-primary font-bold">
                        Start Free Trial
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button size="lg" variant="outline" className="h-14 px-8 text-lg w-full sm:w-auto bg-transparent border-white text-white hover:bg-white/10 hover:text-white">
                        Schedule Demo
                    </Button>
                </div>
            </Container>
        </section>
    );
}
