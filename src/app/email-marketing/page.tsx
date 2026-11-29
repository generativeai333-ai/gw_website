import type { Metadata } from "next";
import {
  Mail,
  LayoutTemplate,
  Users,
  Filter,
  Sparkles,
  GitBranch,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { EmailBuilderVisual } from "@/components/visuals/ProductVisuals";

export const metadata: Metadata = {
  title: "Email Marketing Software",
  description:
    "Design responsive emails, segment contacts, write copy with AI, and automate follow-ups with GrowWhats Email Marketing.",
  alternates: { canonical: "https://growwhats.com/email-marketing" },
};

const EMAIL_FAQS = [
  {
    question: "Do I need HTML coding skills to build emails in GrowWhats?",
    answer:
      "No. The drag-and-drop campaign builder lets you assemble responsive newsletters, product announcements, and onboarding emails with modular blocks.",
  },
  {
    question: "How does GrowWhats support email deliverability?",
    answer:
      "GrowWhats provides guided setup for SPF, DKIM, and DMARC domain authentication and automatically includes RFC 8058 one-click unsubscribe headers to align with Gmail, Yahoo, and Microsoft sender standards.",
  },
  {
    question: "Can I connect email engagement to WhatsApp follow-ups?",
    answer:
      "Yes. Because Email and WhatsApp share one customer profile, you can trigger relevant WhatsApp follow-ups using configurable customer engagement signals and automation rules—such as email link clicks, customer replies, campaign engagement, journey status, and opt-in consent.",
  },
];

export default function EmailMarketingPage() {
  return (
    <>
      <PageHero
        badge="Email Marketing"
        title="Email Marketing Built to"
        highlight="Convert and Retain."
        description="Design responsive email campaigns, organize contacts with smart segmentation, write copy faster with AI, and connect inbox engagement directly to WhatsApp automation."
        primaryCta={{ label: "Start Free", href: "https://app.growwhats.com/signup" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
        visual={<EmailBuilderVisual />}
      />

      <Section surface="muted">
        <Container>
          <div className="max-w-2xl mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
              Everything You Need to Run High-Performing Email Campaigns
            </h2>
            <p className="text-base text-[#516F90]">
              Built for clarity, speed, and modern inbox compliance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: LayoutTemplate,
                title: "Drag-and-Drop Builder",
                desc: "Build mobile-ready emails with modular text, image, button, and product blocks.",
              },
              {
                icon: Mail,
                title: "Responsive Templates",
                desc: "Start with clean layouts for newsletters, product launches, and welcome series.",
              },
              {
                icon: Users,
                title: "Contact Management",
                desc: "Maintain one unified contact record with tags, custom fields, and channel opt-ins.",
              },
              {
                icon: Filter,
                title: "Dynamic Segmentation",
                desc: "Target subscribers by engagement history, tags, or WhatsApp activity.",
              },
              {
                icon: Sparkles,
                title: "AI Email Writing",
                desc: "Generate subject lines, preview text, and campaign drafts in seconds.",
              },
              {
                icon: GitBranch,
                title: "Email Automation",
                desc: "Trigger welcome sequences, educational drips, and win-back follow-ups.",
              },
              {
                icon: ShieldCheck,
                title: "Sender Authentication",
                desc: "Guided SPF, DKIM, DMARC alignment and automatic one-click unsubscribe headers.",
              },
              {
                icon: BarChart3,
                title: "Campaign Analytics",
                desc: "Track delivery, opens, link clicks, bounces, and unsubscribes in one view.",
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-[#EAF0F4] bg-white p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#2E475D]">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#516F90] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section surface="white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D] text-center mb-8">
              Email Marketing FAQ
            </h2>
            <FaqAccordion items={EMAIL_FAQS} />
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
