import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { PRODUCT_NAV, SOLUTIONS_NAV, RESOURCES_NAV } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="bg-[#2E475D] text-white border-t border-[#1F3242]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 bg-white px-3.5 py-2 rounded-xl">
              <BrandLogo size="sm" />
            </Link>
            <p className="text-sm text-[#EAF0F4]/85 max-w-sm leading-relaxed">
              Your AI-powered Email &amp; WhatsApp Marketing Platform. Create
              engaging campaigns, automate connected customer journeys, and turn
              every conversation into growth.
            </p>
            <p className="text-xs text-[#EAF0F4]/65 max-w-sm leading-relaxed">
              Built for official WhatsApp Business Platform compliance (explicit
              opt-in &amp; approved templates) and authenticated email delivery
              (SPF, DKIM, DMARC, RFC 8058).
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#FF7A59] mb-4">
              Product
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAF0F4]/85">
              {PRODUCT_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FF7A59] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#FF7A59] mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAF0F4]/85">
              {SOLUTIONS_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FF7A59] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#FF7A59] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAF0F4]/85">
              {RESOURCES_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FF7A59] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-[#FF7A59] transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#FF7A59] transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#FF7A59] transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#FF7A59] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="hover:text-[#FF7A59] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAF0F4]/70">
          <p>&copy; 2026 GrowWhats (growwhats.com). All rights reserved.</p>
          <p>
            WhatsApp is a trademark of Meta Platforms, Inc. GrowWhats supports
            official WhatsApp Business Platform guidelines.
          </p>
        </div>
      </div>
    </footer>
  );
}
