"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export default function CartPage() {
  const { cartItems, updateQty, removeItem, subtotal } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div style={{ background: "var(--bg-dark)", minHeight: "100vh", fontFamily: "var(--font-inter)" }}>
        <Navbar />
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 24px 80px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "32px" }}>Keranjang Belanja</h1>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "32px", alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[1, 2].map((i) => (
                <div key={i} className="shimmer" style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "16px", height: "140px" }} />
              ))}
            </div>
            <div className="shimmer" style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "20px", height: "300px" }} />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const total = subtotal;

  return (
    <div style={{ background: "var(--bg-dark)", minHeight: "100vh", fontFamily: "var(--font-inter)" }}>
      <Navbar />
      
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 24px 80px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "32px" }}>Keranjang Belanja</h1>

        {cartItems.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px", background: "var(--bg-card)", borderRadius: "20px", border: "1px solid var(--border-primary)" }}>
            <div style={{ fontSize: "64px", marginBottom: "16px" }}>🛒</div>
            <h2 style={{ fontSize: "20px", color: "var(--text-primary)", marginBottom: "12px" }}>Keranjang Anda Kosong</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>Yuk, temukan barang impianmu sekarang!</p>
            <Link href="/products" style={{ display: "inline-block", padding: "12px 24px", background: "var(--brand-500)", color: "white", borderRadius: "10px", textDecoration: "none", fontWeight: 600 }}>Mulai Belanja</Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "32px", alignItems: "start" }}>
            {/* Cart Items List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {cartItems.map(item => (
                <div key={item.id} style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "16px", padding: "20px", display: "flex", gap: "20px" }}>
                  <div style={{ width: "100px", height: "100px", background: "var(--bg-secondary)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px" }}>
                    {item.emoji}
                  </div>
                  
                  <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                      <h3 style={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.4 }}>{item.name}</h3>
                      <div style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)" }}>{formatRupiah(item.price)}</div>
                    </div>
                    <div style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "auto" }}>🏪 {item.seller}</div>
                    
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
                      <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border-primary)", borderRadius: "8px", overflow: "hidden" }}>
                        <button onClick={() => updateQty(item.id, -1)} style={{ width: "32px", height: "32px", background: "transparent", border: "none", color: "var(--text-primary)", fontSize: "16px", cursor: "pointer" }}>-</button>
                        <div style={{ width: "40px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: 600, borderLeft: "1px solid var(--border-primary)", borderRight: "1px solid var(--border-primary)" }}>{item.qty}</div>
                        <button onClick={() => updateQty(item.id, 1)} style={{ width: "32px", height: "32px", background: "transparent", border: "none", color: "var(--text-primary)", fontSize: "16px", cursor: "pointer" }}>+</button>
                      </div>
                      
                      <button onClick={() => removeItem(item.id)} style={{ background: "transparent", border: "none", color: "#ef4444", fontSize: "14px", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>🗑️</span> Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "20px", padding: "24px", position: "sticky", top: "100px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "20px" }}>Ringkasan Belanja</h3>
              
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "14px", color: "var(--text-secondary)" }}>
                <span>Total Harga ({cartItems.length} Barang)</span>
                <span>{formatRupiah(total)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", fontSize: "14px", color: "var(--text-secondary)" }}>
                <span>Total Diskon</span>
                <span style={{ color: "#10b981" }}>-Rp 0</span>
              </div>
              
              <div style={{ height: "1px", background: "var(--border-primary)", marginBottom: "20px" }} />
              
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <span style={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)" }}>Total Belanja</span>
                <span style={{ fontSize: "20px", fontWeight: 800, color: "var(--brand-500)" }}>{formatRupiah(total)}</span>
              </div>
              
              <Link href="/checkout" style={{ display: "block", textAlign: "center", width: "100%", padding: "14px", borderRadius: "12px", border: "none", background: "var(--brand-500)", color: "white", fontSize: "15px", fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 12px rgba(16,185,129,0.2)", textDecoration: "none" }}>
                Beli ({cartItems.length})
              </Link>
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
}
