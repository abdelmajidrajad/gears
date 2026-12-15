---
title: Project Overview
tags: [gheras/project, overview]
project: gheras-academy
updated: 2026-11-15
sources: ["package.json", "README.md", "src/app/layout.tsx"]
---

# Project Overview

**Gheras Academy (أكاديمية غراس العلم)** — a comprehensive Islamic-sciences learning
platform combining online and in-person education. This repo is the **frontend
website**: marketing landing page, program/course catalog, video lesson viewer,
e-commerce shop, student profile, and a mock authentication flow.

## Product surface (actual routes)

- **Landing** `/` — hero (ogl WebGL waves), categories, offers, testimonials, metrics, footer
- **Programs** `/all-programs`, `/programs/[programSlug]`, `/programs/[programSlug]/[courseSlug]` (video watch page)
- **Auth** `/login` + `/auth/login` (duplicate), `/auth/signup`, `/auth/otpverification`, `/auth/forgetpassword`
- **Shop** `/shop`, `/shop/product/[id]`, `/shop/checkout`, `/shop/orders` (redirects to `/profile?tab=orders`)
- **Profile** `/profile` (tabs: info, current/enrolled/completed courses, wishlist, certificates)
- **Content pages** `/about-us`, `/contact-us`, `/supervisor`, `/privacy-policy`
- **Dev-only showcases** `/dev/buttons`, `/dev/inputs` — gated by `process.env.NODE_ENV === 'production' → notFound()`

## Audience & language

Single-language **Arabic**, RTL hardcoded. No i18n framework exists — see
[[Routing Map]] and [[Known Constraints & Tech Debt]].

## Product data (mock)

All content lives in typed mock modules under `src/features/*/data/`:
11 programs (see `docs/programs/00-overview.md` … `11-amsiya.md` for the real-world
program specs), courses, lessons, shop products/orders/reviews, profile data,
auth users. There is **no server** — see [[Auth & Mock Backend]].

> [!info] Deep-dive notes: [[Tech Stack]] · [[Architecture Decisions]] · [[Known Constraints & Tech Debt]]

Related: [[00 Home]] · [[Folder Conventions]] · [[Architecture Decisions]]
