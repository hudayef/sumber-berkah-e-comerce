# 6. SECURITY GUIDE

## Authentication Security
- Token JWT di-handle otomatis oleh Supabase Auth.
- Supabase menyimpan sesi secara aman dengan secure cookies (opsi SSR Supabase Client).
- Otentikasi dua faktor (2FA) dapat diaktifkan dari dashboard Supabase.

## API Protection & Validation
- CSRF Protection secara default didukung di Next.js App Router Server Actions.
- XSS mitigation dengan React DOM auto-escape.
- SQL Injection mitigation tertangani oleh PostgREST (parameterized queries).

## RLS Policy (Row Level Security)
- Kunci keamanan utama ada di database.
- Policy `"Sellers can update their products"` memastikan `auth.uid()` harus memiliki `store_id` yang terhubung. Bypass di sisi client tidak mungkin.

## Environment Security
- Variabel seperti `SUPABASE_SERVICE_ROLE_KEY` atau rahasia API Midtrans **TIDAK BOLEH** bocor ke client (`NEXT_PUBLIC_`).
- Simpan API Key eksternal di environment server dan panggil melalui Route Handler/Edge Function.
