# 3. FRONTEND GUIDE

## Folder Structure
```
apps/
  ├── web/ (Customer E-Commerce)
  │   ├── src/app/ (Pages, Layout)
  │   └── src/components/ (UI Blocks)
  ├── seller/ (Seller Dashboard)
  ├── admin/ (Admin CMS)
packages/
  ├── ui/ (Shared Shadcn UI components)
```

## Component Architecture (Atomic Design)
- **Atoms:** Buttons, Inputs, Avatars (berada di `packages/ui`).
- **Molecules:** Search Bar, Product Card.
- **Organisms:** Navbar, Footer, Hero Section.
- **Templates:** Dashboard Layout.

## State Management
- **Zustand:** Digunakan untuk global state synchronous (Shopping Cart, Theme Mode).
- **React Query:** Digunakan untuk asynchronous data fetching, pagination, caching produk.

## API Integration
- Komunikasi database menggunakan `@supabase/supabase-js`.
- Semua API call dibungkus di dalam React Query `useQuery` atau `useMutation` hook di dalam folder `/hooks`.

## SEO Strategy
- Gunakan Next.js Metadata API di `layout.tsx` dan `page.tsx`.
- Open Graph tags & Twitter cards.
- Server-Side Rendering (SSR) untuk halaman `/products/[slug]`.
- JSON-LD structured data untuk Schema Markup Product.

## Performance Optimization
- `next/image` selalu digunakan. `priority` untuk banner di ATFC (Above the Fold Content).
- Lazy loading `next/dynamic` untuk komponen berat (e.g. Charts di dashboard).
- Framer Motion `LayoutGroup` untuk performa animasi DOM.
