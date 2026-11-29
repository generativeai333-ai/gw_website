import type { Metadata } from "next";
import Link from "next/link";
import {
  ShoppingBag,
  GraduationCap,
  Briefcase,
  Store,
  Building2,
  ArrowRight,
} from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";

export const metadata: Metadata = {
  title: "Industry Solutions",
  description:
    "See how e-commerce, education, agencies, small businesses, and professional services use GrowWhats for connected Email and WhatsApp marketing.",
  alternates: { canonical: "https://growwhats.com/solutions" },
};

const SOLUTIONS = [
  {
    icon: ShoppingBag,
    badge: "Primary Focus",
    title: "E-commerce & D2C",
    desc: "Run abandoned cart follow-ups, product launches, order updates, repeat purchase campaigns, and customer re-engagement with connected Email + WhatsApp flows.",
    href: "/solutions/ecommerce",
  },
  {
    icon: GraduationCap,
    title: "Education & Coaching",
    desc: "Reply to student inquiries on WhatsApp, nurture leads via email syllabi, and lift webinar attendance.",
    href: "/solutions/education",
  },
  {
    icon: Briefcase,
    title: "Marketing Agencies",
    desc: "Deliver Email and WhatsApp campaigns for clients from one clean workspace with unified reporting.",
    href: "/solutions/agencies",
  },
  {
    icon: Store,
    title: "Small Businesses",
    desc: "Save hours each week with AI-assisted email newsletters, WhatsApp offers, and simple automation.",
    href: "/solutions/small-business",
  },
  {
    icon: Building2,
    title: "Professional Services",
    desc: "Build client trust with email thought leadership and automated WhatsApp consultation reminders.",
    href: "/solutions/professional-services",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        badge="Solutions"
        title="Built for Businesses That Grow"
        highlight="Through Conversation."
        description="Whether you sell products online, enroll students, or manage client retainers, GrowWhats adapts to how your customers actually communicate."
        primaryCta={{ label: "Start Free", href: "https://app.growwhats.com/signup" }}
        secondaryCta={{ label: "Explore Pricing", href: "/pricing" }}
      />

      <Section surface="muted">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTIONS.map((sol) => {
              const Icon = sol.icon;
              return (
                <Link
                  key={sol.title}
                  href={sol.href}
                  className={`group rounded-2xl border bg-white p-7 hover:border-[#FF7A59]/50 transition-colors flex flex-col justify-between space-y-5 ${
                    sol.badge ? "border-[#FF7A59]/40" : "border-[#EAF0F4]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-11 h-11 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      {sol.badge && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FCECE7] text-[#FF7A59]">
                          {sol.badge}
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-bold text-[#2E475D] group-hover:text-[#FF7A59] transition-colors">
                      {sol.title}
                    </h2>
                    <p className="text-sm text-[#516F90] leading-relaxed">
                      {sol.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E475D] group-hover:text-[#FF7A59]">
                    Explore solution <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
