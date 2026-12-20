'use client';
import React from "react";
import { motion, useInView, animate } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, TrendingUp, Users, Target } from "lucide-react";
const heroBg = "/images/hero-bg-marketing.webp";


function AnimatedValue({ value }: { value: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const numeric = parseInt(value.replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = value.replace(/[0-9,]/g, "");
  React.useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, numeric, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toLocaleString() + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, numeric, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function Hero() {
  const stats = [
    { value: "4,500+", label: "Projects Completed", icon: Target },
    { value: "900+", label: "Personal Projects", icon: BarChart3 },
    { value: "20+", label: "Team Members", icon: Users },
    { value: "6+", label: "Years Experience", icon: TrendingUp },
  ];

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 pb-16 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          width={1280}
          height={720}
          decoding="async"
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(26,115,232,0.15)_0%,transparent_60%)]"></div>
        <div className="animate-drift absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-primary/20 blur-3xl"></div>
        <div className="animate-drift absolute bottom-0 right-[5%] h-80 w-80 rounded-full bg-amber-500/15 blur-3xl" style={{ animationDelay: "-7s" }}></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex justify-center lg:justify-start"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-medium tracking-wide text-center">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Accepting International Clients • AI-Driven Marketing Expert
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-tight"
            >
              Scaling Businesses with <span className="text-gradient-animated text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-amber-400">AI-Driven Marketing</span> & Automation
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              I&apos;m an AI-Driven Marketing Expert engineering full-spectrum digital marketing, AI-powered workflows, and marketing automation systems that turn ad spend into predictable revenue. Backed by 6+ years of experience and 4,500+ successful agency projects.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Button size="lg" className="w-full sm:w-auto text-base h-14 px-8 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-[0_0_30px_rgba(217,119,6,0.3)] border-0" asChild>
                <a href="#contact">
                  Book a Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-14 px-8 border-border hover:bg-card hover:text-white" asChild>
                <a href="#results">
                  View My Work
                </a>
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="animate-float-slow relative w-full max-w-sm sm:max-w-md">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-primary/40 via-blue-500/20 to-amber-500/30 blur-xl opacity-75"></div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-card/60 backdrop-blur-sm shadow-2xl">

                <img
                  src="/images/tuhin-hero-navy.webp"
                  alt="Md. Tauhidul Islam Tuhin"
                  width={800}
                  height={1066}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-auto object-cover aspect-[4/5]"
                />
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-2 sm:-left-10 top-8 rounded-xl border border-white/10 bg-card/90 backdrop-blur px-4 py-3 shadow-2xl"
              >
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Google Ads ROAS</p>
                <p className="text-xl font-bold text-emerald-400">4,513%</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-2 sm:-right-10 bottom-10 rounded-xl border border-white/10 bg-card/90 backdrop-blur px-4 py-3 shadow-2xl"
              >
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Meta Purchases</p>
                <p className="text-xl font-bold text-amber-400">2,414</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-10 mt-14 border-t border-border/50"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-card border border-border/50 mb-3 text-primary">
                <stat.icon className="w-5 h-5" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-1"><AnimatedValue value={stat.value} /></h3>
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
