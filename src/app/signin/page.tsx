import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { Container, Section, PillBadge } from "@/components/ui/SectionPrimitives";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your GrowWhats workspace. Authentication integration point for the GrowWhats SaaS application.",
  alternates: { canonical: "https://growwhats.com/signin" },
};

export default function SignInPage() {
  return (
    <Section surface="muted" className="py-16 sm:py-24">
      <Container>
        <div className="max-w-lg mx-auto rounded-2xl border border-[#EAF0F4] bg-white p-8 sm:p-10 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <BrandLogo size="md" />
            <PillBadge variant="neutral">Workspace Sign In</PillBadge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D]">
            Sign In to GrowWhats
          </h1>
          <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
            Access your Email campaigns, WhatsApp Business templates, and
            automation workflows.
          </p>

          <div className="rounded-xl border border-[#EAF0F4] bg-[#F5F7F9] p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#FF7A59] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#516F90] leading-relaxed">
              <strong className="text-[#2E475D]">
                Authentication Integration Point:
              </strong>{" "}
              This page is a clean handoff point to connect your live identity
              provider or app subdomain (`app.growwhats.com/login`).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/start-free"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FF7A59] hover:bg-[#E86647] text-white text-sm font-semibold transition-colors"
            >
              Start Free Instead
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-[#EAF0F4] text-sm font-semibold text-[#2E475D] hover:bg-[#F5F7F9]"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
