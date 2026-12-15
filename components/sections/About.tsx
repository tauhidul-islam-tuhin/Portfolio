'use client';
import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
const aboutImg = "/images/about-tuhin.jpg";

export default function About() {
  const highlights = [
    "Founder & CEO of Tauhid.M",
    "Specialized in USA, UK & Australian Markets",
    "Data-Driven Performance Marketing Expert",
    "Certified Google & Meta Ads Professional"
  ];

  return (
    <section id="about" className="py-24 bg-card/30 relative border-y border-border/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border/50 shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-background/80 to-transparent z-10 mix-blend-multiply"></div>
              <img 
                src={aboutImg} 
                alt="Professional Digital Marketing Specialist" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Experience Card */}
            <div className="absolute -bottom-6 -right-6 bg-card border border-border shadow-xl rounded-lg p-6 max-w-[240px] z-20 hidden md:block">
              <p className="text-3xl font-bold text-white mb-1">6+ Years</p>
              <p className="text-sm text-muted-foreground">Driving ROAS and scaling businesses globally.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">About The Founder • AI-Driven Marketing Expert</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              I don&apos;t just run ads. I build AI-powered marketing &amp; automation systems.
            </h3>
            
            <div className="space-y-4 text-muted-foreground mb-8 text-lg leading-relaxed">
              <p>
                As an <strong className="text-white">AI-Driven Marketing Expert</strong> based in Bangladesh, I&apos;ve spent the last 6+ years mastering full-spectrum digital marketing, AI workflows, and marketing automation. I am the founder of <strong className="text-white">Tauhid.M</strong>, an agency built on one core principle: measurable ROI.
              </p>
              <p>
                My approach strips away the fluff. Whether you&apos;re an e-commerce brand in the US looking to scale or a service business in the UK needing automated lead pipelines, my team and I combine AI-driven creative testing, CRM/email automation, and precision paid media to dominate your market.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
