export interface CaseStudyDetail {
  slug: string;
  client: string;
  industry: string;
  metric: string;
  metricLabel: string;
  description: string;
  overview: string;
  challenge: string;
  strategy: string;
  execution: string[];
  results: { label: string; value: string }[];
  toolsUsed: string[];
  iconName: "DollarSign" | "TrendingUp" | "Users";
}

export const caseStudiesData: CaseStudyDetail[] = [
  {
    slug: "us-ecommerce-brand",
    client: "US E-commerce Brand",
    industry: "Apparel",
    metric: "340%",
    metricLabel: "ROAS Increase",
    description:
      "Restructured Google Performance Max campaigns and optimized product feeds, resulting in a 3.4x return on ad spend within 45 days.",
    overview:
      "A fast-growing US apparel brand was struggling with rising CPAs and inefficient Performance Max spend. By auditing their Google Merchant Center feed, segmenting SKUs by profit margin, and rebuilding their campaign structure, we turned Google Ads into their #1 profitable acquisition channel in just 45 days.",
    challenge:
      "All 1,200+ SKUs were lumped into a single Performance Max campaign, causing Google to spend 70% of the budget on low-margin clearance items while high-margin bestsellers received minimal impressions.",
    strategy:
      "We implemented a margin-based SKU segmentation strategy using custom labels in Google Merchant Center, paired with dedicated Standard Shopping catch-all campaigns and clean server-side conversion tracking.",
    execution: [
      "Audited and enriched 1,200+ product titles with high-intent search keywords (Brand + Style + Material + Gender).",
      "Segmented Performance Max asset groups by profit margin tiers (High, Medium, Low) using Merchant Center custom labels.",
      "Deployed Google Ads Enhanced Conversions via GTM to recover lost iOS attribution signals.",
      "Built negative keyword exclusion lists to block non-converting informational queries.",
    ],
    results: [
      { label: "ROAS Achieved", value: "3.4x" },
      { label: "ROAS Growth", value: "+340%" },
      { label: "Timeframe", value: "45 Days" },
      { label: "Wasted Spend Cut", value: "-42%" },
    ],
    toolsUsed: [
      "Google Ads (PMax & Search)",
      "Google Merchant Center",
      "Google Tag Manager",
      "GA4 Enhanced Conversions",
    ],
    iconName: "DollarSign",
  },
  {
    slug: "uk-b2b-service",
    client: "UK B2B Service",
    industry: "SaaS",
    metric: "65%",
    metricLabel: "Lower CPA",
    description:
      "Implemented highly targeted LinkedIn and Meta B2B lead generation funnels, cutting cost-per-acquisition by more than half while improving lead quality.",
    overview:
      "A UK-based B2B SaaS provider was paying over £180 per qualified demo request with inconsistent pipeline velocity. We engineered a multi-touch B2B acquisition funnel combining high-intent Meta lead-gen, LinkedIn retargeting, and a friction-free qualification flow.",
    challenge:
      "Cold traffic was being sent directly to a generic 10-field demo form, resulting in a 1.8% conversion rate and unqualified leads from non-decision-makers.",
    strategy:
      "We introduced a two-step value-first funnel: an interactive ROI/assessment lead magnet for cold audiences, followed by aggressive social-proof retargeting for decision-makers.",
    execution: [
      "Built role-specific ad creatives addressing exact pain points of Operations Directors and CFOs.",
      "Replaced the 10-field form with a 3-step micro-qualification flow + instant calendar booking.",
      "Configured Meta Conversions API (CAPI) and offline CRM conversion syncing to optimize for qualified SQLs, not just raw clicks.",
      "Launched dynamic retargeting sequences featuring video case studies and client testimonials.",
    ],
    results: [
      { label: "CPA Reduction", value: "-65%" },
      { label: "SQL Conversion", value: "2.8x" },
      { label: "Demo Show Rate", value: "78%" },
      { label: "Pipeline ROI", value: "5.2x" },
    ],
    toolsUsed: [
      "Meta Ads & CAPI",
      "LinkedIn Campaign Manager",
      "Google Tag Manager",
      "Looker Studio",
    ],
    iconName: "TrendingUp",
  },
  {
    slug: "australian-retailer",
    client: "Australian Retailer",
    industry: "Home Goods",
    metric: "12k+",
    metricLabel: "Monthly Conversions",
    description:
      "Scaled Facebook Ads retargeting and dynamic product ads, pushing monthly conversion volume past the 12,000 mark consistently.",
    overview:
      "An established Australian home goods retailer wanted to scale past their seasonal plateau without sacrificing net profitability. Through structured Meta Advantage+ Shopping campaigns, dynamic catalog retargeting, and rapid creative testing, we scaled monthly conversions past 12,000+.",
    challenge:
      "Ad fatigue was setting in every 10–14 days, causing CPMs to spike and ROAS to drop whenever daily spend exceeded $1,500/day.",
    strategy:
      "We established a weekly creative testing cadence (UGC room makeovers, carousel bundles, and offer hooks) paired with automated Advantage+ Shopping scaling.",
    execution: [
      "Structured a dedicated CBO testing campaign to validate 5–8 new creative hooks every week.",
      "Launched Dynamic Product Ads (DPA) with custom catalog overlays showing bundle discounts and free shipping.",
      "Implemented server-side Meta CAPI deduplication, lifting Event Match Quality to 9.3/10.",
      "Coordinated Meta prospecting with Google Brand & Shopping capture to maximize blended MER.",
    ],
    results: [
      { label: "Monthly Conversions", value: "12,000+" },
      { label: "Blended MER", value: "4.3x" },
      { label: "Event Match Score", value: "9.3/10" },
      { label: "AOV Lift", value: "+26%" },
    ],
    toolsUsed: [
      "Meta Advantage+ Shopping",
      "Meta CAPI (Server-Side)",
      "Shopify Plus",
      "Google Analytics 4",
    ],
    iconName: "Users",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyDetail | undefined {
  return caseStudiesData.find((c) => c.slug === slug);
}
