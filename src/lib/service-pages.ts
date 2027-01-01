import { SITE_URL } from "@/lib/site";

export type ServiceSlug =
  | "/seo-services"
  | "/google-ads"
  | "/meta-ads"
  | "/tiktok-ads"
  | "/web-development"
  | "/whatsapp-marketing";

export interface ServicePageConfig {
  slug: ServiceSlug;
  navLabel: string;
  badge: string;
  h1Prefix: string;
  h1Highlight: string;
  h1Suffix?: string;
  intro: string;
  benefits: { title: string; text: string }[];
  included: string[];
  process: { step: string; text: string }[];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  waMessage: string;
  metaTitle: string;
  metaDescription: string;
  schemaName: string;
}

export const servicePages: ServicePageConfig[] = [
  {
    slug: "/web-development",
    navLabel: "Web & E-Commerce",
    badge: "Websites • Apps • Online Stores",
    h1Prefix: "Websites That",
    h1Highlight: "Grow Karachi Businesses",
    intro:
      "Fast, mobile-first websites, custom apps and online stores designed to turn visitors into customers. We combine clear user journeys, technical SEO foundations and locally relevant content to help Karachi businesses get discovered and grow online.",
    benefits: [
      {
        title: "Built around your business goals",
        text: "Plan the right experience for your business, whether you need a lead-generating website, a customer app or a complete online store.",
      },
      {
        title: "Mobile-first and performance-focused",
        text: "Responsive layouts and lean implementation help customers browse, enquire and buy smoothly across phones and desktop.",
      },
      {
        title: "Search-ready technical foundations",
        text: "Clean page structure, metadata, crawlable content and performance best practices give search engines a solid foundation to understand your site.",
      },
      {
        title: "E-commerce that makes buying easier",
        text: "Shopify and WooCommerce stores with intuitive product discovery, clear product details and a checkout experience built for your customers.",
      },
      {
        title: "Local content and GEO relevance",
        text: "Organize service, location and business information clearly so Karachi customers and search platforms can understand who you serve and where.",
      },
      {
        title: "Connected leads and measurement",
        text: "Add WhatsApp, forms and analytics to make it easier for customers to contact you and to understand what is working.",
      },
    ],
    included: [
      "Website and conversion strategy",
      "Responsive business websites and landing pages",
      "Custom web application planning and development",
      "Shopify or WooCommerce store setup",
      "Technical SEO and metadata foundations",
      "Karachi-focused page and location structure",
      "WhatsApp, forms and analytics integration",
      "Launch checks and ongoing improvement recommendations",
    ],
    process: [
      {
        step: "Discover & Plan",
        text: "We clarify your audience, content, features and goals, then map a practical website or app plan for your business.",
      },
      {
        step: "Design & Build",
        text: "We create responsive pages and key flows, prepare search-ready content structure and integrate the tools your team needs.",
      },
      {
        step: "Launch & Improve",
        text: "We check performance, forms, tracking and mobile usability before launch, then use real customer behavior to guide improvements.",
      },
    ],
    faqs: [
      {
        q: "Can you build an online store for my business?",
        a: "Yes. We can plan and build Shopify or WooCommerce stores with product pages, payments and customer journeys suited to your business and operating needs.",
      },
      {
        q: "Will my website work on mobile phones?",
        a: "Yes. Responsive, mobile-first layouts are part of the build, with key actions such as calling, WhatsApp and product browsing designed to work smoothly on smaller screens.",
      },
      {
        q: "Does a new website automatically rank on Google?",
        a: "No website can guarantee rankings. We build with technical SEO foundations and clear content structure, while rankings depend on competition, content quality, authority and ongoing work.",
      },
      {
        q: "Can you target customers in Karachi?",
        a: "Yes. We can structure service pages and locally relevant content around the Karachi areas you serve, while ensuring location details are accurate and useful to customers.",
      },
      {
        q: "Can the website send enquiries to WhatsApp?",
        a: "Yes. We can add one-tap WhatsApp links alongside forms and calls, making it straightforward for visitors to contact your team from the site.",
      },
    ],
    ctaTitle: "Plan Your Website or Online Store",
    ctaText:
      "Tell us what you want to build and who you need to reach — we'll recommend a website, app or e-commerce plan for your Karachi business.",
    waMessage: "Hi! I'd like a website or e-commerce plan for my Karachi business.",
    metaTitle: "Website Design & Development Karachi | E-Commerce & Apps — Karachi Business Growth",
    metaDescription:
      "Mobile-first website design, app development and Shopify or WooCommerce stores for Karachi businesses. SEO-ready, locally relevant and built to convert.",
    schemaName: "Website, App & E-Commerce Development",
  },
  {
    slug: "/tiktok-ads",
    navLabel: "TikTok Ads",
    badge: "TikTok Campaigns • Short-Form Video",
    h1Prefix: "TikTok Ads That",
    h1Highlight: "Move Karachi Audiences",
    intro:
      "Reach the right people with TikTok campaigns built around strong short-form creative, local audience signals and measurable business goals. From video ads to creator-style content, turn attention into enquiries and sales without relying on viral luck.",
    benefits: [
      {
        title: "TikTok campaigns built for your goal",
        text: "Choose an objective that fits your business, from awareness and video views to website conversions or customer enquiries.",
      },
      {
        title: "Creative that earns attention",
        text: "Develop vertical video concepts with clear hooks, native-feeling storytelling and direct calls to action.",
      },
      {
        title: "Reach customers in Karachi",
        text: "Shape audience and location settings around the Karachi areas and customer segments most relevant to your offer.",
      },
      {
        title: "Test creators and ad formats",
        text: "Compare creator-style, product demonstration and offer-led videos to learn which messages attract qualified prospects.",
      },
      {
        title: "Connect views to real enquiries",
        text: "Use landing pages, lead forms or messaging paths with suitable tracking to understand how campaigns contribute to leads.",
      },
      {
        title: "Improve with clear reporting",
        text: "Review spend, reach, video engagement and cost per result, then use those insights to refine the next round of campaigns.",
      },
    ],
    included: [
      "TikTok Ads account and campaign planning",
      "Audience and Karachi location strategy",
      "Short-form video concepts and ad copy",
      "Creator-style and product video testing",
      "Campaign setup and placement optimization",
      "Pixel and conversion tracking guidance",
      "Landing page or enquiry-flow recommendations",
      "Ongoing optimization and reporting",
    ],
    process: [
      {
        step: "Plan the Campaign",
        text: "We align your product, audience, budget and objective, then map out a practical TikTok campaign for your Karachi business.",
      },
      {
        step: "Create & Test Videos",
        text: "We prepare vertical creative concepts and launch focused tests across audiences, hooks and calls to action.",
      },
      {
        step: "Optimize for Results",
        text: "We review campaign signals, improve the best-performing combinations and scale carefully as results become clear.",
      },
    ],
    faqs: [
      {
        q: "Do TikTok ads need to go viral to work?",
        a: "No. Campaigns can reach targeted audiences through paid delivery without going viral. Strong creative and a clear offer help, while campaign performance is measured against your business goal.",
      },
      {
        q: "Can TikTok ads target people in Karachi?",
        a: "Campaign location settings can be used to focus delivery on relevant areas, subject to the targeting options available in your TikTok Ads account and market.",
      },
      {
        q: "What kind of video works best for TikTok ads?",
        a: "There is no single format that works for every business. We test concise hooks, product demonstrations, creator-style videos and clear offers to learn what resonates with your audience.",
      },
      {
        q: "Can TikTok ads generate leads or WhatsApp enquiries?",
        a: "Depending on available campaign objectives and account eligibility, ads can direct people to a website, lead form or messaging destination. We recommend the path that best fits your offer and tracking setup.",
      },
      {
        q: "How do you measure campaign performance?",
        a: "We track relevant signals such as spend, reach, video engagement, clicks and conversions where measurement is configured. Reporting focuses on the objective agreed for your campaign, not just views.",
      },
    ],
    ctaTitle: "Get a Free TikTok Ads Plan",
    ctaText:
      "Share your business, audience and campaign goal on WhatsApp — we'll outline a TikTok ad strategy for Karachi.",
    waMessage: "Hi! I'd like a free TikTok Ads plan for my business in Karachi.",
    metaTitle: "TikTok Ads Agency Karachi | TikTok Campaign Management — Karachi Business Growth",
    metaDescription:
      "TikTok Ads management for Karachi businesses: short-form video campaigns, local audience targeting, creative testing and measurable lead-generation strategy.",
    schemaName: "TikTok Ads Management",
  },
  {
    slug: "/meta-ads",
    navLabel: "Meta Ads",
    badge: "Facebook & Instagram Ads • Direct-to-WhatsApp",
    h1Prefix: "Laser-Targeted Meta Ads",
    h1Highlight: "Built for Karachi",
    intro:
      "Facebook and Instagram campaigns built around local intent, lookalike audiences and direct-to-WhatsApp objectives — professionally optimized for more qualified leads, sales and measurable growth.",
    benefits: [
      {
        title: "Reach the right Karachi audiences",
        text: "Target by location, interest, behaviour and purchase intent so your budget reaches people most likely to buy.",
      },
      {
        title: "Lookalike audiences that scale",
        text: "Build new customer audiences from your best buyers, enquiries and website visitors instead of starting from scratch.",
      },
      {
        title: "Direct-to-WhatsApp conversions",
        text: "Use Click-to-WhatsApp campaigns that open a conversation instantly and reduce the friction between your ad and a sale.",
      },
      {
        title: "Creative and offer testing",
        text: "Test hooks, formats, audiences and offers systematically to find the combinations that produce cheaper, stronger leads.",
      },
      {
        title: "SEO and GEO-aligned campaigns",
        text: "Connect paid social targeting with local SEO, geographic intent and high-quality landing pages for stronger discoverability.",
      },
      {
        title: "Transparent performance reporting",
        text: "Track spend, leads, conversations and cost per result in clear reports — no vanity metrics or hidden optimisation.",
      },
    ],
    included: [
      "Meta Business Manager and campaign setup",
      "Facebook and Instagram ad strategy",
      "Karachi geographic and audience targeting",
      "Lookalike and custom audience setup",
      "Click-to-WhatsApp campaign objectives",
      "Creative, copy and offer recommendations",
      "Pixel, conversion and lead tracking",
      "Weekly optimization and performance reporting",
    ],
    process: [
      {
        step: "Audit & Growth Plan",
        text: "We review your offer, customers, competitors and goals, then set a practical Karachi Meta Ads strategy.",
      },
      {
        step: "Create & Launch",
        text: "We prepare audiences, placements, creative directions, tracking and campaigns for Facebook and Instagram.",
      },
      {
        step: "Optimize & Scale",
        text: "We test and improve ads, audiences and offers while scaling only the campaigns that deliver profitable results.",
      },
    ],
    faqs: [
      {
        q: "Can Meta Ads send customers directly to WhatsApp?",
        a: "Yes. We can set up Click-to-WhatsApp campaigns that open a pre-written conversation in your WhatsApp Business account, making it easier for Karachi customers to enquire.",
      },
      {
        q: "Do you run ads on both Facebook and Instagram?",
        a: "Yes. Facebook and Instagram placements can be managed together through Meta Ads Manager, with each placement and format optimised for your audience and objective.",
      },
      {
        q: "How do lookalike audiences work?",
        a: "Lookalike audiences find new people with patterns similar to strong existing customers, leads or website visitors. This helps campaigns reach likely buyers instead of relying only on broad interests.",
      },
      {
        q: "How soon can campaigns start generating leads?",
        a: "Campaign setup can be completed quickly, but results vary with your offer, creative, targeting and budget. We monitor the learning phase and share honest expectations before scaling.",
      },
      {
        q: "How do SEO and GEO help Meta Ads?",
        a: "SEO improves organic discoverability while GEO and local campaign targeting help Meta Ads reach people in the Karachi areas that matter to your business. Combined with strong landing pages and conversion tracking, this creates a more complete growth system.",
      },
    ],
    ctaTitle: "Get a Free Meta Ads Growth Plan",
    ctaText:
      "Tell us your business, offer and monthly budget on WhatsApp — we'll recommend a Facebook and Instagram strategy for Karachi.",
    waMessage: "Hi! I'd like a free Meta Ads growth plan for Facebook and Instagram in Karachi.",
    metaTitle: "Meta Ads Agency Karachi | Facebook & Instagram Ads — Karachi Business Growth",
    metaDescription:
      "Professional Meta Ads management for Karachi businesses: Facebook and Instagram campaigns, lookalike audiences, WhatsApp leads, SEO and GEO-focused growth.",
    schemaName: "Meta Ads Management",
  },
  {
    slug: "/seo-services",
    navLabel: "SEO",
    badge: "Local SEO • Google Maps Ranking",
    h1Prefix: "Rank Higher on Google &",
    h1Highlight: "Google Maps in Karachi",
    intro:
      "Local SEO and Google Business Profile optimization that puts your Karachi business in front of customers searching right now — more calls, more direction requests, more walk-ins.",
    benefits: [
      {
        title: "Show up where customers search",
        text: "We optimize your Google Business Profile and website so you appear in the local map pack when Karachi customers search for what you sell.",
      },
      {
        title: "More calls, directions & walk-ins",
        text: "A fully optimized profile turns searches into phone calls, direction requests and WhatsApp messages from nearby buyers.",
      },
      {
        title: "Reviews that sell for you",
        text: "A simple review strategy that builds a steady stream of genuine 5-star proof and answers every customer professionally.",
      },
      {
        title: "Website SEO that compounds",
        text: "On-page fixes, technical cleanup and locally focused content that keeps climbing the rankings month after month.",
      },
      {
        title: "Karachi area targeting",
        text: "We target the specific areas your customers live in — from Gulshan-e-Maymar to DHA and beyond.",
      },
      {
        title: "Transparent monthly reporting",
        text: "See exactly what improved: rankings, calls, direction requests and website visits — no jargon, no hiding.",
      },
    ],
    included: [
      "Google Business Profile setup & optimization",
      "Local keyword & category research for Karachi",
      "Review generation & response strategy",
      "Local citations and map listings cleanup",
      "On-page & technical website SEO",
      "Monthly ranking and leads report",
    ],
    process: [
      { step: "Free Local SEO Audit", text: "We review your current Google presence, competitors and missed keyword opportunities in Karachi." },
      { step: "Optimize Everything", text: "Profile, categories, photos, services, website pages and citations — all aligned to your target keywords." },
      { step: "Grow & Report", text: "Ongoing optimization, review building and a clear monthly report on rankings and leads." },
    ],
    faqs: [
      {
        q: "How long does local SEO take to show results?",
        a: "It depends on your market and competition. Google Business Profile improvements often show first, while website rankings build month after month. In your free audit we review your situation and give you an honest timeline — no false promises.",
      },
      {
        q: "Do I need a website to rank on Google Maps?",
        a: "No — a well-optimized Google Business Profile can bring calls and direction requests on its own. A website strengthens your rankings and gives customers more reasons to choose you, so we recommend both for the best results.",
      },
      {
        q: "Which areas of Karachi do you cover?",
        a: "We target the specific areas your customers live in — from Gulshan-e-Maymar to DHA and beyond. Your campaign is built around the locations that actually bring you business.",
      },
      {
        q: "What does the free local SEO audit include?",
        a: "We review your current Google presence, your competitors and the keyword opportunities you're missing in Karachi — then show you exactly where you stand on Google Maps. It's free, with no obligation.",
      },
      {
        q: "How will I know the work is bringing results?",
        a: "You get a clear monthly report showing rankings, calls, direction requests and website visits — in plain language, with no jargon and no hiding.",
      },
    ],
    ctaTitle: "Get a Free Local SEO Audit",
    ctaText: "Send us your business name on WhatsApp and we'll show you exactly where you stand on Google Maps in Karachi — free.",
    waMessage: "Hi! I'd like a free Local SEO audit for my business in Karachi.",
    metaTitle: "Local SEO & Google Maps Ranking in Karachi — Karachi Business Growth",
    metaDescription:
      "Local SEO and Google Maps optimization for Karachi businesses. Rank higher, get more calls and walk-ins. Free audit — WhatsApp 0314 2763051.",
    schemaName: "Local SEO & Google Maps Optimization",
  },
  {
    slug: "/google-ads",
    navLabel: "Google Ads",
    badge: "Google & YouTube Ads Management",
    h1Prefix: "Google Ads That Capture Buyers",
    h1Highlight: "Already Searching in Karachi",
    intro:
      "Search, Performance Max and YouTube campaigns managed for one goal: turning high-intent Google searches into calls, WhatsApp leads and sales for your Karachi business.",
    benefits: [
      {
        title: "Reach buyers with intent",
        text: "Your ads appear the moment someone in Karachi searches for your product or service — the hottest leads there are.",
      },
      {
        title: "Fast, measurable results",
        text: "Campaigns can start generating calls and messages within days, with every rupee tracked to a result.",
      },
      {
        title: "Search + YouTube + Performance Max",
        text: "Full-funnel coverage: capture demand on Search, build demand on YouTube, and let Performance Max find converters.",
      },
      {
        title: "Conversion tracking done right",
        text: "Calls, WhatsApp clicks and form leads tracked properly, so budget flows to what actually brings customers.",
      },
      {
        title: "Landing pages that convert",
        text: "We build fast, mobile-first pages with one-tap WhatsApp so your ad clicks don't go to waste.",
      },
      {
        title: "Transparent spend & reporting",
        text: "You see exactly what was spent, what it brought in, and what we're improving next — every month.",
      },
    ],
    included: [
      "Google Search campaign setup & management",
      "Performance Max campaigns",
      "YouTube video ad campaigns",
      "Karachi keyword & competitor research",
      "Conversion tracking (calls, WhatsApp, forms)",
      "Landing page recommendations",
      "Weekly optimization & monthly reporting",
    ],
    process: [
      { step: "Audit & Goals", text: "We review your market, competitors and budget, then agree on a clear cost-per-lead target." },
      { step: "Launch Campaigns", text: "Search, YouTube or Performance Max campaigns go live with tracking and landing pages in place." },
      { step: "Optimize & Scale", text: "Weekly tuning of keywords, bids and creatives — scaling what brings the cheapest qualified leads." },
    ],
    faqs: [
      {
        q: "How much budget do I need for Google Ads?",
        a: "It depends on your industry and competition in Karachi. Tell us your business and monthly budget on WhatsApp and we'll send back a free plan with expected costs and leads before you spend anything.",
      },
      {
        q: "How fast will I see results?",
        a: "Campaigns can start generating calls and messages within days of going live. From there, weekly optimization keeps improving what each rupee brings in.",
      },
      {
        q: "What's the difference between Search, YouTube and Performance Max?",
        a: "Search ads capture people already looking for what you sell. YouTube builds demand with video. Performance Max lets Google find converters across all its channels. We recommend the mix that fits your goals and budget.",
      },
      {
        q: "Will my ad clicks turn into actual customers?",
        a: "That's the whole plan: we build fast, mobile-first landing pages with one-tap WhatsApp so clicks become conversations, and conversion tracking shows exactly which ads bring calls, messages and form leads.",
      },
      {
        q: "How do I see where my money went?",
        a: "Every month you get a transparent report: exactly what was spent, what it brought in, and what we're improving next.",
      },
    ],
    ctaTitle: "Get a Free Google Ads Plan",
    ctaText: "Tell us your business and monthly budget on WhatsApp — we'll send back a campaign plan with expected costs and leads.",
    waMessage: "Hi! I'd like a free Google Ads plan for my business in Karachi.",
    metaTitle: "Google Ads Management in Karachi — Karachi Business Growth",
    metaDescription:
      "Google Ads, Performance Max and YouTube campaigns for Karachi businesses. Turn searches into calls and WhatsApp leads. Free plan — 0314 2763051.",
    schemaName: "Google Ads Management",
  },
  {
    slug: "/whatsapp-marketing",
    navLabel: "WhatsApp Marketing",
    badge: "WhatsApp Business • AI Automation",
    h1Prefix: "Turn WhatsApp Into Your",
    h1Highlight: "Karachi Sales Channel",
    intro:
      "In Karachi, deals close on WhatsApp. We set up your catalog, AI auto-replies and broadcast funnels so every enquiry gets an instant answer — day or night.",
    benefits: [
      {
        title: "Instant replies, 24/7",
        text: "AI auto-replies answer common questions the second a customer messages — no lead left waiting overnight.",
      },
      {
        title: "Your catalog inside WhatsApp",
        text: "Customers browse products, prices and offers without ever leaving the chat they're comfortable in.",
      },
      {
        title: "Broadcasts that bring repeat sales",
        text: "New arrivals, flash deals and VIP offers sent straight to opted-in customers who already trust you.",
      },
      {
        title: "Ads that open a chat, not a form",
        text: "Click-to-WhatsApp ads on Meta and Google drop hot leads directly into a conversation with your business.",
      },
      {
        title: "One inbox for every conversation",
        text: "Review full chat history and reply to customers from a single place — nothing slips through.",
      },
      {
        title: "Never miss a lead again",
        text: "Every message is stored and answered, so busy hours and holidays stop costing you sales.",
      },
    ],
    included: [
      "WhatsApp Business setup & verification",
      "Product catalog with prices & offers",
      "AI auto-replies for common questions",
      "Broadcast campaigns for deals & launches",
      "Click-to-WhatsApp ads integration",
      "Team inbox with full conversation history",
    ],
    process: [
      { step: "Setup & Catalog", text: "We configure your WhatsApp Business presence and build a catalog your customers can browse in chat." },
      { step: "Automate Replies", text: "AI answers FAQs instantly and hands over to you whenever a personal touch is needed." },
      { step: "Broadcast & Grow", text: "Launch offers and click-to-WhatsApp ads fill your chat with buyers — and the funnel keeps them coming back." },
    ],
    faqs: [
      {
        q: "Do my customers need to install anything new?",
        a: "No — they simply message your business on WhatsApp, the app they already use every day. Your catalog, prices and offers appear right inside the chat.",
      },
      {
        q: "What can the AI auto-replies answer?",
        a: "Common questions get an instant answer the second a customer messages — day or night. Whenever a personal touch is needed, the conversation is handed over to you.",
      },
      {
        q: "Can I still reply to customers myself?",
        a: "Yes. You review full chat history and reply from a single inbox, so nothing slips through — the automation supports you, it doesn't replace you.",
      },
      {
        q: "Will broadcasts annoy my customers?",
        a: "Broadcasts go only to customers who opted in and already trust your business. Used for new arrivals, flash deals and VIP offers, they bring repeat sales instead of complaints.",
      },
      {
        q: "What are click-to-WhatsApp ads?",
        a: "Ads on Meta and Google that open a WhatsApp chat with your business instead of a form — dropping hot leads directly into a conversation.",
      },
    ],
    ctaTitle: "Get a Free WhatsApp Funnel Plan",
    ctaText: "Message us on WhatsApp and we'll map out the exact auto-reply and broadcast funnel for your business — free.",
    waMessage: "Hi! I'd like a free WhatsApp marketing funnel plan for my business.",
    metaTitle: "WhatsApp Marketing & AI Automation in Karachi — Karachi Business Growth",
    metaDescription:
      "WhatsApp Business setup, catalogs, AI auto-replies and broadcast funnels for Karachi businesses. Never miss a lead — WhatsApp 0314 2763051.",
    schemaName: "WhatsApp Marketing & AI Automation",
  },
];

export function serviceHead(config: ServicePageConfig) {
  const url = `${SITE_URL}${config.slug}`;
  return {
    meta: [
      { title: config.metaTitle },
      { name: "description", content: config.metaDescription },
      { property: "og:title", content: config.metaTitle },
      { property: "og:description", content: config.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: config.metaTitle },
      { name: "twitter:description", content: config.metaDescription },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: config.schemaName,
          description: config.metaDescription,
          url,
          provider: {
            "@type": "ProfessionalService",
            name: "Karachi Business Growth",
            url: `${SITE_URL}/`,
            telephone: "+923142763051",
            email: "karachibussinessgrowth@gmail.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Gulshan-e-Maymar",
              addressRegion: "Karachi",
              addressCountry: "PK",
            },
          },
          areaServed: { "@type": "City", name: "Karachi" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: config.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  };
}
