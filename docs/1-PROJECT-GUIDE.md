# 1. PROJECT GUIDE: Sumber Berkah E-Commerce

## Project Overview
Sumber Berkah adalah platform e-commerce enterprise multi-vendor yang dirancang dengan arsitektur modern, ultra-fast, dan AI-ready. Platform ini menjembatani pelanggan dan penjual dalam ekosistem digital yang setara dengan Tokopedia, Amazon, dan Shopify, namun dengan UX futuristik ala Apple.

## Architecture Overview
Sistem menggunakan pola arsitektur **Monorepo** dengan Turborepo.
- **Frontend (Web/User):** Next.js App Router, Tailwind CSS, Zustand, Framer Motion.
- **Frontend (Seller):** Next.js App Router untuk dashboard penjual.
- **Frontend (Admin):** Next.js App Router untuk CMS & master data.
- **Backend (API):** Node.js Express (TypeScript) microservices.
- **Database & Auth:** Supabase (PostgreSQL), Row Level Security (RLS).

## Tech Stack Explanation
1. **Next.js 15:** SSR/SSG untuk performa SEO dan LCP maksimal.
2. **Supabase:** Menggantikan backend kompleks untuk real-time data, auth (OTP/OAuth), dan storage.
3. **Framer Motion:** Micro-interactions (glassmorphism hover, skeleton loader).
4. **Zustand & React Query:** State management ringan & client data fetching/caching.
5. **Docker & NGINX:** Containerization untuk deployment ke VPS/Cloud.

## Development Workflow
1. Lakukan instalasi `npm install`.
2. Jalankan lokal server `npm run dev` (Turborepo akan menjalankan semua frontend serentak).
3. Setup variable `.env` dengan `NEXT_PUBLIC_SUPABASE_URL` dan anon key.
4. Jangan melakukan commit sebelum `npm run lint` & `npm run build` sukses.
