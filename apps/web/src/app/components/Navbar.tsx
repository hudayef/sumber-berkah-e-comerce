"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";

const categories = [
  "Elektronik",
  "Fashion",
  "Makanan & Minuman",
  "Rumah Tangga",
  "Kecantikan",
  "Olahraga",
  "Otomotif",
  "Buku",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top announcement bar */}
      <div
        style={{
          background: "linear-gradient(90deg, var(--brand-700), var(--brand-600))",
          padding: "8px 0",
          textAlign: "center",
          fontSize: "0.8rem",
          fontWeight: 600,
          color: "white",
          letterSpacing: "0.03em",
        }}
      >
        🚀 Gratis Ongkir ke seluruh Indonesia untuk pembelian di atas Rp 100.000{" "}
        <span style={{ opacity: 0.8, marginLeft: 8 }}>•</span>
        <span style={{ marginLeft: 8 }}>Flash Sale mulai 19.00 WIB!</span>
      </div>

      {/* Main navbar */}
      <nav
        id="main-navbar"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          background: scrolled ? "rgba(7, 13, 18, 0.95)" : "rgba(7, 13, 18, 0.7)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: scrolled ? "1px solid var(--border-medium)" : "1px solid transparent",
          transition: "all var(--transition-base)",
          boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.4)" : "none",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "24px",
              height: "68px",
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              id="nav-logo"
              style={{ textDecoration: "none", flexShrink: 0 }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
                    flexShrink: 0,
                  }}
                >
                  ✦
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontWeight: 800,
                      fontSize: "1.1rem",
                      color: "var(--text-primary)",
                      lineHeight: 1,
                    }}
                  >
                    Sumber
                    <span style={{ color: "var(--brand-400)" }}> Berkah</span>
                  </div>
                  <div
                    style={{
                      fontSize: "0.6rem",
                      color: "var(--text-muted)",
                      fontWeight: 500,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    Marketplace
                  </div>
                </div>
              </div>
            </Link>

            {/* Category dropdown */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <button
                id="nav-category-btn"
                className="btn-ghost"
                style={{
                  gap: "6px",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-md)",
                  padding: "8px 14px",
                  color: "var(--text-secondary)",
                }}
              >
                <span>☰</span>
                <span style={{ fontSize: "0.85rem" }}>Kategori</span>
              </button>
            </div>

            {/* Search bar */}
            <div
              style={{
                flex: 1,
                position: "relative",
                maxWidth: "600px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "var(--bg-card)",
                  border: searchFocused
                    ? "1px solid var(--brand-500)"
                    : "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-full)",
                  overflow: "hidden",
                  transition: "all var(--transition-fast)",
                  boxShadow: searchFocused ? "0 0 0 3px rgba(34,197,94,0.1)" : "none",
                }}
              >
                <span
                  style={{
                    padding: "0 12px 0 16px",
                    color: "var(--text-muted)",
                    fontSize: "1rem",
                  }}
                >
                  🔍
                </span>
                <input
                  id="nav-search-input"
                  type="text"
                  placeholder="Cari produk, kategori, atau toko..."
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  style={{
                    flex: 1,
                    padding: "10px 0",
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "var(--text-primary)",
                    fontSize: "0.875rem",
                  }}
                />
                <button
                  id="nav-search-btn"
                  style={{
                    padding: "8px 20px",
                    background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                    transition: "all var(--transition-fast)",
                    margin: "4px",
                    borderRadius: "var(--radius-full)",
                  }}
                >
                  Cari
                </button>
              </div>
            </div>

            {/* Nav actions */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
              {/* Wishlist */}
              <button
                id="nav-wishlist-btn"
                className="btn-ghost"
                title="Wishlist"
                style={{ padding: "8px", borderRadius: "var(--radius-md)", position: "relative" }}
              >
                <span style={{ fontSize: "1.2rem" }}>♡</span>
              </button>

              {/* Cart */}
              <Link href="/cart" id="nav-cart-btn" style={{ textDecoration: "none" }}>
                <button
                  style={{
                    position: "relative",
                    padding: "8px 16px",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-full)",
                    color: "var(--text-primary)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    transition: "all var(--transition-fast)",
                  }}
                >
                  <span style={{ fontSize: "1rem" }}>🛒</span>
                  <span>Keranjang</span>
                  {cartCount > 0 && (
                    <span
                      style={{
                        background: "var(--brand-500)",
                        color: "white",
                        borderRadius: "var(--radius-full)",
                        padding: "1px 7px",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        minWidth: 20,
                        textAlign: "center",
                      }}
                    >
                      {cartCount}
                    </span>
                  )}
                </button>
              </Link>

              {/* Auth */}
              <Link href="/login" id="nav-login-btn" style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ padding: "9px 20px", fontSize: "0.85rem" }}>
                  Masuk
                </button>
              </Link>
            </div>
          </div>

          {/* Sub-navbar: categories */}
          <div
            id="nav-categories-bar"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              paddingBottom: "10px",
              overflowX: "auto",
              scrollbarWidth: "none",
            }}
          >
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/kategori/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className="btn-ghost"
                style={{ flexShrink: 0, fontSize: "0.8rem", padding: "5px 12px" }}
              >
                {cat}
              </Link>
            ))}
            <span style={{ color: "var(--border-medium)", padding: "0 4px" }}>|</span>
            <Link href="/promo" className="btn-ghost" style={{ color: "var(--accent-400)", flexShrink: 0, fontSize: "0.8rem", padding: "5px 12px", fontWeight: 600 }}>
              🔥 Promo
            </Link>
            <Link href="/flash-sale" className="btn-ghost" style={{ color: "#f87171", flexShrink: 0, fontSize: "0.8rem", padding: "5px 12px", fontWeight: 600 }}>
              ⚡ Flash Sale
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
