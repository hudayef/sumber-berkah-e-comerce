"use client";

import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="hero-section"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "80px 0 100px",
        background: "var(--bg-primary)",
      }}
    >
      {/* Background gradient orbs */}
      <div
        style={{
          position: "absolute",
          top: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "600px",
          background:
            "radial-gradient(ellipse, rgba(34,197,94,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "100px",
          right: "-200px",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(ellipse, rgba(14,165,233,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "-100px",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(ellipse, rgba(245,158,11,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }}
        >
          {/* Left content */}
          <div>
            {/* Badge */}
            <div
              className="badge badge-brand animate-fadeInUp"
              style={{ marginBottom: "20px", fontSize: "0.75rem" }}
            >
              <span>✦</span>
              <span>#1 Platform Marketplace Terpercaya Indonesia</span>
            </div>

            {/* Headline */}
            <h1
              className="animate-fadeInUp delay-100"
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(2.4rem, 4vw, 3.5rem)",
                fontWeight: 900,
                lineHeight: 1.1,
                marginBottom: "20px",
                opacity: 0,
              }}
            >
              Belanja Lebih{" "}
              <span className="gradient-text">Cerdas</span>,
              <br />
              Hidup Lebih{" "}
              <span className="gradient-text-gold">Berkah</span>
            </h1>

            {/* Subheading */}
            <p
              className="animate-fadeInUp delay-200"
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.05rem",
                lineHeight: 1.7,
                marginBottom: "36px",
                opacity: 0,
                maxWidth: "480px",
              }}
            >
              Temukan jutaan produk dari ribuan seller terverifikasi di seluruh
              Indonesia. Harga terbaik, kualitas terjamin, pengiriman super cepat.
            </p>

            {/* Stats */}
            <div
              className="animate-fadeInUp delay-300"
              style={{
                display: "flex",
                gap: "32px",
                marginBottom: "36px",
                opacity: 0,
              }}
            >
              {[
                { value: "2.4M+", label: "Produk Aktif" },
                { value: "150K+", label: "Seller Terverifikasi" },
                { value: "12M+", label: "Pelanggan Puas" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: "1.6rem",
                      fontWeight: 800,
                      color: "var(--brand-400)",
                      lineHeight: 1,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      fontWeight: 500,
                      marginTop: "4px",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div
              className="animate-fadeInUp delay-400"
              style={{ display: "flex", gap: "12px", flexWrap: "wrap", opacity: 0 }}
            >
              <Link href="/products" id="hero-shop-btn" className="btn-primary">
                <span>🛍️</span>
                <span>Mulai Belanja</span>
              </Link>
              <Link href="/seller/register" id="hero-sell-btn" className="btn-secondary">
                <span>🏪</span>
                <span>Jadi Seller</span>
              </Link>
            </div>

            {/* Trust badges */}
            <div
              className="animate-fadeInUp delay-500"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                marginTop: "28px",
                opacity: 0,
              }}
            >
              {[
                { icon: "🔒", text: "Transaksi Aman" },
                { icon: "⚡", text: "Pengiriman Cepat" },
                { icon: "✅", text: "Produk Terjamin" },
              ].map((trust) => (
                <div
                  key={trust.text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                  }}
                >
                  <span>{trust.icon}</span>
                  <span>{trust.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - Hero visual */}
          <div
            className="animate-fadeInUp delay-200"
            style={{
              position: "relative",
              opacity: 0,
            }}
          >
            {/* Main hero card */}
            <div
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-medium)",
                borderRadius: "var(--radius-2xl)",
                overflow: "hidden",
                boxShadow: "var(--shadow-brand-lg)",
                position: "relative",
              }}
            >
              {/* Promo banner inside card */}
              <div
                style={{
                  background: "linear-gradient(135deg, var(--brand-700), var(--brand-600))",
                  padding: "20px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: "1.3rem",
                      fontWeight: 800,
                      color: "white",
                    }}
                  >
                    ⚡ Flash Sale Hari Ini
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.8)" }}>
                    Diskon hingga 90% — Berakhir dalam:
                  </div>
                </div>
                <div
                  style={{
                    background: "rgba(0,0,0,0.2)",
                    borderRadius: "var(--radius-md)",
                    padding: "10px 16px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: "1.5rem",
                      fontWeight: 900,
                      color: "white",
                      letterSpacing: "0.05em",
                    }}
                  >
                    06:42:18
                  </div>
                  <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.7)" }}>
                    Jam : Menit : Detik
                  </div>
                </div>
              </div>

              {/* Featured products grid */}
              <div style={{ padding: "20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  { name: "iPhone 15 Pro", price: "Rp 14.999.000", discount: "15%", emoji: "📱", rating: 4.9 },
                  { name: "Nike Air Max", price: "Rp 1.299.000", discount: "40%", emoji: "👟", rating: 4.8 },
                  { name: "Laptop Gaming", price: "Rp 12.499.000", discount: "20%", emoji: "💻", rating: 4.9 },
                  { name: "Smart Watch", price: "Rp 799.000", discount: "55%", emoji: "⌚", rating: 4.7 },
                ].map((product, i) => (
                  <div
                    key={product.name}
                    className="card card-brand"
                    style={{ padding: "12px", cursor: "pointer" }}
                  >
                    <div
                      style={{
                        width: "100%",
                        aspectRatio: "1",
                        background: "var(--bg-secondary)",
                        borderRadius: "var(--radius-md)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "2.5rem",
                        marginBottom: "10px",
                        position: "relative",
                      }}
                    >
                      {product.emoji}
                      <span
                        className="badge badge-red"
                        style={{ position: "absolute", top: "6px", right: "6px", fontSize: "0.65rem" }}
                      >
                        -{product.discount}
                      </span>
                    </div>
                    <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>
                      {product.name}
                    </div>
                    <div className="price" style={{ fontSize: "0.82rem" }}>{product.price}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "3px", marginTop: "4px" }}>
                      <span style={{ color: "var(--accent-400)", fontSize: "0.7rem" }}>★</span>
                      <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{product.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating notification cards */}
            <div
              className="glass"
              style={{
                position: "absolute",
                top: "-24px",
                right: "-24px",
                padding: "12px 16px",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-md)",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                minWidth: "180px",
                animation: "float 3s ease-in-out infinite",
              }}
            >
              <div style={{ fontSize: "1.5rem" }}>🛍️</div>
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700 }}>Pesanan Baru!</div>
                <div style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>
                  Adi dari Surabaya baru beli
                </div>
              </div>
            </div>

            <div
              className="glass"
              style={{
                position: "absolute",
                bottom: "-20px",
                left: "-28px",
                padding: "12px 16px",
                borderRadius: "var(--radius-lg)",
                boxShadow: "var(--shadow-md)",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                animation: "float 3s ease-in-out infinite 1.5s",
              }}
            >
              <div style={{ fontSize: "1.5rem" }}>⭐</div>
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700 }}>Rating 5.0</div>
                <div style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>
                  12.4K ulasan positif hari ini
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
