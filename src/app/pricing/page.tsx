import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Info, ArrowRight } from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PRICING_TIERS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Simple, transparent pricing for Email Marketing, official WhatsApp Business Platform campaigns, and AI automation. Start free with GrowWhats.",
  alternates: { canonical: "https://growwhats.com/pricing" },
};

const PRICING_FAQS = [
  {
    question: "Are WhatsApp messaging fees included in GrowWhats plans?",
    answer:
      "No. Meta charges per delivered WhatsApp message based on message category (Marketing, Utility, Authentication, or Service) and recipient country. GrowWhats passes these official Meta rates transparently without promising 'unlimited free WhatsApp messages.'",
  },
  {
    question: "Can I start on the Free plan without a credit card?",
    answer:
      "Yes. Our proposed Free plan lets you explore the email campaign builder, contact list management, and AI Marketing Assistant starter credits with no credit card required.",
  },
  {
    question: "What happens if my contact list grows?",
    answer:
      "You can upgrade your plan anytime as your active contact count or monthly email volume increases.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        badge="Indicative Pricing Structure"
        title="Transparent Pricing That"
        highlight="Scales With Your Growth."
        description="Start on our Free tier to explore Email and AI tools. Commercial paid plans below are indicative as we roll out full billing, with Meta WhatsApp usage charges always billed separately."
        primaryCta={{ label: "Start Free", href: "https://app.growwhats.com/signup" }}
        secondaryCta={{ label: "Contact Sales", href: "/contact" }}
      />

      <Section surface="muted">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl bg-white p-6 flex flex-col justify-between ${
                  tier.highlighted
                    ? "border-2 border-[#FF7A59] shadow-sm relative"
                    : "border border-[#EAF0F4]"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-extrabold text-[#2E475D]">
                      {tier.name}
                    </h2>
                    {tier.badge && (
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FCECE7] text-[#FF7A59]">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-[#2E475D]">
                      {tier.price}
                    </span>
                    <span className="text-sm text-[#516F90]">{tier.period}</span>
                  </div>
                  <p className="text-sm text-[#516F90] leading-relaxed">
                    {tier.description}
                  </p>

                  <div className="rounded-xl bg-[#F5F7F9] border border-[#EAF0F4] p-3.5 space-y-1.5 text-xs text-[#2E475D]">
                    <div className="font-semibold">{tier.contacts}</div>
                    <div>{tier.emails}</div>
                    <div>{tier.seats}</div>
                    <div className="text-[#516F90]">{tier.whatsapp}</div>
                  </div>

                  <ul className="space-y-2.5 pt-2">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm text-[#516F90]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00BDA5] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[#EAF0F4]">
                  <Link
                    href={tier.ctaHref}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                      tier.highlighted
                        ? "bg-[#FF7A59] hover:bg-[#E86647] text-white"
                        : "bg-[#F5F7F9] hover:bg-[#EAF0F4] text-[#2E475D]"
                    }`}
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#EAF0F4] bg-white p-6 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-[#FF7A59] shrink-0 mt-0.5" />
            <div className="text-sm text-[#516F90] leading-relaxed">
              <strong className="text-[#2E475D]">
                Meta WhatsApp Usage Note:
              </strong>{" "}
              Official WhatsApp Business Platform messages are billed by Meta on
              a per-delivered-message basis depending on category (Marketing,
              Utility, Authentication, or Service) and recipient country.
              Inbound user messages are free, and Meta includes 1,000 free
              Service messages per month per business phone number. Pricing
              tiers shown above represent our recommended commercial structure.
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D] text-center mb-8">
              Pricing FAQ
            </h2>
            <FaqAccordion items={PRICING_FAQS} />
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
