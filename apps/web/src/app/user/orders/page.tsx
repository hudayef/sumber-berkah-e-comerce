"use client";

import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const orders = [
  { 
    id: "INV-20260516-001", 
    date: "16 Mei 2026", 
    status: "Dikemas", 
    total: 26316500,
    items: [
      { name: "iPhone 15 Pro Max 256GB Natural Titanium", qty: 1, price: 21999000, emoji: "📱", seller: "iStore Official" },
      { name: "Sony WH-1000XM5 Wireless Noise Cancelling", qty: 1, price: 4299000, emoji: "🎧", seller: "Sony Center" },
    ]
  },
  { 
    id: "INV-20260420-082", 
    date: "20 Apr 2026", 
    status: "Selesai", 
    total: 2397000,
    items: [
      { name: "MagSafe Charger 15W", qty: 3, price: 799000, emoji: "🔌", seller: "iStore Official" }
    ]
  }
];

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export default function UserOrdersPage() {
  return (
    <div style={{ background: "var(--bg-dark)", minHeight: "100vh", fontFamily: "var(--font-inter)" }}>
      <Navbar />

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "100px 24px 80px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "32px" }}>Daftar Pesanan</h1>

        <div style={{ display: "flex", gap: "12px", marginBottom: "32px", overflowX: "auto", paddingBottom: "8px" }}>
          {["Semua Pesanan", "Belum Bayar", "Dikemas", "Dikirim", "Selesai", "Dibatalkan"].map((tab, i) => (
            <button 
              key={tab}
              style={{
                padding: "8px 16px",
                borderRadius: "99px",
                border: i === 0 ? "none" : "1px solid var(--border-primary)",
                background: i === 0 ? "var(--brand-500)" : "transparent",
                color: i === 0 ? "white" : "var(--text-secondary)",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap"
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {orders.map((order) => (
            <div key={order.id} style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "16px", padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", paddingBottom: "16px", borderBottom: "1px solid var(--border-primary)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}>{order.id}</span>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{order.date}</span>
                </div>
                <span className={`badge ${order.status === 'Selesai' ? 'badge-green' : 'badge-blue'}`}>
                  {order.status}
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {order.items.map((item, index) => (
                  <div key={index} style={{ display: "flex", gap: "16px" }}>
                    <div style={{ width: "64px", height: "64px", background: "var(--bg-secondary)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", flexShrink: 0 }}>
                      {item.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>{item.name}</h3>
                      <div style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "4px" }}>{item.qty} barang x {formatRupiah(item.price)}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>🏪 {item.seller}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px", paddingTop: "20px", borderTop: "1px solid var(--border-primary)" }}>
                <div>
                  <div style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "4px" }}>Total Belanja</div>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)" }}>{formatRupiah(order.total)}</div>
                </div>
                <div style={{ display: "flex", gap: "12px" }}>
                  {order.status === "Selesai" ? (
                    <button style={{ padding: "8px 16px", borderRadius: "8px", border: "1px solid var(--brand-500)", background: "transparent", color: "var(--brand-500)", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}>Beli Lagi</button>
                  ) : (
                    <button style={{ padding: "8px 16px", borderRadius: "8px", border: "1px solid var(--border-primary)", background: "transparent", color: "var(--text-primary)", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}>Lacak Pesanan</button>
                  )}
                  <button style={{ padding: "8px 16px", borderRadius: "8px", border: "none", background: "var(--brand-500)", color: "white", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}>Lihat Detail</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
