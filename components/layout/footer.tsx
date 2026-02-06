import { Container } from "@/components/layout/container";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-300 py-12 md:py-16 border-t border-slate-800">
            <Container>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                    <div className="col-span-2 lg:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
                                <span className="text-white font-bold text-lg">R</span>
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">RecruiterAI</span>
                        </div>
                        <p className="text-sm text-slate-400 max-w-xs mb-6">
                            The AI-powered recruiting platform that saves you time and helps you hire the best talent, faster.
                        </p>
                        <div className="flex items-center gap-4">
                            {/* Socials placeholder */}
                            <div className="size-8 rounded-full bg-slate-900 border border-slate-800" />
                            <div className="size-8 rounded-full bg-slate-900 border border-slate-800" />
                            <div className="size-8 rounded-full bg-slate-900 border border-slate-800" />
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Product</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="#" className="hover:text-primary transition-colors">Features</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Integrations</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Changelog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Company</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="#" className="hover:text-primary transition-colors">About</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Blog</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Legal</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="#" className="hover:text-primary transition-colors">Privacy</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Terms</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Security</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <p>&copy; {new Date().getFullYear()} RecruiterAI Inc. All rights reserved.</p>
                    <div className="flex gap-4">
                        <span>Made with ❤️ in SF</span>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
