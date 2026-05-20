"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";

// Dummy product for the detail page
const product = {
  id: 1,
  name: "iPhone 15 Pro Max 256GB Natural Titanium",
  price: 21999000,
  originalPrice: 24999000,
  discount: 12,
  rating: 4.9,
  reviews: 2841,
  sold: 8400,
  seller: "iStore Official",
  location: "Jakarta Selatan",
  category: "Elektronik",
  stock: 45,
  emoji: "📱",
  description: `iPhone 15 Pro Max. Ditempa dari titanium dan dilengkapi chip A17 Pro terobosan, tombol Tindakan yang dapat disesuaikan, dan sistem kamera Pro yang lebih canggih.

Fitur Utama:
- DITEMPA DARI TITANIUM — iPhone 15 Pro Max memiliki desain titanium sekelas industri dirgantara yang kuat dan ringan dengan bagian belakang kaca mat transparan bertekstur. Bagian depan Ceramic Shield-nya lebih tangguh dibanding kaca ponsel pintar mana pun. Dan tahan cipratan, air, dan debu.
- LAYAR CANGGIH — Layar Super Retina XDR 6,7" dengan ProMotion meningkatkan refresh rate hingga 120 Hz saat Anda memerlukan performa grafis yang luar biasa. Dynamic Island menampilkan gelembung pemberitahuan dan Aktivitas Langsung.
- A17 PRO, CHIP TEROBOSAN — GPU sekelas Pro membuat game seluler terasa begitu imersif, dengan lingkungan yang kaya dan karakter yang realistis. A17 Pro juga sangat efisien dan membantu menghadirkan kekuatan baterai sepanjang hari yang mengagumkan.
- SISTEM KAMERA PRO ANDAL — Dapatkan fleksibilitas pembingkaian luar biasa dengan 7 lensa pro. Ambil foto resolusi super tinggi dengan lebih banyak warna dan detail menggunakan kamera Utama 48 MP.`,
  specs: [
    { label: "Kapasitas", value: "256GB" },
    { label: "Warna", value: "Natural Titanium" },
    { label: "Layar", value: "6.7 inch Super Retina XDR" },
    { label: "Chip", value: "A17 Pro" },
    { label: "Kamera Belakang", value: "48MP + 12MP + 12MP" },
    { label: "Garansi", value: "Resmi 1 Tahun" },
  ]
};

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export default function ProductDetailPage() {
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("detail");
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
      seller: product.seller
    }, qty);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBeliLangsung = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
      seller: product.seller
    }, qty);
    router.push("/checkout");
  };

  return (
    <div style={{ background: "var(--bg-dark)", minHeight: "100vh", fontFamily: "var(--font-inter)" }}>
      <Navbar />
      
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 24px 80px" }}>
        {/* Breadcrumb */}
        <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "30px", fontSize: "14px", color: "var(--text-muted)" }}>
          <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Beranda</Link>
          <span>/</span>
          <Link href="/products" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Kategori</Link>
          <span>/</span>
          <span style={{ color: "var(--text-primary)" }}>{product.category}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 400px) minmax(0, 1fr) 300px", gap: "32px", alignItems: "start" }}>
          
          {/* Images Section */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "20px", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ width: "100%", aspectRatio: "1/1", background: "linear-gradient(135deg, rgba(16,185,129,0.07), rgba(14,165,233,0.07))", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "120px" }}>
              {product.emoji}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{ aspectRatio: "1/1", background: "var(--bg-secondary)", border: i === 1 ? "2px solid var(--brand-500)" : "1px solid var(--border-subtle)", borderRadius: "12px", cursor: "pointer" }} />
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div>
              <h1 style={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "12px", lineHeight: 1.4 }}>
                {product.name}
              </h1>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap", fontSize: "14px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ color: "#f59e0b" }}>⭐ {product.rating}</span>
                  <span style={{ color: "var(--text-muted)" }}>({product.reviews} ulasan)</span>
                </span>
                <span style={{ color: "var(--border-primary)" }}>|</span>
                <span style={{ color: "var(--text-muted)" }}>Terjual {product.sold}+</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: "32px", fontWeight: 800, color: "var(--text-primary)" }}>
                {formatRupiah(product.price)}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "4px" }}>
                <div style={{ background: "rgba(239,68,68,0.15)", color: "#ef4444", padding: "2px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: 700 }}>
                  {product.discount}%
                </div>
                <div style={{ color: "var(--text-muted)", textDecoration: "line-through", fontSize: "14px" }}>
                  {formatRupiah(product.originalPrice)}
                </div>
              </div>
            </div>

            <div style={{ height: "1px", background: "var(--border-primary)", margin: "8px 0" }} />

            <div style={{ display: "flex", gap: "20px" }}>
              {["detail", "spesifikasi"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: "transparent", border: "none", fontSize: "16px", fontWeight: 600, padding: "0 0 8px 0", cursor: "pointer",
                    color: activeTab === tab ? "var(--brand-500)" : "var(--text-muted)",
                    borderBottom: activeTab === tab ? "2px solid var(--brand-500)" : "2px solid transparent",
                    textTransform: "capitalize"
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "detail" ? (
              <div style={{ color: "var(--text-secondary)", fontSize: "15px", lineHeight: 1.7, whiteSpace: "pre-line" }}>
                {product.description}
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {product.specs.map(spec => (
                  <div key={spec.label} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: "16px", fontSize: "15px" }}>
                    <span style={{ color: "var(--text-muted)" }}>{spec.label}</span>
                    <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{spec.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action / Checkout Card */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "20px", padding: "24px", position: "sticky", top: "100px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>Atur Jumlah & Catatan</h3>
            
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border-primary)", borderRadius: "8px", overflow: "hidden" }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: "36px", height: "36px", background: "transparent", border: "none", color: "var(--text-primary)", fontSize: "18px", cursor: "pointer" }}>-</button>
                <div style={{ width: "40px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: 600, borderLeft: "1px solid var(--border-primary)", borderRight: "1px solid var(--border-primary)" }}>{qty}</div>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} style={{ width: "36px", height: "36px", background: "transparent", border: "none", color: "var(--text-primary)", fontSize: "18px", cursor: "pointer" }}>+</button>
              </div>
              <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>Sisa {product.stock} stok</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>Subtotal</span>
              <span style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>{formatRupiah(product.price * qty)}</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button 
                onClick={handleAddToCart}
                style={{
                  width: "100%", padding: "14px", borderRadius: "12px", border: "none", fontSize: "15px", fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
                  background: isAdded ? "rgba(16,185,129,0.15)" : "var(--brand-500)",
                  color: isAdded ? "#10b981" : "#fff"
                }}
              >
                {isAdded ? "✓ Ditambahkan ke Keranjang" : "+ Keranjang"}
              </button>
              <button 
                onClick={handleBeliLangsung}
                style={{ width: "100%", padding: "14px", borderRadius: "12px", border: "1px solid var(--brand-500)", background: "transparent", color: "var(--brand-400)", fontSize: "15px", fontWeight: 600, cursor: "pointer" }}
              >
                Beli Langsung
              </button>
            </div>

            <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid var(--border-primary)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>🏪</div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>{product.seller}</div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{product.location}</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
