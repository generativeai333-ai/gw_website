import React from "react";
import {
  Mail,
  MessageCircle,
  Sparkles,
  GitBranch,
  BarChart3,
  CheckCircle2,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BrandMark } from "@/components/BrandLogo";

export function HeroDashboardVisual() {
  return (
    <div
      className="relative rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-3 sm:p-4 shadow-sm"
      role="img"
      aria-label="GrowWhats Omnichannel Dashboard preview showing Email performance, WhatsApp campaigns, automation workflows, and AI assistant suggestions"
    >
      {/* App Window */}
      <div className="rounded-xl border border-[#EAF0F4] bg-white overflow-hidden">
        {/* Window Header */}
        <div className="bg-[#2E475D] px-4 py-3 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center">
              <BrandMark dim={22} boxed={false} />
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-tight">
              Omnichannel Dashboard
            </span>
          </div>
          <span className="text-[11px] bg-white/10 px-2.5 py-1 rounded-md text-[#EAF0F4]">
            Product Preview
          </span>
        </div>

        {/* Main Grid */}
        <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          {/* Performance Card */}
          <div className="sm:col-span-7 rounded-xl border border-[#EAF0F4] p-3.5 bg-white">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-xs font-semibold text-[#516F90]">
                  Campaign Engagement
                </div>
                <div className="text-lg font-bold text-[#2E475D]">
                  Email &amp; WhatsApp
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#00BDA5]/15 text-[#008272]">
                Unified View
              </span>
            </div>
            {/* Clean Bar Chart */}
            <div className="flex items-end gap-2 h-24 pt-2 border-b border-[#EAF0F4] pb-2">
              {[
                { e: 45, w: 68, label: "W1" },
                { e: 56, w: 74, label: "W2" },
                { e: 62, w: 82, label: "W3" },
                { e: 70, w: 88, label: "W4" },
                { e: 78, w: 92, label: "W5" },
              ].map((bar) => (
                <div
                  key={bar.label}
                  className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
                >
                  <div className="w-full flex items-end justify-center gap-1 h-full">
                    <div
                      className="w-2.5 rounded-t bg-[#FF7A59]"
                      style={{ height: `${bar.e}%` }}
                    />
                    <div
                      className="w-2.5 rounded-t bg-[#00BDA5]"
                      style={{ height: `${bar.w}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#516F90] mt-2">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF7A59]" /> Email CTR
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#00BDA5]" /> WhatsApp Read
              </span>
            </div>
          </div>

          {/* AI Assistant Card */}
          <div className="sm:col-span-5 rounded-xl border border-[#EAF0F4] p-3.5 bg-[#F5F7F9]">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#2E475D] mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7A59]" />
              AI Assistant
            </div>
            <div className="space-y-2">
              <div className="rounded-lg bg-white border border-[#EAF0F4] p-2.5">
                <div className="text-[11px] font-semibold text-[#2E475D]">
                  Subject Line Idea
                </div>
                <div className="text-[11px] text-[#516F90] mt-0.5">
                  &ldquo;Your cart is waiting — plus 10% off today&rdquo;
                </div>
              </div>
              <div className="rounded-lg bg-white border border-[#EAF0F4] p-2.5">
                <div className="text-[11px] font-semibold text-[#2E475D]">
                  WhatsApp Follow-Up
                </div>
                <div className="text-[11px] text-[#516F90] mt-0.5">
                  Drafted utility reminder (24h window)
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp Campaign Card */}
          <div className="sm:col-span-6 rounded-xl border border-[#EAF0F4] p-3.5 bg-white">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2E475D]">
                <MessageCircle className="w-3.5 h-3.5 text-[#00BDA5]" />
                WhatsApp Campaign
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#FCECE7] text-[#FF7A59]">
                Approved Template
              </span>
            </div>
            <div className="rounded-lg bg-[#F5F7F9] p-2.5 text-[11px] text-[#2E475D] leading-snug border border-[#EAF0F4]">
              Hi &#123;&#123;first_name&#125;&#125;, your workshop starts in 1 hour. Tap below to join live.
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-[#516F90]">
              <span>Opted-in segment</span>
              <span className="font-semibold text-[#2E475D]">Ready to send</span>
            </div>
          </div>

          {/* Smart Budget Saver Card */}
          <div className="sm:col-span-6 rounded-xl border border-[#EAF0F4] p-3.5 bg-white">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2E475D]">
                <GitBranch className="w-3.5 h-3.5 text-[#FF7A59]" />
                Smart Channel Routing
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#00BDA5]/15 text-[#008272]">
                Budget Saver
              </span>
            </div>
            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between rounded-md bg-[#F5F7F9] px-2.5 py-1.5 border border-[#EAF0F4]">
                <span className="font-medium text-[#2E475D]">1. Email sent first</span>
                <span className="text-[#516F90]">Low cost</span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-[#FCECE7]/70 px-2.5 py-1.5 border border-[#FF7A59]/30">
                <span className="font-semibold text-[#2E475D]">2. WhatsApp if unopened</span>
                <span className="font-semibold text-[#FF7A59]">High intent</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EmailBuilderVisual() {
  return (
    <div
      className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-4"
      role="img"
      aria-label="GrowWhats Email Campaign Builder interface preview"
    >
      <div className="rounded-xl bg-white border border-[#EAF0F4] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#EAF0F4] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#FF7A59]" />
            <span className="text-xs font-bold text-[#2E475D]">
              Email Campaign Builder
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#008272] bg-[#00BDA5]/15 px-2.5 py-0.5 rounded-full">
            <ShieldCheck className="w-3 h-3" /> SPF / DKIM Ready
          </span>
        </div>
        <div className="p-4 grid grid-cols-12 gap-3">
          <div className="col-span-4 space-y-2 border-r border-[#EAF0F4] pr-3">
            <div className="text-[11px] font-semibold text-[#516F90] uppercase">
              Blocks
            </div>
            {["Header Logo", "Hero Banner", "Text + Token", "CTA Button", "Footer + Unsub"].map(
              (block) => (
                <div
                  key={block}
                  className="text-xs px-2.5 py-2 rounded-lg bg-[#F5F7F9] border border-[#EAF0F4] text-[#2E475D] font-medium"
                >
                  {block}
                </div>
              )
            )}
          </div>
          <div className="col-span-8 space-y-3">
            <div className="text-[11px] text-[#516F90]">
              Subject:{" "}
              <span className="font-semibold text-[#2E475D]">
                New Spring Collection — Early Access for &#123;&#123;first_name&#125;&#125;
              </span>
            </div>
            <div className="rounded-xl border border-[#EAF0F4] p-4 bg-[#F5F7F9]/60 space-y-2.5">
              <div className="h-3 w-24 rounded bg-[#2E475D]" />
              <div className="h-16 rounded-lg bg-[#FCECE7] border border-[#FF7A59]/25 flex items-center justify-center text-xs font-semibold text-[#FF7A59]">
                Featured Product Banner
              </div>
              <div className="h-2.5 w-full rounded bg-[#EAF0F4]" />
              <div className="h-2.5 w-4/5 rounded bg-[#EAF0F4]" />
              <div className="pt-1">
                <span className="inline-block px-4 py-1.5 rounded-md bg-[#FF7A59] text-white text-xs font-semibold">
                  Shop Collection
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WhatsAppCampaignVisual() {
  return (
    <div
      className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-4"
      role="img"
      aria-label="GrowWhats Official WhatsApp Campaign Manager preview"
    >
      <div className="rounded-xl bg-white border border-[#EAF0F4] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#EAF0F4] flex items-center justify-between bg-[#2E475D] text-white">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#FF7A59]" />
            <span className="text-xs font-bold">WhatsApp Template Campaign</span>
          </div>
          <span className="text-[11px] px-2 py-0.5 rounded bg-white/15">
            Official Cloud API
          </span>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#516F90]">
              Category: <strong className="text-[#2E475D]">Utility / Marketing</strong>
            </span>
            <span className="inline-flex items-center gap-1 text-[#008272] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> Opt-In Verified
            </span>
          </div>
          <div className="rounded-xl bg-[#F5F7F9] border border-[#EAF0F4] p-3.5 space-y-2.5">
            <div className="text-xs text-[#2E475D] leading-relaxed">
              Hello &#123;&#123;1&#125;&#125;, your order <strong>#GW-402</strong> has shipped! Track live delivery updates anytime below.
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1.5 rounded-md bg-white border border-[#EAF0F4] text-xs font-semibold text-[#2E475D]">
                Track Order
              </span>
              <span className="px-3 py-1.5 rounded-md bg-white border border-[#EAF0F4] text-xs font-medium text-[#516F90]">
                Reply STOP to opt out
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            {[
              { label: "Audience", value: "Opted-In" },
              { label: "Schedule", value: "Local Time" },
              { label: "Compliance", value: "Meta Policy" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg bg-[#F5F7F9] p-2 border border-[#EAF0F4]"
              >
                <div className="text-[10px] text-[#516F90]">{item.label}</div>
                <div className="text-xs font-bold text-[#2E475D]">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AutomationWorkflowVisual() {
  return (
    <div
      className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-5"
      role="img"
      aria-label="GrowWhats Visual Email and WhatsApp Automation Workflow preview"
    >
      <div className="space-y-3">
        <div className="rounded-xl bg-white border border-[#EAF0F4] p-3.5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#FCECE7] text-[#FF7A59] flex items-center justify-center shrink-0">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase text-[#FF7A59]">
              Trigger
            </div>
            <div className="text-xs font-bold text-[#2E475D]">
              Contact Submits Form or Abandons Checkout
            </div>
          </div>
        </div>

        <div className="w-0.5 h-4 bg-[#EAF0F4] mx-auto" />

        <div className="rounded-xl bg-white border border-[#EAF0F4] p-3.5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#2E475D] text-white flex items-center justify-center shrink-0">
            <Mail className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase text-[#516F90]">
              Action 1
            </div>
            <div className="text-xs font-bold text-[#2E475D]">
              Send Personalized Email Follow-Up
            </div>
          </div>
        </div>

        <div className="w-0.5 h-4 bg-[#EAF0F4] mx-auto" />

        <div className="rounded-xl bg-white border border-[#EAF0F4] p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#F5F7F9] text-[#2E475D] border border-[#EAF0F4] flex items-center justify-center shrink-0">
              <GitBranch className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase text-[#516F90]">
                Condition (After 24 Hours)
              </div>
              <div className="text-xs font-bold text-[#2E475D]">
                Unopened &amp; WhatsApp Opted-In?
              </div>
            </div>
          </div>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#00BDA5]/15 text-[#008272]">
            Yes
          </span>
        </div>

        <div className="w-0.5 h-4 bg-[#EAF0F4] mx-auto" />

        <div className="rounded-xl bg-[#FCECE7]/60 border border-[#FF7A59]/35 p-3.5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#FF7A59] text-white flex items-center justify-center shrink-0">
            <Send className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase text-[#FF7A59]">
              Action 2
            </div>
            <div className="text-xs font-bold text-[#2E475D]">
              Send Approved WhatsApp Reminder Template
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AiAssistantVisual() {
  return (
    <div
      className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-4"
      role="img"
      aria-label="GrowWhats AI Marketing Assistant copy and campaign generation preview"
    >
      <div className="rounded-xl bg-white border border-[#EAF0F4] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#EAF0F4] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FF7A59]" />
          <span className="text-xs font-bold text-[#2E475D]">
            AI Marketing Assistant
          </span>
        </div>
        <div className="p-4 space-y-3">
          <div className="rounded-lg bg-[#F5F7F9] border border-[#EAF0F4] p-3">
            <div className="text-[11px] font-semibold text-[#516F90] mb-1">
              Campaign Prompt
            </div>
            <div className="text-xs text-[#2E475D] font-medium">
              &ldquo;Announce our weekend workshop to leads who downloaded the syllabus.&rdquo;
            </div>
          </div>
          <div className="space-y-2">
            <div className="rounded-lg border border-[#EAF0F4] p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold text-[#FF7A59]">
                  Email Subject Line Options
                </span>
                <span className="text-[10px] text-[#516F90]">Ready to insert</span>
              </div>
              <p className="text-xs text-[#2E475D]">
                1. Reserve your seat for Saturday&apos;s live workshop
              </p>
              <p className="text-xs text-[#516F90] mt-0.5">
                2. Ready to turn your syllabus into action this weekend?
              </p>
            </div>
            <div className="rounded-lg border border-[#EAF0F4] p-3 bg-[#FCECE7]/35">
              <div className="text-[11px] font-bold text-[#2E475D] mb-1">
                Matching WhatsApp Reminder Draft
              </div>
              <p className="text-xs text-[#516F90]">
                Hi &#123;&#123;first_name&#125;&#125;, seats are filling up for Saturday&apos;s live session. Would you like us to save your spot?
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AnalyticsDashboardVisual() {
  return (
    <div
      className="rounded-2xl border border-[#EAF0F4] bg-[#F5F7F9] p-4"
      role="img"
      aria-label="GrowWhats Cross-Channel Marketing Analytics preview"
    >
      <div className="rounded-xl bg-white border border-[#EAF0F4] p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#FF7A59]" />
            <span className="text-xs font-bold text-[#2E475D]">
              Channel Comparison Report
            </span>
          </div>
          <span className="text-[11px] text-[#516F90]">Illustrative View</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#EAF0F4] p-3 bg-[#F5F7F9]">
            <div className="text-[11px] font-semibold text-[#516F90]">
              Email Campaigns
            </div>
            <div className="text-base font-bold text-[#2E475D] mt-1">
              Delivery &amp; Clicks
            </div>
            <div className="mt-2 h-2 rounded-full bg-[#EAF0F4] overflow-hidden">
              <div className="h-full w-3/4 bg-[#FF7A59] rounded-full" />
            </div>
          </div>
          <div className="rounded-xl border border-[#EAF0F4] p-3 bg-[#F5F7F9]">
            <div className="text-[11px] font-semibold text-[#516F90]">
              WhatsApp Templates
            </div>
            <div className="text-base font-bold text-[#2E475D] mt-1">
              Read &amp; Replies
            </div>
            <div className="mt-2 h-2 rounded-full bg-[#EAF0F4] overflow-hidden">
              <div className="h-full w-11/12 bg-[#00BDA5] rounded-full" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#EAF0F4] p-3 space-y-2">
          <div className="text-[11px] font-semibold text-[#2E475D]">
            Automation Step Funnel
          </div>
          {[
            { step: "1. Workflow Triggered", pct: "100%" },
            { step: "2. Email Delivered", pct: "98%" },
            { step: "3. Conditional Split -> WhatsApp Sent", pct: "42%" },
          ].map((row) => (
            <div
              key={row.step}
              className="flex items-center justify-between text-xs text-[#516F90]"
            >
              <span>{row.step}</span>
              <span className="font-semibold text-[#2E475D]">{row.pct}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
