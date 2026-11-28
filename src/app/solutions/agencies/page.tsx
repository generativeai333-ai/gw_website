import type { Metadata } from "next";
import { SolutionPageTemplate } from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Marketing Automation for Agencies",
  description:
    "Deliver Email and WhatsApp campaigns for clients from one clean platform with unified reporting.",
  alternates: { canonical: "https://growwhats.com/solutions/agencies" },
};

export default function AgenciesSolutionPage() {
  return (
    <SolutionPageTemplate
      config={{
        badge: "Marketing Agencies",
        title: "One Platform to Scale",
        highlight: "Client Results.",
        description:
          "Stop juggling separate email and WhatsApp tools for every client retainer. Build, launch, and report on both channels in one workspace.",
        problems: [
          {
            title: "Tool Sprawl Across Clients",
            desc: "Managing separate ESPs and WhatsApp BSP logins slows down account managers.",
          },
          {
            title: "Fragmented Client Reporting",
            desc: "Combining email open rates and WhatsApp campaign metrics manually wastes billable hours.",
          },
          {
            title: "Slow Campaign Turnaround",
            desc: "Drafting multi-channel copy from scratch for every seasonal client campaign creates bottlenecks.",
          },
        ],
        emailUseCases: [
          "Client newsletters, product launches, and B2B/B2C drip sequences",
          "Rapid campaign drafting using the AI Marketing Assistant",
          "Clean A/B testing for subject lines and offers",
        ],
        whatsappUseCases: [
          "Official WhatsApp Business Platform broadcasts for retail, clinics, and local brands",
          "Click-to-WhatsApp lead follow-up sequences",
          "Policy-compliant template management and opt-in tracking",
        ],
        automationExample: {
          title: "Repeatable Client Lead-Nurture Retainer",
          steps: [
            "New lead enters from client landing page or ad form.",
            "Instant WhatsApp greeting shares requested offer or booking link.",
            "7-day Email follow-up sequence builds trust and drives conversion.",
          ],
        },
      }}
    />
  );
}
