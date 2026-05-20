"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

const allProducts = [
  { id: 1, name: "iPhone 15 Pro Max 256GB Natural Titanium", price: 21999000, originalPrice: 24999000, discount: 12, rating: 4.9, reviews: 2841, seller: "iStore Official", category: "Elektronik", badge: "Best Seller", emoji: "📱" },
  { id: 2, name: "Samsung Galaxy S24 Ultra 512GB Titanium Black", price: 18499000, originalPrice: 21000000, discount: 12, rating: 4.8, reviews: 1923, seller: "Samsung Official", category: "Elektronik", badge: "Hot", emoji: "📱" },
  { id: 3, name: "MacBook Pro 14\" M3 Pro 18GB 512GB Space Black", price: 32999000, originalPrice: 36000000, discount: 8, rating: 4.95, reviews: 987, seller: "iStore Official", category: "Elektronik", badge: "Premium", emoji: "💻" },
  { id: 4, name: "Sony WH-1000XM5 Wireless Noise Cancelling", price: 4299000, originalPrice: 5499000, discount: 22, rating: 4.8, reviews: 3421, seller: "Sony Center", category: "Elektronik", badge: "Flash Sale", emoji: "🎧" },
  { id: 5, name: "Kemeja Batik Premium Motif Parang Pria", price: 289000, originalPrice: 450000, discount: 36, rating: 4.7, reviews: 1204, seller: "Batik Nusantara", category: "Fashion", badge: "Trending", emoji: "👔" },
  { id: 6, name: "Dress Casual Wanita Rayon Premium Multi-Color", price: 195000, originalPrice: 320000, discount: 39, rating: 4.6, reviews: 892, seller: "Fashion Premium", category: "Fashion", badge: null, emoji: "👗" },
  { id: 7, name: "Sepatu Sneakers Pria Adidas Ultraboost 22", price: 1899000, originalPrice: 2500000, discount: 24, rating: 4.8, reviews: 2103, seller: "Adidas Official", category: "Fashion", badge: "Best Seller", emoji: "👟" },
  { id: 8, name: "Minyak Zaitun Extra Virgin 500ml Organic", price: 125000, originalPrice: 180000, discount: 31, rating: 4.9, reviews: 4201, seller: "Organic Store", category: "Makanan", badge: "Organic", emoji: "🫒" },
  { id: 9, name: "Blender Portable Juicer USB Rechargeable 500ml", price: 189000, originalPrice: 350000, discount: 46, rating: 4.5, reviews: 2890, seller: "Kitchen Pro", category: "Rumah Tangga", badge: "Flash Sale", emoji: "🥤" },
  { id: 10, name: "Skincare Set Vitamin C Brightening 5-in-1", price: 349000, originalPrice: 550000, discount: 37, rating: 4.8, reviews: 3102, seller: "Beauty Plus", category: "Kecantikan", badge: "Best Seller", emoji: "✨" },
  { id: 11, name: "Dumbbell Adjustable Set 2-24kg Home Gym", price: 899000, originalPrice: 1500000, discount: 40, rating: 4.7, reviews: 892, seller: "FitPro Store", category: "Olahraga", badge: "Hot", emoji: "💪" },
  { id: 12, name: "Tas Ransel Laptop 15.6\" Anti-Air Premium", price: 279000, originalPrice: 450000, discount: 38, rating: 4.6, reviews: 1567, seller: "Bag Studio", category: "Fashion", badge: null, emoji: "🎒" },
  { id: 13, name: "Robot Vacuum Cleaner Smart 4000Pa LIDAR", price: 3299000, originalPrice: 5000000, discount: 34, rating: 4.7, reviews: 678, seller: "Smart Home", category: "Rumah Tangga", badge: "Premium", emoji: "🤖" },
  { id: 14, name: "Kopi Arabika Specialty Grade 1 Aceh 250gr", price: 89000, originalPrice: 130000, discount: 32, rating: 4.9, reviews: 5210, seller: "Kopi Nusantara", category: "Makanan", badge: "Best Seller", emoji: "☕" },
  { id: 15, name: "Serum Retinol Anti-Aging 30ml Derma Grade", price: 199000, originalPrice: 350000, discount: 43, rating: 4.8, reviews: 2341, seller: "Derma Store", category: "Kecantikan", badge: "Flash Sale", emoji: "💧" },
  { id: 16, name: "iPad Pro 11\" M4 256GB WiFi + Cellular", price: 17999000, originalPrice: 20000000, discount: 10, rating: 4.9, reviews: 1102, seller: "iStore Official", category: "Elektronik", badge: "New", emoji: "📱" },
];

const categories = ["Semua", "Elektronik", "Fashion", "Makanan", "Rumah Tangga", "Kecantikan", "Olahraga"];
const sortOptions = [
  { value: "relevance", label: "Paling Relevan" },
  { value: "price-asc", label: "Harga Terendah" },
  { value: "price-desc", label: "Harga Tertinggi" },
  { value: "rating", label: "Rating Tertinggi" },
  { value: "reviews", label: "Terlaris" },
  { value: "discount", label: "Diskon Terbesar" },
];

const badgeColors: Record<string, { bg: string; color: string }> = {
  "Best Seller": { bg: "rgba(245,158,11,0.15)", color: "#f59e0b" },
  "Flash Sale": { bg: "rgba(239,68,68,0.15)", color: "#ef4444" },
  "Hot": { bg: "rgba(249,115,22,0.15)", color: "#f97316" },
  "Trending": { bg: "rgba(168,85,247,0.15)", color: "#a855f7" },
  "Premium": { bg: "rgba(14,165,233,0.15)", color: "#0ea5e9" },
  "New": { bg: "rgba(34,197,94,0.15)", color: "#22c55e" },
  "Organic": { bg: "rgba(34,197,94,0.15)", color: "#22c55e" },
};

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("relevance");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const { cartItems, addToCart } = useCart();

  const filtered = useMemo(() => {
    let r = [...allProducts];
    if (selectedCategory !== "Semua") r = r.filter(p => p.category === selectedCategory);
    if (searchQuery) r = r.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    if (priceMin) r = r.filter(p => p.price >= parseInt(priceMin));
    if (priceMax) r = r.filter(p => p.price <= parseInt(priceMax));
    if (ratingFilter > 0) r = r.filter(p => p.rating >= ratingFilter);
    if (sortBy === "price-asc") r.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") r.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") r.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "reviews") r.sort((a, b) => b.reviews - a.reviews);
    else if (sortBy === "discount") r.sort((a, b) => b.discount - a.discount);
    return r;
  }, [selectedCategory, sortBy, searchQuery, priceMin, priceMax, ratingFilter]);

  const toggleWishlist = (id: number) => setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <div style={{ background: "var(--bg-dark)", minHeight: "100vh", fontFamily: "var(--font-inter)" }}>
      <Navbar />
      <div style={{ maxWidth: "1440px", margin: "0 auto", padding: "100px 24px 60px" }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "28px", fontSize: "14px", color: "var(--text-muted)" }}>
          <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Beranda</Link>
          <span>/</span>
          <span style={{ color: "var(--text-primary)" }}>Semua Produk</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "28px", alignItems: "start" }}>
          {/* Sidebar */}
          <aside style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "16px", padding: "24px", position: "sticky", top: "90px" }}>
            <h2 style={{ fontSize: "17px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "20px" }}>🎯 Filter</h2>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "10px" }}>Kategori</p>
              {categories.map(cat => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} style={{
                  display: "block", width: "100%", padding: "9px 12px", borderRadius: "10px", border: "none",
                  cursor: "pointer", textAlign: "left", fontSize: "14px", marginBottom: "2px",
                  fontWeight: selectedCategory === cat ? 600 : 400,
                  background: selectedCategory === cat ? "rgba(16,185,129,0.12)" : "transparent",
                  color: selectedCategory === cat ? "#10b981" : "var(--text-secondary)",
                }}>
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "10px" }}>Range Harga (Rp)</p>
              <div style={{ display: "flex", gap: "8px" }}>
                {[["priceMin", priceMin, setPriceMin, "Min"], ["priceMax", priceMax, setPriceMax, "Max"]].map(([, val, setter, ph]) => (
                  <input key={ph as string} type="number" placeholder={ph as string} value={val as string}
                    onChange={e => (setter as (v: string) => void)(e.target.value)}
                    style={{ flex: 1, padding: "9px 10px", borderRadius: "10px", background: "var(--bg-dark)", border: "1px solid var(--border-primary)", color: "var(--text-primary)", fontSize: "13px", outline: "none" }}
                  />
                ))}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "10px" }}>Rating Minimum</p>
              {[0, 4, 3, 2, 1].map(r => (
                <button key={r} onClick={() => setRatingFilter(r)} style={{
                  display: "block", width: "100%", padding: "8px 12px", borderRadius: "10px", border: "none",
                  cursor: "pointer", textAlign: "left", fontSize: "13px", marginBottom: "2px",
                  background: ratingFilter === r ? "rgba(245,158,11,0.12)" : "transparent",
                  color: ratingFilter === r ? "#f59e0b" : "var(--text-secondary)",
                }}>
                  {r === 0 ? "Semua Rating" : `⭐ ${r}.0+`}
                </button>
              ))}
            </div>

            <button onClick={() => { setSelectedCategory("Semua"); setSortBy("relevance"); setSearchQuery(""); setPriceMin(""); setPriceMax(""); setRatingFilter(0); }}
              style={{ width: "100%", padding: "10px", borderRadius: "10px", border: "1px solid var(--border-primary)", background: "transparent", color: "var(--text-muted)", fontSize: "13px", cursor: "pointer" }}>
              Reset Filter
            </button>
          </aside>

          {/* Main */}
          <main>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "20px", flexWrap: "wrap" }}>
              <div style={{ flex: 1, position: "relative", minWidth: "200px" }}>
                <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>🔍</span>
                <input type="text" placeholder="Cari produk..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  style={{ width: "100%", padding: "11px 14px 11px 40px", borderRadius: "12px", border: "1px solid var(--border-primary)", background: "var(--bg-card)", color: "var(--text-primary)", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                />
              </div>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                style={{ padding: "11px 14px", borderRadius: "12px", border: "1px solid var(--border-primary)", background: "var(--bg-card)", color: "var(--text-primary)", fontSize: "14px", cursor: "pointer", outline: "none" }}>
                {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>{filtered.length} produk</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "18px" }}>
              {filtered.map(p => {
                const badge = p.badge ? badgeColors[p.badge] : null;
                const inCart = cartItems.some(item => item.id === p.id);
                return (
                  <div key={p.id}
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "16px", overflow: "hidden", transition: "all 0.25s", cursor: "pointer", position: "relative" }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(-4px)"; el.style.borderColor = "rgba(16,185,129,0.4)"; el.style.boxShadow = "0 12px 40px rgba(0,0,0,0.25)"; }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = ""; el.style.borderColor = "var(--border-primary)"; el.style.boxShadow = "none"; }}
                  >
                    <div style={{ height: "180px", background: "linear-gradient(135deg, rgba(16,185,129,0.07), rgba(14,165,233,0.07))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "52px", position: "relative" }}>
                      {p.emoji}
                      <button onClick={e => { e.stopPropagation(); toggleWishlist(p.id); }}
                        style={{ position: "absolute", top: "10px", right: "10px", background: "rgba(0,0,0,0.55)", border: "none", borderRadius: "50%", width: "34px", height: "34px", fontSize: "16px", cursor: "pointer", backdropFilter: "blur(6px)" }}>
                        {wishlist.includes(p.id) ? "❤️" : "🤍"}
                      </button>
                      <div style={{ position: "absolute", top: "10px", left: "10px", background: "rgba(239,68,68,0.9)", color: "white", padding: "2px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: 700 }}>
                        -{p.discount}%
                      </div>
                    </div>
                    <div style={{ padding: "14px" }}>
                      {badge && (
                        <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: "5px", fontSize: "10px", fontWeight: 700, marginBottom: "6px", background: badge.bg, color: badge.color }}>
                          {p.badge}
                        </span>
                      )}
                      <Link href={`/products/${p.id}`} style={{ textDecoration: "none" }}>
                        <h3 style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "8px", lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                          {p.name}
                        </h3>
                      </Link>
                      <div style={{ fontSize: "17px", fontWeight: 800, color: "#10b981" }}>{formatRupiah(p.price)}</div>
                      <div style={{ fontSize: "11px", color: "var(--text-muted)", textDecoration: "line-through", marginBottom: "8px" }}>{formatRupiah(p.originalPrice)}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px" }}>
                        <span style={{ fontSize: "12px", color: "#f59e0b" }}>⭐ {p.rating}</span>
                        <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>({p.reviews.toLocaleString("id-ID")})</span>
                      </div>
                      <div style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "12px" }}>🏪 {p.seller}</div>
                      <button onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, emoji: p.emoji, seller: p.seller })}
                        style={{ width: "100%", padding: "9px", borderRadius: "10px", border: "none", background: inCart ? "rgba(16,185,129,0.15)" : "linear-gradient(135deg,#10b981,#059669)", color: inCart ? "#10b981" : "white", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
                        {inCart ? "✓ Ditambahkan" : "+ Keranjang"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "80px 20px", color: "var(--text-muted)" }}>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>🔍</div>
                <p>Tidak ada produk yang sesuai filter</p>
              </div>
            )}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
