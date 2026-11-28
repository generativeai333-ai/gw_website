"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  Phone,
  Video,
  MoreVertical,
  Smile,
  Paperclip,
  Send,
  Sparkles,
  CheckCheck,
} from "lucide-react";
import { BrandMark } from "@/components/BrandLogo";

interface ChatStep {
  id: number;
  sender: "ai" | "user" | "typing" | "brochure";
  text?: string;
  time: string;
}

const SEQUENCE: ChatStep[] = [
  {
    id: 1,
    sender: "ai",
    text: "Hi! Welcome to GrowWhats. Looking to connect Email & WhatsApp marketing for your business?",
    time: "10:15 AM",
  },
  {
    id: 2,
    sender: "user",
    text: "Yes! How does GrowWhats help us save on WhatsApp API costs?",
    time: "10:15 AM",
  },
  {
    id: 3,
    sender: "ai",
    text: "We send your campaign by Email first, and only trigger a WhatsApp follow-up for unopened or high-intent contacts.",
    time: "10:16 AM",
  },
  {
    id: 4,
    sender: "typing",
    time: "10:16 AM",
  },
  {
    id: 5,
    sender: "brochure",
    text: "Here's a quick overview of our starter plans & Email + WhatsApp workflow!",
    time: "10:16 AM",
  },
];

export function AiSalesProChatVisual() {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const stepDelays = [1400, 1600, 1800, 1400, 4200];
    const currentDelay = stepDelays[(visibleCount - 1) % stepDelays.length];

    const timer = setTimeout(() => {
      setVisibleCount((prev) => (prev >= SEQUENCE.length ? 1 : prev + 1));
    }, currentDelay);

    return () => clearTimeout(timer);
  }, [visibleCount]);

  const currentMessages = SEQUENCE.slice(0, visibleCount);
  const isTyping =
    currentMessages[currentMessages.length - 1]?.sender === "typing";

  return (
    <div className="flex justify-center">
      <div
        className="w-full max-w-[360px] rounded-[28px] border-4 border-[#2E475D] bg-white shadow-lg overflow-hidden md:rotate-1 hover:rotate-0 transition-transform duration-500"
        role="img"
        aria-label="Animated AI Sales Pro WhatsApp chat preview showing automated lead replies and plan summary"
      >
        {/* Chat Header */}
        <div className="bg-[#2E475D] px-4 py-3 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <ArrowLeft className="w-4 h-4 text-white/80" />
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0">
              <BrandMark dim={24} boxed={false} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold leading-tight">
                  AI Sales Pro
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#FF7A59]" />
              </div>
              <div className="text-[11px] text-[#00BDA5] font-medium leading-tight">
                {isTyping ? "typing..." : "Online"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-white/80">
            <Video className="w-4 h-4" />
            <Phone className="w-4 h-4" />
            <MoreVertical className="w-4 h-4" />
          </div>
        </div>

        {/* Chat Body */}
        <div className="h-[340px] bg-[#F5F7F9] p-3.5 flex flex-col justify-end gap-2.5 overflow-hidden relative">
          <div className="mx-auto mb-auto px-3 py-1 rounded-full bg-white border border-[#EAF0F4] text-[10px] font-semibold text-[#516F90]">
            24-Hour Customer Service Window
          </div>

          {currentMessages.map((msg) => {
            if (msg.sender === "typing") {
              return (
                <div
                  key={msg.id}
                  className="self-start rounded-2xl rounded-tl-xs bg-white border border-[#EAF0F4] px-3.5 py-2.5 shadow-2xs"
                >
                  <div className="flex items-center gap-1">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#516F90] animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#516F90] animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#516F90] animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              );
            }

            if (msg.sender === "user") {
              return (
                <div
                  key={msg.id}
                  className="self-end max-w-[85%] rounded-2xl rounded-tr-xs bg-[#FCECE7] border border-[#FF7A59]/25 px-3.5 py-2 text-xs text-[#2E475D] shadow-2xs transition-opacity duration-300"
                >
                  <p className="leading-snug">{msg.text}</p>
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#516F90]">
                    <span>{msg.time}</span>
                    <CheckCheck className="w-3 h-3 text-[#00BDA5]" />
                  </div>
                </div>
              );
            }

            if (msg.sender === "brochure") {
              return (
                <div
                  key={msg.id}
                  className="self-start max-w-[88%] rounded-2xl rounded-tl-xs bg-white border border-[#EAF0F4] p-2.5 text-xs text-[#2E475D] shadow-2xs space-y-2 transition-opacity duration-300"
                >
                  <div className="rounded-xl bg-[#2E475D] text-white p-2.5 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-semibold">
                      <span className="text-[#FF7A59]">GROWWHATS PLANS</span>
                      <span className="text-[#00BDA5]">Zero Markup</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-center">
                      {[
                        { name: "Free", price: "$0" },
                        { name: "Starter", price: "$19" },
                        { name: "Growth", price: "$49" },
                      ].map((t) => (
                        <div
                          key={t.name}
                          className="rounded-lg bg-white/10 py-1.5 px-1"
                        >
                          <div className="text-[9px] text-white/75">
                            {t.name}
                          </div>
                          <div className="text-[11px] font-bold text-white">
                            {t.price}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="px-1 leading-snug">{msg.text}</p>
                  <div className="px-1 text-[10px] text-[#516F90] text-right">
                    {msg.time}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className="self-start max-w-[85%] rounded-2xl rounded-tl-xs bg-white border border-[#EAF0F4] px-3.5 py-2 text-xs text-[#2E475D] shadow-2xs transition-opacity duration-300"
              >
                <p className="leading-snug">{msg.text}</p>
                <div className="mt-1 text-[10px] text-[#516F90] text-right">
                  {msg.time}
                </div>
              </div>
            );
          })}
        </div>

        {/* Decorative Chat Input Footer */}
        <div className="bg-white border-t border-[#EAF0F4] px-3 py-2.5 flex items-center gap-2">
          <Smile className="w-4 h-4 text-[#516F90] shrink-0" />
          <div className="flex-1 rounded-full bg-[#F5F7F9] border border-[#EAF0F4] px-3 py-1.5 text-xs text-[#516F90]">
            Type a message...
          </div>
          <Paperclip className="w-4 h-4 text-[#516F90] shrink-0" />
          <div className="w-8 h-8 rounded-full bg-[#FF7A59] text-white flex items-center justify-center shrink-0">
            <Send className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
