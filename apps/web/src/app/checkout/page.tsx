"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

const paymentMethods = {
  bca: "BCA Virtual Account",
  mandiri: "Mandiri Virtual Account",
  qris: "QRIS",
  cc: "Kartu Kredit",
};

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("bca");
  const [shippingMethod, setShippingMethod] = useState("reguler");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingCost = shippingMethod === "reguler" ? 15000 : shippingMethod === "next-day" ? 30000 : 50000;
  const platformFee = 2500;
  const total = subtotal + shippingCost + platformFee;

  const handlePayment = () => {
    const invoiceNum = `INV-${new Date().getFullYear()}${(new Date().getMonth() + 1).toString().padStart(2, '0')}${new Date().getDate().toString().padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
    const methodLabel = paymentMethods[paymentMethod as keyof typeof paymentMethods] || "BCA Virtual Account";
    const orderData = {
      invoice: invoiceNum,
      total: total,
      method: methodLabel,
      items: cartItems,
    };
    localStorage.setItem("sumber_berkah_last_order", JSON.stringify(orderData));
    clearCart();
    router.push("/checkout/success");
  };

  if (!mounted) {
    return (
      <div style={{ background: "var(--bg-dark)", minHeight: "100vh", fontFamily: "var(--font-inter)" }}>
        <Navbar />
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 24px 80px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "32px" }}>Checkout</h1>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "32px", alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div className="shimmer" style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "16px", height: "150px" }} />
              <div className="shimmer" style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "16px", height: "200px" }} />
            </div>
            <div className="shimmer" style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "20px", height: "300px" }} />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div style={{ background: "var(--bg-dark)", minHeight: "100vh", fontFamily: "var(--font-inter)" }}>
        <Navbar />
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 24px 80px", textAlign: "center" }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "24px", padding: "60px 24px", maxWidth: "600px", margin: "0 auto" }}>
            <div style={{ fontSize: "64px", marginBottom: "20px" }}>🛒</div>
            <h1 style={{ fontSize: "24px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "12px" }}>Tidak Ada Barang untuk Checkout</h1>
            <p style={{ color: "var(--text-muted)", marginBottom: "28px" }}>Keranjang belanja Anda kosong. Silakan tambahkan barang terlebih dahulu.</p>
            <Link href="/products" className="btn-primary" style={{ textDecoration: "none" }}>Mulai Belanja</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ background: "var(--bg-dark)", minHeight: "100vh", fontFamily: "var(--font-inter)" }}>
      <Navbar />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 24px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
          <Link href="/cart" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "14px" }}>
            ← Kembali ke Keranjang
          </Link>
        </div>
        
        <h1 style={{ fontSize: "28px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "32px" }}>Checkout</h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "32px", alignItems: "start" }}>
          {/* Main Content */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            
            {/* Alamat Pengiriman */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "16px", padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <h2 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>Alamat Pengiriman</h2>
                <button style={{ background: "transparent", border: "none", color: "var(--brand-500)", fontWeight: 600, cursor: "pointer", fontSize: "14px" }}>
                  Ubah Alamat
                </button>
              </div>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <span style={{ fontSize: "24px" }}>📍</span>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>Budi Santoso (Rumah)</div>
                  <div style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: "8px" }}>
                    Jl. Jend. Sudirman No. 45, RT.01/RW.02, Senayan, Kebayoran Baru<br />
                    Jakarta Selatan, DKI Jakarta 12190
                  </div>
                  <div style={{ fontSize: "14px", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>📞 0812-3456-7890</span>
                    <span className="badge badge-blue">Utama</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pesanan */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "16px", padding: "24px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "20px" }}>Pesanan Anda</h2>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {cartItems.map(item => (
                  <div key={item.id} style={{ display: "flex", gap: "16px", paddingBottom: "20px", borderBottom: "1px solid var(--border-primary)" }}>
                    <div style={{ width: "80px", height: "80px", background: "var(--bg-secondary)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", flexShrink: 0 }}>
                      {item.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px" }}>🏪 {item.seller}</div>
                      <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.4, marginBottom: "8px" }}>{item.name}</h3>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>{item.qty} x {formatRupiah(item.price)}</div>
                        <div style={{ fontSize: "15px", fontWeight: 700, color: "var(--text-primary)" }}>{formatRupiah(item.price * item.qty)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Kurir */}
              <div style={{ marginTop: "20px" }}>
                <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "12px" }}>Pilih Pengiriman</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                  {[
                    { id: "reguler", label: "Reguler", price: 15000, eta: "2-3 Hari" },
                    { id: "next-day", label: "Next Day", price: 30000, eta: "1 Hari" },
                    { id: "same-day", label: "Same Day", price: 50000, eta: "Hari Ini" }
                  ].map(method => (
                    <div 
                      key={method.id} 
                      onClick={() => setShippingMethod(method.id)}
                      style={{ 
                        border: shippingMethod === method.id ? "2px solid var(--brand-500)" : "1px solid var(--border-primary)",
                        background: shippingMethod === method.id ? "rgba(16, 185, 129, 0.05)" : "transparent",
                        borderRadius: "12px", 
                        padding: "16px", 
                        cursor: "pointer",
                        transition: "all 0.2s ease"
                      }}
                    >
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>{method.label}</div>
                      <div style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "8px" }}>{formatRupiah(method.price)}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Estimasi: {method.eta}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Metode Pembayaran */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "16px", padding: "24px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "16px" }}>Metode Pembayaran</h2>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { id: "bca", name: "BCA Virtual Account", icon: "🏦" },
                  { id: "mandiri", name: "Mandiri Virtual Account", icon: "🏦" },
                  { id: "qris", name: "QRIS", icon: "📱" },
                  { id: "cc", name: "Kartu Kredit", icon: "💳" }
                ].map(method => (
                  <label key={method.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px", border: "1px solid var(--border-primary)", borderRadius: "12px", cursor: "pointer", background: paymentMethod === method.id ? "var(--bg-secondary)" : "transparent" }}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value={method.id} 
                      checked={paymentMethod === method.id} 
                      onChange={() => setPaymentMethod(method.id)} 
                      style={{ width: "18px", height: "18px", accentColor: "var(--brand-500)" }}
                    />
                    <span style={{ fontSize: "20px" }}>{method.icon}</span>
                    <span style={{ fontSize: "15px", fontWeight: 500, color: "var(--text-primary)" }}>{method.name}</span>
                  </label>
                ))}
              </div>
            </div>

          </div>

          {/* Order Summary */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-primary)", borderRadius: "20px", padding: "24px", position: "sticky", top: "100px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "20px" }}>Ringkasan Belanja</h3>
            
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "14px", color: "var(--text-secondary)" }}>
              <span>Total Harga ({cartItems.length} Barang)</span>
              <span>{formatRupiah(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "14px", color: "var(--text-secondary)" }}>
              <span>Biaya Pengiriman</span>
              <span>{formatRupiah(shippingCost)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", fontSize: "14px", color: "var(--text-secondary)" }}>
              <span>Biaya Layanan</span>
              <span>{formatRupiah(platformFee)}</span>
            </div>
            
            <div style={{ height: "1px", background: "var(--border-primary)", marginBottom: "20px" }} />
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <span style={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)" }}>Total Tagihan</span>
              <span style={{ fontSize: "20px", fontWeight: 800, color: "var(--brand-500)" }}>{formatRupiah(total)}</span>
            </div>
            
            <button 
              onClick={handlePayment}
              style={{ display: "block", width: "100%", padding: "14px", borderRadius: "12px", border: "none", background: "var(--brand-500)", color: "white", fontSize: "15px", fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 12px rgba(16,185,129,0.2)" }}
            >
              Bayar Sekarang
            </button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
