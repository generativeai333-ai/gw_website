import type { Metadata } from "next";
import { Sparkles, Mail, MessageCircle, Users, Lightbulb, Compass } from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  PillBadge,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";
import { AiAssistantVisual } from "@/components/visuals/ProductVisuals";
import { AiSalesProChatVisual } from "@/components/visuals/AiSalesProChatVisual";

export const metadata: Metadata = {
  title: "AI Marketing Assistant",
  description:
    "Generate email copy, subject lines, WhatsApp templates, and audience insights faster with the GrowWhats AI Marketing Assistant.",
  alternates: { canonical: "https://growwhats.com/ai-marketing-assistant" },
};

export default function AiMarketingAssistantPage() {
  return (
    <>
      <PageHero
        badge="AI Marketing Assistant — Available Now"
        title="Your AI Assistant for"
        highlight="Everyday Marketing."
        description="Go from campaign idea to ready-to-review Email and WhatsApp drafts in seconds—with practical AI built directly into your GrowWhats workflow."
        primaryCta={{ label: "Start Free", href: "https://app.growwhats.com/signup" }}
        secondaryCta={{ label: "Explore Analytics", href: "/marketing-analytics" }}
        visual={<AiAssistantVisual />}
      />

      <Section surface="muted">
        <Container>
          <div className="max-w-2xl mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2E475D]">
              Practical AI Capabilities Built Into Your Workflow
            </h2>
            <p className="text-base text-[#516F90]">
              Designed to speed up daily campaign execution while keeping your
              team in full editorial control.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Lightbulb,
                title: "AI Campaign Ideas",
                desc: "Brainstorm seasonal, product-launch, and re-engagement campaign angles tailored to your business.",
              },
              {
                icon: Mail,
                title: "Email Copy & Subject Lines",
                desc: "Generate multiple subject line options, preview text, and structured email drafts.",
              },
              {
                icon: MessageCircle,
                title: "WhatsApp Content Generation",
                desc: "Draft concise, conversational WhatsApp templates aligned with Meta formatting guidelines.",
              },
              {
                icon: Sparkles,
                title: "Content Personalization",
                desc: "Adapt tone and messaging variations for different customer segments.",
              },
              {
                icon: Users,
                title: "Audience Recommendations",
                desc: "Identify high-intent or re-engagement segments worth targeting next.",
              },
              {
                icon: Compass,
                title: "Campaign Insights",
                desc: "Get plain-English summaries of campaign performance and suggested next tests.",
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

      {/* AI Sales Pro Animated Showcase */}
      <Section surface="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <PillBadge>AI Sales Pro</PillBadge>
                <PillBadge variant="neutral">Coming Soon — Under Development</PillBadge>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D]">
                AI Sales Pro for Inbound WhatsApp Conversations
              </h2>
              <p className="text-base text-[#516F90] leading-relaxed">
                Currently under development: AI Sales Pro is designed to handle
                inbound WhatsApp replies inside Meta&apos;s 24-hour customer
                service window—answering common product questions and sharing
                pricing summaries automatically before handing off to your team.
              </p>
            </div>
            <div className="lg:col-span-6">
              <AiSalesProChatVisual />
            </div>
          </div>
        </Container>
      </Section>

      {/* Future Roadmap Clearly Distinguished */}
      <Section surface="muted">
        <Container>
          <div className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-8 sm:p-10 space-y-4">
            <PillBadge variant="neutral">Future Product Roadmap — Planned</PillBadge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D]">
              Coming Later: The Autonomous AI Marketing Strategy Agent
            </h2>
            <p className="text-base text-[#516F90] leading-relaxed max-w-3xl">
              Our initial release focuses on the interactive AI Marketing
              Assistant for Email and WhatsApp creation. As GrowWhats expands
              into a broader digital marketing platform (including Social, SMS,
              SEO, and Ads), we plan to introduce an AI Marketing Strategy Agent
              to assist with multi-week campaign planning and cross-channel
              optimization.
            </p>
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
