'use client';
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bot, Globe, Mail, TrendingUp, Layers, Store, ArrowRight } from "lucide-react";
import {
  SiGoogleads,
  SiMeta,
  SiGoogletagmanager,
  SiGoogleanalytics,
  SiShopify,
  SiTiktok,
  SiWordpress,
} from "react-icons/si";
import { servicesData } from "@/lib/services-data";

const renderServiceLogo = (slug: string) => {
  switch (slug) {
    case "ai-marketing-automation":
      return <Bot className="w-6 h-6 text-amber-400" />;
    case "google-ads-management":
      return <SiGoogleads className="w-6 h-6 text-[#4285F4]" />;
    case "meta-ads-campaigns":
      return <SiMeta className="w-6 h-6 text-[#0668E1]" />;
    case "tiktok-ads-management":
      return <SiTiktok className="w-6 h-6 text-white" />;
    case "tracking-analytics":
      return (
        <div className="flex items-center gap-1.5">
          <SiGoogletagmanager className="w-5 h-5 text-[#246FDB]" />
          <SiGoogleanalytics className="w-5 h-5 text-[#E37400]" />
        </div>
      );
    case "ecommerce-advertising":
      return <SiShopify className="w-6 h-6 text-[#95BF47]" />;
    case "conversion-rate-optimization":
      return <TrendingUp className="w-6 h-6 text-primary" />;
    case "full-funnel-strategy":
      return <Layers className="w-6 h-6 text-primary" />;
    case "google-merchant-center":
      return <Store className="w-6 h-6 text-[#4285F4]" />;
    case "wordpress-landing-pages":
      return <SiWordpress className="w-6 h-6 text-[#21759B]" />;
    case "seo-organic-growth":
      return <Globe className="w-6 h-6 text-emerald-400" />;
    case "email-retention-marketing":
      return <Mail className="w-6 h-6 text-amber-400" />;
    default:
      return <TrendingUp className="w-6 h-6 text-primary" />;
  }
};

export default function Services() {
  const services = servicesData;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Core Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Strategic Services for Scale</h3>
          <p className="text-muted-foreground text-lg">
            We don't offer generalized solutions. Every service is a highly specialized system designed to generate targeted traffic, capture leads, and increase revenue.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div 
              key={service.slug} 
              variants={itemVariants}
              className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-colors group relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="w-fit min-w-12 h-12 px-2.5 bg-background rounded-lg flex items-center justify-center border border-border mb-6 group-hover:border-primary/50 transition-colors">
                  {renderServiceLogo(service.slug)}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>
              <div className="relative z-10 pt-2">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-blue-400 transition-colors group/link"
                >
                  More Details
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
