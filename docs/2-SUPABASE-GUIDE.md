# 2. SUPABASE COMPLETE GUIDE

## 1. Setup Supabase & Create Project
- Buka dashboard Supabase (app.supabase.com) dan buat project baru.
- Simpan `Project URL` dan `Anon Key` (di Settings -> API).

## 2. Database Setup
- Pergi ke SQL Editor dan eksekusi skrip migrasi `supabase/migrations/20260516000000_initial_schema.sql`.
- Pastikan semua relasi (Foreign Keys) sukses terbentuk.

## 3. Auth Setup
- Di menu Authentication -> Providers, aktifkan **Email/Password**, **Google Auth**, dan **GitHub**.
- Setting URL redirect untuk multi-domain: `http://localhost:3000/auth/callback` dsb.

## 4. Storage Setup
- Buat bucket bernama `products` (Public) untuk gambar produk.
- Buat bucket `avatars` (Public) untuk foto user.
- Terapkan Storage Policies (Hanya Admin & Seller yang bisa upload ke `products`).

## 5. Realtime Setup
- Pergi ke Database -> Replication.
- Aktifkan replication pada tabel `orders`, `notifications`, dan `chats`.

## 6. Edge Functions
- Instalasi Supabase CLI.
- `supabase functions new payment-webhook` untuk webhook gateway (Midtrans/Stripe).
- `supabase functions deploy payment-webhook`

## 7. RLS & Security
- Kebijakan RLS sangat ketat. Customer hanya bisa `SELECT` produk aktif.
- Hanya pemilik store yang bisa `UPDATE` data `products` miliknya.
