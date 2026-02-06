"use client";

import { Container } from "@/components/layout/container";

const companies = [
    "LinkedIn", "Naukri", "Indeed", "AngelList", "Wellfound",
    "Instahyre", "IIMJobs", "Glassdoor", "Monster", "Cutshort"
];

export function Logos() {
    return (
        <section className="py-12 border-y bg-slate-50/50">
            <Container className="mb-8 text-center">
                <h3 className="text-2xl font-bold tracking-tight">Post Once, Reach Everywhere</h3>
                <p className="text-muted-foreground">RecruiterAI syncs your job postings across all major platforms</p>
            </Container>

            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
                <div className="group flex overflow-hidden p-2 [--gap:2rem] [gap:var(--gap)] flex-row w-full max-w-5xl relative">
                    <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-scroll flex-row min-w-full">
                        {companies.map((company, i) => (
                            <div key={i} className="flex items-center justify-center px-8 py-4 bg-white border rounded-lg shadow-sm grayscale hover:grayscale-0 transition-all duration-300 min-w-[150px]">
                                <span className="text-xl font-bold text-slate-700">{company}</span>
                            </div>
                        ))}
                        {companies.map((company, i) => (
                            <div key={`dup-${i}`} className="flex items-center justify-center px-8 py-4 bg-white border rounded-lg shadow-sm grayscale hover:grayscale-0 transition-all duration-300 min-w-[150px]">
                                <span className="text-xl font-bold text-slate-700">{company}</span>
                            </div>
                        ))}
                    </div>
                    {/* Duplicate strictly for smooth loop if CSS animation isn't enough, but usually keyframes handling 50% translation with dup content works. 
              The keyframe 'scroll' moves to -50%. So we need 2 sets. 
          */}
                    <div aria-hidden="true" className="flex shrink-0 justify-around [gap:var(--gap)] animate-scroll flex-row min-w-full absolute top-0 left-full">
                        {companies.map((company, i) => (
                            <div key={`dup2-${i}`} className="flex items-center justify-center px-8 py-4 bg-white border rounded-lg shadow-sm grayscale hover:grayscale-0 transition-all duration-300 min-w-[150px]">
                                <span className="text-xl font-bold text-slate-700">{company}</span>
                            </div>
                        ))}
                        {companies.map((company, i) => (
                            <div key={`dup3-${i}`} className="flex items-center justify-center px-8 py-4 bg-white border rounded-lg shadow-sm grayscale hover:grayscale-0 transition-all duration-300 min-w-[150px]">
                                <span className="text-xl font-bold text-slate-700">{company}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
