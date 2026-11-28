import type { Metadata } from "next";
import { BarChart3, Mail, MessageCircle, GitBranch, TrendingUp, FileSpreadsheet } from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";
import { AnalyticsDashboardVisual } from "@/components/visuals/ProductVisuals";

export const metadata: Metadata = {
  title: "Marketing Analytics & Reporting",
  description:
    "Compare email and WhatsApp campaign performance, track engagement trends, and optimize workflows in GrowWhats.",
  alternates: { canonical: "https://growwhats.com/marketing-analytics" },
};

export default function MarketingAnalyticsPage() {
  return (
    <>
      <PageHero
        badge="Marketing Analytics"
        title="Clear Insights Across"
        highlight="Every Campaign."
        description="See how your Email and WhatsApp campaigns perform side-by-side—without exporting spreadsheets from disconnected tools."
        primaryCta={{ label: "Start Free", href: "https://app.growwhats.com/signup" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
        visual={<AnalyticsDashboardVisual />}
      />

      <Section surface="muted">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Mail,
                title: "Email Performance",
                desc: "Track delivered rate, opens, click-through rate (CTR), bounces, and unsubscribes per campaign.",
              },
              {
                icon: MessageCircle,
                title: "WhatsApp Performance",
                desc: "Monitor template delivery, read receipts, button clicks, and opt-outs across broadcasts.",
              },
              {
                icon: BarChart3,
                title: "Campaign Comparisons",
                desc: "Compare Email vs. WhatsApp engagement side-by-side to refine your channel mix.",
              },
              {
                icon: TrendingUp,
                title: "Engagement Trends",
                desc: "Spot list growth, opt-in health, and engagement changes over time.",
              },
              {
                icon: GitBranch,
                title: "Automation Analytics",
                desc: "Inspect step-by-step completion and drop-off inside your visual customer journeys.",
              },
              {
                icon: FileSpreadsheet,
                title: "Conversion Event Tracking",
                desc: "Track link-click conversions and webhook-connected storefront events (requires connected tracking).",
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

      <CtaBanner />
    </>
  );
}
