"use client";

import React, { useState } from "react";
import { BookOpen, Clock, Tag } from "lucide-react";
import {
  Container,
  Section,
  PillBadge,
  CtaBanner,
} from "@/components/ui/SectionPrimitives";
import { BLOG_ARTICLES } from "@/data/siteData";

const CATEGORIES = [
  "All",
  "Cross-Channel Automation",
  "WhatsApp Business Platform",
  "Email Marketing & Deliverability",
  "AI in Marketing",
  "Industry Playbooks",
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <>
      <Section surface="white" className="pt-12 pb-14 border-b border-[#EAF0F4]">
        <Container>
          <div className="max-w-3xl space-y-5">
            <PillBadge>
              <BookOpen className="w-3.5 h-3.5 text-[#FF7A59]" />
              GrowWhats Blog
            </PillBadge>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#2E475D]">
              The GrowWhats <span className="text-[#FF7A59]">Growth Playbook.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#516F90] leading-relaxed">
              Practical playbooks on Email deliverability, official WhatsApp
              Business Platform compliance, connected automation, and AI
              campaign writing.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="muted">
        <Container>
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#FF7A59] text-white"
                      : "bg-white text-[#2E475D] border border-[#EAF0F4] hover:border-[#FF7A59]/50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="rounded-2xl border border-[#EAF0F4] bg-white p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold px-2.5 py-1 rounded-full bg-[#FCECE7] text-[#FF7A59]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#516F90]">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#2E475D] leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#516F90] leading-relaxed">
                    {article.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#EAF0F4] flex items-center gap-1.5 text-xs text-[#516F90]">
                  <Tag className="w-3.5 h-3.5 text-[#FF7A59]" />
                  <span>Focus keyword: {article.keyword}</span>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
