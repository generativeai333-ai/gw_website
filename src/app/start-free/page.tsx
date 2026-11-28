import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { Container, Section, PillBadge } from "@/components/ui/SectionPrimitives";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "Start Free",
  description:
    "Get started with GrowWhats Email and WhatsApp Marketing. Registration integration point for the GrowWhats application.",
  alternates: { canonical: "https://growwhats.com/start-free" },
};

export default function StartFreePage() {
  return (
    <Section surface="muted" className="py-16 sm:py-24">
      <Container>
        <div className="max-w-xl mx-auto rounded-2xl border border-[#EAF0F4] bg-white p-8 sm:p-10 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <BrandLogo size="md" />
            <PillBadge>Start Free Onboarding</PillBadge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D]">
            Create Your GrowWhats Workspace
          </h1>
          <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
            Start with our proposed Free tier to explore the email builder,
            unified contact management, and AI Marketing Assistant.
          </p>

          <div className="rounded-xl border border-[#EAF0F4] bg-[#F5F7F9] p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#FF7A59] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#516F90] leading-relaxed">
              <strong className="text-[#2E475D]">
                Application Integration Point:
              </strong>{" "}
              Account registration is not yet connected in this marketing
              repository. Point this route (`app.growwhats.com/signup`) to your
              live authentication service when ready.
            </p>
          </div>

          <ul className="space-y-2.5 text-sm text-[#2E475D]">
            {[
              "No credit card required for the Free tier",
              "Official WhatsApp Business Platform ready",
              "SPF, DKIM & DMARC domain setup guidance",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00BDA5] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact?intent=early-access"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FF7A59] hover:bg-[#E86647] text-white text-sm font-semibold transition-colors"
            >
              Request Early Access
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-[#EAF0F4] text-sm font-semibold text-[#2E475D] hover:bg-[#F5F7F9]"
            >
              Compare Plans
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
