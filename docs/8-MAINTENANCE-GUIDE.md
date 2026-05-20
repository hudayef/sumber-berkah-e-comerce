# 8. MAINTENANCE GUIDE

## Logging & Monitoring
- **Sentry:** Integrasikan `@sentry/nextjs` untuk client-side dan server-side error tracking.
- **Supabase Logs:** Akses dashboard Supabase -> Logs untuk menganalisa lambatnya query database dan traffic API POSTgREST.

## Database Backup & Scaling
- Supabase secara otomatis mencadangkan database setiap 24 jam (Project PITR - Point in Time Recovery bisa diaktifkan pada plan berbayar).
- Jika tabel transaksi (orders, logs) membesar dengan cepat, terapkan arsitektur Partisi PostgreSQL berdasarkan bulan, atau gunakan cron job Edge Function untuk memindahkan log lama ke storage S3/Supabase Storage.

## Error Handling Checklist
1. **API Timeout:** Pastikan request gateway (e.g. Midtrans) memiliki default timeout.
2. **Rate Limit:** Saat terkena serangan, atur Nginx `limit_req` atau gunakan Cloudflare WAF.
3. **Database Concurrency:** Gunakan `SELECT ... FOR UPDATE` (atau optimistic locking) saat melakukan pengurangan stok (inventories) agar tidak terjadi double-spending.

## Performance Optimization (Routine)
- Cek tab Web Vitals di Vercel Analytics setiap minggu.
- Optimasi file gambar (compress ke WebP/AVIF via Cloudinary/Supabase CDN).
- Bersihkan cache Redis secara reguler atau setup eviction policy `allkeys-lru`.
