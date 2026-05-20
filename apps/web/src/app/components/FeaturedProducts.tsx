"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro Max 256GB Natural Titanium",
    price: 21999000,
    originalPrice: 24999000,
    discount: 12,
    rating: 4.9,
    reviews: 2841,
    sold: "10K+",
    emoji: "📱",
    seller: "iStore Official",
    badge: "Best Seller",
    badgeType: "gold",
    freeShipping: true,
  },
  {
    id: 2,
    name: "Nike Air Max 270 React Original Import",
    price: 1499000,
    originalPrice: 2499000,
    discount: 40,
    rating: 4.8,
    reviews: 1205,
    sold: "5K+",
    emoji: "👟",
    seller: "Sneakers Hub",
    badge: "Flash Sale",
    badgeType: "red",
    freeShipping: true,
  },
  {
    id: 3,
    name: "ASUS ROG Zephyrus G14 Ryzen 9 RTX 4060",
    price: 18999000,
    originalPrice: 22999000,
    discount: 17,
    rating: 4.9,
    reviews: 642,
    sold: "2K+",
    emoji: "💻",
    seller: "ASUS Official",
    badge: "Pilihan Editor",
    badgeType: "brand",
    freeShipping: true,
  },
  {
    id: 4,
    name: "Samsung Galaxy Watch 6 Classic 47mm",
    price: 3999000,
    originalPrice: 5499000,
    discount: 27,
    rating: 4.7,
    reviews: 923,
    sold: "3K+",
    emoji: "⌚",
    seller: "Samsung Official",
    badge: "Hot Deal",
    badgeType: "red",
    freeShipping: false,
  },
  {
    id: 5,
    name: "Kemeja Batik Pria Formal Halus Premium",
    price: 299000,
    originalPrice: 499000,
    discount: 40,
    rating: 4.8,
    reviews: 4521,
    sold: "20K+",
    emoji: "👔",
    seller: "Batik Nusantara",
    badge: "Best Seller",
    badgeType: "gold",
    freeShipping: true,
  },
  {
    id: 6,
    name: "Tas Ransel Laptop Wanita Anti Air Premium",
    price: 349000,
    originalPrice: 599000,
    discount: 42,
    rating: 4.9,
    reviews: 3102,
    sold: "15K+",
    emoji: "👜",
    seller: "Tas Berkah",
    badge: "Flash Sale",
    badgeType: "red",
    freeShipping: true,
  },
  {
    id: 7,
    name: "Mie Ayam Khas Solo Premium Frozen Food",
    price: 65000,
    originalPrice: 85000,
    discount: 24,
    rating: 4.8,
    reviews: 8901,
    sold: "50K+",
    emoji: "🍜",
    seller: "Solo Kuliner",
    badge: "Favorit Pelanggan",
    badgeType: "brand",
    freeShipping: true,
  },
  {
    id: 8,
    name: "Serum Vitamin C 30ml Anti Aging Brightening",
    price: 189000,
    originalPrice: 299000,
    discount: 37,
    rating: 4.7,
    reviews: 6204,
    sold: "25K+",
    emoji: "💆",
    seller: "Beauty Lab ID",
    badge: "Hot Deal",
    badgeType: "red",
    freeShipping: true,
  },
];

function formatPrice(price: number) {
  return "Rp " + price.toLocaleString("id-ID");
}

export default function FeaturedProducts() {
  const { addToCart } = useCart();
  const [addedProductId, setAddedProductId] = useState<number | null>(null);

  const handleBeli = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
      seller: product.seller,
    });
    setAddedProductId(product.id);
    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  return (
    <section id="featured-products" className="section">
      <div className="container">
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "32px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <div className="badge badge-brand" style={{ marginBottom: "10px" }}>
              ⭐ Produk Pilihan
            </div>
            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                fontWeight: 800,
                margin: 0,
              }}
            >
              Terlaris & Terpopuler
            </h2>
          </div>
          <Link href="/products" id="view-all-products-btn" className="btn-secondary" style={{ fontSize: "0.85rem" }}>
            Lihat Semua →
          </Link>
        </div>

        {/* Products Grid */}
        <div
          id="products-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "20px",
          }}
        >
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              id={`product-card-${product.id}`}
              style={{ textDecoration: "none" }}
            >
              <div className="product-card">
                {/* Image area */}
                <div className="product-card-image">
                  {/* Emoji placeholder */}
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "5rem",
                      background: "var(--bg-secondary)",
                      aspectRatio: "1",
                    }}
                  >
                    {product.emoji}
                  </div>

                  {/* Badge */}
                  <div
                    style={{ position: "absolute", top: "10px", left: "10px" }}
                  >
                    <span
                      className={`badge badge-${product.badgeType}`}
                      style={{ fontSize: "0.68rem" }}
                    >
                      {product.badge}
                    </span>
                  </div>

                  {/* Discount badge */}
                  <div
                    style={{ position: "absolute", top: "10px", right: "10px" }}
                  >
                    <span
                      className="badge badge-red"
                      style={{ fontSize: "0.7rem", fontWeight: 800 }}
                    >
                      -{product.discount}%
                    </span>
                  </div>

                  {/* Hover actions */}
                  <div className="product-card-actions">
                    <button
                      className="btn-primary"
                      style={{ 
                        flex: 1, 
                        padding: "8px 12px", 
                        fontSize: "0.78rem",
                        background: addedProductId === product.id ? "linear-gradient(135deg, #10b981, #059669)" : undefined
                      }}
                      onClick={(e) => { 
                        e.preventDefault(); 
                        handleBeli(product);
                      }}
                    >
                      {addedProductId === product.id ? "✓ Berhasil" : "🛒 Beli"}
                    </button>
                    <button
                      style={{
                        padding: "8px 12px",
                        background: "var(--bg-glass)",
                        backdropFilter: "blur(12px)",
                        border: "1px solid var(--border-medium)",
                        borderRadius: "var(--radius-full)",
                        cursor: "pointer",
                        fontSize: "0.9rem",
                        color: "white",
                      }}
                      onClick={(e) => { e.preventDefault(); }}
                    >
                      ♡
                    </button>
                  </div>
                </div>

                {/* Product info */}
                <div style={{ padding: "14px" }}>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                      marginBottom: "8px",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      lineHeight: 1.4,
                    }}
                  >
                    {product.name}
                  </p>

                  {/* Price */}
                  <div style={{ marginBottom: "8px" }}>
                    <div className="price" style={{ fontSize: "1rem" }}>
                      {formatPrice(product.price)}
                    </div>
                    <div className="price-old" style={{ fontSize: "0.78rem" }}>
                      {formatPrice(product.originalPrice)}
                    </div>
                  </div>

                  {/* Rating & sold */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "8px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                      <span style={{ color: "var(--accent-400)", fontSize: "0.75rem" }}>★</span>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: 600 }}>
                        {product.rating}
                      </span>
                    </div>
                    <span style={{ color: "var(--border-medium)" }}>•</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      {product.reviews.toLocaleString("id-ID")} ulasan
                    </span>
                    <span style={{ color: "var(--border-medium)" }}>•</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      Terjual {product.sold}
                    </span>
                  </div>

                  {/* Seller */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--text-muted)",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <span>🏪</span>
                      <span>{product.seller}</span>
                    </div>
                    {product.freeShipping && (
                      <span
                        className="badge badge-brand"
                        style={{ fontSize: "0.62rem", padding: "2px 6px" }}
                      >
                        Gratis Ongkir
                      </span>
                    )}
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
