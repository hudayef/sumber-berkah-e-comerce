# 4. BACKEND GUIDE

## Clean Architecture
Backend service menggunakan pendekatan modular dan *Clean Architecture* (berlaku untuk Node.js atau Golang Service bila dikembangkan terpisah di luar Supabase Edge).
- **Domain Layer:** Entitas inti, business logic interface.
- **UseCase Layer (Service):** Implementasi logika spesifik fitur (e.g. `CreateOrderUseCase`).
- **Repository/Data Layer:** Abstraksi akses ke Supabase / PostgreSQL.
- **Delivery (API/Controller):** HTTP Handlers, GraphQL resolvers.

## API Structure (REST & GraphQL)
- Supabase menyediakan auto-generated PostgREST. Endpoint standar: `GET /rest/v1/products`.
- Untuk logika kompleks (Payment Gateway webhook, perhitungan ongkir RajaOngkir), gunakan **API Routes Next.js** (di `apps/web/src/app/api`) atau **Edge Functions**.

## Validation Strategy
- Request Payload (Body, Query, Params) di validasi secara ketat menggunakan **Zod**.
- *Fail fast*: Jika data tidak valid, kembalikan HTTP 400 tanpa hit database.

## External Services Integration
- **Payment Gateway:** Service layer yang mengabstraksi HTTP Request ke Midtrans/Xendit.
- **Shipping (RajaOngkir):** Service khusus untuk *caching* list kota dan mengecek tarif real-time (Redis digunakan sebagai layer cache sementara).
