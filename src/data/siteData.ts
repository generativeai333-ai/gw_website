export const APP_LOGIN_URL = "https://app.growwhats.com/login";
export const APP_SIGNUP_URL = "https://app.growwhats.com/signup";

export interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
}

export const PRODUCT_NAV: NavDropdownItem[] = [
  {
    label: "Email Marketing",
    href: "/email-marketing",
    description: "Drag-and-drop builder, templates & deliverability tools",
  },
  {
    label: "WhatsApp Marketing",
    href: "/whatsapp-marketing",
    description: "Official Meta Business Platform template campaigns",
  },
  {
    label: "Marketing Automation",
    href: "/marketing-automation",
    description: "Visual Email + WhatsApp customer journey builder",
  },
  {
    label: "AI Marketing Assistant",
    href: "/ai-marketing-assistant",
    description: "Generate subject lines, email copy & WhatsApp drafts",
  },
  {
    label: "Marketing Analytics",
    href: "/marketing-analytics",
    description: "Side-by-side Email & WhatsApp campaign insights",
  },
];

export const SOLUTIONS_NAV: NavDropdownItem[] = [
  {
    label: "Solutions Overview",
    href: "/solutions",
    description: "Explore how growing teams unify Email & WhatsApp",
  },
  {
    label: "E-commerce & D2C",
    href: "/solutions/ecommerce",
    description: "Cart recovery, order updates & repeat purchase flows",
  },
  {
    label: "Education & Coaching",
    href: "/solutions/education",
    description: "Instant inquiry follow-up & webinar attendance reminders",
  },
  {
    label: "Marketing Agencies",
    href: "/solutions/agencies",
    description: "Manage client Email & WhatsApp campaigns in one place",
  },
  {
    label: "Small Businesses",
    href: "/solutions/small-business",
    description: "Simple, AI-assisted marketing for lean teams",
  },
  {
    label: "Professional Services",
    href: "/solutions/professional-services",
    description: "Consultation reminders & client nurture sequences",
  },
];

export const RESOURCES_NAV: NavDropdownItem[] = [
  {
    label: "Resources Hub",
    href: "/resources",
    description: "Marketing guides, templates & compliance checklists",
  },
  {
    label: "Blog",
    href: "/resources/blog",
    description: "Playbooks on Email, WhatsApp & AI marketing growth",
  },
];

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  badge?: string;
  description: string;
  contacts: string;
  emails: string;
  seats: string;
  whatsapp: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Explore the GrowWhats email builder, contact lists, and AI assistant.",
    contacts: "Up to 500 contacts",
    emails: "1,500 emails / month",
    seats: "1 user seat",
    whatsapp: "WhatsApp setup readiness",
    features: [
      "Drag-and-drop email campaign builder",
      "Starter responsive email templates",
      "Unified contact list & basic tags",
      "AI Marketing Assistant starter credits",
      "SPF/DKIM domain authentication guide",
    ],
    ctaLabel: "Start Free",
    ctaHref: `${APP_SIGNUP_URL}?plan=free`,
  },
  {
    name: "Starter",
    price: "$19",
    period: "/month",
    description: "Launch official WhatsApp campaigns alongside automated emails.",
    contacts: "Up to 2,500 contacts",
    emails: "25,000 emails / month",
    seats: "2 user seats",
    whatsapp: "Official WhatsApp API (+ Meta fees)",
    features: [
      "Everything in Free, branding removed",
      "Official WhatsApp Business Platform sync",
      "Approved template broadcast campaigns",
      "Basic Email + WhatsApp automation flows",
      "AI email copy & subject line suggestions",
    ],
    ctaLabel: "Choose Starter",
    ctaHref: `${APP_SIGNUP_URL}?plan=starter`,
  },
  {
    name: "Growth",
    price: "$49",
    period: "/month",
    badge: "Most Popular",
    highlighted: true,
    description: "Full cross-channel visual automation and AI insights for scaling teams.",
    contacts: "Up to 10,000 contacts",
    emails: "100,000 emails / month",
    seats: "5 user seats",
    whatsapp: "Official WhatsApp API (+ Meta fees)",
    features: [
      "Unlimited multi-step Email + WhatsApp flows",
      "Conditional splits & smart channel fallback",
      "Advanced behavioral segmentation",
      "Email A/B subject & content testing",
      "AI audience & campaign recommendations",
      "Unified Email & WhatsApp analytics",
    ],
    ctaLabel: "Start Free Trial",
    ctaHref: `${APP_SIGNUP_URL}?plan=growth`,
  },
  {
    name: "Business",
    price: "$129",
    period: "/month",
    description: "Higher sending limits, team permissions, and guided onboarding.",
    contacts: "Up to 25,000 contacts",
    emails: "250,000 emails / month",
    seats: "10 user seats",
    whatsapp: "Official WhatsApp API (+ Meta fees)",
    features: [
      "Everything in Growth",
      "Role-based team permissions",
      "Guided onboarding & domain setup check",
      "Priority email & chat support",
      "Exportable campaign & workflow reports",
    ],
    ctaLabel: "Contact Sales",
    ctaHref: "/contact?intent=business",
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  keyword: string;
  readTime: string;
  summary: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "email-whatsapp-connected-journeys",
    title: "Email + WhatsApp Marketing: Why Connected Journeys Outperform Siloed Tools",
    category: "Cross-Channel Automation",
    keyword: "email and whatsapp marketing",
    readTime: "6 min read",
    summary: "How combining low-cost email nurturing with high-visibility WhatsApp follow-ups eliminates data silos and boosts engagement.",
  },
  {
    slug: "whatsapp-business-opt-in-compliance-guide",
    title: "The Complete Guide to WhatsApp Business Platform Opt-In Compliance",
    category: "WhatsApp Business Platform",
    keyword: "whatsapp business opt in policy",
    readTime: "7 min read",
    summary: "Everything businesses need to know about Meta's explicit opt-in rules, 24-hour service windows, and protecting sender quality ratings.",
  },
  {
    slug: "meta-per-message-whatsapp-pricing-roi",
    title: "Understanding Meta's Per-Message WhatsApp Pricing: How to Maximize ROI",
    category: "WhatsApp Business Platform",
    keyword: "whatsapp business api pricing",
    readTime: "5 min read",
    summary: "Break down Marketing, Utility, Authentication, and Service message categories so you never overspend on WhatsApp broadcasts.",
  },
  {
    slug: "spf-dkim-dmarc-smb-checklist",
    title: "SPF, DKIM, and DMARC Explained: A Simple Checklist for SMB Email Senders",
    category: "Email Marketing & Deliverability",
    keyword: "email sender authentication dmarc",
    readTime: "6 min read",
    summary: "Meet Google, Yahoo, and Microsoft bulk-sender authentication mandates and keep your newsletters out of the spam folder.",
  },
  {
    slug: "ecommerce-cart-recovery-email-whatsapp",
    title: "How E-commerce Brands Recover More Carts Using Email + WhatsApp Sequencing",
    category: "Industry Playbooks",
    keyword: "ecommerce cart recovery whatsapp email",
    readTime: "5 min read",
    summary: "A practical 3-step abandoned checkout workflow that sends email first and triggers WhatsApp only for opted-in, unopened carts.",
  },
  {
    slug: "5-automated-welcome-workflows-smb",
    title: "5 Automated Welcome Workflows Every Small Business Should Set Up First",
    category: "Cross-Channel Automation",
    keyword: "marketing automation for small businesses",
    readTime: "6 min read",
    summary: "Start automating lead follow-up, onboarding, and repeat purchases with five simple templates.",
  },
  {
    slug: "when-to-send-email-vs-whatsapp",
    title: "When to Send an Email vs. a WhatsApp Message: A Practical Decision Framework",
    category: "Cross-Channel Automation",
    keyword: "email vs whatsapp marketing",
    readTime: "4 min read",
    summary: "Choose the right channel for newsletters, urgent reminders, product launches, and support updates.",
  },
  {
    slug: "coaching-edtech-webinar-reminders-whatsapp",
    title: "How Coaching & EdTech Businesses Boost Webinar Attendance With WhatsApp Reminders",
    category: "Industry Playbooks",
    keyword: "webinar reminder whatsapp automation",
    readTime: "5 min read",
    summary: "Combine email syllabus drips with 1-hour WhatsApp join links to turn more registrations into live attendees.",
  },
  {
    slug: "ai-email-subject-lines-without-sounding-robotic",
    title: "Using AI to Write Better Email Subject Lines Without Sounding Robotic",
    category: "AI in Marketing",
    keyword: "ai email subject line generator",
    readTime: "4 min read",
    summary: "Practical prompting habits and editing checks to keep AI-assisted subject lines crisp, specific, and human.",
  },
  {
    slug: "protect-whatsapp-quality-rating-template-approvals",
    title: "How to Protect Your WhatsApp Quality Rating and Avoid Template Rejections",
    category: "WhatsApp Business Platform",
    keyword: "whatsapp template approval tips",
    readTime: "6 min read",
    summary: "Avoid common formatting mistakes, honor opt-outs immediately, and segment lists to keep your Meta Quality Rating green.",
  },
  {
    slug: "rfc-8058-one-click-unsubscribe-guide",
    title: "RFC 8058 One-Click Unsubscribe: What Every Email Marketer Needs to Know",
    category: "Email Marketing & Deliverability",
    keyword: "one click unsubscribe email",
    readTime: "4 min read",
    summary: "Why effortless unsubscribes actually protect your domain reputation and improve long-term inbox placement.",
  },
  {
    slug: "unified-contact-strategy-india-global",
    title: "Building a Unified Contact Strategy Across India and Global Markets",
    category: "Industry Playbooks",
    keyword: "omnichannel customer engagement india",
    readTime: "6 min read",
    summary: "Balance WhatsApp-first expectations in India with email-first B2B habits internationally using one contact database.",
  },
  {
    slug: "7-whatsapp-template-examples-compliant",
    title: "7 High-Converting WhatsApp Utility & Marketing Template Examples",
    category: "WhatsApp Business Platform",
    keyword: "whatsapp marketing template examples",
    readTime: "5 min read",
    summary: "Copy-ready, policy-compliant template structures for order updates, cart reminders, and event check-ins.",
  },
  {
    slug: "agencies-adding-whatsapp-automation-retainers",
    title: "How Digital Agencies Can Add WhatsApp Automation to Their Retainer Services",
    category: "Industry Playbooks",
    keyword: "agency whatsapp marketing services",
    readTime: "5 min read",
    summary: "Package Email + WhatsApp campaign management into high-retention client retainers without tool sprawl.",
  },
  {
    slug: "measuring-cross-channel-engagement-metrics",
    title: "Measuring Cross-Channel Engagement: Metrics That Matter Beyond Open Rates",
    category: "Email Marketing & Deliverability",
    keyword: "email and whatsapp campaign analytics",
    readTime: "5 min read",
    summary: "Track click-through rates, reply rates, opt-outs, and workflow completion across Email and WhatsApp.",
  },
];
