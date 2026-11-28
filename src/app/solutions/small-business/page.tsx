import type { Metadata } from "next";
import { SolutionPageTemplate } from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Small Business Email & WhatsApp Marketing",
  description:
    "Save time with AI-assisted email newsletters, WhatsApp offers, and simple automation built for lean teams.",
  alternates: { canonical: "https://growwhats.com/solutions/small-business" },
};

export default function SmallBusinessSolutionPage() {
  return (
    <SolutionPageTemplate
      config={{
        badge: "Small Businesses",
        title: "Enterprise-Grade Marketing",
        highlight: "Without the Complexity.",
        description:
          "Built for lean teams and solo founders who want consistent Email and WhatsApp marketing without hiring a dedicated marketing ops specialist.",
        problems: [
          {
            title: "No Time to Write Campaigns",
            desc: "Staring at a blank screen delays newsletters and seasonal promotions for weeks.",
          },
          {
            title: "Overwhelming Enterprise Software",
            desc: "Complex CRMs take months to configure and lock WhatsApp behind $499–$800/mo tiers.",
          },
          {
            title: "Manual Customer Follow-Ups",
            desc: "Relying on manual broadcasts means leads slip through the cracks during busy weeks.",
          },
        ],
        emailUseCases: [
          "Monthly updates, seasonal offers, and customer newsletters",
          "AI-drafted subject lines and email copy in minutes",
          "Simple welcome emails for every new subscriber",
        ],
        whatsappUseCases: [
          "Appointment confirmations and booking reminders",
          "Festival and weekend offers sent to opted-in regulars",
          "Quick 1:1 follow-ups within Meta's 24-hour service window",
        ],
        automationExample: {
          title: "Simple Welcome & Offer Sequence",
          steps: [
            "Customer joins your list in-store or online.",
            "Automated Welcome Email delivers their intro offer.",
            "3 days later, an optional WhatsApp check-in invites them to book or reply.",
          ],
        },
      }}
    />
  );
}
