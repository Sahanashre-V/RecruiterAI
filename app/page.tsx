import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Impact } from "@/components/sections/impact";
import { Logos } from "@/components/sections/logos";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <Features />
      <Impact />
      <Logos />
      <Testimonials />
      <FAQ />
      <CTA />
    </main>
  );
}
