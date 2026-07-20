export const SITE = {
  name: "UpLift Creators",
  tagline: "Brand Deals for Creators. Creator Partnerships for Brands.",
  description:
    "Talent agency connecting YouTube and Instagram creators with brand sponsorships. Commission-only model — we only earn when you earn.",
  email: "hello@upliftcreators.com",
  instagram: "https://instagram.com/upliftcreators",
  linkedin: "https://linkedin.com/company/upliftcreators",
  url: "https://upliftcreators.com",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "For Creators", href: "#creators" },
  { label: "For Brands", href: "#brands" },
  { label: "How It Works", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

export const CREATOR_BENEFITS = [
  {
    icon: "DollarSign",
    title: "No Upfront Cost",
    description:
      "Commission-only model — we only earn when you earn from brand deals.",
  },
  {
    icon: "Handshake",
    title: "Brand Deal Negotiation",
    description:
      "We find sponsors, negotiate rates, and handle contracts so you can focus on creating.",
  },
  {
    icon: "Target",
    title: "Relevant Matches",
    description:
      "We connect you with brands that align with your niche and audience values.",
  },
  {
    icon: "Shield",
    title: "Contract Protection",
    description:
      "Fair terms, clear deliverables, and payment protection for every partnership.",
  },
] as const;

export const BRAND_BENEFITS = [
  {
    icon: "Users",
    title: "Curated Creators",
    description:
      "Access vetted YouTube and Instagram creators in editing/tutorial and tech niches.",
  },
  {
    icon: "Zap",
    title: "Fast Matching",
    description:
      "Quick turnaround to find the right creators for your campaign timeline.",
  },
  {
    icon: "LineChart",
    title: "Performance Focus",
    description:
      "Creators selected based on engagement, authenticity, and audience fit.",
  },
  {
    icon: "MessageSquare",
    title: "Full Management",
    description:
      "We handle outreach, negotiation, and campaign coordination end-to-end.",
  },
] as const;

export const FEATURES = [
  {
    icon: "Zap",
    title: "Fast Delivery",
    description: "Receive polished content on time, every time.",
  },
  {
    icon: "RefreshCw",
    title: "Unlimited Revisions",
    description: "We work until you're completely satisfied.",
  },
  {
    icon: "Users",
    title: "Dedicated Team",
    description: "Editors, designers, strategists, and managers at your service.",
  },
  {
    icon: "TrendingUp",
    title: "Growth Focused",
    description:
      "Every piece of content is designed to maximize views and engagement.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Apply or Reach Out",
    description:
      "Creators submit their channel info. Brands share campaign goals and requirements.",
  },
  {
    step: "02",
    title: "Matching & Vetting",
    description:
      "We evaluate creator-brand fit based on niche, audience demographics, and values alignment.",
  },
  {
    step: "03",
    title: "Deal Negotiation",
    description:
      "We negotiate fair rates, clear deliverables, and contract terms for both parties.",
  },
  {
    step: "04",
    title: "Campaign Execution",
    description:
      "Creator produces sponsored content while we coordinate timelines and approvals.",
  },
  {
    step: "05",
    title: "Payment & Analytics",
    description:
      "Brand pays upon delivery, we handle commission distribution and performance reporting.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Alex Rivera",
    subscribers: "850K",
    platform: "YouTube",
    review:
      "UPLIFT transformed my channel. My watch time doubled and thumbnails alone increased CTR by 40%. They're the real deal.",
    rating: 5,
    gradient: "from-violet-500/20 to-purple-600/20",
  },
  {
    name: "Sarah Chen",
    subscribers: "320K",
    platform: "Instagram",
    review:
      "The short-form content they create is incredible. My Reels went from 10K to 500K views consistently. Worth every penny.",
    rating: 5,
    gradient: "from-pink-500/20 to-rose-600/20",
  },
  {
    name: "Marcus Johnson",
    subscribers: "1.2M",
    platform: "YouTube",
    review:
      "Having a dedicated team that understands growth strategy changed everything. I focus on creating — they handle the rest.",
    rating: 5,
    gradient: "from-blue-500/20 to-cyan-600/20",
  },
] as const;

export const PRICING_PLANS = [
  {
    name: "Starter",
    price: "$997",
    period: "/month",
    description: "Perfect for creators just starting to scale their content.",
    features: [
      "4 edited videos per month",
      "Basic thumbnail design",
      "2 short-form clips per video",
      "48-hour turnaround",
      "Email support",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Growth",
    price: "$2,497",
    period: "/month",
    description: "Our most popular plan for serious creators ready to grow.",
    features: [
      "8 edited videos per month",
      "Premium thumbnail design",
      "Unlimited short-form clips",
      "24-hour turnaround",
      "Content strategy sessions",
      "Social media management",
      "Priority support",
    ],
    highlighted: true,
    cta: "Start Growing",
  },
  {
    name: "Scale",
    price: "$4,997",
    period: "/month",
    description: "Full-service content agency for established creators.",
    features: [
      "Unlimited video editing",
      "Dedicated creative team",
      "Full content strategy",
      "Same-day turnaround",
      "Multi-platform management",
      "Analytics & reporting",
      "24/7 priority support",
    ],
    highlighted: false,
    cta: "Scale Now",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "How does the commission model work?",
    answer:
      "Creators pay nothing upfront. We take a percentage of each brand deal we secure for you. If we don't get you paid, we don't get paid. Simple as that.",
  },
  {
    question: "What creator niches do you work with?",
    answer:
      "Currently we specialize in YouTube and Instagram creators in editing/tutorial and tech/tutorial niches. We're expanding to other niches as we grow — reach out if your audience is engaged and brand-friendly.",
  },
  {
    question: "What size creators do you accept?",
    answer:
      "We work with small to mid-size creators who are ready for brand partnerships but may not have inbound deal flow yet. If you have consistent content and an engaged audience, we'd love to hear from you.",
  },
  {
    question: "How do brands find the right creators?",
    answer:
      "We match based on niche, audience demographics, engagement rates, and brand values alignment. You tell us your campaign goals, and we surface creators who are the right fit — not just the biggest names.",
  },
] as const;

export const PORTFOLIO_ITEMS = [
  {
    title: "Tech Review Thumbnail",
    category: "YouTube Thumbnail",
    gradient: "from-red-500/30 to-orange-600/30",
    aspect: "aspect-video",
  },
  {
    title: "Fitness Reel Edit",
    category: "Instagram Reels",
    gradient: "from-green-500/30 to-emerald-600/30",
    aspect: "aspect-[9/16]",
  },
  {
    title: "Podcast Highlight",
    category: "Video Editing",
    gradient: "from-blue-500/30 to-indigo-600/30",
    aspect: "aspect-video",
  },
  {
    title: "Channel Analytics",
    category: "Analytics",
    gradient: "from-purple-500/30 to-violet-600/30",
    aspect: "aspect-video",
  },
  {
    title: "Before / After Edit",
    category: "Video Editing",
    gradient: "from-amber-500/30 to-yellow-600/30",
    aspect: "aspect-video",
  },
  {
    title: "Lifestyle Thumbnail",
    category: "YouTube Thumbnail",
    gradient: "from-pink-500/30 to-rose-600/30",
    aspect: "aspect-video",
  },
] as const;

export const TRUSTED_CREATORS = [
  { name: "TechVault", initials: "TV" },
  { name: "FitFlow", initials: "FF" },
  { name: "CodeCraft", initials: "CC" },
  { name: "LifeLens", initials: "LL" },
  { name: "GameZone", initials: "GZ" },
  { name: "MindMatters", initials: "MM" },
] as const;

export const STATS = [
  { value: 500, suffix: "+", label: "Creators Served" },
  { value: 10, suffix: "M+", label: "Views Generated" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 24, suffix: "hr", label: "Avg. Turnaround" },
] as const;

export const SERVICES = [
  {
    icon: "Video",
    title: "Cinematic Video Editing",
    description: "High-retention editing, sound design, color grading, and visual storytelling tailored to your style.",
  },
  {
    icon: "Smartphone",
    title: "Short-Form Content",
    description: "Repurposing long-form content into viral TikToks, Instagram Reels, and YouTube Shorts.",
  },
  {
    icon: "Image",
    title: "Thumbnail & Packaging",
    description: "Eye-catching, high-CTR thumbnail designs and title styling to maximize impressions and clicks.",
  },
  {
    icon: "LineChart",
    title: "Channel Growth & Strategy",
    description: "Data-driven consulting, audience analysis, and content planning to scale your reach and views.",
  },
  {
    icon: "Share2",
    title: "Distribution & Socials",
    description: "Complete management of multi-platform distribution to maximize your presence across all channels.",
  },
  {
    icon: "Search",
    title: "YouTube SEO & Optimization",
    description: "Optimizing metadata, titles, descriptions, and tags to drive consistent search traffic.",
  },
] as const;

export const SHOWCASE_CREATORS = [
  {
    name: "Ghoria Fraaz",
    handle: "@ghoriafraaz",
    platform: "YouTube" as const,
    niche: "Editing Tutorials",
    subscribers: "50K+",
    description: "Premiere Pro & After Effects tutorials helping editors level up their craft.",
    gradient: "from-red-500 to-orange-500",
    avatarGradient: "from-red-400/20 to-orange-500/20",
    photo: "", // Add creator photo path e.g. "/creators/ghoria.jpg"
  },
  {
    name: "TechVault",
    handle: "@techvault",
    platform: "YouTube" as const,
    niche: "Tech Reviews",
    subscribers: "120K+",
    description: "In-depth tech reviews and comparisons that audiences trust before buying.",
    gradient: "from-blue-500 to-cyan-500",
    avatarGradient: "from-blue-400/20 to-cyan-500/20",
    photo: "",
  },
  {
    name: "CodeCraft",
    handle: "@codecraft",
    platform: "YouTube" as const,
    niche: "Programming Tutorials",
    subscribers: "85K+",
    description: "Full-stack development tutorials with real-world project builds.",
    gradient: "from-emerald-500 to-teal-500",
    avatarGradient: "from-emerald-400/20 to-teal-500/20",
    photo: "",
  },
  {
    name: "LifeLens",
    handle: "@lifelens",
    platform: "Instagram" as const,
    niche: "Lifestyle & Productivity",
    subscribers: "200K+",
    description: "Aesthetic lifestyle content and productivity tips for the modern creator.",
    gradient: "from-pink-500 to-rose-500",
    avatarGradient: "from-pink-400/20 to-rose-500/20",
    photo: "",
  },
  {
    name: "GameZone",
    handle: "@gamezone",
    platform: "YouTube" as const,
    niche: "Gaming",
    subscribers: "300K+",
    description: "Gaming reviews, walkthroughs, and entertaining commentary.",
    gradient: "from-purple-500 to-violet-500",
    avatarGradient: "from-purple-400/20 to-violet-500/20",
    photo: "",
  },
  {
    name: "MindMatters",
    handle: "@mindmatters",
    platform: "Instagram" as const,
    niche: "Education & Wellness",
    subscribers: "75K+",
    description: "Science-backed mental health and personal development content.",
    gradient: "from-amber-500 to-yellow-500",
    avatarGradient: "from-amber-400/20 to-yellow-500/20",
    photo: "",
  },
] as const;

export const PARTNER_BRANDS = [
  {
    name: "NordVPN",
    industry: "Cybersecurity",
    description: "Leading VPN provider partnering with tech creators worldwide.",
    gradient: "from-blue-600 to-indigo-600",
    logoGradient: "from-blue-500/20 to-indigo-500/20",
  },
  {
    name: "Skillshare",
    industry: "Online Education",
    description: "Creative learning platform connecting with tutorial creators.",
    gradient: "from-emerald-500 to-green-600",
    logoGradient: "from-emerald-500/20 to-green-600/20",
  },
  {
    name: "Squarespace",
    industry: "Web Hosting",
    description: "Website builder empowering creators to build their online presence.",
    gradient: "from-slate-600 to-zinc-700",
    logoGradient: "from-slate-500/20 to-zinc-600/20",
  },
  {
    name: "Epidemic Sound",
    industry: "Music & Audio",
    description: "Royalty-free music platform for content creators of all sizes.",
    gradient: "from-violet-500 to-purple-600",
    logoGradient: "from-violet-500/20 to-purple-600/20",
  },
  {
    name: "Notion",
    industry: "Productivity",
    description: "All-in-one workspace sponsor for productivity-focused creators.",
    gradient: "from-neutral-600 to-stone-700",
    logoGradient: "from-neutral-500/20 to-stone-600/20",
  },
  {
    name: "Hostinger",
    industry: "Web Hosting",
    description: "Affordable web hosting platform popular with tech tutorial creators.",
    gradient: "from-indigo-500 to-blue-600",
    logoGradient: "from-indigo-500/20 to-blue-600/20",
  },
] as const;

