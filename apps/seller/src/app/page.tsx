"use client";

import SellerSidebar from "./components/SellerSidebar";

const stats = [
  { label: "Pendapatan Bulan Ini", value: "Rp 182.4M", change: "+22.1%", positive: true, icon: "💰", color: "blue" },
  { label: "Pesanan Masuk", value: "1,842", change: "+14.8%", positive: true, icon: "🛒", color: "green" },
  { label: "Produk Aktif", value: "1,204", change: "+8", positive: true, icon: "📦", color: "amber" },
  { label: "Rating Toko", value: "4.98", change: "+0.02", positive: true, icon: "⭐", color: "purple" },
];

const recentOrders = [
  { id: "#001842", customer: "Budi S.", product: "iPhone 15 Pro 256GB", qty: 1, amount: "Rp 21.999.000", status: "Dikemas", date: "Hari ini, 08:24" },
  { id: "#001841", customer: "Sari D.", product: "AirPods Pro Gen 2", qty: 2, amount: "Rp 7.998.000", status: "Dikirim", date: "Hari ini, 07:58" },
  { id: "#001840", customer: "Ahmad R.", product: "MagSafe Charger 15W", qty: 3, amount: "Rp 2.397.000", status: "Selesai", date: "Kemarin, 22:10" },
  { id: "#001839", customer: "Rina W.", product: "iPhone 15 Blue 128GB", qty: 1, amount: "Rp 16.499.000", status: "Diproses", date: "Kemarin, 18:32" },
  { id: "#001838", customer: "Dedi K.", product: "Apple Watch SE 2024", qty: 1, amount: "Rp 4.299.000", status: "Selesai", date: "Kemarin, 14:11" },
];

const statusColor: Record<string, string> = {
  "Diproses": "badge-amber",
  "Dikemas": "badge-blue",
  "Dikirim": "badge-green",
  "Selesai": "badge-green",
};

const chartData = [
  { label: "Sen", penjualan: 65, pesanan: 48 },
  { label: "Sel", penjualan: 82, pesanan: 62 },
  { label: "Rab", penjualan: 71, pesanan: 55 },
  { label: "Kam", penjualan: 90, pesanan: 78 },
  { label: "Jum", penjualan: 88, pesanan: 71 },
  { label: "Sab", penjualan: 96, pesanan: 88 },
  { label: "Min", penjualan: 74, pesanan: 60 },
];

const topProducts = [
  { name: "iPhone 15 Pro", emoji: "📱", stock: 28, sold: 842, revenue: "Rp 18.5M" },
  { name: "AirPods Pro", emoji: "🎧", stock: 52, sold: 641, revenue: "Rp 5.1M" },
  { name: "MagSafe Charger", emoji: "🔌", stock: 114, sold: 1204, revenue: "Rp 4.8M" },
  { name: "Apple Watch SE", emoji: "⌚", stock: 19, sold: 380, revenue: "Rp 16.3M" },
];

export default function SellerDashboard() {
  return (
    <div className="seller-layout">
      <SellerSidebar activePage="/" />

      <div className="seller-main">
        {/* Topbar */}
        <div className="seller-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <h1 style={{ fontFamily: "Outfit, sans-serif", fontSize: "1.1rem", fontWeight: 700 }}>
              Dashboard Seller
            </h1>
            <span className="badge badge-green" style={{ fontSize: "0.68rem" }}>
              ● Online
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", padding: "6px 12px", gap: "8px", width: "220px" }}>
              <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>🔍</span>
              <input id="seller-search" type="text" placeholder="Cari produk, pesanan..." style={{ background: "transparent", border: "none", outline: "none", color: "var(--text-primary)", fontSize: "0.82rem", width: "100%", padding: 0 }} />
            </div>

            <button id="seller-notif-btn" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", padding: "8px 10px", cursor: "pointer", color: "var(--text-secondary)", fontSize: "1rem", position: "relative" }}>
              🔔
              <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, background: "var(--red-400)", borderRadius: "99px" }} />
            </button>

            <button id="seller-add-product-btn" className="btn-primary" style={{ gap: "6px" }}>
              <span>➕</span>
              <span>Tambah Produk</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="seller-content">

          {/* Page Header */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <h2 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "4px" }}>
                  Selamat Pagi, <span className="gradient-text">iStore Official</span> 👋
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                  Sabtu, 17 Mei 2025 • Toko kamu memiliki{" "}
                  <strong style={{ color: "var(--red-400)" }}>8 pesanan</strong> yang perlu diproses
                </p>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button id="seller-export-btn" className="btn-secondary" style={{ fontSize: "0.8rem" }}>
                  📥 Export
                </button>
                <button id="seller-report-btn" className="btn-primary" style={{ fontSize: "0.8rem" }}>
                  📊 Laporan
                </button>
              </div>
            </div>
          </div>

          {/* Alert: Pesanan Perlu Diproses */}
          <div
            style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.2)",
              borderRadius: "var(--radius-md)",
              padding: "12px 16px",
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span style={{ fontSize: "1.2rem" }}>⚠️</span>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: "0.85rem", color: "var(--red-400)", fontWeight: 600 }}>
                8 pesanan belum diproses!
              </span>
              <span style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginLeft: "8px" }}>
                Proses pesanan sebelum pukul 18.00 untuk menghindari penalti.
              </span>
            </div>
            <a href="/pesanan" id="seller-process-orders-btn" className="btn-primary" style={{ padding: "7px 14px", fontSize: "0.78rem", flexShrink: 0 }}>
              Proses Sekarang →
            </a>
          </div>

          {/* Stat Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
            {stats.map((stat) => (
              <div key={stat.label} className={`stat-card ${stat.color} animate-in`}>
                <div style={{ position: "absolute", right: 16, top: 16, fontSize: "2rem", opacity: 0.12 }}>
                  {stat.icon}
                </div>
                <div style={{ marginBottom: "10px", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>
                  {stat.label}
                </div>
                <div style={{ fontFamily: "Outfit, sans-serif", fontSize: "1.7rem", fontWeight: 900, color: "var(--text-primary)", marginBottom: "8px", lineHeight: 1 }}>
                  {stat.value}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span className={`badge ${stat.positive ? "badge-green" : "badge-red"}`} style={{ fontSize: "0.68rem" }}>
                    {stat.positive ? "↑" : "↓"} {stat.change}
                  </span>
                  <span style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>vs bulan lalu</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: "20px", marginBottom: "24px" }}>
            {/* Revenue Chart */}
            <div className="card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <div>
                  <h3 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "4px" }}>Grafik Penjualan</h3>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Penjualan vs Pesanan minggu ini</p>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <div style={{ width: 10, height: 10, borderRadius: "2px", background: "var(--brand-500)" }} />
                    <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Penjualan</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <div style={{ width: 10, height: 10, borderRadius: "2px", background: "var(--green-500)" }} />
                    <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Pesanan</span>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-end", gap: "8px", height: "120px", paddingBottom: "16px", borderBottom: "1px solid var(--border-subtle)" }}>
                {chartData.map((bar) => (
                  <div key={bar.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                    <div style={{ width: "100%", display: "flex", gap: "2px", alignItems: "flex-end", height: "100%" }}>
                      <div className="chart-bar" style={{ flex: 1, height: `${bar.penjualan}%` }} />
                      <div className="chart-bar green" style={{ flex: 1, height: `${bar.pesanan}%` }} />
                    </div>
                    <span style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>{bar.label}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                <div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Total Penjualan</div>
                  <div style={{ fontFamily: "Outfit, sans-serif", fontSize: "1rem", fontWeight: 800, color: "var(--brand-400)" }}>Rp 42.8M</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Total Pesanan</div>
                  <div style={{ fontFamily: "Outfit, sans-serif", fontSize: "1rem", fontWeight: 800, color: "var(--green-400)" }}>428</div>
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div className="card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700 }}>Produk Terlaris</h3>
                <a href="/produk" id="seller-view-products" className="btn-secondary" style={{ padding: "4px 10px", fontSize: "0.7rem" }}>
                  Lihat Semua
                </a>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {topProducts.map((product, i) => (
                  <div key={product.name} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", background: "var(--bg-main)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                    <div style={{ width: 30, height: 30, background: "var(--bg-sidebar)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", flexShrink: 0 }}>
                      {product.emoji}
                    </div>
                    <div style={{ flex: 1, overflow: "hidden" }}>
                      <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{product.name}</div>
                      <div style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>Stok: {product.stock} • Terjual: {product.sold}</div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-primary)" }}>{product.revenue}</div>
                      {product.stock < 25 && (
                        <span className="badge badge-red" style={{ fontSize: "0.6rem" }}>Stok Menipis</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)" }}>
              <div>
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "4px" }}>Pesanan Terbaru</h3>
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>5 transaksi terakhir toko kamu</p>
              </div>
              <a href="/pesanan" id="seller-view-all-orders" className="btn-primary" style={{ padding: "7px 14px", fontSize: "0.78rem" }}>
                Semua Pesanan
              </a>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Pelanggan</th>
                    <th>Produk</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Waktu</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <span style={{ fontFamily: "monospace", color: "var(--brand-400)", fontWeight: 700, fontSize: "0.8rem" }}>
                          {order.id}
                        </span>
                      </td>
                      <td style={{ color: "var(--text-primary)", fontWeight: 500 }}>{order.customer}</td>
                      <td>{order.product}</td>
                      <td>
                        <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>×{order.qty}</span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>{order.amount}</span>
                      </td>
                      <td>
                        <span className={`badge ${statusColor[order.status] ?? "badge-blue"}`}>
                          {order.status}
                        </span>
                      </td>
                      <td style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>{order.date}</td>
                      <td>
                        <div style={{ display: "flex", gap: "6px" }}>
                          {order.status === "Dikemas" && (
                            <button className="btn-primary" style={{ padding: "4px 10px", fontSize: "0.7rem" }} id={`ship-${order.id}`}>
                              Kirim
                            </button>
                          )}
                          {order.status === "Diproses" && (
                            <button className="btn-primary" style={{ padding: "4px 10px", fontSize: "0.7rem" }} id={`pack-${order.id}`}>
                              Kemas
                            </button>
                          )}
                          <button className="btn-secondary" style={{ padding: "4px 10px", fontSize: "0.7rem" }} id={`detail-${order.id}`}>
                            Detail
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
