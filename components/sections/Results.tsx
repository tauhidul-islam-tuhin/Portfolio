'use client';
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, TrendingUp, Users, DollarSign } from "lucide-react";
import { caseStudiesData } from "@/lib/case-studies-data";

const iconMap = {
  DollarSign,
  TrendingUp,
  Users,
};

export default function Results() {
  const caseStudies = caseStudiesData.map((study) => ({
    ...study,
    icon: iconMap[study.iconName],
  }));

  return (
    <section id="results" className="py-24 bg-card/30 border-y border-border/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Case Studies</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              Data-Backed Results. <br className="hidden md:block" />No Fluff, Just Growth.
            </h3>
          </div>
          <p className="text-muted-foreground max-w-md md:text-right">
            A small selection of how we've transformed advertising budgets into predictable revenue engines for international clients.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background border border-border/50 rounded-xl p-8 hover:border-primary/40 transition-all group relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <study.icon className="w-24 h-24 text-primary" />
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{study.industry}</p>
                    <h4 className="text-lg font-bold text-white">{study.client}</h4>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-primary" />
                </div>

                <div className="mb-6">
                  <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 mb-2 tracking-tighter">
                    {study.metric}
                  </div>
                  <div className="text-sm font-bold text-white tracking-widest uppercase">
                    {study.metricLabel}
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {study.description}
                </p>
              </div>

              <div className="relative z-10 pt-2">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-blue-400 transition-colors group/link"
                >
                  View Case Study
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
