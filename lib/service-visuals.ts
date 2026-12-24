export interface ServiceVisual {
  src: string;
  type: "image" | "video";
  poster?: string;
  badge: string;
  title: string;
  caption: string;
}

const img = (name: string) => `/images/portfolio/${name}`;

/**
 * Visual portfolio per service line.
 * Real result screenshots / campaign videos come from Tuhin's Drive
 * (Youtube Ads Portfolio, Google Ads result screenshots, campaign
 * screen recordings); topic graphics are from his Drive content library.
 */
export const serviceVisuals: Record<string, ServiceVisual[]> = {
  "ai-marketing-automation": [
    {
      src: img("appointment-booking-page.jpg"),
      type: "image",
      badge: "Live Booking System",
      title: "Automated Appointment Booking",
      caption:
        "Online booking page connected to calendar scheduling — customers pick a slot and the appointment is confirmed automatically, no manual follow-up.",
    },
    {
      src: img("ai-booking-automation.jpg"),
      type: "image",
      badge: "Automation Workflow",
      title: "Effortless Booking, Zero Manual Work",
      caption:
        "AI-assisted booking and reminder flows that turn ad clicks into confirmed appointments while you sleep.",
    },
  ],
  "google-ads-management": [
    {
      src: img("google-ads-roas-487-dec2026.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "487.47% ROAS — Google Ads",
      caption:
        "December 1–21, 2026: €2.03K cost generated 9.88K conversion value at €11.80 cost per conversion and 487.47% actual ROAS across 3 campaigns.",
    },
    {
      src: img("google-ads-roas-3492-dec2026.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "3,492.34% ROAS — Google Ads",
      caption:
        "November 1 – December 17, 2026: 11.8K clicks, 136K conversion value and 1.44K conversions at 3,492.34% actual ROAS across 2 enabled campaigns (Dynamic Search and Performance Max).",
    },
    {
      src: img("google-ads-roas-517-dec2026.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "517.46% ROAS — Google Ads",
      caption:
        "December 1–16, 2026: €1.56K cost generated 8.07K conversion value at €11.57 cost per conversion across 3 campaigns.",
    },
    {
      src: img("google-ads-roas-4513.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "4,513% ROAS — Google Ads",
      caption:
        "2.53K clicks, $610 cost, 241 conversions at 4,513.09% actual ROAS from a live Google Ads account.",
    },
    {
      src: img("youtube-ads-results.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "YouTube Ads at Scale",
      caption:
        "1.69M impressions and 57,906 views at $0.41 average CPV — video campaigns managed inside Google Ads.",
    },
    {
      src: img("google-ads-campaign-video.mp4"),
      type: "video",
      poster: img("google-ads-video-poster.jpg"),
      badge: "Campaign Video",
      title: "Inside a Live Google Ads Account",
      caption:
        "Screen recording from a real client account overview — performance diagnostics, conversions and cost per conversion.",
    },
    {
      src: img("youtube-ads-views.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "1.67M Views, $116 Spend",
      caption:
        "YouTube Ads campaign delivering 203K+ views at 28.71% view rate for just $116 total cost.",
    },
  ],
  "meta-ads-campaigns": [
    {
      src: img("meta-ads-roas-531-bravura.png"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "5.31x ROAS — $49,610 Sales from Meta Ads",
      caption:
        "BRAVURA Sales Phase-03: 223 website purchases, $49,610 purchase value at 5.31x ROAS ($9,333.98 spent, $41.86 cost per purchase), plus Retargeting at 4.76x ROAS with $13,817 value — both campaigns active and scaling.",
    },
    {
      src: img("meta-ads-whatsapp-leads-847-dec2026.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "847 WhatsApp Conversations — Meta Ads",
      caption:
        "December 10–16, 2026: 641 messaging conversations started at $0.08 cost per result ($48.25 spent, 47,925 impressions, 28,703 reach) plus 206 conversations at $0.44 ($91.17 spent, 18,362 impressions) — both campaigns marked High performing.",
    },
    {
      src: img("meta-ads-roas.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "2,414 Purchases — Meta Ads",
      caption:
        "$208,728 purchase conversion value at 2.66x ROAS across 12 ad sets, scaled with broad + lookalike structure.",
    },
    {
      src: img("meta-ads-growth.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Meta Ads Is Changing — We Adapt",
      caption:
        "Advantage+ targeting, creative optimization and automated bidding, managed the modern way.",
    },
    {
      src: img("creative-strategy.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Creative Matters More",
      caption:
        "Hook → Hold → Payoff creative testing system behind every scaling Meta campaign.",
    },
  ],
  "tiktok-ads-management": [],
  "tracking-analytics": [
    {
      src: img("meta-events-manager.jpg"),
      type: "image",
      badge: "Real Setup Screenshot",
      title: "Meta Pixel + CAPI Events Firing",
      caption:
        "ViewContent, InitiateCheckout, AddToCart and Purchase events received from both Browser and Server — deduplicated in Events Manager.",
    },
    {
      src: img("enhanced-conversion-gtm-video.mp4"),
      type: "video",
      poster: img("enhanced-conversion-poster.jpg"),
      badge: "Setup Video",
      title: "Enhanced Conversions via GTM",
      caption:
        "Live setup session: Google Ads Enhanced Conversions configured with Google Tag Manager on Shopify & WordPress, verified in GTM Preview.",
    },
    {
      src: img("gtm-server-preview.jpg"),
      type: "image",
      badge: "Real Setup Screenshot",
      title: "GTM Server Container Preview",
      caption:
        "Server-side GTM preview showing page_view, add_to_cart and view_item events flowing through the server container.",
    },
    {
      src: img("facebook-capi-gtm.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Facebook Conversion API with GTM",
      caption:
        "Browser pixel + server-side API sending the same events to Meta — for Shopify and WordPress stores.",
    },
    {
      src: img("google-ads-conversion-tracking.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Google Ads Conversion Tracking",
      caption:
        "GA4 + GTM + Enhanced Conversions + server-side tracking, set up as one clean system.",
    },
    {
      src: img("conversion-tracking-workspace.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Conversion Tracking — The Missing Piece",
      caption:
        "Every purchase, lead and form submission measured across Google, Meta, Instagram and TikTok.",
    },
    {
      src: img("server-side-tracking.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Server-Side Tracking Setup",
      caption:
        "GTM server container sending clean events to GA4, Meta Conversions API and Google Ads — no lost conversions.",
    },
    {
      src: img("ga4-dashboard.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "GA4 Custom Analytics Dashboard",
      caption:
        "Your data, your dashboard, smarter decisions — revenue, channels and events in one clear view.",
    },
  ],
  "ecommerce-advertising": [
    {
      src: img("shopping-pmax-roas-3905.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "3,905% ROAS — Performance Max Shopping",
      caption:
        "549 clicks, $153 cost, 55.27 purchase value tracked at 3,905.34% actual ROAS for an e-commerce store.",
    },
    {
      src: img("ecommerce-google-ads-1.jpg"),
      type: "image",
      badge: "Portfolio Case Study",
      title: "Google Ads Portfolio for E-commerce",
      caption:
        "Full e-commerce advertising case study — store overview, campaign structure and results.",
    },
    {
      src: img("shopping-roas-1569.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "1,569% ROAS — Shopping Campaign",
      caption:
        "802 clicks at $0.77 average CPC driving 70.04 purchase value at 1,569.96% actual ROAS.",
    },
  ],
  "conversion-rate-optimization": [
    {
      src: img("roas-vs-profit.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "High ROAS ≠ Real Profit",
      caption:
        "CRO starts with unit economics — we optimize for profit per visitor, not vanity ROAS.",
    },
    {
      src: img("discovery-conversion.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "From Discovery to Conversion",
      caption:
        "Every step of the journey tested and tightened so more visitors become buyers.",
    },
  ],
  "full-funnel-strategy": [
    {
      src: img("strong-funnel.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Paid Traffic Needs a Strong Funnel",
      caption:
        "Fix the funnel before you scale — awareness, consideration and conversion working as one system.",
    },
    {
      src: img("likes-to-sales.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Getting Likes but No Sales?",
      caption:
        "Full-funnel strategy turns engagement into revenue with the right offer at every stage.",
    },
  ],
  "google-merchant-center": [
    {
      src: img("shopping-roas-1519.jpg"),
      type: "image",
      badge: "Real Result Screenshot",
      title: "1,519% ROAS — Shopping Feed Campaign",
      caption:
        "1.92K clicks at $0.68 average CPC and 165.48 purchase value — a healthy feed behind every result.",
    },
    {
      src: img("ecommerce-google-ads-2.jpg"),
      type: "image",
      badge: "Portfolio Case Study",
      title: "Feed, Catalog & Results",
      caption:
        "Merchant Center feed optimization and shopping campaign results from the e-commerce portfolio.",
    },
    {
      src: img("google-ads-optimization.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Google Ads Optimization System",
      caption:
        "Feed quality, product titles and campaign structure checked and optimized continuously.",
    },
  ],
  "wordpress-landing-pages": [
    {
      src: img("appointment-booking-page.jpg"),
      type: "image",
      badge: "Live Page Screenshot",
      title: "Booking Landing Page",
      caption:
        "A real appointment landing page built to convert — clear offer, calendar picker, zero friction.",
    },
    {
      src: img("cms-website.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "CMS Website Development",
      caption:
        "WordPress and CMS builds that load fast, look premium and are ready for paid traffic.",
    },
    {
      src: img("web-development.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Web Development (App + CMS)",
      caption:
        "Responsive landing pages and websites designed for campaigns, not just for looks.",
    },
  ],
  "seo-organic-growth": [
    {
      src: img("search-console-wordpress-video.mp4"),
      type: "video",
      poster: img("search-console-poster.jpg"),
      badge: "Tutorial Video",
      title: "Google Search Console on WordPress",
      caption:
        "Step-by-step: verifying Search Console ownership on WordPress — the foundation of every SEO setup.",
    },
    {
      src: img("website-speed-seo.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Slow Website? It's Not Always the Hosting",
      caption:
        "Core Web Vitals, image and code optimization so Google — and visitors — stay longer.",
    },
  ],
  "email-retention-marketing": [
    {
      src: img("modern-retargeting.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Modern Retargeting & Retention",
      caption:
        "Bring past visitors and buyers back with segmented email, SMS and retargeting flows.",
    },
    {
      src: img("social-proof-trust.jpg"),
      type: "image",
      badge: "Work Visual",
      title: "Paid Ads Need Trust",
      caption:
        "Social proof and retention messaging that turns one-time buyers into repeat customers.",
    },
  ],
};
