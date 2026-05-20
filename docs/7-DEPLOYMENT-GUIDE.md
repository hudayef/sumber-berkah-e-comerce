# 7. DEPLOYMENT GUIDE

## Vercel Deployment (Recomended for Frontend)
1. Push kode ke GitHub Repository.
2. Login ke Vercel dan buat project baru, import dari repo GitHub.
3. Vercel & Turborepo secara cerdas bisa mendeteksi `apps/web`, `apps/seller`, dan `apps/admin`.
4. Deploy satu per satu dengan root directory tetap `/` namun build command `npx turbo run build --filter=web`.
5. Masukkan `.env` ke environment variables Vercel.

## VPS Deployment dengan Docker & Nginx
1. Pull kode ke VPS (e.g. AWS EC2, DigitalOcean Droplet).
2. Setup variabel `.env` dari `.env.example`.
3. Build dan jalankan seluruh container: `docker-compose up -d --build`.
4. Setup SSL/TLS menggunakan Certbot (Let's Encrypt) pada konfigurasi Nginx.

## CI/CD Pipeline (GitHub Actions)
- Konfigurasi berada di `.github/workflows/deploy.yml`.
- Setiap push ke branch `main`, pipeline akan me-run Linting dan Build.
- Apabila lolos tes, Docker image bisa di-build dan di-push ke registry (GHCR/Docker Hub), kemudian di-pull ke production server.
