import React from "react";
import { Mail, MessageCircle, GitBranch, AlertCircle, CheckCircle2 } from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";

export interface SolutionConfig {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  problems: { title: string; desc: string }[];
  emailUseCases: string[];
  whatsappUseCases: string[];
  automationExample: {
    title: string;
    steps: string[];
  };
}

export function SolutionPageTemplate({ config }: { config: SolutionConfig }) {
  return (
    <>
      <PageHero
        badge={config.badge}
        title={config.title}
        highlight={config.highlight}
        description={config.description}
        primaryCta={{ label: "Start Free", href: "https://app.growwhats.com/signup" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />

      <Section surface="muted">
        <Container>
          <div className="max-w-2xl mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E475D]">
              Common Challenges We Help Solve
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.problems.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-[#EAF0F4] bg-white p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#2E475D]">{p.title}</h3>
                <p className="text-sm text-[#516F90] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#2E475D]">
                <Mail className="w-5 h-5 text-[#FF7A59]" />
                Email Marketing Use Cases
              </div>
              <ul className="space-y-3 text-sm sm:text-base text-[#516F90]">
                {config.emailUseCases.map((u) => (
                  <li key={u} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00BDA5] shrink-0 mt-1" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#2E475D]">
                <MessageCircle className="w-5 h-5 text-[#FF7A59]" />
                WhatsApp Marketing Use Cases
              </div>
              <ul className="space-y-3 text-sm sm:text-base text-[#516F90]">
                {config.whatsappUseCases.map((u) => (
                  <li key={u} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00BDA5] shrink-0 mt-1" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="muted">
        <Container>
          <div className="max-w-3xl mx-auto rounded-2xl border border-[#EAF0F4] bg-white p-8 space-y-5">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#FF7A59]">
              <GitBranch className="w-4 h-4" />
              Connected Automation Example
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#2E475D]">
              {config.automationExample.title}
            </h2>
            <ol className="space-y-3 text-sm sm:text-base text-[#516F90]">
              {config.automationExample.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#FCECE7] text-[#FF7A59] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
