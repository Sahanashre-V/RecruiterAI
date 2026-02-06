import { Container } from "@/components/ui/layout";
import Link from "next/link";
import { Twitter, Linkedin, Github } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-50 dark:bg-brand-dark-secondary-bg border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
            <Container>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-accent3 mb-4 inline-block">
                            RecruiterAI
                        </Link>
                        <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mb-6">
                            The AI-powered recruiting platform that helps you hire the best talent, faster. Automated screening, scheduling, and interviews.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-gray-400 hover:text-brand-primary transition-colors">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-brand-primary transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-brand-primary transition-colors">
                                <Github className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold text-brand-dark-primary-bg dark:text-white mb-4">Product</h3>
                        <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                            <li><Link href="#" className="hover:text-brand-primary">Features</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary">Integrations</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary">Changelog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-brand-dark-primary-bg dark:text-white mb-4">Company</h3>
                        <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                            <li><Link href="#" className="hover:text-brand-primary">About</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary">Careers</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary">Blog</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-brand-dark-primary-bg dark:text-white mb-4">Legal</h3>
                        <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                            <li><Link href="#" className="hover:text-brand-primary">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary">Security</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        © 2024 RecruiterAI Inc. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span>All systems operational</span>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
