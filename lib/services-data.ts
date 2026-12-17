export interface ServicePortfolioItem {
  title: string;
  clientType: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
}

export interface ServiceDetail {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  overview: string;
  iconName:
    | "Bot"
    | "Globe"
    | "Mail"
    | "Search"
    | "Share2"
    | "Activity"
    | "ShoppingCart"
    | "TrendingUp"
    | "Layers"
    | "Store"
    | "MonitorSmartphone"
    | "Music2";
  highlights: string[];
  process: { step: string; title: string; detail: string }[];
  portfolio: ServicePortfolioItem[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "ai-marketing-automation",
    title: "AI Marketing & Automation",
    tagline: "AI-powered workflows, automated lead nurturing & smart campaign scaling.",
    description:
      "End-to-end AI marketing systems, automated CRM/email/WhatsApp pipelines, and intelligent workflows that save time and multiply conversions.",
    overview:
      "Modern marketing is powered by AI and automation. We build custom AI-driven marketing workflows—connecting ad platforms, CRM pipelines, AI lead qualification, automated email/SMS/WhatsApp follow-ups, and predictive reporting—so your business converts leads 24/7 on autopilot.",
    iconName: "Bot",
    highlights: [
      "AI-Powered Ad Creative & Copy Testing Systems",
      "Automated CRM, Email, SMS & WhatsApp Follow-Up Funnels",
      "Make / Zapier / n8n Marketing Workflow Automation",
      "AI Lead Scoring, Chatbots & Instant Calendar Booking",
    ],
    process: [
      {
        step: "01",
        title: "Workflow & Bottleneck Audit",
        detail: "Map manual marketing tasks, lead response delays, and repetitive reporting.",
      },
      {
        step: "02",
        title: "AI & Automation Blueprint",
        detail: "Design automated pipelines connecting ads, forms, CRM, and AI assistants.",
      },
      {
        step: "03",
        title: "Build & Integration",
        detail: "Deploy custom Make/n8n/Zapier workflows, AI chatbots, and email/SMS sequences.",
      },
      {
        step: "04",
        title: "Optimize & Scale",
        detail: "Monitor conversion speed, reply rates, and ROI as volume scales.",
      },
    ],
    portfolio: [
      {
        title: "AI Lead Qualification & Instant Follow-Up System",
        clientType: "B2B Agency & Consulting",
        challenge: "Leads waited 4–6 hours for a manual reply, causing 60% drop-off before booking.",
        solution: "Built an AI-powered instant SMS/WhatsApp + email qualification workflow that books qualified prospects directly onto the sales calendar within 60 seconds.",
        metrics: [
          { label: "Response Time", value: "< 60s" },
          { label: "Booked Calls", value: "2.9x" },
          { label: "Hours Saved/Wk", value: "25+ hrs" },
        ],
      },
      {
        title: "E-commerce AI Retention & Win-Back Engine",
        clientType: "Shopify D2C Brand",
        challenge: "One-time buyers rarely returned for repeat purchases.",
        solution: "Implemented AI-segmented email/SMS flows triggered by purchase behavior and predicted reorder windows.",
        metrics: [
          { label: "Repeat Revenue", value: "+44%" },
          { label: "Email/SMS Share", value: "34%" },
          { label: "ROI", value: "12x" },
        ],
      },
    ],
  },
  {
    slug: "google-ads-management",
    title: "Google Ads Management",
    tagline: "Capture high-intent buyers at the exact moment they search.",
    description:
      "Search, Display, Performance Max, and YouTube campaigns designed to capture high-intent traffic and maximize conversions.",
    overview:
      "We build data-driven Google Ads ecosystems that eliminate wasted ad spend and focus budget on high-converting keywords, audiences, and placements. From granular SKAG/STAG search structures to Performance Max and YouTube remarketing, every campaign is engineered for measurable ROI.",
    iconName: "Search",
    highlights: [
      "Deep Keyword & Competitor Intent Research",
      "Search, Performance Max & YouTube Campaign Architecture",
      "Negative Keyword Sculpting & Bid Strategy Optimization",
      "Ad Copy A/B Testing & Conversion Extensions",
    ],
    process: [
      {
        step: "01",
        title: "Account & Funnel Audit",
        detail: "Analyze historical spend, wasted keywords, quality scores, and conversion tracking accuracy.",
      },
      {
        step: "02",
        title: "Campaign Architecture",
        detail: "Structure high-intent Search, PMax, and remarketing campaigns with tight ad-group theming.",
      },
      {
        step: "03",
        title: "Bid & Creative Optimization",
        detail: "Continuously test RSA headlines, negative keyword lists, and smart bidding targets.",
      },
      {
        step: "04",
        title: "Profitable Scaling",
        detail: "Scale winning campaigns while maintaining strict CPA and ROAS guardrails.",
      },
    ],
    portfolio: [
      {
        title: "B2B SaaS Lead Generation Overhaul",
        clientType: "US-Based SaaS Platform",
        challenge: "High cost-per-lead ($145 CPL) with low demo-to-close rates from broad match keywords.",
        solution: "Restructured Search campaigns around high-intent bottom-of-funnel queries, added 400+ negative keywords, and aligned ad copy with dedicated landing pages.",
        metrics: [
          { label: "CPL Reduction", value: "-54%" },
          { label: "Qualified Demos", value: "3.2x" },
          { label: "ROAS", value: "4.8x" },
        ],
      },
      {
        title: "Home Services Local Search Dominance",
        clientType: "Multi-Location Service Brand",
        challenge: "Inconsistent lead flow and high CPCs in competitive metro areas.",
        solution: "Launched geo-fenced Search + Call-Only campaigns with dayparting and dynamic location insertion.",
        metrics: [
          { label: "Monthly Leads", value: "420+" },
          { label: "Conversion Rate", value: "18.4%" },
          { label: "Cost Per Call", value: "$22" },
        ],
      },
    ],
  },
  {
    slug: "meta-ads-campaigns",
    title: "Meta Ads Campaigns",
    tagline: "Full-funnel Facebook & Instagram systems built for predictable scale.",
    description:
      "Full-funnel Facebook and Instagram advertising strategies to build brand awareness, retarget engaged users, and drive sales.",
    overview:
      "Modern Meta advertising is won with creative strategy, clean CAPI signal quality, and disciplined testing. We design full-funnel Meta systems—from thumb-stopping UGC and static hooks at the top of the funnel to dynamic product retargeting at the bottom.",
    iconName: "Share2",
    highlights: [
      "Full-Funnel Prospecting & Retargeting Architecture",
      "Creative Testing Frameworks (UGC, Statics, Carousels)",
      "Meta Pixel + Conversions API (CAPI) Deduplication",
      "Advantage+ Shopping & Lookalike Audience Scaling",
    ],
    process: [
      {
        step: "01",
        title: "Signal & Pixel Audit",
        detail: "Verify CAPI event match quality and purchase attribution before spending a dollar.",
      },
      {
        step: "02",
        title: "Creative Angle Matrix",
        detail: "Develop multiple pain-point, social-proof, and offer-driven ad variations.",
      },
      {
        step: "03",
        title: "Structured Testing",
        detail: "Isolate winning hooks and audiences with controlled ABO/CBO testing.",
      },
      {
        step: "04",
        title: "Horizontal & Vertical Scale",
        detail: "Scale winning ad sets and refresh creatives proactively to prevent fatigue.",
      },
    ],
    portfolio: [
      {
        title: "D2C Skincare Brand Scale-Up",
        clientType: "E-commerce Skincare (UK & US)",
        challenge: "Stuck at $15k/month revenue with rising CPMs and creative fatigue.",
        solution: "Implemented a 3-tier creative testing framework with UGC testimonials and Advantage+ Shopping campaigns.",
        metrics: [
          { label: "Monthly Revenue", value: "$85k+" },
          { label: "Blended ROAS", value: "4.1x" },
          { label: "CPA Drop", value: "-31%" },
        ],
      },
      {
        title: "High-Ticket Coaching Webinar Funnel",
        clientType: "Online Education Brand",
        challenge: "Low webinar show-up rate and expensive registrations.",
        solution: "Built a multi-touch Meta retargeting sequence with lead-form pre-qualification and reminder ads.",
        metrics: [
          { label: "Cost Per Reg", value: "$6.40" },
          { label: "Show-Up Rate", value: "44%" },
          { label: "Funnel ROI", value: "5.6x" },
        ],
      },
    ],
  },
  {
    slug: "tiktok-ads-management",
    title: "TikTok Ads Management",
    tagline: "Scroll-stopping creative that turns views into buyers.",
    description:
      "TikTok Spark Ads, Shop campaigns and UGC creative testing built for profitable scale.",
    overview:
      "TikTok rewards native creative and fast testing. We build hook-first UGC angles, Spark Ads from winning organic posts, and TikTok Shop / website conversion campaigns — then scale only the creatives the data proves.",
    iconName: "Music2",
    highlights: [
      "UGC Hook & Creative Angle Testing System",
      "Spark Ads & TikTok Shop Campaigns",
      "Pixel + Events API Conversion Tracking",
      "Creative Fatigue Monitoring & Refresh Cycles",
    ],
    process: [
      { step: "01", title: "Creative & Account Audit", detail: "Review hooks, watch time, CTR and conversion tracking accuracy." },
      { step: "02", title: "Hook Testing Matrix", detail: "Launch multiple UGC angles in small test budgets to find winners fast." },
      { step: "03", title: "Spark & Scale", detail: "Boost winning posts with Spark Ads and scale budgets in controlled steps." },
      { step: "04", title: "Refresh & Optimize", detail: "Replace fatigued creatives and keep CPA stable as spend grows." },
    ],
    portfolio: [],
  },
  {
    slug: "tracking-analytics",
    title: "Tracking & Analytics",
    tagline: "Precision server-side & GA4 tracking so every dollar is accountable.",
    description:
      "Precision data infrastructure using Google Tag Manager and GA4 to ensure every dollar spent is tracked and optimized.",
    overview:
      "Without accurate data, ad platforms optimize blindly. We engineer rock-solid tracking infrastructures using Google Tag Manager (Web & Server-Side), GA4, Meta CAPI, and Enhanced Conversions so your ad algorithms receive 100% of the conversion signals.",
    iconName: "Activity",
    highlights: [
      "Google Tag Manager (Web & Server-Side) Setup",
      "GA4 Custom Events & E-commerce Funnel Tracking",
      "Google Ads Enhanced Conversions & Meta CAPI",
      "Custom Looker Studio Executive Dashboards",
    ],
    process: [
      {
        step: "01",
        title: "Tracking Audit",
        detail: "Identify missing events, duplicate firing, and iOS/ad-blocker data loss.",
      },
      {
        step: "02",
        title: "DataLayer & GTM Build",
        detail: "Deploy clean dataLayer events for views, add-to-carts, leads, and purchases.",
      },
      {
        step: "03",
        title: "Server-Side & CAPI",
        detail: "Configure server-side tagging and deduplicated Conversion APIs.",
      },
      {
        step: "04",
        title: "QA & Reporting",
        detail: "Validate every event in real-time and connect to live Looker Studio dashboards.",
      },
    ],
    portfolio: [
      {
        title: "Server-Side GTM & CAPI Migration",
        clientType: "Multi-Currency Shopify Plus Store",
        challenge: "28% of Meta and Google conversions were going untracked due to iOS privacy updates.",
        solution: "Deployed Stape Server-Side GTM with GA4, Meta CAPI deduplication, and Google Enhanced Conversions.",
        metrics: [
          { label: "Data Recovery", value: "+32%" },
          { label: "Event Match", value: "9.2/10" },
          { label: "ROAS Lift", value: "+24%" },
        ],
      },
      {
        title: "Cross-Domain Lead Attribution",
        clientType: "B2B Consulting Firm",
        challenge: "Leads booked on Calendly were losing UTM parameters from paid ads.",
        solution: "Built custom GTM listeners and UTM persistence across subdomains into GA4 and CRM.",
        metrics: [
          { label: "Attribution Accuracy", value: "99%" },
          { label: "Tracked Pipeline", value: "$340k" },
          { label: "Setup Time", value: "4 Days" },
        ],
      },
    ],
  },
  {
    slug: "ecommerce-advertising",
    title: "E-commerce Advertising",
    tagline: "Scale Shopify, WooCommerce & Amazon stores past revenue plateaus.",
    description:
      "Tailored Shopify, WooCommerce, and Amazon ad strategies scaling online stores past their revenue plateaus.",
    overview:
      "E-commerce growth requires synchronizing product feeds, creative velocity, and unit economics. We manage omnichannel ad strategies across Google Shopping, Meta Dynamic Product Ads, and retargeting to maximize AOV, LTV, and net profit.",
    iconName: "ShoppingCart",
    highlights: [
      "Omnichannel Google Shopping + Meta DPA Systems",
      "SKU-Level Margin & ROAS Segmentation",
      "Cart Abandonment & Post-Purchase Upsell Flows",
      "Seasonal & BFCM Peak-Volume Scaling",
    ],
    process: [
      {
        step: "01",
        title: "Unit Economics Review",
        detail: "Map AOV, gross margins, and break-even ROAS per product category.",
      },
      {
        step: "02",
        title: "Feed & Catalog Sync",
        detail: "Optimize product titles, images, and custom labels for high-margin SKUs.",
      },
      {
        step: "03",
        title: "Omnichannel Launch",
        detail: "Run coordinated Google PMax and Meta Advantage+ campaigns.",
      },
      {
        step: "04",
        title: "Margin-First Scaling",
        detail: "Push budget into top-performing collections while cutting low-margin drain.",
      },
    ],
    portfolio: [
      {
        title: "Apparel Store Omnichannel Growth",
        clientType: "Shopify Fashion Brand",
        challenge: "High return on ad spend on branded terms, but struggling to acquire cold customers.",
        solution: "Segmented PMax by margin tiers and launched cold Meta video lookbooks.",
        metrics: [
          { label: "Quarterly Revenue", value: "$210k" },
          { label: "New Customer %", value: "68%" },
          { label: "MER", value: "3.9x" },
        ],
      },
      {
        title: "Home Decor WooCommerce Scale",
        clientType: "European Home Goods Store",
        challenge: "Low average order value ($48) made cold traffic unprofitable.",
        solution: "Introduced bundle offers in ads and dynamic retargeting for high-ticket items.",
        metrics: [
          { label: "AOV Increase", value: "+38%" },
          { label: "ROAS", value: "4.5x" },
          { label: "Monthly Orders", value: "1,400+" },
        ],
      },
    ],
  },
  {
    slug: "conversion-rate-optimization",
    title: "Conversion Rate Optimization",
    tagline: "Turn more of your existing ad clicks into paying customers.",
    description:
      "Analyzing user behavior and refining landing pages to convert a higher percentage of your existing traffic.",
    overview:
      "Driving traffic is only half the battle. By analyzing heatmaps, scroll depth, and checkout drop-offs, we redesign key page elements, value propositions, and trust signals to squeeze maximum revenue out of every click you already pay for.",
    iconName: "TrendingUp",
    highlights: [
      "Heatmap, Session Recording & Funnel Drop-off Audits",
      "Above-the-Fold Messaging & CTA Optimization",
      "Checkout & Form Friction Removal",
      "Structured A/B Split Testing",
    ],
    process: [
      {
        step: "01",
        title: "Behavior Analysis",
        detail: "Audit Clarity/Hotjar recordings and GA4 funnel drop-off points.",
      },
      {
        step: "02",
        title: "Hypothesis & Wireframe",
        detail: "Prioritize high-impact fixes for headlines, social proof, and mobile UX.",
      },
      {
        step: "03",
        title: "A/B Test Deployment",
        detail: "Run clean split tests to validate conversion lifts with statistical confidence.",
      },
      {
        step: "04",
        title: "Iterate & Compound",
        detail: "Roll out winners and move to the next bottleneck in the buyer journey.",
      },
    ],
    portfolio: [
      {
        title: "SaaS Pricing & Demo Page Redesign",
        clientType: "B2B Software Company",
        challenge: "Paid traffic bounced at 72% on the main demo request page.",
        solution: "Simplified the form from 9 fields to 3, added customer logos above the fold, and clarified ROI.",
        metrics: [
          { label: "Conversion Lift", value: "+64%" },
          { label: "Bounce Rate", value: "-22%" },
          { label: "Extra Demos/Mo", value: "+95" },
        ],
      },
      {
        title: "Mobile Product Page Optimization",
        clientType: "D2C Electronics Brand",
        challenge: "80% mobile traffic, but mobile add-to-cart rate was half of desktop.",
        solution: "Added sticky Add-to-Cart bar, faster image gallery, and clear shipping/warranty badges.",
        metrics: [
          { label: "Mobile ATC", value: "+47%" },
          { label: "Checkout Rate", value: "+29%" },
          { label: "Revenue/Visitor", value: "+35%" },
        ],
      },
    ],
  },
  {
    slug: "full-funnel-strategy",
    title: "Full Funnel Strategy",
    tagline: "Holistic marketing blueprints from first impression to repeat buyer.",
    description:
      "Holistic marketing blueprints that guide users from initial awareness to loyal, repeat customers.",
    overview:
      "Disconnected campaigns leak revenue. We architect end-to-end customer journeys—connecting top-of-funnel discovery ads, lead magnets, retargeting sequences, and email/SMS retention—so every stage reinforces the next.",
    iconName: "Layers",
    highlights: [
      "TOFU / MOFU / BOFU Campaign Mapping",
      "Lead Magnet & Nurture Sequence Alignment",
      "Cross-Platform Retargeting (Google + Meta + YouTube)",
      "Customer Retention & LTV Expansion",
    ],
    process: [
      {
        step: "01",
        title: "Journey Mapping",
        detail: "Audit every touchpoint from first ad impression to post-purchase follow-up.",
      },
      {
        step: "02",
        title: "Offer & Messaging Fit",
        detail: "Craft stage-specific offers for cold, warm, and hot audiences.",
      },
      {
        step: "03",
        title: "Multi-Channel Sync",
        detail: "Connect paid social, search, and landing pages into one cohesive system.",
      },
      {
        step: "04",
        title: "LTV Optimization",
        detail: "Track cohort retention and scale customer acquisition sustainably.",
      },
    ],
    portfolio: [
      {
        title: "90-Day Full-Funnel Growth Blueprint",
        clientType: "Health & Wellness Brand",
        challenge: "Over-reliant on discounts to close first-time buyers.",
        solution: "Built an educational quiz funnel + retargeting + post-purchase subscription upsell.",
        metrics: [
          { label: "90-Day Revenue", value: "+140%" },
          { label: "Repeat Rate", value: "36%" },
          { label: "CAC Payback", value: "21 Days" },
        ],
      },
    ],
  },
  {
    slug: "google-merchant-center",
    title: "Google Merchant Center",
    tagline: "Clean, compliant, high-converting Google Shopping product feeds.",
    description:
      "Feed optimization and management for Google Shopping, ensuring your products appear exactly when buyers are searching.",
    overview:
      "Your Google Shopping performance is only as good as your Merchant Center feed. We resolve suspensions, fix GTIN/policy errors, and enrich product titles, descriptions, and custom labels so your products win top Shopping placements.",
    iconName: "Store",
    highlights: [
      "Misrepresentation & Policy Suspension Recovery",
      "Keyword-Rich Product Title & Attribute Optimization",
      "Custom Labels for Margin & Best-Seller Bidding",
      "Automated Feed Rules & Error Monitoring",
    ],
    process: [
      {
        step: "01",
        title: "Feed & Compliance Audit",
        detail: "Identify disapprovals, missing GTINs, and website policy gaps.",
      },
      {
        step: "02",
        title: "Attribute Enrichment",
        detail: "Rewrite titles with high-volume search terms (Brand + Type + Color + Size).",
      },
      {
        step: "03",
        title: "Segmentation Setup",
        detail: "Apply custom labels for profit margin, seasonality, and stock levels.",
      },
      {
        step: "04",
        title: "Ongoing Feed Health",
        detail: "Monitor diagnostics weekly to keep 99%+ products active and approved.",
      },
    ],
    portfolio: [
      {
        title: "GMC Suspension Recovery & Feed Overhaul",
        clientType: "US Sporting Goods Retailer",
        challenge: "Account suspended for Misrepresentation with 1,800+ products offline.",
        solution: "Fixed checkout/policy compliance, verified business identity, and restructured product titles.",
        metrics: [
          { label: "Reinstated In", value: "5 Days" },
          { label: "Approved SKUs", value: "99.4%" },
          { label: "Shopping Clicks", value: "+185%" },
        ],
      },
    ],
  },
  {
    slug: "wordpress-landing-pages",
    title: "WordPress & Landing Pages",
    tagline: "Fast-loading, conversion-engineered pages built for paid traffic.",
    description:
      "High-performance, fast-loading landing pages engineered specifically to increase ad conversion rates.",
    overview:
      "Sending paid traffic to a slow, generic homepage kills your ROI. We design and build ultra-fast, mobile-first WordPress & custom landing pages tailored to your ad messaging—complete with clean UI, trust badges, and instant lead capture.",
    iconName: "MonitorSmartphone",
    highlights: [
      "Sub-2-Second Load Speed & Core Web Vitals",
      "Message-Matched Ad-to-Page Copywriting",
      "Mobile-First Responsive Conversion UI",
      "CRM, Webhook & Tracking Integration",
    ],
    process: [
      {
        step: "01",
        title: "Copy & Wireframe",
        detail: "Structure the hero hook, benefits, social proof, and frictionless CTA.",
      },
      {
        step: "02",
        title: "Custom Design & Build",
        detail: "Develop a clean, responsive page with zero bloat.",
      },
      {
        step: "03",
        title: "Speed & Tracking Setup",
        detail: "Optimize assets, caching, and connect GTM/Pixel conversion events.",
      },
      {
        step: "04",
        title: "Launch & Split Test",
        detail: "Deploy live and monitor conversion rate improvements.",
      },
    ],
    portfolio: [
      {
        title: "High-Converting Agency Lead Page",
        clientType: "Real Estate & Mortgage Broker",
        challenge: "Old WordPress site took 6.2s to load and converted at just 2.1%.",
        solution: "Built a dedicated, lightweight landing page with instant eligibility calculator and trust proof.",
        metrics: [
          { label: "Load Time", value: "1.1s" },
          { label: "Conversion Rate", value: "9.8%" },
          { label: "Cost Per Lead", value: "-58%" },
        ],
      },
    ],
  },
  {
    slug: "seo-organic-growth",
    title: "SEO & Organic Growth",
    tagline: "Rank on page #1 and capture compounding organic traffic.",
    description:
      "Technical SEO, AI-assisted content strategy, on-page optimization, and high-authority link building for long-term organic revenue.",
    overview:
      "Paid ads bring instant traffic, while SEO builds a compounding, zero-CPC asset. We combine technical site health, search-intent keyword architecture, and AI-assisted content optimization to rank your website at the top of Google.",
    iconName: "Globe",
    highlights: [
      "Technical SEO & Core Web Vitals Optimization",
      "Search-Intent Keyword & Competitor Gap Analysis",
      "On-Page SEO, Schema Markup & Internal Linking",
      "Local SEO & Google Business Profile Ranking",
    ],
    process: [
      {
        step: "01",
        title: "Technical & Content Audit",
        detail: "Fix crawl errors, indexing issues, broken links, and speed bottlenecks.",
      },
      {
        step: "02",
        title: "Keyword & Topic Mapping",
        detail: "Target high-intent commercial keywords and topical authority clusters.",
      },
      {
        step: "03",
        title: "On-Page & Authority Build",
        detail: "Optimize metadata, schema, and build clean, relevant backlinks.",
      },
      {
        step: "04",
        title: "Rank & Traffic Scaling",
        detail: "Track rankings in GSC and expand winning content hubs.",
      },
    ],
    portfolio: [
      {
        title: "E-commerce Organic Traffic Scale",
        clientType: "Shopify Home & Living Brand",
        challenge: "90% of revenue depended on paid ads with zero non-branded organic visibility.",
        solution: "Fixed collection page canonicals, added product schema, and published 30+ buyer-intent guides.",
        metrics: [
          { label: "Organic Traffic", value: "+280%" },
          { label: "Top 3 Keywords", value: "145+" },
          { label: "Organic Revenue", value: "$38k/mo" },
        ],
      },
    ],
  },
  {
    slug: "email-retention-marketing",
    title: "Email & Retention Marketing",
    tagline: "Turn one-time buyers into repeat customers on autopilot.",
    description:
      "Automated Klaviyo, HubSpot, and omnichannel email/SMS retention flows that maximize customer lifetime value.",
    overview:
      "Acquiring a new customer is expensive; keeping them is where real profit lives. We design automated lifecycle email and SMS flows—Welcome, Abandoned Cart, Post-Purchase, and Win-Back—that generate 25–40% of total store revenue.",
    iconName: "Mail",
    highlights: [
      "Klaviyo / HubSpot Automated Lifecycle Flows",
      "High-Converting Abandoned Cart & Browse Recovery",
      "AI-Segmented Campaigns & A/B Subject Testing",
      "Deliverability, Domain Warmup & List Hygiene",
    ],
    process: [
      {
        step: "01",
        title: "ESP & Deliverability Audit",
        detail: "Check SPF/DKIM/DMARC, spam rates, and existing flow performance.",
      },
      {
        step: "02",
        title: "Core Flow Architecture",
        detail: "Build Welcome, Cart, Checkout, Post-Purchase, and VIP retention sequences.",
      },
      {
        step: "03",
        title: "Campaign Calendar",
        detail: "Launch weekly value-driven and promotional broadcasts.",
      },
      {
        step: "04",
        title: "LTV & Revenue Growth",
        detail: "Optimize open rates, click rates, and repeat purchase frequency.",
      },
    ],
    portfolio: [
      {
        title: "Klaviyo Retention Revenue Overhaul",
        clientType: "D2C Beauty & Wellness Brand",
        challenge: "Email marketing accounted for less than 7% of total store revenue.",
        solution: "Rebuilt 8 core automated flows and introduced behavior-based segmentation.",
        metrics: [
          { label: "Email Revenue Share", value: "34%" },
          { label: "Flow ROI", value: "18x" },
          { label: "Repeat Rate", value: "+41%" },
        ],
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return servicesData.find((s) => s.slug === slug);
}
