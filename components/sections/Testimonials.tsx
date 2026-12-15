'use client';
import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "James Wilson",
      position: "Marketing Director, UK E-commerce",
      content: "The level of precision in their Google Ads campaigns is unmatched. We were struggling with a bloated CPA, and within two months, they stripped away the waste and scaled our profitable campaigns by 150%. Absolutely ruthless execution.",
      rating: 5,
    },
    {
      name: "Sarah Jenkins",
      position: "Founder, Australian SaaS",
      content: "Tauhid.M completely overhauled our Meta Ads strategy. The lead quality improved drastically, and our sales team is finally closing deals instead of chasing unqualified clicks. True professionals.",
      rating: 5,
    },
    {
      name: "Michael Torres",
      position: "CEO, US Retail Brand",
      content: "We've worked with five different agencies before finding this team. They actually understand tracking, attribution, and how to drive real revenue, not just vanity metrics. Our ROAS has never been healthier.",
      rating: 5,
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-background border-y border-border/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Client Feedback</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white">Trusted by International Brands</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border/50 p-8 rounded-xl relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-8 italic">
                "{testimonial.content}"
              </p>
              
              <div>
                <h4 className="font-bold text-white text-lg">{testimonial.name}</h4>
                <p className="text-sm text-primary font-medium">{testimonial.position}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
