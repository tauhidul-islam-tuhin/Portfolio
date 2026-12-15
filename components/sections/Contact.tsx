'use client';
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { MessageSquare, Mail, Link as LinkIcon, User, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  website: z.string().url("Please enter a valid URL including https://").optional().or(z.literal("")),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      website: "",
      message: "",
    },
  });

  const [isSending, setIsSending] = React.useState(false);

  async function onSubmit(data: FormValues) {
    setIsSending(true);
    try {
      // Sent straight from the visitor's browser to the form-to-email
      // service, which delivers it to Tuhin's inbox.
      const response = await fetch(
        "https://formsubmit.co/ajax/tauhidadexpert@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            website: data.website || "Not provided",
            message: data.message,
            _subject: `New website lead from ${data.name} — tauhid.me`,
            _template: "table",
            _captcha: "false",
          }),
        }
      );
      const result = await response.json().catch(() => null);
      if (!response.ok || String(result?.success) !== "true") {
        throw new Error(
          result?.message ||
            "Please email me directly at tauhidadexpert@gmail.com."
        );
      }
      toast({
        title: "Message Sent Successfully",
        description: "Thank you! I'll get back to you within 24 hours.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Message Not Sent",
        description:
          error instanceof Error
            ? error.message
            : "Please email me directly at tauhidadexpert@gmail.com.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(26,115,232,0.1)_0%,transparent_50%)] pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-24">
          
          {/* Left Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col justify-center"
          >
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Ready to scale?</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Let's Dominate Your Market.
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Fill out the form to request a free consultation and audit of your current ad accounts. We only take on clients we know we can generate a return for.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 bg-card border border-border/50 p-4 rounded-lg">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Email Directly</p>
                  <a href="mailto:tauhidadexpert@gmail.com" className="text-white font-semibold hover:text-primary transition-colors">tauhidadexpert@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 bg-card border border-border/50 p-4 rounded-lg">
                <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium">WhatsApp</p>
                  <a href="https://wa.me/8801791997966?text=Hi%20Tuhin%2C%20I%20found%20your%20website%20tauhid.me%20and%20I%20want%20to%20discuss%20my%20project." target="_blank" rel="noopener noreferrer" className="text-white font-semibold hover:text-green-500 transition-colors">+880 1791-997966</a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (Form) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 bg-card border border-border rounded-2xl p-8 shadow-2xl"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Full Name</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="John Doe" className="pl-10 bg-background border-border" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Business Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input type="email" placeholder="john@company.com" className="pl-10 bg-background border-border" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="website"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Website URL (Optional)</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <LinkIcon className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                          <Input type="url" placeholder="https://yourcompany.com" className="pl-10 bg-background border-border" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Tell us about your goals</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="What is your current monthly ad spend, and what target ROAS are you aiming for?" 
                          className="min-h-[120px] bg-background border-border" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" disabled={isSending} className="w-full h-14 text-base bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-[0_0_20px_rgba(217,119,6,0.2)] disabled:opacity-70">
                  {isSending ? "Sending your message..." : "Start Growing Your Business Today"}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </Form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
