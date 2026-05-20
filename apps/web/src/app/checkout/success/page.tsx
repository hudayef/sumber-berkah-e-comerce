"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export default function CheckoutSuccessPage() {
  const [order, setOrder] = useState<{ invoice: string; total: number; method: string } | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("sumber_berkah_last_order");
      if (stored) {
        setOrder(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const invoice = order?.invoice || "INV-20260520-001";
  const totalPaid = order ? formatRupiah(order.total) : "Rp 26.316.500";
  const paymentMethod = order?.method || "BCA Virtual Account";

  return (
    <div style={{ background: "var(--bg-dark)", minHeight: "100vh", fontFamily: "var(--font-inter)", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 24px" }}>
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "24px", padding: "48px", maxWidth: "500px", width: "100%", textAlign: "center", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
          <div style={{ width: "80px", height: "80px", background: "rgba(16, 185, 129, 0.1)", color: "var(--brand-500)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", margin: "0 auto 24px" }}>
            ✓
          </div>
          
          <h1 style={{ fontSize: "28px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "16px" }}>Pembayaran Berhasil!</h1>
          
          <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "32px" }}>
            Terima kasih telah berbelanja di Sumber Berkah. Pesanan Anda sedang diproses oleh penjual dan akan segera dikirim.
          </p>

          <div style={{ background: "var(--bg-secondary)", borderRadius: "16px", padding: "20px", marginBottom: "32px", textAlign: "left" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
              <span style={{ fontSize: "14px", color: "var(--text-muted)" }}>Nomor Pesanan</span>
              <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}>{invoice}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
              <span style={{ fontSize: "14px", color: "var(--text-muted)" }}>Total Pembayaran</span>
              <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}>{totalPaid}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: "14px", color: "var(--text-muted)" }}>Metode</span>
              <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}>{paymentMethod}</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Link 
              href="/user/orders" 
              style={{ display: "block", width: "100%", padding: "14px", borderRadius: "12px", border: "none", background: "var(--brand-500)", color: "white", fontSize: "15px", fontWeight: 700, cursor: "pointer", textDecoration: "none" }}
            >
              Lihat Status Pesanan
            </Link>
            <Link 
              href="/" 
              style={{ display: "block", width: "100%", padding: "14px", borderRadius: "12px", border: "1px solid var(--border-primary)", background: "transparent", color: "var(--text-primary)", fontSize: "15px", fontWeight: 700, cursor: "pointer", textDecoration: "none" }}
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
