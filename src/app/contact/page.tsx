"use client";

import React, { useState } from "react";
import { Mail, MessageCircle, CheckCircle2 } from "lucide-react";
import { Container, Section, PillBadge } from "@/components/ui/SectionPrimitives";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <Section surface="white" className="pt-12 pb-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <PillBadge>Contact GrowWhats</PillBadge>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2E475D]">
              Let&apos;s Talk About Your{" "}
              <span className="text-[#FF7A59]">Growth.</span>
            </h1>
            <p className="text-base text-[#516F90] leading-relaxed">
              Have questions about Email Marketing, official WhatsApp Business
              Platform setup, agency plans, or early access? Send us a note and
              our team will follow up.
            </p>
            <div className="space-y-4 pt-2">
              <div className="rounded-xl border border-[#EAF0F4] bg-[#F5F7F9] p-4 flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#FF7A59] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-[#2E475D]">Email</div>
                  <div className="text-sm text-[#516F90]">hello@growwhats.com</div>
                </div>
              </div>
              <div className="rounded-xl border border-[#EAF0F4] bg-[#F5F7F9] p-4 flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#FF7A59] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-[#2E475D]">
                    WhatsApp Business Onboarding
                  </div>
                  <div className="text-sm text-[#516F90]">
                    Guided template approval &amp; Meta Cloud API readiness
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-6 sm:p-8">
              {submitted ? (
                <div className="bg-white rounded-xl border border-[#EAF0F4] p-8 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#00BDA5] mx-auto" />
                  <h2 className="text-xl font-bold text-[#2E475D]">
                    Inquiry Recorded (Demo Form)
                  </h2>
                  <p className="text-sm text-[#516F90] max-w-md mx-auto">
                    Thank you for your interest in GrowWhats. This marketing site
                    form is ready to be connected to your CRM or email backend
                    endpoint.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 text-sm font-semibold text-[#FF7A59] hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold text-[#2E475D] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Alex Rivera"
                        className="w-full rounded-lg border border-[#EAF0F4] bg-white px-3.5 py-2.5 text-sm text-[#2E475D] focus:outline-none focus:border-[#FF7A59]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-[#2E475D] mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="alex@company.com"
                        className="w-full rounded-lg border border-[#EAF0F4] bg-white px-3.5 py-2.5 text-sm text-[#2E475D] focus:outline-none focus:border-[#FF7A59]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-semibold text-[#2E475D] mb-1.5"
                    >
                      Company / Website
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Your business name"
                      className="w-full rounded-lg border border-[#EAF0F4] bg-white px-3.5 py-2.5 text-sm text-[#2E475D] focus:outline-none focus:border-[#FF7A59]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="topic"
                      className="block text-xs font-semibold text-[#2E475D] mb-1.5"
                    >
                      What are you looking to explore?
                    </label>
                    <select
                      id="topic"
                      name="topic"
                      className="w-full rounded-lg border border-[#EAF0F4] bg-white px-3.5 py-2.5 text-sm text-[#2E475D] focus:outline-none focus:border-[#FF7A59]"
                    >
                      <option>Email + WhatsApp Marketing</option>
                      <option>Marketing Automation</option>
                      <option>Agency / Multi-Client Plans</option>
                      <option>Pricing &amp; Early Access</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-[#2E475D] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your team and marketing goals..."
                      className="w-full rounded-lg border border-[#EAF0F4] bg-white px-3.5 py-2.5 text-sm text-[#2E475D] focus:outline-none focus:border-[#FF7A59]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-lg bg-[#FF7A59] hover:bg-[#E86647] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
