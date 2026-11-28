"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  APP_LOGIN_URL,
  APP_SIGNUP_URL,
  PRODUCT_NAV,
  SOLUTIONS_NAV,
  RESOURCES_NAV,
  NavDropdownItem,
} from "@/data/siteData";

type DropdownKey = "product" | "solutions" | "resources" | null;

export function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const renderDropdown = (
    key: Exclude<DropdownKey, null>,
    label: string,
    items: NavDropdownItem[]
  ) => {
    const isOpen = openDropdown === key;
    return (
      <div className="relative">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setOpenDropdown(isOpen ? null : key)}
          className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
            isOpen
              ? "text-[#FF7A59] bg-[#FCECE7]/60"
              : "text-[#2E475D] hover:text-[#FF7A59] hover:bg-[#F5F7F9]"
          }`}
        >
          {label}
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-150 ${
              isOpen ? "rotate-180 text-[#FF7A59]" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 top-full mt-2 w-80 rounded-xl bg-white border border-[#EAF0F4] shadow-lg p-2 z-50">
            {items.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenDropdown(null)}
                  className={`block rounded-lg px-3.5 py-2.5 transition-colors ${
                    active
                      ? "bg-[#FCECE7] text-[#2E475D]"
                      : "hover:bg-[#F5F7F9] text-[#2E475D]"
                  }`}
                >
                  <div
                    className={`text-sm font-semibold ${
                      active ? "text-[#FF7A59]" : "text-[#2E475D]"
                    }`}
                  >
                    {item.label}
                  </div>
                  <div className="text-xs text-[#516F90] mt-0.5 leading-snug">
                    {item.description}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const navLinkClass = (href: string) =>
    `px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
      pathname === href
        ? "text-[#FF7A59] bg-[#FCECE7]/60"
        : "text-[#2E475D] hover:text-[#FF7A59] hover:bg-[#F5F7F9]"
    }`;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur border-b border-[#EAF0F4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="GrowWhats Home"
          onClick={() => {
            setOpenDropdown(null);
            setMobileOpen(false);
          }}
          className="shrink-0"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Navigation: 4 focused core items */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
          {renderDropdown("product", "Product", PRODUCT_NAV)}
          {renderDropdown("solutions", "Solutions", SOLUTIONS_NAV)}
          {renderDropdown("resources", "Resources", RESOURCES_NAV)}
          <Link href="/pricing" className={navLinkClass("/pricing")}>
            Pricing
          </Link>
        </nav>

        {/* Right Utility Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={APP_LOGIN_URL}
            className="px-3.5 py-2 text-sm font-semibold text-[#2E475D] hover:text-[#FF7A59] transition-colors"
          >
            Sign In
          </a>
          <a
            href={APP_SIGNUP_URL}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#FF7A59] hover:bg-[#E86647] rounded-lg transition-colors shadow-xs"
          >
            Start Free
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-[#2E475D] hover:bg-[#F5F7F9] cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#EAF0F4] bg-white px-4 py-4 space-y-2 max-h-[85vh] overflow-y-auto">
          {[
            { key: "product" as const, label: "Product", items: PRODUCT_NAV },
            { key: "solutions" as const, label: "Solutions", items: SOLUTIONS_NAV },
            { key: "resources" as const, label: "Resources", items: RESOURCES_NAV },
          ].map((group) => {
            const expanded = mobileSection === group.key;
            return (
              <div key={group.key} className="border-b border-[#EAF0F4] pb-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileSection(expanded ? null : group.key)
                  }
                  className="w-full flex items-center justify-between py-2.5 text-left text-base font-semibold text-[#2E475D] cursor-pointer"
                >
                  {group.label}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expanded ? "rotate-180 text-[#FF7A59]" : ""
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="pl-3 space-y-1 pb-2">
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-sm text-[#516F90] hover:text-[#FF7A59]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <Link
            href="/pricing"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 text-base font-semibold text-[#2E475D]"
          >
            Pricing
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 text-base font-semibold text-[#2E475D]"
          >
            About
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 text-base font-semibold text-[#2E475D]"
          >
            Contact
          </Link>

          <div className="pt-3 flex flex-col gap-2.5">
            <a
              href={APP_LOGIN_URL}
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-2.5 text-sm font-semibold text-[#2E475D] border border-[#EAF0F4] rounded-lg"
            >
              Sign In
            </a>
            <a
              href={APP_SIGNUP_URL}
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-2.5 text-sm font-semibold text-white bg-[#FF7A59] rounded-lg"
            >
              Start Free
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
