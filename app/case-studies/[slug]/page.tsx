import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { caseStudiesData, getCaseStudyBySlug } from "@/lib/case-studies-data";

const iconMap = {
  DollarSign,
  TrendingUp,
  Users,
};

export function generateStaticParams() {
  return caseStudiesData.map((study) => ({
    slug: study.slug,
  }));
}


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  return {
    title: `${study.client} Case Study (${study.industry}) | Tauhidul Islam Tuhin`,
    description: study.description,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: { title: `${study.client} Case Study | tauhid.me`, description: study.description, url: `https://www.tauhid.me/case-studies/${study.slug}`, type: 'article' as const },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const Icon = iconMap[study.iconName];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <Navbar />

      <main className="pt-24 pb-24">
        {/* Hero Header */}
        <section className="relative pb-16 border-b border-border/50 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(26,115,232,0.14)_0%,transparent_60%)] pointer-events-none" />
          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <Link
              href="/#results"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Case Studies
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                {study.industry}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                Case Study
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
              <div className="lg:col-span-7">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4">
                  {study.client}
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  {study.overview}
                </p>
                <Button
                  size="lg"
                  className="h-12 px-7 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-[0_0_25px_rgba(217,119,6,0.25)]"
                  asChild
                >
                  <Link href="/#contact">
                    Get Similar Results
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-card border border-primary/30 rounded-2xl p-8 text-center relative overflow-hidden">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 mb-2">
                    {study.metric}
                  </div>
                  <div className="text-sm font-bold text-white tracking-widest uppercase">
                    {study.metricLabel}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Challenge & Strategy */}
        <section className="py-16 border-b border-border/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card/70 border border-border/60 rounded-2xl p-7">
                <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-wider mb-3">
                  The Challenge
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {study.challenge}
                </p>
              </div>
              <div className="bg-card/70 border border-border/60 rounded-2xl p-7">
                <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                  The Strategy
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {study.strategy}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Execution Breakdown */}
        <section className="py-16 border-b border-border/50 bg-card/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">
              Execution
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8">
              What We Implemented
            </h3>

            <div className="space-y-4">
              {study.execution.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-card border border-border/50 rounded-xl p-5 flex items-start gap-4"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <p className="text-white leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Results & Tools */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">
              Verified Impact
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8">
              Key Campaign Metrics
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
              {study.results.map((res, idx) => (
                <div
                  key={idx}
                  className="bg-card border border-border/60 rounded-xl p-6 text-center"
                >
                  <div className="text-3xl font-bold text-primary mb-1">
                    {res.value}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    {res.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-card/50 border border-border/50 rounded-xl p-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-white mr-2">
                <Wrench className="w-4 h-4 text-primary" />
                <span>Tools & Platforms:</span>
              </div>
              {study.toolsUsed.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full bg-background border border-border text-xs text-muted-foreground font-medium"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
