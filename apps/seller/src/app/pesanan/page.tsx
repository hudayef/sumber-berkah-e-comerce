"use client";

import SellerSidebar from "../components/SellerSidebar";

const orders = [
  { id: "#001842", customer: "Budi Santoso", product: "iPhone 15 Pro Max 256GB Natural Titanium", qty: 1, amount: 21999000, status: "Dikemas", date: "Hari ini, 08:24", courier: "JNE Reguler", address: "Kebayoran Baru, Jakarta Selatan" },
  { id: "#001841", customer: "Sari Dewi", product: "AirPods Pro Gen 2", qty: 2, amount: 7998000, status: "Dikirim", date: "Hari ini, 07:58", courier: "GoSend Same Day", address: "Menteng, Jakarta Pusat" },
  { id: "#001840", customer: "Ahmad Rizki", product: "MagSafe Charger 15W", qty: 3, amount: 2397000, status: "Selesai", date: "Kemarin, 22:10", courier: "SiCepat BEST", address: "Buahbatu, Bandung" },
  { id: "#001839", customer: "Rina Wati", product: "iPhone 15 Blue 128GB", qty: 1, amount: 16499000, status: "Diproses", date: "Kemarin, 18:32", courier: "J&T Express", address: "Tegalsari, Surabaya" },
  { id: "#001838", customer: "Dedi Kurniawan", product: "Apple Watch SE 2024", qty: 1, amount: 4299000, status: "Selesai", date: "Kemarin, 14:11", courier: "JNE YES", address: "Medan Barat, Medan" },
];

const statusColor: Record<string, string> = {
  "Diproses": "badge-amber",
  "Dikemas": "badge-blue",
  "Dikirim": "badge-green",
  "Selesai": "badge-green",
};

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export default function SellerOrdersPage() {
  return (
    <div className="seller-layout">
      <SellerSidebar activePage="/pesanan" />

      <div className="seller-main">
        <div className="seller-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <h1 style={{ fontFamily: "Outfit, sans-serif", fontSize: "1.2rem", fontWeight: 700 }}>
              Pesanan Masuk
            </h1>
            <span className="badge badge-amber" style={{ fontSize: "0.7rem" }}>
              2 Perlu Diproses
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", padding: "8px 12px", gap: "8px", width: "260px" }}>
              <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>🔍</span>
              <input type="text" placeholder="Cari ID pesanan, pembeli..." style={{ background: "transparent", border: "none", outline: "none", color: "var(--text-primary)", fontSize: "0.85rem", width: "100%" }} />
            </div>
            <button className="btn-secondary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
              📥 Export Pesanan
            </button>
          </div>
        </div>

        <div className="seller-content">
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", display: "flex", gap: "12px", borderBottom: "1px solid var(--border-subtle)", background: "var(--bg-main)" }}>
              {["Semua Pesanan", "Belum Bayar", "Perlu Diproses", "Dalam Pengiriman", "Selesai", "Dibatalkan"].map((tab, i) => (
                <button 
                  key={tab}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: "none",
                    background: i === 0 ? "var(--bg-card)" : "transparent",
                    color: i === 0 ? "var(--text-primary)" : "var(--text-secondary)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: i === 0 ? "0 1px 3px rgba(0,0,0,0.1)" : "none"
                  }}
                >
                  {tab} {tab === "Perlu Diproses" && <span style={{ background: "var(--red-500)", color: "white", padding: "2px 6px", borderRadius: "99px", fontSize: "0.65rem", marginLeft: "4px" }}>2</span>}
                </button>
              ))}
            </div>

            <div style={{ padding: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {orders.map((order) => (
                  <div key={order.id} style={{ border: "1px solid var(--border-subtle)", borderRadius: "12px", padding: "20px", background: "var(--bg-card)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px", paddingBottom: "16px", borderBottom: "1px dashed var(--border-subtle)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                        <div style={{ width: "48px", height: "48px", background: "var(--bg-main)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", fontWeight: 700, color: "var(--brand-400)" }}>
                          {order.customer.charAt(0)}
                        </div>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
                            <span style={{ fontFamily: "monospace", fontWeight: 700, color: "var(--brand-400)", fontSize: "0.9rem" }}>{order.id}</span>
                            <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)" }}>{order.customer}</span>
                            <span className={`badge ${statusColor[order.status] ?? "badge-blue"}`} style={{ fontSize: "0.7rem" }}>{order.status}</span>
                          </div>
                          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", display: "flex", gap: "12px" }}>
                            <span>Waktu: {order.date}</span>
                            <span>•</span>
                            <span>Kurir: {order.courier}</span>
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "4px" }}>Total Pendapatan</div>
                        <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--green-400)" }}>{formatRupiah(order.amount)}</div>
                      </div>
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                        <div style={{ width: "60px", height: "60px", background: "var(--bg-main)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", border: "1px solid var(--border-subtle)" }}>
                          📦
                        </div>
                        <div>
                          <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>{order.product}</div>
                          <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{order.qty}x barang</div>
                        </div>
                      </div>

                      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                        <div style={{ textAlign: "right", marginRight: "16px" }}>
                          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "2px" }}>Tujuan Pengiriman</div>
                          <div style={{ fontSize: "0.85rem", fontWeight: 500, color: "var(--text-primary)" }}>{order.address}</div>
                        </div>
                        
                        {order.status === "Diproses" && (
                          <button className="btn-primary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
                            Kemas Pesanan
                          </button>
                        )}
                        {order.status === "Dikemas" && (
                          <button className="btn-primary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
                            Atur Pengiriman
                          </button>
                        )}
                        {order.status === "Dikirim" && (
                          <button className="btn-secondary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
                            Lacak
                          </button>
                        )}
                        <button className="btn-secondary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
                          Detail
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                <div>Menampilkan 1-5 dari 1,842 pesanan</div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button disabled style={{ padding: "6px 12px", background: "var(--bg-main)", border: "1px solid var(--border-subtle)", borderRadius: "6px", color: "var(--text-muted)", cursor: "not-allowed" }}>Sebelumnya</button>
                  <button style={{ padding: "6px 12px", background: "var(--bg-main)", border: "1px solid var(--border-subtle)", borderRadius: "6px", color: "var(--text-primary)", cursor: "pointer" }}>Selanjutnya</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
