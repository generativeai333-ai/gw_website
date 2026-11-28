import type { Metadata } from "next";
import { SolutionPageTemplate } from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "E-commerce Email & WhatsApp Marketing",
  description:
    "Recover abandoned carts, send order updates, and boost repeat purchases with connected Email and WhatsApp flows.",
  alternates: { canonical: "https://growwhats.com/solutions/ecommerce" },
};

export default function EcommerceSolutionPage() {
  return (
    <SolutionPageTemplate
      config={{
        badge: "E-commerce & D2C",
        title: "Turn Storefront Traffic Into",
        highlight: "Repeat Customers.",
        description:
          "Connect your store events to automated Email and WhatsApp journeys—recovering abandoned carts and driving repeat orders without double-paying for disconnected tools.",
        problems: [
          {
            title: "Abandoned Cart Drop-Off",
            desc: "Email-only cart reminders often sit unread in promotional tabs while shoppers move on.",
          },
          {
            title: "Wasted WhatsApp Broadcast Spend",
            desc: "Sending paid WhatsApp templates to every subscriber instead of high-intent segments hurts ROI.",
          },
          {
            title: "Disconnected Post-Purchase Updates",
            desc: "Order confirmations and promotional follow-ups live in separate systems with no shared context.",
          },
        ],
        emailUseCases: [
          "Rich visual lookbooks, seasonal launches, and collection announcements",
          "Multi-step welcome series with first-order incentives",
          "Post-purchase product care guides and win-back campaigns",
        ],
        whatsappUseCases: [
          "Approved Utility templates for order confirmations and shipping updates",
          "High-intent cart recovery reminders for opted-in shoppers",
          "VIP restock and flash-sale alerts for repeat buyers",
        ],
        automationExample: {
          title: "Smart Email-First Abandoned Cart Recovery",
          steps: [
            "Shopper abandons checkout -> workflow triggers after 1 hour.",
            "GrowWhats sends a personalized Email cart summary.",
            "Wait 12 hours: if order is still incomplete and shopper opted into WhatsApp, send an approved WhatsApp reminder.",
          ],
        },
      }}
    />
  );
}
