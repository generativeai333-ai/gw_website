import type { Metadata } from "next";
import { SolutionPageTemplate } from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Education & Coaching Marketing",
  description:
    "Respond to student inquiries on WhatsApp, nurture leads by email, and boost webinar attendance with GrowWhats.",
  alternates: { canonical: "https://growwhats.com/solutions/education" },
};

export default function EducationSolutionPage() {
  return (
    <SolutionPageTemplate
      config={{
        badge: "Education & Coaching",
        title: "Engage Every Student Inquiry",
        highlight: "Before It Goes Cold.",
        description:
          "Combine instant WhatsApp inquiry responses and workshop reminders with detailed Email curriculum nurturing.",
        problems: [
          {
            title: "Slow Lead Response",
            desc: "Prospective students inquire across multiple courses and expect fast answers on WhatsApp.",
          },
          {
            title: "Low Webinar & Demo Attendance",
            desc: "Calendar invites buried in email inboxes lead to high no-show rates for live sessions.",
          },
          {
            title: "Manual Admission Follow-Ups",
            desc: "Counselors spend hours manually messaging prospects instead of focusing on qualified applicants.",
          },
        ],
        emailUseCases: [
          "Detailed course syllabi, brochure PDFs, and curriculum breakdowns",
          "7-to-14-day student nurture sequences with alumni outcomes",
          "Batch start dates and enrollment deadline reminders",
        ],
        whatsappUseCases: [
          "Instant WhatsApp confirmation when a student submits an inquiry form",
          "1-hour live class or webinar join-link reminders",
          "Fee deadline and counseling slot confirmations",
        ],
        automationExample: {
          title: "Webinar Registration to Live Attendance Flow",
          steps: [
            "Prospective student registers -> instant Email confirmation + syllabus link.",
            "24 hours before session -> Email reminder with preparation checklist.",
            "1 hour before session -> Approved WhatsApp reminder with direct join link.",
          ],
        },
      }}
    />
  );
}
