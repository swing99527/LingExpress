# Design System Master File — LingExpress 灵思跨境专线

**Project:** LingExpress 灵思跨境专线
**Updated:** 2026-12-23
**Category:** B2B Cross-Border Network Infrastructure & Telecom Service
**Style:** Swiss Modernism 2.0 × Deep-Space Telecom Editorial (harmonized with Service Manual PDF)
**Design Dials:** Variance 5/10 (Balanced / Modern) | Motion 4/10 (Standard, reduced-motion safe) | Density 4/10 (Standard)

---

## Color Palette (WCAG AA 4.5:1+ Verified)

| Role | Hex | CSS Variable | Usage |
| --- | --- | --- | --- |
| Primary Navy | `#0A1D42` | `--brand-navy` | Hero canvas, table headers, primary dark surfaces, brand anchors |
| Deep Space | `#06112B` | `--brand-space` | Hero/Contact/Footer deep backdrop |
| Ocean Blue | `#0369A1` | `--brand-ocean` | Secondary interactive links, highlights, pricing numbers |
| Mint Teal Accent | `#0D9488` | `--brand-teal` | Key indicators, residential IP badges, primary accents on light |
| Luminous Cyan-Teal | `#2DD4BF` | `--brand-teal-light` | KPI numerals & highlights on dark navy surfaces |
| Ice Surface | `#F4F8FB` | `--brand-ice` | Alternating section backgrounds, zebra rows, split-traffic cards |
| Pure Canvas | `#FFFFFF` | `--background` | Primary light section canvas & cards |
| Primary Ink | `#0F172A` | `--foreground` | Headings and primary copy |
| Muted Ink | `#475569` | `--muted-foreground` | Secondary descriptions (contrast > 7:1 on white) |
| Hairline Border | `#E2E8F0` | `--border` | Crisp 1px Swiss card/table borders |

---

## Typography & Layout Discipline

- **Font Stack:** System Chinese & Geometric Sans (`"PingFang SC", "Microsoft YaHei", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
- **Tabular Numerals:** Apply `tabular-nums` to all pricing (`¥599`, `¥1,299`, `¥1,899`), bandwidth (`20M`, `50M`, `100M`), and KPI figures (`21`, `599`, `24`).
- **Spacing & Anchors:** All sections use `scroll-mt-20` so sticky navigation never covers headings.
- **Motion:** Transitions limited to `150ms–250ms` compositor properties (`color`, `background-color`, `border-color`, `box-shadow`, `opacity`); no layout-shifting `scale-105` card jumps; `prefers-reduced-motion: reduce` disables non-essential motion.

---

## Pre-Delivery Checklist (ui-ux-pro-max)

- [x] Zero emojis used as UI icons (Lucide SVG icons only, `aria-hidden="true"` on decorative icons)
- [x] `cursor-pointer` on all interactive buttons, tabs, and links
- [x] Visible `focus-visible:ring-2` keyboard focus ring on all interactive controls
- [x] Text contrast >= 4.5:1 in both light and dark navy sections
- [x] `prefers-reduced-motion` respected globally
- [x] Responsive across 375px, 768px, 1024px, 1440px without horizontal overflow
- [x] No fixed-navbar occlusion on anchor targets (`scroll-mt-20`)
