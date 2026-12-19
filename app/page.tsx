import React from "react";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Results from "@/components/sections/Results";
import Skills from "@/components/sections/Skills";
import Agency from "@/components/sections/Agency";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import { ProofStrip, LatestBlog, Faq, HomeSchema, StickyCta, Process } from "@/components/sections/HomeExtras";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <HomeSchema />
      <Navbar />
      <main>
        <Hero />
        {/* Scrolling services marquee */}
        <div className="relative overflow-hidden border-y border-border/50 bg-card/40 py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex w-max items-center gap-10 pr-10">
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex items-center gap-10">
                {["Google Ads","Meta Ads","Server-Side Tracking","AI Automation","Full-Funnel Strategy","E-commerce Growth","Conversion Tracking","SEO & Organic Growth","Email Retention","Landing Pages"].map((item) => (
                  <span key={item} className="flex items-center gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {item}
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <ProofStrip />
        <About />
        <Services />
        <Results />
        <Skills />
        <Agency />
        <Testimonials />
        <Process />
        <LatestBlog />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StickyCta />
    </div>
  );
}
