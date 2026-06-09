<div align="center">

<!-- BANNER_PLACEHOLDER -->

# 🗼 Level Up — Landing Page

**Marketing site for the anime-inspired RPG habit tracker**

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-1-purple?style=flat-square)

</div>

<br/>

This is the public support and marketing site for **Level Up**, an iOS habit tracker that turns daily routines into an anime-inspired RPG adventure. The site surfaces support contact info, community links, and app metadata — all wrapped in the app's dark fantasy aesthetic (tower background, Cinzel typeface, glassmorphism cards).

## ✨ Features

- **Anime RPG aesthetic** — full-viewport tower background with dark overlay and the Cinzel serif font for authentic RPG branding
- **Support hub** — email support card with 24–48 h response SLA, device/iOS version guidance, and a dedicated feedback channel
- **Community Discord** — direct invite link to the Level Up community server for real-time chat and player support
- **App metadata panel** — version, iOS compatibility (14.0+), download size, and supported languages at a glance
- **Glassmorphism UI** — `backdrop-blur` cards with translucent backgrounds and soft white borders from Radix UI + shadcn primitives
- **Responsive layout** — single-column on mobile, two-column metadata grid on wider screens via Tailwind CSS

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 + tailwindcss-animate |
| Components | Radix UI Slot, shadcn/ui Card + Button |
| Icons | Lucide React |
| Fonts | Cinzel + Inter (Google Fonts) |
| Utilities | clsx, tailwind-merge, class-variance-authority |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The site uses a fixed background image from `public/tower-background.png`.

```bash
npm run build   # production build
npm run start   # serve production build locally
npm run lint    # ESLint
```

## 📄 License

MIT
