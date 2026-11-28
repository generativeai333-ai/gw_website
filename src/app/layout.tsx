import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://growwhats.com"),
  title: {
    default: "GrowWhats | AI Email & WhatsApp Marketing Platform",
    template: "%s | GrowWhats",
  },
  description:
    "Create engaging email campaigns, connect with customers on WhatsApp, and automate your marketing journeys with intelligent AI assistance.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://growwhats.com",
    siteName: "GrowWhats",
    title: "GrowWhats | AI Email & WhatsApp Marketing Platform",
    description:
      "Turn every conversation into growth. One unified platform for Email Marketing, WhatsApp Marketing, Automation, and AI Assistance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GrowWhats | AI Email & WhatsApp Marketing Platform",
    description:
      "Create engaging email campaigns, connect with customers on WhatsApp, and automate your marketing journeys with AI assistance.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#2E475D] selection:bg-[#FCECE7] selection:text-[#2E475D]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
