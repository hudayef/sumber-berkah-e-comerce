"use client";

import Link from "next/link";

const footerLinks = {
  "Tentang Kami": [
    { label: "Profil Perusahaan", href: "/tentang" },
    { label: "Karir & Lowongan", href: "/karir" },
    { label: "Press & Media", href: "/press" },
    { label: "Blog", href: "/blog" },
    { label: "Investor Relations", href: "/investor" },
  ],
  "Bantuan": [
    { label: "Pusat Bantuan", href: "/bantuan" },
    { label: "Cara Berbelanja", href: "/bantuan/belanja" },
    { label: "Cara Pembayaran", href: "/bantuan/pembayaran" },
    { label: "Pengiriman", href: "/bantuan/pengiriman" },
    { label: "Kebijakan Pengembalian", href: "/bantuan/retur" },
  ],
  "Seller": [
    { label: "Daftar Jadi Seller", href: "/seller/register" },
    { label: "Seller Center", href: "/seller/dashboard" },
    { label: "Program Seller", href: "/seller/program" },
    { label: "Iklan Produk", href: "/seller/iklan" },
    { label: "Panduan Seller", href: "/seller/panduan" },
  ],
  "Legal": [
    { label: "Syarat & Ketentuan", href: "/syarat" },
    { label: "Kebijakan Privasi", href: "/privasi" },
    { label: "Kebijakan Cookie", href: "/cookie" },
    { label: "Keamanan Transaksi", href: "/keamanan" },
  ],
};

const paymentMethods = ["💳", "🏦", "📱", "💰", "🔄"];
const deliveryPartners = ["🚚", "✈️", "🏍️", "📦", "🚛"];

export default function Footer() {
  return (
    <footer
      id="main-footer"
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-subtle)",
        paddingTop: "60px",
      }}
    >
      <div className="container">
        {/* Top section: CTA Banner */}
        <div
          style={{
            background: "linear-gradient(135deg, var(--brand-700), var(--brand-600), rgba(14,165,233,0.8))",
            borderRadius: "var(--radius-2xl)",
            padding: "40px 48px",
            marginBottom: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* BG effect */}
          <div
            style={{
              position: "absolute",
              right: "-60px",
              top: "-60px",
              width: "240px",
              height: "240px",
              background: "radial-gradient(circle, rgba(255,255,255,0.1), transparent)",
              pointerEvents: "none",
            }}
          />
          <div>
            <h3
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "1.6rem",
                fontWeight: 800,
                color: "white",
                marginBottom: "8px",
              }}
            >
              🚀 Mulai Berjualan Sekarang!
            </h3>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.95rem", maxWidth: "480px" }}>
              Bergabung dengan 150.000+ seller sukses di Sumber Berkah. Gratis daftar,
              buka toko dalam 5 menit, dan raih jutaan pelanggan potensial.
            </p>
          </div>
          <Link href="/seller/register" id="footer-seller-cta" className="btn-primary" style={{ background: "white", color: "#15803d", flexShrink: 0 }}>
            <span>🏪</span>
            <span>Daftar Jadi Seller</span>
          </Link>
        </div>

        {/* Main footer links */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr repeat(4, 1fr)",
            gap: "40px",
            marginBottom: "48px",
          }}
        >
          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.1rem",
                  boxShadow: "var(--shadow-brand)",
                }}
              >
                ✦
              </div>
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontWeight: 800,
                  fontSize: "1.2rem",
                  color: "var(--text-primary)",
                }}
              >
                Sumber<span style={{ color: "var(--brand-400)" }}> Berkah</span>
              </div>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: "20px" }}>
              Platform marketplace modern Indonesia yang menghubungkan jutaan pembeli dan
              seller dengan pengalaman belanja terbaik.
            </p>

            {/* Social links */}
            <div style={{ display: "flex", gap: "8px" }}>
              {["𝕏", "📘", "📸", "▶️", "🎵"].map((social, i) => (
                <button
                  key={i}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "var(--radius-md)",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-subtle)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.85rem",
                    transition: "all var(--transition-fast)",
                    color: "var(--text-muted)",
                  }}
                >
                  {social}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  color: "var(--text-primary)",
                  marginBottom: "16px",
                  letterSpacing: "0.01em",
                }}
              >
                {title}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "0.83rem",
                        textDecoration: "none",
                        transition: "color var(--transition-fast)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color = "var(--brand-400)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)";
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment & Delivery */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            paddingTop: "28px",
            paddingBottom: "28px",
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Metode Pembayaran
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {["💳 Visa", "💳 Mastercard", "📱 GoPay", "📱 OVO", "🏦 Transfer Bank", "💰 COD"].map((method) => (
                <span
                  key={method}
                  className="badge"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-secondary)", fontSize: "0.72rem" }}
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Mitra Pengiriman
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {["JNE", "J&T Express", "SiCepat", "Anteraja", "Gosend", "Grab Express"].map((courier) => (
                <span
                  key={courier}
                  className="badge"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-secondary)", fontSize: "0.72rem" }}
                >
                  {courier}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 0",
            borderTop: "1px solid var(--border-subtle)",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            © 2025 PT Sumber Berkah Nusantara. Hak cipta dilindungi.
          </div>
          <div style={{ display: "flex", gap: "16px", fontSize: "0.8rem" }}>
            <Link href="/privasi" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Privasi</Link>
            <Link href="/syarat" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Syarat</Link>
            <Link href="/keamanan" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Keamanan</Link>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            <span>🇮🇩</span>
            <span>Indonesia (IDR)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
