import type { Metadata } from "next";
import { SolutionPageTemplate } from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Professional Services Marketing",
  description:
    "Nurture high-value clients with email thought leadership and instant WhatsApp appointment reminders.",
  alternates: {
    canonical: "https://growwhats.com/solutions/professional-services",
  },
};

export default function ProfessionalServicesSolutionPage() {
  return (
    <SolutionPageTemplate
      config={{
        badge: "Professional Services",
        title: "Build Client Trust With",
        highlight: "Timely Follow-Ups.",
        description:
          "Ideal for consultancies, clinics, legal/financial advisors, and service firms that win clients through responsiveness and expertise.",
        problems: [
          {
            title: "Missed Consultation Bookings",
            desc: "Prospects book discovery calls days ahead and forget without timely reminders.",
          },
          {
            title: "Inconsistent Client Nurturing",
            desc: "High-ticket leads often take weeks to decide and go cold without structured follow-up.",
          },
          {
            title: "Fragmented Communication",
            desc: "Important updates sent via email get missed when clients prefer quick mobile confirmations.",
          },
        ],
        emailUseCases: [
          "Monthly advisory newsletters, insights, and client case studies",
          "Proposal follow-up and onboarding checklists",
          "Annual review and renewal reminders",
        ],
        whatsappUseCases: [
          "Consultation booking confirmations and 2-hour reminders",
          "Document submission alerts via approved Utility templates",
          "Fast client check-ins for opted-in contacts",
        ],
        automationExample: {
          title: "Consultation Booking & Nurture Flow",
          steps: [
            "Prospect books a consultation -> Email sends agenda & prep guide.",
            "2 hours before call -> WhatsApp Utility reminder confirms time and link.",
            "Post-call -> Automated Email shares next steps and resources.",
          ],
        },
      }}
    />
  );
}
