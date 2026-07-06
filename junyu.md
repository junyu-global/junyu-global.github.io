# CLAUDE.md — Junyu Building Materials · English Website

> This file is Claude Code's persistent project memory. Keep it concise and current.
> 这是给 Claude Code 的项目记忆文件,改动后会影响每一轮上下文,保持精简。

## 1. What we're building 项目目标

A brand-new **English-language** marketing & product-catalog website for an overseas
B2B audience. This is a fresh build (NOT a translation patch of the existing Chinese site).

- Reference site (Chinese, content source only): http://www.gdjunyu.com/
- The Chinese site is hosted in China and slow/unreachable overseas — we are NOT reusing
  its hosting, theme, or markup. Treat it purely as a content reference.
- **Phase 1:** build & run locally.
- **Phase 2:** deploy to global CDN hosting + a new English domain (see §7).

## 2. Company background 公司背景

- **Name:** Foshan Nanhai Junyu Building Materials Co., Ltd. (佛山市南海区骏余建筑材料有限公司)
- **Founded:** 2008 · Foshan, Guangdong, China
- **Registered capital:** RMB 20 million · Fixed assets RMB 20M+
- **Capacity:** ~2,000,000 m/month sonic logging tubes; ~1,000,000 pcs/month rebar couplers
- **Quality:** ISO quality-management-system certified (cert. 04924Q01736R0S)
- **Positioning:** One of China's larger sonic-logging-tube manufacturers; full self-R&D,
  production and sales; nationwide delivery, growing export business.

**Target audience for THIS site:** overseas EPC contractors, infrastructure / civil-engineering
procurement, foundation-testing firms, distributors. They care about: technical specs,
certifications, production capacity, proven cases (esp. international), and a fast RFQ path.

## 3. Product catalog 产品线 (use these English terms — do NOT machine-translate)

| Chinese | English (use this) | Notes |
|---|---|---|
| 声测管 | Sonic Logging Tube (CSL tube) | Core product. For pile-foundation integrity testing via cross-hole sonic logging |
| ‣ 钳压式 / 液压式 | Clamp-press type / Hydraulic type | sonic tube joint types |
| ‣ 承插式 / 套管式 | Socket (spigot-and-socket) type | |
| ‣ 螺旋式 | Threaded / Screw type | |
| ‣ 套筒式 | Sleeve type | |
| 钢筋连接套筒 | Rebar Coupler (coupling sleeve) | |
| 注浆管 | Grouting Pipe / Grout Tube | |
| 冷却管 | Cooling Pipe | for mass-concrete temperature control |
| 钢花管 | Perforated Grouting Pipe | |
| 波纹管 | Corrugated Duct | for post-tensioning |
| 滤水管 | Filter Pipe / Well Screen | |
| 复合管 | Composite Pipe | |

Spec fields to support on product pages: diameter, wall thickness (e.g. 1.0–3.5 mm),
material/grade, joint type, length, application.

## 4. Site structure 页面结构

- `/` Home — hero, value props, product highlights, capacity stats, certifications, CTA to RFQ
- `/products` — catalog by category; each product has a detail page with a spec table
- `/about` — company profile, factory/equipment, certifications (ISO + honors), timeline
- `/cases` — project case studies; **feature international cases prominently**
- `/news` — optional; industry/company news. [SKIPPED in v1; content model leaves room to add it]
- `/contact` — contact details + **Request a Quote (RFQ) form**

## 5. Tech stack & conventions 技术栈

- **Framework:** Astro (static-first, great SEO, fast on global CDN). [CONFIRMED] Tailwind v4 via
  `@tailwindcss/vite`; `@astrojs/sitemap`; `@tailwindcss/typography` for markdown bodies.
- **Styling:** Tailwind CSS.
- **Language:** TypeScript where applicable.
- **Content:** product/case data in Markdown/MDX or JSON content collections (not hard-coded
  in components) so it's easy to add SKUs later.
- **Images:** use Astro's image optimization; placeholder images OK in v1 (real photos TBD).
- Keep components small and reusable. No unused dependencies.

## 6. Design / UI direction 设计方向

- Clean, modern, **industrial-B2B** feel — credible and technical, not flashy.
- Emphasize: clear product specs, trust signals (ISO, capacity numbers, years in business),
  international case studies, frictionless RFQ.
- Fully responsive (buyers browse on mobile too). Accessible. Fast (Lighthouse 90+).
- Brand colors (from logo): primary green `#069952`, accent red `#E6213C`. [CONFIRMED]
  Green is the primary brand color (used widely); red is reserved as a high-attention accent
  (e.g. the "Request a Quote" CTA) — used sparingly. Neutral greys via Tailwind `slate`.
  All defined as Tailwind `@theme` tokens in `src/styles/global.css`.
- English copy must read as written by a native speaker — concise, professional. Avoid
  marketing fluff and literal translations.

## 7. Deployment 部署 (Phase 2)

- **Host:** Cloudflare Pages (or Vercel/Netlify) — global CDN, fast worldwide, free tier OK.
- **Domain:** [TODO: new English domain to be purchased — e.g. a clean .com for the export brand]
- Build output must be a static site deployable to the above without a China-based server.

## 8. Commands 命令

```bash
npm install         # install deps
npm run dev         # local dev server
npm run build       # production build
npm run preview     # preview the build locally
```

## 9. Working agreements 协作约定

- **Start in plan mode.** Before writing code, propose the architecture, content model,
  page list, and tech-stack confirmation; wait for approval.
- Surface any TODOs above as questions during planning rather than guessing.
- Don't invent company facts, certifications, or product specs — if unknown, use a clearly
  marked placeholder and flag it.
- Keep all contact info accurate (see below); do not fabricate emails/phones.

## 10. Contact info (verified from reference site) 联系方式

- Company: Foshan Nanhai Junyu Building Materials Co., Ltd.
- Contact: Ms. Zhan (占女士)
- Tel: +86 757-8127-3530 · Mobile: +86 138-2341-6191
- Export email (use on the English site): junyupipe@gmail.com
- Domestic email (reference only): 825086359@qq.com
- Address: ~400 m northwest of Mahong Market, Pingsheng Industrial Zone, Nanhai District,
  Foshan, Guangdong, China
