import { cn } from "@/lib/utils";
import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    id?: string;
}

export function Section({ className, children, id, ...props }: SectionProps) {
    return (
        <section
            id={id}
            className={cn("py-12 md:py-16 lg:py-24", className)}
            {...props}
        >
            {children}
        </section>
    );
}
