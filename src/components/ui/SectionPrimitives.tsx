import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  children,
  surface = "white",
  className = "",
  id,
}: {
  children: React.ReactNode;
  surface?: "white" | "muted" | "navy" | "tint";
  className?: string;
  id?: string;
}) {
  const bg =
    surface === "muted"
      ? "bg-[#F5F7F9]"
      : surface === "navy"
      ? "bg-[#2E475D] text-white"
      : surface === "tint"
      ? "bg-[#FCECE7]/50"
      : "bg-white";
  return (
    <section id={id} className={`py-16 sm:py-22 ${bg} ${className}`}>
      {children}
    </section>
  );
}

export function PillBadge({
  children,
  variant = "coral",
}: {
  children: React.ReactNode;
  variant?: "coral" | "neutral";
}) {
  const styles =
    variant === "coral"
      ? "bg-[#FCECE7] text-[#2E475D] border border-[#FF7A59]/30"
      : "bg-[#F5F7F9] text-[#2E475D] border border-[#EAF0F4]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide ${styles}`}
    >
      {children}
    </span>
  );
}

export function PrimaryButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#FF7A59] hover:bg-[#E86647] rounded-lg transition-colors shadow-xs ${className}`}
    >
      {children}
    </Link>
  );
}

export function SecondaryButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#2E475D] bg-white hover:bg-[#F5F7F9] border border-[#EAF0F4] rounded-lg transition-colors ${className}`}
    >
      {children}
    </Link>
  );
}

export function PageHero({
  badge,
  title,
  highlight,
  description,
  primaryCta = { label: "Start Free", href: "https://app.growwhats.com/signup" },
  secondaryCta,
  visual,
}: {
  badge: string;
  title: string;
  highlight?: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  visual?: React.ReactNode;
}) {
  return (
    <Section surface="white" className="pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#EAF0F4]">
      <Container>
        <div
          className={`grid grid-cols-1 ${
            visual ? "lg:grid-cols-12 gap-12 items-center" : "max-w-3xl"
          }`}
        >
          <div className={visual ? "lg:col-span-6 space-y-6" : "space-y-6"}>
            <PillBadge>{badge}</PillBadge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] text-[#2E475D]">
              {title}{" "}
              {highlight && <span className="text-[#FF7A59]">{highlight}</span>}
            </h1>
            <p className="text-base sm:text-lg text-[#516F90] leading-relaxed">
              {description}
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <PrimaryButton href={primaryCta.href}>
                {primaryCta.label}
                <ArrowRight className="w-4 h-4" />
              </PrimaryButton>
              {secondaryCta && (
                <SecondaryButton href={secondaryCta.href}>
                  {secondaryCta.label}
                </SecondaryButton>
              )}
            </div>
          </div>
          {visual && <div className="lg:col-span-6">{visual}</div>}
        </div>
      </Container>
    </Section>
  );
}

export function CtaBanner({
  title = "Ready to Turn Every Conversation Into Growth?",
  description = "Start creating connected Email and WhatsApp campaigns with intelligent AI assistance—no credit card required.",
  primaryLabel = "Start Free",
  primaryHref = "https://app.growwhats.com/signup",
  secondaryLabel = "Talk to Our Team",
  secondaryHref = "/contact",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <Section surface="navy">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-[#EAF0F4]/85 leading-relaxed">
            {description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <PrimaryButton href={primaryHref}>
              {primaryLabel}
              <ArrowRight className="w-4 h-4" />
            </PrimaryButton>
            <Link
              href={secondaryHref}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
