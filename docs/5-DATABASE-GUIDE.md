# 5. DATABASE GUIDE

## Schema Explanation
Arsitektur database dirancang sangat tersentralisasi pada `users` dan `stores`.
- `profiles`: Data ekstensi dari user auth (Nama, Avatar).
- `sellers`: Data spesifik penjual (Verifikasi KTP, Rekening).
- `stores`: Informasi lapak/toko (satu seller = satu store).
- `products`: Barang jualan.
- `product_variants`: SKU spesifik barang (warna, ukuran).
- `orders` & `order_items`: Transaksi pembelian.

## ERD (Entity Relationship Diagram)
- **1-to-1:** `auth.users` -> `profiles`.
- **1-to-1:** `profiles` -> `sellers`.
- **1-to-many:** `sellers` -> `stores` (Bisa diperluas menjadi multi-store).
- **1-to-many:** `stores` -> `products`.
- **1-to-many:** `products` -> `product_variants`.

## Query Optimization & Indexing Strategy
- Index B-Tree diaplikasikan pada kolom `slug` (Products, Stores, Categories).
- Partial Indexes pada `products` yang `status = 'PUBLISHED'`.
- Index B-Tree pada Foreign Keys (e.g. `store_id` di `products`).

## Trigger & Function (SQL)
- Trigger `update_updated_at_column` secara otomatis mengisi kolom `updated_at` setiap ada operasi UPDATE, menghindari inkonsistensi dari level aplikasi.
