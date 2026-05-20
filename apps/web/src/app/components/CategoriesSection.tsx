"use client";

import Link from "next/link";

const categories = [
  { name: "Elektronik", icon: "📱", count: "240K+ produk", color: "rgba(14,165,233,0.15)", border: "rgba(14,165,233,0.25)" },
  { name: "Fashion Pria", icon: "👔", count: "180K+ produk", color: "rgba(139,92,246,0.15)", border: "rgba(139,92,246,0.25)" },
  { name: "Fashion Wanita", icon: "👗", count: "320K+ produk", color: "rgba(236,72,153,0.15)", border: "rgba(236,72,153,0.25)" },
  { name: "Makanan & Minuman", icon: "🍜", count: "95K+ produk", color: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.25)" },
  { name: "Rumah Tangga", icon: "🏠", count: "160K+ produk", color: "rgba(34,197,94,0.15)", border: "rgba(34,197,94,0.25)" },
  { name: "Kecantikan", icon: "💄", count: "110K+ produk", color: "rgba(244,63,94,0.15)", border: "rgba(244,63,94,0.25)" },
  { name: "Olahraga", icon: "⚽", count: "75K+ produk", color: "rgba(251,191,36,0.15)", border: "rgba(251,191,36,0.25)" },
  { name: "Buku & Edukasi", icon: "📚", count: "50K+ produk", color: "rgba(99,102,241,0.15)", border: "rgba(99,102,241,0.25)" },
];

export default function CategoriesSection() {
  return (
    <section id="categories-section" className="section" style={{ paddingTop: "60px" }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div className="badge badge-brand" style={{ marginBottom: "12px" }}>
            Kategori Populer
          </div>
          <h2
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              fontWeight: 800,
              marginBottom: "12px",
            }}
          >
            Temukan Apa yang Kamu{" "}
            <span className="gradient-text">Butuhkan</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1rem" }}>
            Ratusan kategori produk siap memenuhi setiap kebutuhanmu
          </p>
        </div>

        {/* Category Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "16px",
          }}
        >
          {categories.map((cat, i) => (
            <Link
              key={cat.name}
              href={`/kategori/${cat.name.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "dan")}`}
              id={`category-${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
              style={{ textDecoration: "none" }}
            >
              <div
                className="card card-brand"
                style={{
                  padding: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  background: cat.color,
                  borderColor: cat.border,
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: "var(--radius-md)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.8rem",
                    flexShrink: 0,
                  }}
                >
                  {cat.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      color: "var(--text-primary)",
                      marginBottom: "4px",
                    }}
                  >
                    {cat.name}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    {cat.count}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View all button */}
        <div style={{ textAlign: "center", marginTop: "28px" }}>
          <Link href="/kategori" id="view-all-categories-btn" className="btn-secondary">
            <span>Lihat Semua Kategori</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
