import type { Metadata } from "next";
import { GitBranch, Zap, Clock, Split, Send, CheckCircle2 } from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { AutomationWorkflowVisual } from "@/components/visuals/ProductVisuals";

export const metadata: Metadata = {
  title: "Email & WhatsApp Marketing Automation",
  description:
    "Build visual customer journeys combining Email and WhatsApp triggers, conditions, and actions in GrowWhats.",
  alternates: { canonical: "https://growwhats.com/marketing-automation" },
};

const AUTO_FAQS = [
  {
    question: "Can one workflow send both Emails and WhatsApp messages?",
    answer:
      "Yes. GrowWhats is designed so a single visual workflow can trigger an email, wait, check engagement or opt-in conditions, and send a WhatsApp template follow-up.",
  },
  {
    question: "What happens if a contact has not opted into WhatsApp?",
    answer:
      "Conditional branches check channel opt-in status automatically, keeping your WhatsApp sends strictly compliant while continuing email follow-ups.",
  },
];

export default function MarketingAutomationPage() {
  return (
    <>
      <PageHero
        badge="Visual Workflow Builder"
        title="Automate Every Step Across"
        highlight="Email and WhatsApp."
        description="Design customer journeys with triggers, conditional splits, wait timers, and cross-channel actions—so every lead and customer gets the right message at the right moment."
        primaryCta={{ label: "Start Free", href: "https://app.growwhats.com/signup" }}
        secondaryCta={{ label: "Explore Pricing", href: "/pricing" }}
        visual={<AutomationWorkflowVisual />}
      />

      <Section surface="muted">
        <Container>
          <div className="max-w-2xl mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
              Core Workflow Building Blocks
            </h2>
            <p className="text-base text-[#516F90]">
              Combine simple building blocks into reliable, repeatable growth
              journeys.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: "Triggers",
                desc: "Start flows on form submission, new tag, checkout abandonment, or link click.",
              },
              {
                icon: Split,
                title: "Conditions",
                desc: "Branch paths by email link clicks, customer replies, campaign engagement, journey status, WhatsApp opt-in, or configured business rules.",
              },
              {
                icon: Clock,
                title: "Wait & Timing",
                desc: "Add delays (e.g., 1 hour or 24 hours) so follow-ups feel natural, not pushy.",
              },
              {
                icon: Send,
                title: "Channel Actions",
                desc: "Send personalized emails, approved WhatsApp templates, or update contact fields.",
              },
            ].map((block) => {
              const Icon = block.icon;
              return (
                <div
                  key={block.title}
                  className="rounded-2xl border border-[#EAF0F4] bg-white p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2E475D]">
                    {block.title}
                  </h3>
                  <p className="text-sm text-[#516F90] leading-relaxed">
                    {block.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section surface="white">
        <Container>
          <div className="max-w-2xl mb-10 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D]">
              Ready-to-Use Automation Templates
            </h2>
            <p className="text-base text-[#516F90]">
              Launch proven Email + WhatsApp journeys in minutes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Welcome & Onboarding Series",
                steps: [
                  "Trigger: New subscriber joins",
                  "Email: Welcome guide & offer",
                  "Wait 48h -> WhatsApp check-in (if opted-in)",
                ],
              },
              {
                title: "Abandoned Cart Recovery",
                steps: [
                  "Trigger: Checkout abandoned",
                  "Wait 1h -> Email cart reminder",
                  "Wait 12h -> Conditional WhatsApp reminder",
                ],
              },
              {
                title: "Webinar / Class Reminder",
                steps: [
                  "Trigger: Event registration",
                  "Email: Calendar invite & 24h reminder",
                  "1h before -> WhatsApp join link",
                ],
              },
            ].map((tpl) => (
              <div
                key={tpl.title}
                className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-6 space-y-4"
              >
                <div className="flex items-center gap-2 text-[#2E475D] font-bold text-lg">
                  <GitBranch className="w-5 h-5 text-[#FF7A59]" />
                  {tpl.title}
                </div>
                <ul className="space-y-2.5 text-sm text-[#516F90]">
                  {tpl.steps.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#00BDA5] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="muted">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D] text-center mb-8">
              Automation FAQ
            </h2>
            <FaqAccordion items={AUTO_FAQS} />
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
