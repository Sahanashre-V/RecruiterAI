"use client";

import { Container } from "@/components/layout/container";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
// Placeholder since we don't have real images
// I will use a simple div for avatar placeholder

export function Testimonials() {
    const testimonials = [
        {
            quote: "RecruiterAI completely transformed our hiring. We went from drowning in resumes to interviewing top talent in days.",
            author: "Elena Rodriguez",
            role: "Founder, TechFlow",
            initials: "ER"
        },
        {
            quote: "The automated scheduling alone saved us 20 hours a week. It feels like having a dedicated recruiting coordinator 24/7.",
            author: "Marcus Chen",
            role: "Head of Engineering, ScaleUp",
            initials: "MC"
        },
        {
            quote: "Quality of candidates improved drastically. The AI screening is surprisingly accurate and fair.",
            author: "Sarah Johnson",
            role: "VP of People, GrowthCo",
            initials: "SJ"
        }
    ];

    return (
        <section className="py-24 bg-background">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Loved by Founders & Hiring Managers</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <Card key={i} className="bg-secondary/20 border-border/50">
                            <CardHeader className="pb-4">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                                        {t.initials}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">{t.author}</p>
                                        <p className="text-xs text-muted-foreground">{t.role}</p>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground italic">"{t.quote}"</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Container>
        </section>
    );
}
