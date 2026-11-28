import type { Metadata } from "next";
import { Container, Section, PillBadge } from "@/components/ui/SectionPrimitives";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Draft Terms of Service for GrowWhats (growwhats.com) for legal review.",
  alternates: { canonical: "https://growwhats.com/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <Section surface="white" className="py-14 sm:py-20">
      <Container>
        <article className="max-w-3xl mx-auto space-y-6">
          <PillBadge variant="neutral">Draft for Legal Review</PillBadge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2E475D]">
            Terms of Service
          </h1>
          <p className="text-sm text-[#516F90]">
            Last updated: November 27, 2026 &mdash; This document is a draft
            template prepared for legal review prior to commercial launch.
          </p>

          <div className="space-y-4 text-sm sm:text-base text-[#516F90] leading-relaxed">
            <h2 className="text-xl font-bold text-[#2E475D] pt-2">
              1. Acceptable Use &amp; Anti-Spam Policy
            </h2>
            <p>
              GrowWhats strictly prohibits unsolicited bulk messaging, purchased
              contact lists, phishing, or unauthorized automation. All Email
              campaigns must include accurate sender identification and a
              working unsubscribe mechanism.
            </p>

            <h2 className="text-xl font-bold text-[#2E475D] pt-2">
              2. WhatsApp Business Platform Compliance
            </h2>
            <p>
              Use of WhatsApp features is subject to Meta Platforms, Inc.&apos;s
              WhatsApp Business Terms of Service and Messaging Policies.
              Business-initiated outreach outside the 24-hour customer service
              window requires Meta-approved templates and explicit recipient
              opt-in.
            </p>

            <h2 className="text-xl font-bold text-[#2E475D] pt-2">
              3. Pricing &amp; Third-Party Usage Charges
            </h2>
            <p>
              Platform subscription fees are separate from Meta&apos;s
              per-delivered-message WhatsApp charges, which vary by message
              category and recipient country. GrowWhats does not guarantee
              message delivery, open rates, or specific campaign revenue.
            </p>

            <h2 className="text-xl font-bold text-[#2E475D] pt-2">
              4. Contact
            </h2>
            <p>
              Questions regarding these draft terms may be directed to{" "}
              <span className="font-semibold text-[#2E475D]">
                legal@growwhats.com
              </span>
              .
            </p>
          </div>
        </article>
      </Container>
    </Section>
  );
}
