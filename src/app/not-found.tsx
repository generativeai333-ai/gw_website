import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Container, Section, PillBadge } from "@/components/ui/SectionPrimitives";

export default function NotFound() {
  return (
    <Section surface="muted" className="py-20 sm:py-28">
      <Container>
        <div className="max-w-lg mx-auto rounded-2xl border border-[#EAF0F4] bg-white p-8 sm:p-10 text-center space-y-5">
          <div className="flex justify-center">
            <PillBadge variant="neutral">
              <Compass className="w-3.5 h-3.5 text-[#FF7A59]" />
              404 — Page Not Found
            </PillBadge>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2E475D]">
            We couldn&apos;t find that page.
          </h1>
          <p className="text-sm sm:text-base text-[#516F90] leading-relaxed">
            The link you followed may have moved or no longer exists. Head back
            to the GrowWhats homepage or explore our platform features.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FF7A59] hover:bg-[#E86647] text-white text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-lg border border-[#EAF0F4] text-sm font-semibold text-[#2E475D] hover:bg-[#F5F7F9]"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
