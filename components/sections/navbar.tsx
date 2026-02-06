import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
            <Container className="flex h-16 items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
                        <span className="text-white font-bold text-lg">R</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight">RecruiterAI</span>
                </div>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                    <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
                    <Link href="#impact" className="hover:text-foreground transition-colors">Impact</Link>
                    <Link href="#faq" className="hover:text-foreground transition-colors">FAQ</Link>
                    <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground hidden sm:block">
                        Sign In
                    </Link>
                    <Button>Get Started</Button>
                </div>
            </Container>
        </header>
    );
}
