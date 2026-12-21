'use client';
import React from "react";
import { motion } from "framer-motion";
import { Users, Globe, Building2, CheckCircle2 } from "lucide-react";

export default function Agency() {
  return (
    <section id="agency" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-primary/5"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent"></div>
      
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card border border-border/50 rounded-2xl p-8 md:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 tracking-wide uppercase">
                <Building2 className="w-4 h-4" />
                Agency Infrastructure
              </div>
              <img src="/images/tauhid-m-logo.webp" alt="Tauhid.M logo" width={640} height={411} loading="lazy" className="h-24 w-auto rounded-xl mb-6" />
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Tauhid.M</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                While I personally architect the high-level strategies, I am backed by my 20+ person agency, <strong className="text-white font-semibold">Tauhid.M</strong>. We are a full-service digital marketing powerhouse equipped to handle massive scale.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-white font-medium">4,500+ Successfully Completed Projects</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-white font-medium">Dedicated account managers and media buyers</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-white font-medium">In-house tracking and analytics specialists</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="bg-background border border-border rounded-xl p-8 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">20+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-widest font-medium">Team Experts</div>
              </div>
              
              <div className="bg-background border border-border rounded-xl p-8 text-center flex flex-col items-center justify-center mt-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Globe className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">15+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-widest font-medium">Countries Served</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
