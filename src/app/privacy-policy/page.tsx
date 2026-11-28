import type { Metadata } from "next";
import { Container, Section, PillBadge } from "@/components/ui/SectionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Draft Privacy Policy for GrowWhats (growwhats.com) for legal review.",
  alternates: { canonical: "https://growwhats.com/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <Section surface="white" className="py-14 sm:py-20">
      <Container>
        <article className="max-w-3xl mx-auto space-y-6">
          <PillBadge variant="neutral">Draft for Legal Review</PillBadge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2E475D]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#516F90]">
            Last updated: November 27, 2026 &mdash; This document is a draft
            template prepared for legal review prior to commercial launch.
          </p>

          <div className="space-y-4 text-sm sm:text-base text-[#516F90] leading-relaxed">
            <h2 className="text-xl font-bold text-[#2E475D] pt-2">
              1. Information We Collect
            </h2>
            <p>
              GrowWhats collects account information you voluntarily provide
              (such as your name, work email address, and company name) when
              requesting access or contacting our team, as well as standard
              technical logs needed to operate and secure the website.
            </p>

            <h2 className="text-xl font-bold text-[#2E475D] pt-2">
              2. Customer Contact Data &amp; Consent
            </h2>
            <p>
              Businesses using GrowWhats for Email Marketing and official
              WhatsApp Business Platform messaging are responsible for obtaining
              and documenting explicit, lawful opt-in consent from their
              recipients in accordance with applicable privacy laws (such as
              GDPR, CAN-SPAM, and India&apos;s DPDP Act) and Meta&apos;s
              WhatsApp Business policies.
            </p>

            <h2 className="text-xl font-bold text-[#2E475D] pt-2">
              3. Unsubscribe &amp; Opt-Out Rights
            </h2>
            <p>
              Recipients may opt out of marketing emails via one-click
              unsubscribe links and may opt out of WhatsApp messages by replying
              with standard opt-out keywords (such as STOP).
            </p>

            <h2 className="text-xl font-bold text-[#2E475D] pt-2">
              4. Data Protection &amp; Contact
            </h2>
            <p>
              We use encrypted transport (HTTPS/TLS) and access controls to
              protect information. For privacy questions, contact{" "}
              <span className="font-semibold text-[#2E475D]">
                privacy@growwhats.com
              </span>
              .
            </p>
          </div>
        </article>
      </Container>
    </Section>
  );
}
