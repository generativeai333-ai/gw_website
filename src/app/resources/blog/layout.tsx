import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Email, WhatsApp & AI Growth Playbooks",
  description:
    "Practical playbooks on Email deliverability, official WhatsApp Business Platform compliance, connected automation, and AI campaign writing.",
  alternates: { canonical: "https://growwhats.com/resources/blog" },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
