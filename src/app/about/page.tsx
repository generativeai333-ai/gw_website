import type { Metadata } from "next";
import { Compass, Sparkles, ShieldCheck, Layers } from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";

export const metadata: Metadata = {
  title: "About GrowWhats",
  description:
    "Learn why we are building GrowWhats to unify Email, WhatsApp, and AI-powered marketing for growing businesses.",
  alternates: { canonical: "https://growwhats.com/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About GrowWhats"
        title="Helping Growing Businesses"
        highlight="Connect Smarter."
        description="We are building an approachable, AI-powered marketing platform where Email and WhatsApp work together seamlessly—without enterprise complexity."
        primaryCta={{ label: "Start Free", href: "https://app.growwhats.com/signup" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />

      <Section surface="muted">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-[#EAF0F4] bg-white p-8 space-y-4">
              <h2 className="text-2xl font-extrabold text-[#2E475D]">
                Why We Are Building GrowWhats
              </h2>
              <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
                Growing businesses rely on Email for rich storytelling and
                WhatsApp for fast, personal conversations—yet existing software
                forces teams to stitch together disconnected tools or pay steep
                enterprise prices.
              </p>
              <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
                GrowWhats starts with a focused, rock-solid foundation: Email
                Marketing, official WhatsApp Business Platform campaigns,
                visual cross-channel automation, an AI Marketing Assistant, and
                clear campaign analytics.
              </p>
            </div>

            <div className="rounded-2xl border border-[#EAF0F4] bg-white p-8 space-y-4">
              <h2 className="text-2xl font-extrabold text-[#2E475D]">
                Our Long-Term Vision
              </h2>
              <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
                As our customers grow, GrowWhats is architected to evolve into a
                broader AI-powered digital marketing and growth platform—with
                future roadmap capabilities including an AI Marketing Strategy
                Agent, Social Media, SMS, SEO, and Advertising Campaign
                Management.
              </p>
              <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
                Today, we keep our commercial focus honest and sharp: helping
                businesses turn every Email and WhatsApp conversation into
                measurable growth.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Layers,
                title: "Unified by Design",
                desc: "Email and WhatsApp share one contact timeline, one segment engine, and one workflow canvas.",
              },
              {
                icon: Sparkles,
                title: "Practical AI",
                desc: "AI that helps lean teams draft, personalize, and analyze campaigns without complexity.",
              },
              {
                icon: ShieldCheck,
                title: "Compliance-First",
                desc: "Built around explicit opt-in consent, one-click email unsubscribes, and official Meta guidelines.",
              },
              {
                icon: Compass,
                title: "Built for Growth",
                desc: "Transparent SMB pricing that lets growing businesses scale across India and global markets.",
              },
            ].map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2E475D]">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#516F90] leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
