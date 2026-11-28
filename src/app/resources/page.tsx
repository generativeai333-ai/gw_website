import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, FileText, HelpCircle, ArrowRight } from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";

export const metadata: Metadata = {
  title: "Marketing Resources, Guides & Templates",
  description:
    "Explore Email and WhatsApp marketing guides, campaign templates, and compliance checklists from GrowWhats.",
  alternates: { canonical: "https://growwhats.com/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        badge="Resources Hub"
        title="Resources to Help You"
        highlight="Grow Smarter."
        description="Practical playbooks, compliance checklists, and campaign templates for Email Marketing, official WhatsApp Business Platform messaging, and automation."
        primaryCta={{ label: "Read the Blog", href: "/resources/blog" }}
        secondaryCta={{ label: "Start Free", href: "https://app.growwhats.com/signup" }}
      />

      <Section surface="muted">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/resources/blog"
              className="group rounded-2xl border border-[#EAF0F4] bg-white p-7 space-y-4 hover:border-[#FF7A59]/50 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#2E475D] group-hover:text-[#FF7A59]">
                GrowWhats Blog
              </h2>
              <p className="text-sm text-[#516F90] leading-relaxed">
                15+ tactical guides covering Email deliverability, WhatsApp
                opt-in compliance, AI copywriting, and cross-channel automation.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E475D] group-hover:text-[#FF7A59]">
                Browse articles <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              href="/whatsapp-marketing"
              className="group rounded-2xl border border-[#EAF0F4] bg-white p-7 space-y-4 hover:border-[#FF7A59]/50 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#2E475D] group-hover:text-[#FF7A59]">
                WhatsApp &amp; Email Guides
              </h2>
              <p className="text-sm text-[#516F90] leading-relaxed">
                Understand Meta&apos;s 24-hour customer service window, template
                categories, and SPF/DKIM/DMARC authentication checklists.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E475D] group-hover:text-[#FF7A59]">
                View guides <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              href="/contact"
              className="group rounded-2xl border border-[#EAF0F4] bg-white p-7 space-y-4 hover:border-[#FF7A59]/50 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#2E475D] group-hover:text-[#FF7A59]">
                Help Center &amp; Onboarding
              </h2>
              <p className="text-sm text-[#516F90] leading-relaxed">
                Need help planning your Email + WhatsApp setup or migrating
                opted-in contacts? Reach our onboarding team.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E475D] group-hover:text-[#FF7A59]">
                Contact support <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
