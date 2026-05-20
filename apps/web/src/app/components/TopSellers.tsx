"use client";

import Link from "next/link";

const sellers = [
  { name: "iStore Official", emoji: "📱", products: "1.2K", rating: 4.98, badge: "Verified", sales: "50K+" },
  { name: "Fashion Premium", emoji: "👗", products: "4.5K", rating: 4.95, badge: "Top Seller", sales: "120K+" },
  { name: "Kuliner Nusantara", emoji: "🍜", products: "892", rating: 4.97, badge: "Star Seller", sales: "200K+" },
  { name: "Tech Gadget Hub", emoji: "💻", products: "2.1K", rating: 4.93, badge: "Verified", sales: "80K+" },
  { name: "Beauty & Care", emoji: "💄", products: "3.4K", rating: 4.96, badge: "Top Seller", sales: "90K+" },
  { name: "Olahraga Pro", emoji: "⚽", products: "1.8K", rating: 4.94, badge: "Verified", sales: "40K+" },
];

export default function TopSellers() {
  return (
    <section id="top-sellers" className="section" style={{ background: "var(--bg-secondary)", padding: "60px 0" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div className="badge badge-gold" style={{ marginBottom: "12px" }}>
            🏆 Top Seller
          </div>
          <h2
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
              fontWeight: 800,
              marginBottom: "10px",
            }}
          >
            Seller{" "}
            <span className="gradient-text-gold">Terpercaya</span>{" "}
            Kami
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
            Berbelanja dari seller terverifikasi dengan rating tertinggi
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "16px",
          }}
        >
          {sellers.map((seller) => (
            <Link
              key={seller.name}
              href={`/toko/${seller.name.toLowerCase().replace(/\s+/g, "-")}`}
              id={`seller-${seller.name.toLowerCase().replace(/\s+/g, "-")}`}
              style={{ textDecoration: "none" }}
            >
              <div
                className="card card-brand"
                style={{ padding: "20px", textAlign: "center", cursor: "pointer" }}
              >
                {/* Avatar */}
                <div
                  style={{
                    width: 60,
                    height: 60,
                    background: "var(--bg-secondary)",
                    borderRadius: "var(--radius-full)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "2rem",
                    margin: "0 auto 12px",
                    border: "2px solid var(--border-accent)",
                  }}
                >
                  {seller.emoji}
                </div>

                {/* Name */}
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "0.88rem",
                    color: "var(--text-primary)",
                    marginBottom: "6px",
                  }}
                >
                  {seller.name}
                </div>

                {/* Badge */}
                <span
                  className={`badge ${seller.badge === "Star Seller" ? "badge-gold" : "badge-brand"}`}
                  style={{ fontSize: "0.65rem", marginBottom: "12px" }}
                >
                  ✓ {seller.badge}
                </span>

                {/* Stats */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    marginTop: "12px",
                    paddingTop: "12px",
                    borderTop: "1px solid var(--border-subtle)",
                  }}
                >
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--brand-400)" }}>
                      {seller.rating}
                    </div>
                    <div style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>Rating</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-primary)" }}>
                      {seller.products}
                    </div>
                    <div style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>Produk</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--accent-400)" }}>
                      {seller.sales}
                    </div>
                    <div style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>Terjual</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
