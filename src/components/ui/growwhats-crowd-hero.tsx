"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { animate, stagger } from "motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { BrandMark } from "@/components/BrandLogo";

export type JourneyEvent = {
  channel: "email" | "whatsapp";
  tag: string;
  tc: "coral" | "teal" | "navy";
  signal: string;
  lab: string;
  line: string;
  rtag: string;
  rc: "coral" | "teal" | "navy";
  reply: string;
};

const JOURNEY_DATA: JourneyEvent[] = [
  {
    channel: "email",
    tag: "Cart Abandoned",
    tc: "coral",
    signal: "Shopper left 2 items in checkout",
    lab: "AI · Email",
    line: "Still thinking it over? Your bag is saved —",
    rtag: "Converted",
    rc: "teal",
    reply: "Checkout completed! Thanks for the reminder",
  },
  {
    channel: "whatsapp",
    tag: "Course Inquiry",
    tc: "teal",
    signal: "Student requested syllabus details",
    lab: "AI · WhatsApp",
    line: "Hi! Here is your syllabus & 6 PM demo link —",
    rtag: "Joined",
    rc: "teal",
    reply: "Got the link, joining the live session!",
  },
  {
    channel: "whatsapp",
    tag: "Unopened Email",
    tc: "navy",
    signal: "Email unopened after 24h · Opted in",
    lab: "Step 2 · WhatsApp",
    line: "Quick heads-up before tonight's offer ends —",
    rtag: "Purchased",
    rc: "coral",
    reply: "Just placed my order on WhatsApp!",
  },
  {
    channel: "email",
    tag: "VIP Restock",
    tc: "coral",
    signal: "Frequent buyer · Wishlist item live",
    lab: "AI · Email",
    line: "Early access: your saved item is back —",
    rtag: "Repeat Order",
    rc: "teal",
    reply: "Grabbed two right away, thank you!",
  },
];

/* Original lightweight inline-SVG customer characters (zero external URLs) */
function makePersonSvg(
  shirt: string,
  hair: string,
  skin: string,
  accent: string,
  hairStyle: "short" | "bob" | "bun" | "wave"
) {
  const hairPath =
    hairStyle === "bob"
      ? `<path d="M52 54 C52 24, 108 24, 108 54 L112 88 C104 92, 98 86, 98 76 L62 76 C62 86, 56 92, 48 88 Z" fill="${hair}"/>`
      : hairStyle === "bun"
      ? `<circle cx="80" cy="24" r="14" fill="${hair}"/><path d="M54 54 C54 28, 106 28, 106 54 C96 42, 64 42, 54 54 Z" fill="${hair}"/>`
      : hairStyle === "wave"
      ? `<path d="M52 56 C50 24, 110 22, 108 56 C102 44, 62 42, 52 56 Z" fill="${hair}"/><circle cx="104" cy="48" r="10" fill="${hair}"/>`
      : `<path d="M54 54 C54 28, 106 28, 106 54 C96 42, 64 42, 54 54 Z" fill="${hair}"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 216" fill="none">
    <ellipse cx="80" cy="204" rx="34" ry="7" fill="#2E475D" opacity="0.1"/>
    <path d="M58 158 L54 202 M102 158 L106 202" stroke="#2E475D" stroke-width="14" stroke-linecap="round"/>
    <path d="M48 112 C48 94, 112 94, 112 112 L118 164 C118 170, 42 170, 42 164 Z" fill="${shirt}"/>
    <path d="M46 112 L34 148 M114 112 L126 146" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
    <circle cx="33" cy="150" r="6" fill="${skin}"/>
    <circle cx="127" cy="148" r="6" fill="${skin}"/>
    <rect x="69" y="80" width="22" height="18" rx="8" fill="${skin}"/>
    <circle cx="80" cy="60" r="24" fill="${skin}"/>
    ${hairPath}
    <circle cx="72" cy="60" r="2.6" fill="#2E475D"/>
    <circle cx="88" cy="60" r="2.6" fill="#2E475D"/>
    <path d="M74 70 Q80 75 86 70" stroke="#2E475D" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <circle cx="96" cy="126" r="5" fill="${accent}" opacity="0.9"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const CUSTOMER_AVATARS = [
  makePersonSvg("#2E475D", "#1F3242", "#F2C6A0", "#FF7A59", "short"),
  makePersonSvg("#FF7A59", "#2E475D", "#D99B72", "#FFFFFF", "bob"),
  makePersonSvg("#00BDA5", "#1F3242", "#F5D0B5", "#FFFFFF", "bun"),
  makePersonSvg("#516F90", "#2E475D", "#C6865C", "#FF7A59", "wave"),
  makePersonSvg("#2E475D", "#3D2B1F", "#E8B892", "#00BDA5", "bob"),
  makePersonSvg("#FF7A59", "#1F3242", "#F5D0B5", "#2E475D", "short"),
  makePersonSvg("#009E8B", "#2E475D", "#D99B72", "#FCECE7", "wave"),
  makePersonSvg("#516F90", "#1F3242", "#F2C6A0", "#00BDA5", "bun"),
];

const CSS = `
.gwh{--base:#F5F7F9;--c1:#FCECE7;--c2:#EAF0F4;--c3:#D8F3EF;--c4:#FFF5F2;--coral-rgb:255,122,89;--teal-rgb:0,189,165;--coral:#FF7A59;--coral-deep:#E86647;--teal:#00BDA5;--navy:#2E475D;--muted:#516F90;--panel:#FFFFFF}
.gwh,.gwh *{box-sizing:border-box}
.gwh{position:relative;width:100%;height:890px;min-height:860px;overflow:hidden;background:var(--base);color:var(--navy);font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased;border-bottom:1px solid #EAF0F4}
.gwh .bg{position:absolute;inset:0;overflow:hidden;background:var(--base)}
.gwh .bg i{position:absolute;border-radius:50%;filter:blur(80px);opacity:.45;will-change:transform}
.gwh .b1{left:-14%;top:48%;width:58%;height:84%;background:var(--c1);animation:gwh-d1 24s ease-in-out infinite alternate}
.gwh .b2{left:24%;top:58%;width:54%;height:76%;background:var(--c2);animation:gwh-d2 28s ease-in-out infinite alternate}
.gwh .b3{right:-16%;top:42%;width:56%;height:88%;background:var(--c3);animation:gwh-d3 26s ease-in-out infinite alternate}
.gwh .b4{left:52%;top:52%;width:26%;height:36%;background:var(--c4);animation:gwh-d2 20s ease-in-out infinite alternate-reverse}
.gwh .dome{position:absolute;left:-28%;right:-28%;top:-52%;height:112%;border-radius:50%;background:radial-gradient(closest-side,#FFFFFF 66%,rgba(255,255,255,.88) 80%,rgba(255,255,255,0) 100%)}
.gwh .grain{position:absolute;inset:0;width:100%;height:100%;opacity:.045;pointer-events:none}
@keyframes gwh-d1{to{transform:translate(9%,-7%) scale(1.08)}}
@keyframes gwh-d2{to{transform:translate(-8%,-5%) scale(1.1)}}
@keyframes gwh-d3{to{transform:translate(-7%,6%) scale(1.06)}}
.gwh .fx{position:absolute;z-index:3;left:0;top:0;width:100%;height:100%;pointer-events:none}
.gwh .hero{position:relative;z-index:6;max-width:1120px;margin:0 auto;padding:28px 20px 0;text-align:center}
.gwh .kick{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:#FCECE7;border:1px solid rgba(255,122,89,.28);font-size:12px;font-weight:700;letter-spacing:.04em;color:var(--navy)}
.gwh h1{margin:14px auto 0;font-family:var(--font-jakarta),ui-sans-serif,system-ui,sans-serif;font-size:clamp(30px,5vw,62px);line-height:1.06;letter-spacing:-.03em;font-weight:800;color:var(--navy);max-width:920px}
.gwh h1 .w{display:inline-block}
.gwh h1 em{font-style:normal;color:var(--coral)}
.gwh .ph{position:relative;white-space:nowrap}
.gwh .ph::after{content:"";position:absolute;z-index:-1;left:-.04em;right:-.04em;bottom:.06em;height:.24em;border-radius:.08em;background:rgba(255,122,89,.22);transform:scaleX(0);transform-origin:0 50%;opacity:0}
.gwh .ph.p2::after{background:rgba(0,189,165,.22)}
.gwh .ph.hit::after{animation:gwh-mark 1.8s cubic-bezier(.5,0,.2,1)}
.gwh .ph.lit::after{transform:none;opacity:1}
@keyframes gwh-mark{0%{transform:scaleX(0);opacity:1}28%{transform:scaleX(1);opacity:1}76%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
.gwh .lead{max-width:700px;margin:16px auto 0;font-size:clamp(15px,1.5vw,18px);line-height:1.6;color:var(--muted)}
.gwh .ctas{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:22px}
.gwh .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 22px;border-radius:10px;border:1px solid #EAF0F4;background:rgba(255,255,255,.9);color:var(--navy);font-size:15px;font-weight:600;transition:all .25s cubic-bezier(.22,1,.36,1)}
.gwh .btn:hover{background:#FFFFFF;border-color:#d2dde6}
.gwh .btn.pri{border-color:transparent;background:var(--coral);color:#fff;box-shadow:0 12px 24px -10px rgba(255,122,89,.65)}
.gwh .btn.pri:hover{background:var(--coral-deep);transform:translateY(-1px)}
.gwh .trust{margin-top:14px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;font-size:12.5px;color:var(--muted)}
.gwh .beacon{position:absolute;z-index:5;left:50%;top:444px;width:58px;height:58px;margin-left:-29px}
.gwh .btile{width:100%;height:100%;border-radius:16px;background:#1D334A;display:grid;place-items:center;box-shadow:0 0 0 5px rgba(255,255,255,.85),0 0 0 6px rgba(46,71,93,.15),0 18px 34px -12px rgba(46,71,93,.5)}
.gwh .compose{position:absolute;z-index:5;left:50%;top:514px;pointer-events:none}
.gwh .cen{position:absolute;left:0;top:0;transform:translateX(-50%);width:max-content;max-width:92vw}
.gwh .cbox{display:flex;align-items:center;gap:8px;height:32px;padding:0 14px 0 6px;border-radius:999px;background:rgba(255,255,255,.96);border:1px solid #EAF0F4;box-shadow:0 14px 30px -14px rgba(46,71,93,.35);font-size:13px;color:var(--navy);white-space:nowrap;transform:scale(0);transform-origin:50% 0}
.gwh .cbox .lab{height:21px;padding:0 9px;border-radius:999px;background:#FCECE7;color:var(--coral-deep);font-size:11px;font-weight:700;line-height:21px}
.gwh .cbox .lab.wa{background:rgba(0,189,165,.14);color:#008272}
.gwh .caret{width:1.5px;height:14px;margin-left:-4px;background:var(--coral);animation:gwh-blink 1s steps(1) infinite}
@keyframes gwh-blink{50%{opacity:0}}
.gwh .crowd{position:absolute;z-index:2;left:0;right:0;top:545px;height:345px;pointer-events:none}
.gwh .pw{position:absolute;left:0}
.gwh .pe{width:100%;height:100%;will-change:transform;transform-origin:50% 88%}
.gwh .hp{position:relative;width:100%;height:100%}
.gwh .pw img{display:block;width:100%;height:100%;transition:filter .45s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.gwh .ok{position:absolute;left:64%;top:8%;width:24px;height:24px;border-radius:50%;background:var(--teal);box-shadow:0 0 0 2.5px #fff,0 6px 12px -4px rgba(0,189,165,.55);display:grid;place-items:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.7,.5,1)}
.gwh .ok svg{width:13px;height:13px}
.gwh .pw.done .ok{transform:scale(1)}
.gwh .tip{position:absolute;z-index:4;left:0;top:0;pointer-events:none;will-change:transform}
.gwh .tip .cen{top:auto;bottom:0}
.gwh .tbox{position:relative;display:flex;align-items:center;gap:8px;height:36px;padding:0 13px 0 7px;border-radius:12px;background:var(--panel);border:1px solid #EAF0F4;box-shadow:0 18px 40px -16px rgba(46,71,93,.35),0 2px 6px -2px rgba(46,71,93,.1);font-size:12.5px;font-weight:600;color:var(--navy);white-space:nowrap;transform:scale(0);transform-origin:50% 100%}
.gwh .tbox::after{content:"";position:absolute;left:50%;bottom:-5px;width:9px;height:9px;margin-left:-5px;background:var(--panel);border-right:1px solid #EAF0F4;border-bottom:1px solid #EAF0F4;transform:rotate(45deg)}
.gwh .tbox.reply{font-weight:500}
.gwh .tg{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:6px;font-size:11.5px;font-weight:700}
.gwh .tg.coral{color:#C94D30;background:#FCECE7}
.gwh .tg.teal{color:#007D6D;background:rgba(0,189,165,.14)}
.gwh .tg.navy{color:#2E475D;background:#EAF0F4}
@media (max-width:767px){
  .gwh{height:820px;min-height:820px}
  .gwh .hero{padding:22px 16px 0}
  .gwh .ph{white-space:normal}
  .gwh .beacon{top:454px}
  .gwh .compose{top:520px}
  .gwh .crowd{top:545px;height:275px}
  .gwh .tbox{font-size:11.5px;max-width:90vw;padding:0 10px 0 6px}
}
@media (prefers-reduced-motion:reduce){.gwh *{animation:none!important;transition:none!important}}
`;

export function GrowWhatsCrowdHero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const $ = (s: string) => root.querySelector(s) as HTMLElement;
    const frozen =
      !!navigator.webdriver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const A: typeof animate | null = frozen ? null : animate;

    let seed = frozen ? 11 : (Math.random() * 1e9) | 0;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const ease = (k: number) =>
      k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

    const fx = $(".fx") as HTMLCanvasElement;
    const g = fx.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = root.clientWidth;
    let H = root.clientHeight;
    const size = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      fx.width = W * dpr;
      fx.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(root);

    const isMobile = () => W < 768;
    const getBY = () => (isMobile() ? 483 : 473);
    const getTOP = () => 545;
    const getBH = () => (isMobile() ? 275 : 345);

    const crowd = $(".crowd");
    interface Person {
      el: HTMLElement;
      pe: HTMLElement;
      hp: HTMLElement;
      img: HTMLImageElement;
      t: number;
      depth: number;
      w: number;
      h: number;
      dir: number;
      speed: number;
      x: number;
      v: number;
      state: "walk" | "locked" | "read";
      reached: boolean;
      ph: number;
      f: number;
      bob: number;
      px: number;
    }

    const P: Person[] = [];
    crowd.innerHTML = "";

    const fade = (p: Person) =>
      `blur(${Math.max(0, (70 - p.t) * 0.035).toFixed(2)}px) opacity(${(
        0.55 +
        0.45 * p.depth
      ).toFixed(2)})`;

    function place(p: Person, anywhere: boolean) {
      p.t = 30 + rnd() * 52;
      p.depth = (p.t - 30) / 52;
      p.w = (isMobile() ? 98 : 132) + (p.t - 30) * 2.1;
      p.h = p.w * 1.35;
      p.dir = rnd() < 0.5 ? 1 : -1;
      p.speed = 96 / (13 + rnd() * 24);
      p.x = anywhere ? -4 + rnd() * 108 : p.dir > 0 ? -10 : 110;
      p.v = 1;
      p.state = "walk";
      p.reached = false;
      p.ph = rnd() * 6.283;
      p.f = 1.4 + p.speed * 0.22;
      p.bob = 0;
      p.px = (p.x / 100) * W;
      p.el.className = "pw";
      p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(
        1
      )}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`;
      p.img.src = CUSTOMER_AVATARS[(rnd() * CUSTOMER_AVATARS.length) | 0];
      p.img.style.filter = fade(p);
      p.img.style.transform = `scaleX(${p.dir})`;
    }

    const count = W < 640 ? 22 : 34;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.innerHTML =
        '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>';
      crowd.appendChild(el);
      const pe = el.firstChild as HTMLElement;
      const hp = pe.firstChild as HTMLElement;
      const img = el.querySelector("img")!;
      const p: Person = {
        el,
        pe,
        hp,
        img,
        t: 0,
        depth: 0,
        w: 0,
        h: 0,
        dir: 1,
        speed: 0,
        x: 0,
        v: 1,
        state: "walk",
        reached: false,
        ph: 0,
        f: 0,
        bob: 0,
        px: 0,
      };
      place(p, true);
      P.push(p);
    }

    const head = (p: Person) => [
      p.px,
      getTOP() + (getBH() * p.t) / 100 - p.h / 2 + p.h * 0.28 + p.bob,
    ];

    interface Slot {
      tip: HTMLDivElement;
      box: HTMLElement;
      p: Person | null;
      d: JourneyEvent;
      t0: number;
      st: number;
      ly: number;
      hx: number;
      ty: number;
    }

    const S: Slot[] = [0, 1, 2].map(() => {
      const tip = document.createElement("div");
      tip.className = "tip";
      tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>';
      root.appendChild(tip);
      return {
        tip,
        box: tip.querySelector(".tbox") as HTMLElement,
        p: null,
        d: JOURNEY_DATA[0],
        t0: 0,
        st: 0,
        ly: 0,
        hx: 0,
        ty: 0,
      };
    });

    const btile = $(".btile");
    const cbox = $(".cbox");
    const clab = $(".cbox .lab");
    const ctxt = $(".cbox .txt");
    let comp: { d: JourneyEvent; t0: number; n: number } | null = null;

    const pop = (el: HTMLElement, on: boolean) => {
      if (A) {
        A(
          el,
          { scale: on ? [0, 1] : [1, 0], opacity: on ? [0, 1] : [1, 0] },
          on
            ? { type: "spring", stiffness: 420, damping: 22 }
            : { duration: 0.2 }
        );
      } else {
        el.style.transform = `scale(${on ? 1 : 0})`;
        el.style.opacity = on ? "1" : "0";
      }
    };

    const flip = (s: Slot) => {
      const d = s.d;
      const set = () => {
        s.box.className = "tbox reply";
        s.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>&ldquo;${d.reply}&rdquo;`;
      };
      if (A) {
        A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: "easeIn" }).then(
          () => {
            set();
            A(
              s.box,
              { rotateX: [-90, 0] },
              { type: "spring", stiffness: 480, damping: 20 }
            );
          }
        );
      } else {
        set();
      }
    };

    const hop = (p: Person) => {
      if (A)
        A(
          p.hp,
          { y: [0, -22, 0], scale: [1, 1.06, 1] },
          { duration: 0.6, ease: [0.3, 0, 0.3, 1] }
        );
    };
    const bump = (k: number) => {
      if (A)
        A(
          btile,
          { scale: [1, k, 1] },
          { duration: 0.45, ease: [0.3, 0, 0.2, 1] }
        );
    };
    const hit = (c: string) => {
      if (frozen) return;
      const e = $("." + c);
      if (!e) return;
      e.classList.remove("hit");
      void e.offsetWidth;
      e.classList.add("hit");
    };

    let side = 1;
    let di = 0;
    let nextAt = 0.6;

    function pick() {
      const act = S.filter((s) => s.p).map((s) => s.p!.px);
      const cx = W / 2;
      const ok = (p: Person) => {
        if (p.state !== "walk" || p.reached || p.t < 42) return false;
        const f = p.px + ((p.dir * p.speed) / 100) * W * 2.2;
        return (
          p.px > W * 0.14 &&
          p.px < W * 0.86 &&
          f > W * 0.1 &&
          f < W * 0.9 &&
          Math.abs(p.px - cx) > (isMobile() ? 55 : 115) &&
          act.every((a) => Math.abs(a - p.px) > (isMobile() ? 180 : 340))
        );
      };
      let c = P.filter(ok);
      const pref = c.filter((p) => (p.px - cx) * side > 0);
      if (pref.length) c = pref;
      if (!c.length) return null;
      side = -side;
      return c[(rnd() * c.length) | 0];
    }

    function start(now: number) {
      const s = S.find((slot) => !slot.p);
      if (!s) {
        nextAt = now + 0.2;
        return;
      }
      const p = pick();
      if (!p) {
        nextAt = now + 0.3;
        return;
      }
      s.p = p;
      s.d = JOURNEY_DATA[di++ % JOURNEY_DATA.length];
      s.t0 = now;
      s.st = 0;
      s.ly = 0;
      nextAt = now + 2.3;
      p.state = "locked";
      p.el.style.zIndex = "200";
      p.img.style.filter = "none";
      p.img.style.transform = `scaleX(${p.dir}) scale(1.07)`;
    }

    const drawEmailEnvelope = (
      x: number,
      y: number,
      rot: number,
      sc: number,
      col: string,
      glow: string
    ) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.scale(sc, sc);
      g.globalAlpha = 1;
      g.setLineDash([]);
      g.shadowColor = glow;
      g.shadowBlur = 16;
      g.fillStyle = "#FFFFFF";
      g.strokeStyle = col;
      g.lineWidth = 2.2;
      g.lineJoin = "round";
      g.beginPath();
      g.roundRect(-15, -10.5, 30, 21, 4);
      g.fill();
      g.shadowBlur = 0;
      g.stroke();
      g.beginPath();
      g.moveTo(-12.5, -7.5);
      g.lineTo(0, 2.5);
      g.lineTo(12.5, -7.5);
      g.stroke();
      g.restore();
    };

    const drawWhatsAppBubble = (
      x: number,
      y: number,
      rot: number,
      sc: number,
      col: string,
      glow: string
    ) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.scale(sc, sc);
      g.globalAlpha = 1;
      g.setLineDash([]);
      g.shadowColor = glow;
      g.shadowBlur = 16;
      g.fillStyle = col;
      g.beginPath();
      g.roundRect(-14, -11, 28, 20, 6);
      g.fill();
      g.beginPath();
      g.moveTo(-9, 8);
      g.lineTo(-13, 14);
      g.lineTo(-3, 9);
      g.fill();
      g.shadowBlur = 0;
      g.fillStyle = "#FFFFFF";
      g.beginPath();
      g.arc(-6, -1, 2, 0, Math.PI * 2);
      g.arc(0, -1, 2, 0, Math.PI * 2);
      g.arc(6, -1, 2, 0, Math.PI * 2);
      g.fill();
      g.restore();
    };

    function drawReach(s: Slot, a: number, now: number, hx: number, hy: number) {
      const p = s.p!;
      const isWa = s.d.channel === "whatsapp";
      const rgb = isWa ? "0,189,165" : "255,122,89";
      const col = `rgb(${rgb})`;
      const al = (o: number) => `rgba(${rgb},${o})`;

      const BY = getBY();
      const P0 = [W / 2, BY];
      const P1 = [
        (P0[0] + hx) / 2,
        Math.min(BY, hy) - (26 + Math.abs(hx - P0[0]) * 0.07),
      ];
      const B = (u: number) => {
        const v = 1 - u;
        return [
          v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
          v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
        ];
      };
      const seg = (u0: number, u1: number, n: number) => {
        g.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = B(u0 + ((u1 - u0) * i) / n);
          if (i) g.lineTo(q[0], q[1]);
          else g.moveTo(q[0], q[1]);
        }
        g.stroke();
      };

      g.strokeStyle = col;
      g.lineCap = "round";

      if (a < 3.75) {
        const R = p.w * 0.25;
        const k = Math.min(1, a / 0.5);
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.translate(hx, hy);
        g.rotate(now * 1.2);
        g.globalAlpha = 0.9 * k;
        g.lineWidth = 2;
        g.setLineDash([R * 0.5, R * 0.28]);
        g.beginPath();
        g.arc(0, 0, R * (2.2 - 1.2 * e), 0, 6.2832);
        g.stroke();
        g.restore();
      }

      if (a < 6.2) {
        g.save();
        g.lineWidth = 1.4;
        if (a < 3.75) {
          g.globalAlpha = 0.55;
          g.setLineDash([3, 6]);
          g.lineDashOffset = -now * 24;
          seg(0, Math.min(1, a / 0.6), 28);
        } else {
          g.globalAlpha = 0.35 * Math.min(1, (6.2 - a) / 0.4);
          seg(0, 1, 28);
        }
        g.restore();
      }

      if (a >= 2.9 && a < 3.75) {
        const u = ease((a - 2.9) / 0.85);
        g.save();
        g.shadowColor = al(0.75);
        g.shadowBlur = 14;
        for (let i = 0; i < 14; i++) {
          const u1 = u - (0.46 * i) / 14;
          const u0 = u - (0.46 * (i + 1)) / 14;
          if (u1 <= 0) break;
          const f = 1 - i / 14;
          g.globalAlpha = f * 0.22;
          g.lineWidth = 14 * f;
          seg(Math.max(0, u0), u1, 3);
          g.globalAlpha = f * 0.95;
          g.lineWidth = 5 * f + 1;
          seg(Math.max(0, u0), u1, 3);
        }
        g.restore();
        const q = B(u);
        const q2 = B(Math.min(1, u + 0.02));
        const dx = q2[0] - q[0];
        const rot =
          Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) *
          (dx >= 0 ? 1 : -1) *
          0.5;
        const sc = Math.min(1, (a - 2.9) / 0.15);
        if (isWa) drawWhatsAppBubble(q[0], q[1], rot, sc, col, al(0.55));
        else drawEmailEnvelope(q[0], q[1], rot, sc, col, al(0.55));
      }

      if (a >= 3.75 && a < 4.4) {
        const k = (a - 3.75) / 0.65;
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.globalAlpha = 1 - k;
        g.lineWidth = 2.5;
        g.beginPath();
        g.arc(hx, hy, p.w * 0.2 + e * p.w * 0.3, 0, 6.2832);
        g.stroke();
        g.lineWidth = 2;
        for (let i = 0; i < 10; i++) {
          const an = (i / 10) * 6.2832 + s.t0;
          const r0 = p.w * 0.28 + e * p.w * 0.2;
          const r1 = r0 + 11 * (1 - k);
          g.beginPath();
          g.moveTo(hx + Math.cos(an) * r0, hy + Math.sin(an) * r0);
          g.lineTo(hx + Math.cos(an) * r1, hy + Math.sin(an) * r1);
          g.stroke();
        }
        g.restore();
      }

      if (a >= 5.3 && a < 6) {
        const u = 1 - ease((a - 5.3) / 0.7);
        g.save();
        for (let i = 0; i < 8; i++) {
          const u0 = u + (0.22 * i) / 8;
          const u1 = u + (0.22 * (i + 1)) / 8;
          if (u0 >= 1) break;
          g.globalAlpha = (1 - i / 8) * 0.7;
          g.lineWidth = 3 * (1 - i / 10);
          seg(u0, Math.min(1, u1), 3);
        }
        const q = B(u);
        g.globalAlpha = 1;
        g.shadowColor = al(0.8);
        g.shadowBlur = 12;
        g.fillStyle = col;
        g.beginPath();
        g.arc(q[0], q[1], 6, 0, 6.2832);
        g.fill();
        g.shadowBlur = 0;
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(q[0], q[1], 2.4, 0, 6.2832);
        g.fill();
        g.restore();
      }
    }

    let mx = 0;
    let tmx = 0;
    const onMove = (e: PointerEvent) => {
      tmx = (e.clientX - root.getBoundingClientRect().left) / W - 0.5;
    };
    window.addEventListener("pointermove", onMove);

    function tick(now: number, dt: number, draw: boolean) {
      mx += (tmx - mx) * Math.min(1, dt * 4);
      for (const p of P) {
        const tv = p.state === "walk" ? 1 : p.state === "locked" ? 0.45 : 0;
        p.v += (tv - p.v) * Math.min(1, dt * 5);
        p.x += p.dir * p.speed * p.v * dt;
        if ((p.x > 111 || p.x < -11) && p.state === "walk") place(p, false);
        const s = Math.sin(now * Math.PI * p.f + p.ph);
        p.bob = -Math.abs(s) * (1.5 + 2.4 * p.depth) * p.v;
        p.px = (p.x / 100) * W - mx * p.depth * W * 0.02;
        if (draw) {
          p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(
            1
          )}px,${(-p.h / 2 + p.bob).toFixed(1)}px,0) rotate(${(
            s *
            0.7 *
            p.v
          ).toFixed(2)}deg)`;
        }
      }
      if (now >= nextAt) start(now);
      if (draw) g.clearRect(0, 0, W, H);
      for (const s of S) {
        if (!s.p) continue;
        const a = now - s.t0;
        const p = s.p;
        const d = s.d;
        const alCol =
          d.channel === "whatsapp" ? "rgba(0,189,165,0.55)" : "rgba(255,122,89,0.55)";

        if (s.st < 1 && a >= 0.9) {
          s.st = 1;
          s.box.className = "tbox";
          s.box.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span>${d.signal}`;
          pop(s.box, true);
        }
        if (s.st < 2 && a >= 1.8) {
          s.st = 2;
          comp = { d, t0: now, n: -1 };
          clab.className = d.channel === "whatsapp" ? "lab wa" : "lab";
          clab.textContent = d.lab;
          ctxt.textContent = "";
          pop(cbox, true);
        }
        if (s.st < 3 && a >= 2.9) {
          s.st = 3;
          if (comp && comp.d === d) {
            pop(cbox, false);
            comp = null;
          }
          bump(1.15);
          hit("p1");
        }
        if (s.st < 4 && a >= 3.75) {
          s.st = 4;
          p.state = "read";
          p.reached = true;
          p.img.style.filter = `drop-shadow(0 0 12px ${alCol})`;
          hop(p);
        }
        if (s.st < 5 && a >= 4.45) {
          s.st = 5;
          flip(s);
          hit("p2");
        }
        if (s.st < 6 && a >= 6) {
          s.st = 6;
          bump(1.1);
          p.el.classList.add("done");
        }
        if (s.st < 7 && a >= 6.7) {
          s.st = 7;
          pop(s.box, false);
          p.state = "walk";
          p.el.style.zIndex = String(p.t | 0);
          p.img.style.transform = `scaleX(${p.dir})`;
          p.img.style.filter = `drop-shadow(0 0 6px ${alCol})`;
        }
        if (a >= 7.1) {
          s.p = null;
          continue;
        }
        if (draw) {
          const [hx, hy] = head(p);
          s.hx = hx;
          s.ty = hy - p.h * 0.2 - 12;
          let lift = 0;
          for (const o of S) {
            if (
              o !== s &&
              o.p &&
              o.t0 < s.t0 &&
              Math.abs(o.hx - hx) < 320 &&
              Math.abs(o.ty - s.ty) < 46
            ) {
              lift = -46;
            }
          }
          s.ly += (lift - s.ly) * Math.min(1, dt * 8);
          const pad = isMobile() ? 165 : 190;
          const tipX = Math.max(pad, Math.min(W - pad, hx));
          s.tip.style.transform = `translate(${tipX.toFixed(1)}px,${(
            s.ty + s.ly
          ).toFixed(1)}px)`;
          drawReach(s, a, now, hx, hy);
        }
      }
      if (comp) {
        const L = comp.d.line;
        const n = Math.ceil(Math.min(1, (now - comp.t0) / 0.8) * L.length);
        if (n !== comp.n) {
          comp.n = n;
          ctxt.textContent = L.slice(0, n);
        }
      }
    }

    let raf = 0;
    if (frozen) {
      let i = 0;
      for (; i < 1500; i++) {
        tick(i / 60, 1 / 60, false);
        if (
          i > 420 &&
          S.filter((s) => s.p).length > 1 &&
          S.some((s) => s.p && i / 60 - s.t0 > 3.32 && i / 60 - s.t0 < 3.4)
        ) {
          break;
        }
      }
      tick(i / 60, 0, true);
      $(".p1")?.classList.add("lit");
    } else {
      animate(
        root.querySelectorAll("h1 .w"),
        { opacity: [0, 1], y: [24, 0] },
        { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: stagger(0.06) }
      );
      animate(
        root.querySelectorAll(".kick,.lead,.ctas,.trust"),
        { opacity: [0, 1], y: [14, 0] },
        {
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
          delay: stagger(0.08, { startDelay: 0.2 }),
        }
      );
      animate(
        btile,
        { scale: [0, 1] },
        { type: "spring", stiffness: 300, damping: 16, delay: 0.45 }
      );
      animate(crowd, { opacity: [0, 1] }, { duration: 0.8 });

      let last = performance.now();
      let now = 0;
      const loop = (ms: number) => {
        const dt = Math.min(0.25, Math.max(0, (ms - last) / 1000));
        last = ms;
        now += dt;
        tick(now, dt, true);
        raf = requestAnimationFrame(loop);
      };
      loop(last);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      S.forEach((s) => s.tip.remove());
      crowd.innerHTML = "";
    };
  }, []);

  return (
    <section ref={ref} className="gwh">
      <style>{CSS}</style>
      <div className="bg" aria-hidden="true">
        <i className="b1" />
        <i className="b2" />
        <i className="b3" />
        <i className="b4" />
        <div className="dome" />
        <svg className="grain">
          <filter id="gwh-n">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".8"
              numOctaves={2}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#gwh-n)" />
        </svg>
      </div>

      <div className="hero">
        <span className="kick">
          <Sparkles className="w-3.5 h-3.5 text-[#FF7A59]" />
          AI-POWERED EMAIL &amp; WHATSAPP MARKETING
        </span>
        <h1>
          <span className="ph p1">
            <span className="w">Turn</span> <span className="w">Leads</span>{" "}
            <span className="w">Into</span>{" "}
            <span className="w">Customers—</span>
          </span>{" "}
          <span className="ph p2">
            <em>
              <span className="w">and</span> <span className="w">Repeat</span>{" "}
              <span className="w">Buyers.</span>
            </em>
          </span>
        </h1>
        <p className="lead">
          Start with email. Automatically follow up on WhatsApp when opted-in
          contacts haven&apos;t engaged or show high intent. Let AI help craft
          campaigns, automate journeys, and keep customers coming back.
        </p>
        <div className="ctas">
          <a href="https://app.growwhats.com/signup" className="btn pri">
            Start Free
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link href="#platform-overview" className="btn">
            See How It Works
          </Link>
        </div>
        <div className="trust">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#00BDA5]" />
            No credit card required
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#00BDA5]" />
            Official WhatsApp Cloud API ready
          </span>
        </div>
      </div>

      <div className="crowd" aria-hidden="true" />
      <canvas className="fx" aria-hidden="true" />

      <div className="beacon" aria-hidden="true">
        <div className="btile">
          <BrandMark dim={34} boxed={false} />
        </div>
      </div>

      <div className="compose" aria-hidden="true">
        <div className="cen">
          <div className="cbox">
            <span className="lab" />
            <span className="txt" />
            <i className="caret" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default GrowWhatsCrowdHero;
