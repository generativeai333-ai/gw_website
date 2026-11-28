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
  PrimaryButton,
  SecondaryButton,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  HeroDashboardVisual,
  EmailBuilderVisual,
  WhatsAppCampaignVisual,
  AutomationWorkflowVisual,
  AiAssistantVisual,
  AnalyticsDashboardVisual,
} from "@/components/visuals/ProductVisuals";
import { AiSalesProChatVisual } from "@/components/visuals/AiSalesProChatVisual";

export const metadata: Metadata = {
  title: "GrowWhats | AI Email & WhatsApp Marketing Platform",
  description:
    "Send an email first, and automatically trigger a WhatsApp follow-up only for unopened or high-intent contacts. Protect Meta WhatsApp budgets while maximizing conversions.",
  alternates: { canonical: "https://growwhats.com" },
};

const HOME_FAQS = [
  {
    question: "What makes GrowWhats different from email-only or WhatsApp-only tools?",
    answer:
      "GrowWhats treats Email and WhatsApp as co-equal channels inside one unified contact database and visual workflow builder. You can send an email first and trigger a WhatsApp follow-up only for unopened or high-intent contacts—without paying for enterprise tiers.",
  },
  {
    question: "Does GrowWhats use the official WhatsApp Business Platform?",
    answer:
      "Yes. GrowWhats is designed exclusively for the official WhatsApp Business Platform (Meta Cloud API) using pre-approved message templates, explicit customer opt-in, and Meta's 24-hour customer service window.",
  },
  {
    question: "Are Meta WhatsApp messaging fees included?",
    answer:
      "No. Meta conversation and per-message charges are billed directly at actuals with zero markup from GrowWhats. Rates are set by Meta based on message category (Marketing, Utility, Authentication, or Service) and recipient country, while inbound user replies and 1,000 monthly Service messages remain free under Meta's policy.",
  },
  {
    question: "Can I start for free?",
    answer:
      "Yes. You can start on our proposed Free tier to explore the email builder, unified contact management, and AI Marketing Assistant with no credit card required.",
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

      {/* 1. Hero Section — Tightened for Above-the-Fold Dashboard Visibility */}
      <Section
        surface="white"
        className="pt-8 pb-12 sm:pt-10 sm:pb-14 border-b border-[#EAF0F4]"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <PillBadge>
                <Sparkles className="w-3.5 h-3.5 text-[#FF7A59]" />
                AI-Powered Email &amp; WhatsApp Marketing
              </PillBadge>
              <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold leading-[1.08] text-[#2E475D]">
                Turn Every Conversation{" "}
                <span className="text-[#FF7A59]">Into Growth.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#516F90] leading-relaxed max-w-xl">
                Send an email first, and automatically trigger a WhatsApp
                follow-up only for unopened or high-intent contacts—protecting
                your Meta WhatsApp budget while maximizing conversions.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <PrimaryButton href="/start-free">
                  Start Free
                  <ArrowRight className="w-4 h-4" />
                </PrimaryButton>
                <SecondaryButton href="#platform-overview">
                  Explore the Platform
                </SecondaryButton>
              </div>
              <p className="text-xs sm:text-sm text-[#516F90] flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00BDA5]" />
                  No credit card required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00BDA5]" />
                  Official WhatsApp Cloud API ready
                </span>
              </p>
            </div>
            <div className="lg:col-span-6">
              <HeroDashboardVisual />
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Compact Trust & Outcomes Strip */}
      <Section surface="muted" className="py-8 sm:py-10 border-b border-[#EAF0F4]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                metric: "Up to 98%",
                label: "WhatsApp open rates on high-intent follow-ups",
              },
              {
                metric: "1 Unified Contact List",
                label: "No CSV syncing across separate email & chat tools",
              },
              {
                metric: "Zero Enterprise Paywalls",
                label: "Official WhatsApp Cloud API access from day one",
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
              Email excels at rich storytelling and low-cost nurturing. WhatsApp
              excels at urgent, high-intent conversions. With GrowWhats, send an
              email first—and automatically trigger a WhatsApp follow-up only for
              unopened or high-intent contacts, protecting your Meta WhatsApp
              messaging budget.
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
                Write Better Campaigns Faster With Your AI Assistant
              </h2>
              <p className="text-base text-[#516F90] leading-relaxed">
                Overcome blank-page syndrome. Generate email subject lines, body
                copy, and policy-aware WhatsApp templates tailored to your
                campaign goal—plus get audience segmentation ideas and clear
                performance summaries.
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
              <PillBadge>
                <MessageCircle className="w-3.5 h-3.5 text-[#FF7A59]" />
                AI Sales Pro on WhatsApp
              </PillBadge>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
                Answer Inquiries &amp; Share Offers Automatically on WhatsApp
              </h2>
              <p className="text-base text-[#516F90] leading-relaxed">
                When a lead replies to your campaign or clicks from an ad, AI
                Sales Pro engages them inside Meta&apos;s 24-hour customer
                service window—answering common questions, sharing plan or
                product summaries, and handing off qualified leads to your team.
              </p>
              <ul className="space-y-2.5 text-sm text-[#2E475D]">
                {[
                  "Responds inside the 24-hour WhatsApp service window",
                  "Shares approved product, pricing & brochure cards",
                  "Syncs lead context directly to your GrowWhats contact profile",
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
                Built for High-Growth Teams Across Industries
              </h2>
              <p className="text-base text-[#516F90]">
                Tailored Email and WhatsApp playbooks for Indian and global
                B2B, D2C, and service teams.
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
                title: "E-commerce & D2C",
                desc: "Recover abandoned carts, confirm COD/prepaid orders, and drive repeat purchases.",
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
                  className="group rounded-2xl border border-[#EAF0F4] bg-white p-6 hover:border-[#FF7A59]/50 hover:shadow-xs transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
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
                title: "Import Contacts or Sync Your Store/CRM",
                desc: "Bring in opted-in contacts or sync live leads and orders from Shopify, WooCommerce, Zoho CRM, Razorpay, or LeadSquared.",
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
                Connects With the Tools You Already Use
              </h2>
              <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
                Sync contacts, storefront events, and payment triggers cleanly
                via REST APIs, webhooks, and native connectors—so your Email
                and WhatsApp lists stay accurate in real time.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Shopify",
                  "WooCommerce",
                  "Zoho CRM",
                  "Razorpay",
                  "LeadSquared",
                  "REST API & Webhooks",
                ].map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full bg-white border border-[#EAF0F4] text-xs font-semibold text-[#2E475D]"
                  >
                    {tool}
                  </span>
                ))}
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
