'use client';
import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { 
  SiGoogle, 
  SiGoogleanalytics, 
  SiGooglemarketingplatform, 
  SiWordpress, 
  SiShopify, 
  SiMeta 
} from "react-icons/si";

export default function Skills() {
  const tools = [
    { name: "Google Ads", icon: SiGoogle },
    { name: "Meta Ads Manager", icon: SiMeta },
    { name: "Google Tag Manager", icon: SiGooglemarketingplatform },
    { name: "GA4", icon: SiGoogleanalytics },
    { name: "Google Merchant Center", icon: SiGoogle },
    { name: "WordPress", icon: SiWordpress },
    { name: "Shopify", icon: SiShopify },
    { name: "Amazon Seller Central", icon: ShoppingBag },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Tech Stack</h2>
          <h3 className="text-3xl font-bold text-white">The Tools Behind The Results</h3>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto"
        >
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex items-center gap-3 bg-card border border-border/50 px-6 py-4 rounded-full hover:border-primary/50 hover:bg-card/80 transition-colors"
            >
              <tool.icon className="w-6 h-6 text-muted-foreground" />
              <span className="text-sm font-medium text-white">{tool.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
