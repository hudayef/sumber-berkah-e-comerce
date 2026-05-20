import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CategoriesSection from "./components/CategoriesSection";
import FeaturedProducts from "./components/FeaturedProducts";
import TopSellers from "./components/TopSellers";
import Footer from "./components/Footer";

const trustFeatures = [
  {
    icon: "🔒",
    title: "Transaksi 100% Aman",
    description: "Uang kamu dilindungi sistem escrow kami sampai barang diterima.",
  },
  {
    icon: "🚀",
    title: "Pengiriman Ekspres",
    description: "Jaringan kurir terlengkap, pengiriman same-day tersedia.",
  },
  {
    icon: "✅",
    title: "Garansi Kualitas",
    description: "Produk tidak sesuai? Kembalikan dalam 15 hari, 100% gratis.",
  },
  {
    icon: "💬",
    title: "Bantuan 24/7",
    description: "Tim CS kami siap membantu kapanpun kamu butuhkan.",
  },
];

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />

      {/* Trust Features Strip */}
      <section
        id="trust-features"
        style={{
          background: "var(--bg-secondary)",
          padding: "24px 0",
          borderTop: "1px solid var(--border-subtle)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "24px",
            }}
          >
            {trustFeatures.map((feature) => (
              <div
                key={feature.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    background: "rgba(34,197,94,0.1)",
                    border: "1px solid rgba(34,197,94,0.2)",
                    borderRadius: "var(--radius-md)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                    flexShrink: 0,
                  }}
                >
                  {feature.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: "3px",
                    }}
                  >
                    {feature.title}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                    {feature.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CategoriesSection />
      <FeaturedProducts />

      {/* Promo Banner */}
      <section id="promo-banner" className="section" style={{ padding: "40px 0" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            {/* Flash Sale */}
            <div
              style={{
                background: "linear-gradient(135deg, #7f1d1d, #dc2626)",
                borderRadius: "var(--radius-xl)",
                padding: "32px",
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  right: "-20px",
                  top: "-20px",
                  width: "150px",
                  height: "150px",
                  background: "radial-gradient(circle, rgba(255,255,255,0.08), transparent)",
                }}
              />
              <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>⚡</div>
              <h3
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "1.5rem",
                  fontWeight: 900,
                  color: "white",
                  marginBottom: "8px",
                }}
              >
                Flash Sale
              </h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.875rem", marginBottom: "20px" }}>
                Diskon gila-gilaan hingga 90%. Setiap hari pukul 12.00 & 19.00 WIB.
              </p>
              <a href="/flash-sale" id="promo-flash-sale-btn" className="btn-primary" style={{ background: "white", color: "#dc2626", fontSize: "0.85rem" }}>
                Lihat Flash Sale →
              </a>
            </div>

            {/* Gratis Ongkir */}
            <div
              style={{
                background: "linear-gradient(135deg, var(--brand-800), var(--brand-600))",
                borderRadius: "var(--radius-xl)",
                padding: "32px",
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  right: "-20px",
                  top: "-20px",
                  width: "150px",
                  height: "150px",
                  background: "radial-gradient(circle, rgba(255,255,255,0.08), transparent)",
                }}
              />
              <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>🚚</div>
              <h3
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "1.5rem",
                  fontWeight: 900,
                  color: "white",
                  marginBottom: "8px",
                }}
              >
                Gratis Ongkir
              </h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.875rem", marginBottom: "20px" }}>
                Nikmati gratis ongkir ke seluruh Indonesia tanpa minimum pembelian khusus.
              </p>
              <a href="/promo/gratis-ongkir" id="promo-free-shipping-btn" className="btn-primary" style={{ background: "white", color: "#15803d", fontSize: "0.85rem" }}>
                Klaim Sekarang →
              </a>
            </div>
          </div>
        </div>
      </section>

      <TopSellers />

      {/* Download App Section */}
      <section
        id="download-app"
        className="section"
        style={{ padding: "80px 0" }}
      >
        <div className="container">
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-medium)",
              borderRadius: "var(--radius-2xl)",
              padding: "60px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "60px",
              alignItems: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* BG gradient */}
            <div
              style={{
                position: "absolute",
                right: "0",
                top: "0",
                bottom: "0",
                width: "50%",
                background:
                  "radial-gradient(ellipse at right center, rgba(34,197,94,0.08), transparent)",
                pointerEvents: "none",
              }}
            />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div className="badge badge-brand" style={{ marginBottom: "16px" }}>
                📱 Download Aplikasi
              </div>
              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "2rem",
                  fontWeight: 800,
                  marginBottom: "16px",
                  lineHeight: 1.2,
                }}
              >
                Belanja Lebih Mudah di{" "}
                <span className="gradient-text">Aplikasi Kami</span>
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "28px" }}>
                Dapatkan notifikasi flash sale, lacak pesanan real-time, dan nikmati
                pengalaman belanja yang lebih cepat dan nyaman.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a
                  href="#"
                  id="download-playstore-btn"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "12px 20px",
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-medium)",
                    borderRadius: "var(--radius-md)",
                    textDecoration: "none",
                    color: "var(--text-primary)",
                    transition: "all var(--transition-base)",
                  }}
                >
                  <span style={{ fontSize: "1.5rem" }}>▶️</span>
                  <div>
                    <div style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>Dapatkan di</div>
                    <div style={{ fontWeight: 700, fontSize: "0.875rem" }}>Google Play</div>
                  </div>
                </a>
                <a
                  href="#"
                  id="download-appstore-btn"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "12px 20px",
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-medium)",
                    borderRadius: "var(--radius-md)",
                    textDecoration: "none",
                    color: "var(--text-primary)",
                    transition: "all var(--transition-base)",
                  }}
                >
                  <span style={{ fontSize: "1.5rem" }}>🍎</span>
                  <div>
                    <div style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>Download di</div>
                    <div style={{ fontWeight: 700, fontSize: "0.875rem" }}>App Store</div>
                  </div>
                </a>
              </div>
            </div>

            {/* App mockup (right) */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 240,
                  height: 440,
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-medium)",
                  borderRadius: "32px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "16px",
                  animation: "float 4s ease-in-out infinite",
                  boxShadow: "var(--shadow-brand-lg)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "40%",
                    background: "linear-gradient(135deg, var(--brand-700), var(--brand-600))",
                  }}
                />
                <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
                  <div style={{ fontSize: "3rem", marginBottom: "8px" }}>✦</div>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontWeight: 800,
                      color: "white",
                      fontSize: "1rem",
                    }}
                  >
                    Sumber Berkah
                  </div>
                  <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.7)" }}>App v3.0</div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "24px",
                    left: "16px",
                    right: "16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {["🛍️ Belanja", "🏪 Toko", "📦 Pesanan"].map((item) => (
                    <div
                      key={item}
                      style={{
                        background: "var(--bg-card)",
                        borderRadius: "var(--radius-md)",
                        padding: "10px 14px",
                        fontSize: "0.78rem",
                        color: "var(--text-secondary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating rating card */}
              <div
                className="glass"
                style={{
                  position: "absolute",
                  bottom: "20px",
                  right: "-10px",
                  padding: "10px 14px",
                  borderRadius: "var(--radius-lg)",
                  fontSize: "0.75rem",
                  animation: "float 3s ease-in-out infinite 1s",
                }}
              >
                <div style={{ fontWeight: 700, color: "var(--brand-400)", fontSize: "1rem" }}>
                  4.9 ⭐
                </div>
                <div style={{ color: "var(--text-muted)" }}>200K+ ulasan</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
