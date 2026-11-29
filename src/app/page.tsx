import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  GitBranch,
  Sparkles,
  BarChart3,
  ShieldCheck,
  Layers,
  AlertCircle,
  ShoppingBag,
  GraduationCap,
  Briefcase,
  Store,
  Webhook,
} from "lucide-react";
import {
  Container,
  Section,
  PillBadge,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { GrowWhatsCrowdHero } from "@/components/ui/growwhats-crowd-hero";
import {
  EmailBuilderVisual,
  WhatsAppCampaignVisual,
  AutomationWorkflowVisual,
  AiAssistantVisual,
  AnalyticsDashboardVisual,
} from "@/components/visuals/ProductVisuals";
import { AiSalesProChatVisual } from "@/components/visuals/AiSalesProChatVisual";

export const metadata: Metadata = {
  title: "GrowWhats | AI-Powered Email & WhatsApp Marketing Platform",
  description:
    "AI-Powered Email & WhatsApp Marketing Platform. Coordinate Email and WhatsApp campaigns from one customer profile with configurable automation rules and AI assistance.",
  alternates: { canonical: "https://growwhats.com" },
};

const HOME_FAQS = [
  {
    question: "What makes GrowWhats different?",
    answer:
      "GrowWhats brings Email Marketing Software, WhatsApp Marketing Software, visual automation, and an AI Marketing Assistant into one unified workspace—so lean teams do not have to manage disconnected contact lists or stitch together separate tools.",
  },
  {
    question: "How do Email and WhatsApp work together?",
    answer:
      "Email and WhatsApp share a single customer profile and automation canvas. You can run regular campaigns and nurturing over Email, and trigger relevant WhatsApp follow-ups using configurable customer engagement signals—such as email link clicks, customer replies, campaign engagement, journey status, or custom business rules.",
  },
  {
    question: "Does GrowWhats use the official WhatsApp Business Platform?",
    answer:
      "Yes. GrowWhats is built exclusively for the official WhatsApp Business Platform (Meta Cloud API) using Meta-approved message templates, explicit customer opt-in consent, and Meta's 24-hour customer service window.",
  },
  {
    question: "How are Meta messaging fees charged?",
    answer:
      "Meta WhatsApp messaging charges are separate from GrowWhats subscription plans. Meta bills per delivered message based on message category (Marketing, Utility, Authentication, or Service) and recipient country, while inbound user replies and 1,000 monthly Service messages are covered under Meta's standard policy.",
  },
  {
    question: "Can I start for free?",
    answer:
      "Yes. You can create an account on our indicative Free tier at app.growwhats.com/signup to explore the email builder, unified contact management, and starter AI Marketing Assistant tools with no credit card required.",
  },
  {
    question: "What AI capabilities are currently available?",
    answer:
      "The AI Marketing Assistant is available for generating campaign ideas, email subject lines and body copy, WhatsApp message drafts, content personalization, audience suggestions, and campaign performance summaries. AI Sales Pro is currently under development (Coming Soon), and the autonomous AI Marketing Strategy Agent is on our future roadmap.",
  },
  {
    question: "Which integrations are available?",
    answer:
      "GrowWhats supports REST APIs and webhooks for syncing contacts, storefront events, and payment or CRM triggers. Native one-click connectors for Shopify, WooCommerce, Zoho CRM, Razorpay, and LeadSquared are on our planned integration roadmap.",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "GrowWhats",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://growwhats.com",
    description:
      "AI-powered Email and WhatsApp Marketing Platform for creating campaigns, automating customer journeys, and analyzing performance.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Interactive Email & WhatsApp Crowd Journey Hero */}
      <GrowWhatsCrowdHero />

      {/* 2. Compact Trust & Outcomes Strip */}
      <Section surface="muted" className="py-8 sm:py-10 border-b border-[#EAF0F4]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                metric: "2 Connected Channels",
                label: "Coordinate Email and WhatsApp campaigns from one customer profile.",
              },
              {
                metric: "1 Unified Contact List",
                label: "No CSV syncing across separate email & chat tools.",
              },
              {
                metric: "Transparent Pricing",
                label: "Choose a plan that fits your marketing needs, with Meta WhatsApp usage charges shown separately.",
              },
            ].map((item) => (
              <div
                key={item.metric}
                className="rounded-xl border border-[#EAF0F4] bg-white px-5 py-4 flex items-center gap-4 shadow-2xs"
              >
                <div className="w-2 h-10 rounded-full bg-[#FF7A59] shrink-0" />
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-[#2E475D]">
                    {item.metric}
                  </div>
                  <div className="text-xs sm:text-sm text-[#516F90]">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. Customer Pain Points (Localized for Indian B2B & D2C) */}
      <Section id="platform-overview" surface="white">
        <Container>
          <div className="max-w-2xl mb-10 space-y-3">
            <PillBadge variant="neutral">Why Teams Switch</PillBadge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D]">
              Why Disconnected Marketing Tools Slow You Down
            </h2>
            <p className="text-base text-[#516F90]">
              When Email and WhatsApp live in separate software, lean teams lose
              hours syncing lists and overspend on unnecessary broadcasts.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Siloed Contact Lists",
                desc: "Exporting CSVs between your email tool and WhatsApp BSP creates stale lists, duplicate work, and missed follow-ups.",
              },
              {
                title: "Broken Customer Journeys",
                desc: "Customers receive 'Complete your order' emails hours after they already confirmed their COD or prepaid order on WhatsApp.",
              },
              {
                title: "Double Subscriptions & Paywalls",
                desc: "Paying for two separate tools—or upgrading to ₹40,000–₹65,000+/month enterprise tiers just to unlock WhatsApp—hurts SMB and D2C margins.",
              },
            ].map((pain) => (
              <div
                key={pain.title}
                className="rounded-2xl border border-[#EAF0F4] bg-white p-6 space-y-3 hover:border-[#FF7A59]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#2E475D]">
                  {pain.title}
                </h3>
                <p className="text-sm text-[#516F90] leading-relaxed">
                  {pain.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Cost-Saving Differentiator Callout */}
      <Section surface="tint" className="py-12 sm:py-16">
        <Container>
          <div className="max-w-4xl mx-auto rounded-2xl bg-white border border-[#EAF0F4] p-7 sm:p-10 text-center space-y-4 shadow-2xs">
            <PillBadge>
              <Layers className="w-3.5 h-3.5 text-[#FF7A59]" />
              Smart Cross-Channel Economics
            </PillBadge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D]">
              Reserve Paid WhatsApp Messages for High-Intent Moments
            </h2>
            <p className="text-base text-[#516F90] leading-relaxed max-w-2xl mx-auto">
              Email is ideal for regular campaigns, product announcements, and
              customer nurturing. WhatsApp is built for relevant, timely
              customer interactions. GrowWhats connects both channels through
              shared customer profiles and automation—letting you configure when
              a WhatsApp follow-up should be sent using engagement signals and
              business rules so you avoid unnecessary broadcasts and manage
              messaging expenditure.
            </p>
          </div>
        </Container>
      </Section>

      {/* 5. Email Marketing Introduction */}
      <Section surface="muted">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <PillBadge>
                <Mail className="w-3.5 h-3.5 text-[#FF7A59]" />
                Email Marketing
              </PillBadge>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
                Email Marketing That Lands in the Inbox and Drives Action
              </h2>
              <p className="text-base text-[#516F90] leading-relaxed">
                Design responsive newsletters, product launches, and onboarding
                sequences with an intuitive drag-and-drop builder. Segment
                contacts dynamically, personalize every send, and follow modern
                SPF, DKIM, DMARC, and one-click unsubscribe standards.
              </p>
              <Link
                href="/email-marketing"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF7A59] hover:text-[#E86647]"
              >
                Explore Email Marketing <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <EmailBuilderVisual />
            </div>
          </div>
        </Container>
      </Section>

      {/* 6. WhatsApp Marketing Introduction */}
      <Section surface="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <WhatsAppCampaignVisual />
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <PillBadge>
                <MessageCircle className="w-3.5 h-3.5 text-[#FF7A59]" />
                WhatsApp Marketing
              </PillBadge>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
                WhatsApp Marketing Built on the Official Business Platform
              </h2>
              <p className="text-base text-[#516F90] leading-relaxed">
                Reach opted-in customers where they read first. Schedule
                pre-approved Marketing and Utility templates, manage explicit
                opt-in consent, and respect Meta&apos;s 24-hour customer service
                window without risking your sender quality rating.
              </p>
              <Link
                href="/whatsapp-marketing"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF7A59] hover:text-[#E86647]"
              >
                Explore WhatsApp Marketing <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* 7. Marketing Automation (Single Canonical Visual Workflow) */}
      <Section surface="muted">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <PillBadge>
                <GitBranch className="w-3.5 h-3.5 text-[#FF7A59]" />
                Marketing Automation
              </PillBadge>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
                Visual Automation Without the Enterprise Price Tag
              </h2>
              <p className="text-base text-[#516F90] leading-relaxed">
                Map out complete customer journeys with triggers, conditional
                splits, wait timers, and cross-channel actions. Automate welcome
                series, cart recovery, webinar reminders, and post-purchase
                check-ins in minutes.
              </p>
              <Link
                href="/marketing-automation"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF7A59] hover:text-[#E86647]"
              >
                Explore Marketing Automation <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <AutomationWorkflowVisual />
            </div>
          </div>
        </Container>
      </Section>

      {/* 8. AI Marketing Assistant */}
      <Section surface="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <AiAssistantVisual />
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <PillBadge>
                <Sparkles className="w-3.5 h-3.5 text-[#FF7A59]" />
                AI Marketing Assistant
              </PillBadge>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
                Your AI Assistant for Everyday Marketing
              </h2>
              <p className="text-base text-[#516F90] leading-relaxed">
                Move from blank page to ready-to-review campaigns faster.
                Generate campaign ideas, email subject lines and copy, WhatsApp
                message drafts, content personalization, audience suggestions,
                and campaign performance summaries—while keeping your team in
                full control.
              </p>
              <Link
                href="/ai-marketing-assistant"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF7A59] hover:text-[#E86647]"
              >
                Explore AI Assistant <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* 9. AI Sales Pro on WhatsApp (Animated Chat Preview) */}
      <Section surface="muted">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <PillBadge>
                  <MessageCircle className="w-3.5 h-3.5 text-[#FF7A59]" />
                  AI Sales Pro on WhatsApp
                </PillBadge>
                <PillBadge variant="neutral">Coming Soon — Under Development</PillBadge>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
                Automated Inbound Inquiry Handling on WhatsApp
              </h2>
              <p className="text-base text-[#516F90] leading-relaxed">
                Currently in development: AI Sales Pro is designed to engage
                leads inside Meta&apos;s 24-hour customer service window when
                they reply to a campaign—answering common product questions,
                sharing offer summaries, and handing off qualified conversations
                to your team.
              </p>
              <ul className="space-y-2.5 text-sm text-[#2E475D]">
                {[
                  "Planned for Meta's 24-hour WhatsApp service window",
                  "Designed to share approved product & pricing summaries",
                  "Will sync lead context directly to your GrowWhats profile",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#00BDA5] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/ai-marketing-assistant"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF7A59] hover:text-[#E86647]"
              >
                Explore AI Capabilities <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <AiSalesProChatVisual />
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. Marketing Analytics */}
      <Section surface="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <PillBadge>
                <BarChart3 className="w-3.5 h-3.5 text-[#FF7A59]" />
                Marketing Analytics
              </PillBadge>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
                Measure What Matters Across Both Channels
              </h2>
              <p className="text-base text-[#516F90] leading-relaxed">
                Compare Email and WhatsApp campaign performance side-by-side.
                Track delivery, opens, clicks, opt-outs, and automation step
                completion in one clean reporting view.
              </p>
              <Link
                href="/marketing-analytics"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF7A59] hover:text-[#E86647]"
              >
                Explore Marketing Analytics <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <AnalyticsDashboardVisual />
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. Industry Solutions */}
      <Section surface="white">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
                Built for E-commerce, D2C &amp; Growth-Focused Teams
              </h2>
              <p className="text-base text-[#516F90]">
                Designed primarily for E-commerce and D2C brands—with adaptable
                Email and WhatsApp playbooks for education, agencies, small
                businesses, and professional services.
              </p>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF7A59] hover:text-[#E86647]"
            >
              View All Solutions <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShoppingBag,
                badge: "Primary Focus",
                title: "E-commerce & D2C",
                desc: "Run abandoned cart follow-ups, product launches, order updates, repeat purchase campaigns, and customer re-engagement.",
                href: "/solutions/ecommerce",
              },
              {
                icon: GraduationCap,
                title: "Education & Coaching",
                desc: "Reply to inquiries on WhatsApp and nurture enrollments via email.",
                href: "/solutions/education",
              },
              {
                icon: Briefcase,
                title: "Marketing Agencies",
                desc: "Manage client Email and WhatsApp campaigns with unified reporting.",
                href: "/solutions/agencies",
              },
              {
                icon: Store,
                title: "Small Businesses",
                desc: "Run consistent, AI-assisted campaigns with a lean team.",
                href: "/solutions/small-business",
              },
            ].map((sol) => {
              const Icon = sol.icon;
              return (
                <Link
                  key={sol.title}
                  href={sol.href}
                  className={`group rounded-2xl border bg-white p-6 hover:border-[#FF7A59]/50 hover:shadow-xs transition-all flex flex-col justify-between space-y-4 ${
                    sol.badge ? "border-[#FF7A59]/40" : "border-[#EAF0F4]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      {sol.badge && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FCECE7] text-[#FF7A59]">
                          {sol.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-[#2E475D] group-hover:text-[#FF7A59] transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-sm text-[#516F90] leading-relaxed">
                      {sol.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2E475D] group-hover:text-[#FF7A59]">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 11. Crisp 3-Step Onboarding Section */}
      <Section surface="muted">
        <Container>
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-10">
            <PillBadge variant="neutral">Fast Setup</PillBadge>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
              Go Live in Three Simple Steps
            </h2>
            <p className="text-base text-[#516F90]">
              No months-long implementation or engineering backlog required.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Connect Domain & WhatsApp Cloud API",
                desc: "Authenticate your sending email domain (SPF/DKIM) and link your official Meta WhatsApp Business number.",
              },
              {
                step: "02",
                title: "Import Contacts or Connect via API & Webhooks",
                desc: "Upload opted-in contacts via CSV or sync storefront, payment, and CRM events cleanly through REST APIs and webhooks.",
              },
              {
                step: "03",
                title: "Launch Your First AI-Drafted Campaign",
                desc: "Use the AI Marketing Assistant to draft your email and matching WhatsApp follow-up, then launch in one click.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#EAF0F4] bg-white p-6 space-y-3"
              >
                <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#FCECE7] text-[#FF7A59] tracking-wider">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#2E475D]">{item.title}</h3>
                <p className="text-sm text-[#516F90] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 12. Integrations (Indian + Global Stack) & Trust */}
      <Section surface="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-8 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                <Webhook className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2E475D]">
                API &amp; Webhook Connectivity, Plus Planned Native Connectors
              </h2>
              <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
                Connect your storefront, payment, or CRM events today using
                REST APIs and webhooks so Email and WhatsApp lists stay in sync.
                Dedicated native connectors are on our planned roadmap.
              </p>
              <div className="space-y-2.5 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00BDA5]">
                    Available:
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#EAF0F4] text-xs font-semibold text-[#2E475D]">
                    REST API &amp; Webhooks
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#516F90]">
                    Planned Native:
                  </span>
                  {[
                    "Shopify",
                    "WooCommerce",
                    "Zoho CRM",
                    "Razorpay",
                    "LeadSquared",
                  ].map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-full bg-white border border-[#EAF0F4] text-xs font-medium text-[#516F90]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-8 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2E475D]">
                Consent-First Delivery &amp; Data Protection
              </h2>
              <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
                Designed around explicit channel-level opt-in tracking, RFC 8058
                one-click email unsubscribe headers, sender domain
                authentication guidance (SPF, DKIM, DMARC), and official Meta
                WhatsApp Business Platform compliance.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 13. FAQ */}
      <Section surface="muted">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center space-y-3 mb-10">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
                Frequently Asked Questions
              </h2>
              <p className="text-base text-[#516F90]">
                Clear answers about GrowWhats, Meta WhatsApp Cloud API billing,
                and getting started.
              </p>
            </div>
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </Container>
      </Section>

      {/* 14. Final CTA */}
      <CtaBanner />
    </>
  );
}
