import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact GrowWhats for questions about Email Marketing, official WhatsApp Business Platform onboarding, agency plans, or early access.",
  alternates: { canonical: "https://growwhats.com/contact" },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
