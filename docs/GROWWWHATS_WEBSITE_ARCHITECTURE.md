# GrowWhats — Website Information Architecture & Design System

**Date:** November 27, 2026  
**Framework Recommendation:** Next.js (App Router, TypeScript, Tailwind CSS) — optimal for static/SSR SEO metadata, semantic HTML, fast Core Web Vitals, built-in `sitemap.ts` and `robots.ts`, and modular SaaS marketing components.

---

## 1. Navigation Architecture

### Main Navigation (Header)
1. **Product** (Dropdown)
   - Email Marketing (`/email-marketing`)
   - WhatsApp Marketing (`/whatsapp-marketing`)
   - Marketing Automation (`/marketing-automation`)
   - AI Marketing Assistant (`/ai-marketing-assistant`)
   - Marketing Analytics (`/marketing-analytics`)
2. **Solutions** (Dropdown)
   - Solutions Overview (`/solutions`)
   - E-commerce (`/solutions/ecommerce`)
   - Education (`/solutions/education`)
   - Marketing Agencies (`/solutions/agencies`)
   - Small Businesses (`/solutions/small-business`)
   - Professional Services (`/solutions/professional-services`)
3. **Resources** (Dropdown)
   - Resources Hub (`/resources`)
   - Blog (`/resources/blog`)
4. **Pricing** (`/pricing`)
5. **About** (`/about`)
6. **Contact** (`/contact`)

### Right-Side Utility Actions
- **Sign In** → `/contact?intent=signin` (or clearly defined integration point `/auth/signin` placeholder notice — since the SaaS app backend is not yet connected in this repository, we route to a clean, honest Sign In / Early Access integration page `/signin` and `/start-free` rather than fake authentication).
- **Start Free** → `/start-free` (Primary Coral Orange `#FF7A59` CTA button).

---

## 2. Complete Route Map

| Route | Page Purpose |
| :--- | :--- |
| `/` | Homepage (17-section conversion-focused narrative) |
| `/email-marketing` | Email Marketing product page |
| `/whatsapp-marketing` | Official WhatsApp Business Platform Marketing page |
| `/marketing-automation` | Visual Email + WhatsApp Workflow Builder page |
| `/ai-marketing-assistant` | AI Assistant capabilities + Future Strategy Agent roadmap |
| `/marketing-analytics` | Campaign & Automation Analytics page |
| `/solutions` | Solutions overview hub |
| `/solutions/ecommerce` | E-commerce & D2C solutions |
| `/solutions/education` | Education & Coaching solutions |
| `/solutions/agencies` | Digital Marketing Agencies solutions |
| `/solutions/small-business` | Small & Medium Businesses solutions |
| `/solutions/professional-services` | Professional Services solutions |
| `/pricing` | Proposed transparent SaaS pricing + Meta WhatsApp usage guide |
| `/resources` | Marketing Guides, Templates, Help Center overview |
| `/resources/blog` | SEO Blog index with categories & 15+ article briefs |
| `/about` | Mission, vision, approach, and commitment |
| `/contact` | Contact & demo/early-access request form |
| `/start-free` | Onboarding / Free plan registration integration point |
| `/signin` | Workspace Sign In integration point |
| `/privacy-policy` | Draft Privacy Policy (for legal review) |
| `/terms-of-service` | Draft Terms of Service (for legal review) |

---

## 3. Visual Design System Tokens

- **Colors:**
  - `--gw-coral`: `#FF7A59` (Primary Accent — Logo, primary CTAs, active nav, key highlights)
  - `--gw-coral-hover`: `#E86647`
  - `--gw-coral-tint`: `#FCECE7` (Soft badge & callout surface)
  - `--gw-navy`: `#2E475D` (Primary Text — Headings, nav, body copy, dashboard headers)
  - `--gw-navy-dark`: `#1F3242`
  - `--gw-bg`: `#FFFFFF`
  - `--gw-surface`: `#F5F7F9` (Alternating section background)
  - `--gw-border`: `#EAF0F4` (Card & divider borders)
  - `--gw-teal`: `#00BDA5` (Positive metric indicator in product visuals)
- **Typography:**
  - Headings: `Plus Jakarta Sans` (`600`, `700`, `800`)
  - Body: `Inter` (`400`, `500`, `600`)
- **Product Visuals (Marketing Illustrations):**
  All 5 product visuals (Omnichannel Hero Dashboard, Email Builder, WhatsApp Campaign Manager, Visual Automation Workflow, AI Assistant Panel, Analytics Dashboard) are built as crisp, accessible, interactive-style SVG/HTML marketing mockups clearly representing the GrowWhats UI—never pretending to be a live authenticated backend.
