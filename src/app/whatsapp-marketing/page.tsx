import type { Metadata } from "next";
import {
  MessageCircle,
  CheckCircle2,
  CalendarClock,
  Filter,
  Sparkles,
  BarChart3,
  ShieldAlert,
  GitBranch,
} from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { WhatsAppCampaignVisual } from "@/components/visuals/ProductVisuals";

export const metadata: Metadata = {
  title: "WhatsApp Marketing Software",
  description:
    "Run official WhatsApp Business Platform campaigns, schedule approved templates, manage opt-in consent, and track engagement with GrowWhats.",
  alternates: { canonical: "https://growwhats.com/whatsapp-marketing" },
};

const WA_FAQS = [
  {
    question: "Does GrowWhats support unofficial bulk WhatsApp sending?",
    answer:
      "No. GrowWhats operates strictly on the official WhatsApp Business Platform (Meta Cloud API). Unofficial bulk tools violate Meta policies and risk permanent number bans.",
  },
  {
    question: "How does Meta's WhatsApp pricing work?",
    answer:
      "Meta bills per delivered message based on the message category (Marketing, Utility, Authentication, or Service) and the recipient's country code. Inbound user messages are free, and Meta provides 1,000 free Service messages per month per business phone number.",
  },
  {
    question: "What is the 24-hour customer service window?",
    answer:
      "When a customer messages your business, a 24-hour customer service window opens during which you can send free-form replies. Outside that window, business-initiated messages must use a Meta-approved template.",
  },
];

export default function WhatsAppMarketingPage() {
  return (
    <>
      <PageHero
        badge="Official WhatsApp Business Platform"
        title="Reach Customers Where"
        highlight="They Read First."
        description="Launch policy-compliant WhatsApp template campaigns, segment opted-in audiences, schedule broadcasts, and connect WhatsApp directly with your Email workflows."
        primaryCta={{ label: "Start Free", href: "https://app.growwhats.com/signup" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
        visual={<WhatsAppCampaignVisual />}
      />

      <Section surface="muted">
        <Container>
          <div className="max-w-2xl mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
              Structured for High Engagement &amp; Meta Compliance
            </h2>
            <p className="text-base text-[#516F90]">
              Every WhatsApp capability in GrowWhats is built around official
              WhatsApp Business Platform rules to protect your brand and Quality
              Rating.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: MessageCircle,
                title: "Approved Template Campaigns",
                desc: "Create Marketing, Utility, and Authentication templates with rich media and quick-reply buttons for Meta approval.",
              },
              {
                icon: Filter,
                title: "Precision Audience Segmentation",
                desc: "Send WhatsApp messages only to opted-in, high-intent segments so every per-message fee counts.",
              },
              {
                icon: CalendarClock,
                title: "Campaign Scheduling",
                desc: "Schedule broadcasts for the right local time window rather than blasting lists at odd hours.",
              },
              {
                icon: GitBranch,
                title: "Connected Automation",
                desc: "Trigger relevant WhatsApp follow-ups using configurable customer engagement signals, journey status, and automation rules.",
              },
              {
                icon: Sparkles,
                title: "AI Message Creation",
                desc: "Draft concise, conversational WhatsApp copy tailored to Meta template guidelines.",
              },
              {
                icon: BarChart3,
                title: "Delivery & Read Analytics",
                desc: "Monitor sent, delivered, read, button-click, and opt-out metrics per campaign.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#EAF0F4] bg-white p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2E475D]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#516F90] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section surface="white">
        <Container>
          <div className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF7A59]">
                <ShieldAlert className="w-4 h-4" /> Policy &amp; Opt-In Guardrails
              </div>
              <h2 className="text-2xl font-extrabold text-[#2E475D]">
                Responsible Messaging Protects Your Quality Rating
              </h2>
              <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
                GrowWhats requires explicit user opt-in before sending
                business-initiated Marketing or Utility templates, honors
                opt-out requests automatically, and never advertises prohibited
                unofficial bulk messaging or guaranteed delivery.
              </p>
            </div>
            <div className="lg:col-span-4 space-y-2.5 text-sm text-[#2E475D]">
              {[
                "Explicit opt-in tracking per contact",
                "Automated STOP / opt-out handling",
                "24-hour service window awareness",
                "Transparent Meta per-message billing",
              ].map((line) => (
                <div key={line} className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#00BDA5] shrink-0" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="muted">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D] text-center mb-8">
              WhatsApp Marketing FAQ
            </h2>
            <FaqAccordion items={WA_FAQS} />
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
