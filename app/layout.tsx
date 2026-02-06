import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RecruiterAI - Every Hire, Faster and Better",
  description: "AI-powered recruiting automation platform. Stop losing great candidates to slow, manual hiring processes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased text-brand-dark-primary-bg dark:text-white bg-brand-secondary-bg dark:bg-brand-dark-primary-bg`}>
        {children}
      </body>
    </html>
  );
}
