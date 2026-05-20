"use client";

import AdminSidebar from "./components/AdminSidebar";

const stats = [
  {
    label: "Total Pendapatan",
    value: "Rp 4.28M",
    change: "+18.2%",
    positive: true,
    icon: "💰",
    color: "green",
    sub: "vs bulan lalu",
  },
  {
    label: "Pesanan Hari Ini",
    value: "12,841",
    change: "+24.5%",
    positive: true,
    icon: "🛒",
    color: "blue",
    sub: "transaksi baru",
  },
  {
    label: "Pelanggan Aktif",
    value: "1.24M",
    change: "+8.1%",
    positive: true,
    icon: "👥",
    color: "purple",
    sub: "pengguna aktif",
  },
  {
    label: "Seller Baru",
    value: "1,294",
    change: "+32.7%",
    positive: true,
    icon: "🏪",
    color: "amber",
    sub: "bulan ini",
  },
];

const recentOrders = [
  { id: "#SB-001842", customer: "Budi Santoso", product: "iPhone 15 Pro", amount: "Rp 21.999.000", status: "Diproses", time: "2 mnt lalu" },
  { id: "#SB-001841", customer: "Sari Dewi", product: "Nike Air Max 270", amount: "Rp 1.499.000", status: "Dikirim", time: "8 mnt lalu" },
  { id: "#SB-001840", customer: "Ahmad Rizky", product: "ASUS ROG G14", amount: "Rp 18.999.000", status: "Selesai", time: "15 mnt lalu" },
  { id: "#SB-001839", customer: "Rina Wati", product: "Serum Vitamin C", amount: "Rp 189.000", status: "Dikemas", time: "22 mnt lalu" },
  { id: "#SB-001838", customer: "Dedi Kurniawan", product: "Batik Premium Pria", amount: "Rp 299.000", status: "Selesai", time: "31 mnt lalu" },
  { id: "#SB-001837", customer: "Fitri Handayani", product: "Smart Watch 6", amount: "Rp 3.999.000", status: "Dikirim", time: "45 mnt lalu" },
];

const statusColor: Record<string, string> = {
  "Diproses": "badge-amber",
  "Dikemas": "badge-blue",
  "Dikirim": "badge-purple",
  "Selesai": "badge-green",
};

const topProducts = [
  { name: "iPhone 15 Pro", emoji: "📱", sold: 8241, revenue: "Rp 181.2M", growth: "+24%" },
  { name: "Nike Air Max", emoji: "👟", sold: 6102, revenue: "Rp 91.5M", growth: "+18%" },
  { name: "ASUS ROG G14", emoji: "💻", sold: 2408, revenue: "Rp 45.7M", growth: "+31%" },
  { name: "Serum Vitamin C", emoji: "💆", sold: 18401, revenue: "Rp 34.7M", growth: "+42%" },
  { name: "Batik Premium", emoji: "👔", sold: 12940, revenue: "Rp 38.7M", growth: "+19%" },
];

const chartData = [
  { label: "Sen", value: 72 },
  { label: "Sel", value: 84 },
  { label: "Rab", value: 68 },
  { label: "Kam", value: 91 },
  { label: "Jum", value: 88 },
  { label: "Sab", value: 96 },
  { label: "Min", value: 78 },
];

export default function AdminDashboard() {
  return (
    <div className="admin-layout">
      <AdminSidebar activePage="/" />

      <div className="admin-main">
        {/* Topbar */}
        <div className="admin-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <h1
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "1.1rem",
                fontWeight: 700,
                color: "var(--text-primary)",
              }}
            >
              Dashboard
            </h1>
            <span className="badge badge-green">
              <span className="live-dot" />
              Live
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {/* Search */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md)",
                padding: "6px 12px",
                gap: "8px",
                width: "240px",
              }}
            >
              <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>🔍</span>
              <input
                id="admin-search"
                type="text"
                placeholder="Cari..."
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "var(--text-primary)",
                  fontSize: "0.82rem",
                  width: "100%",
                  fontFamily: "Inter, sans-serif",
                }}
              />
            </div>

            {/* Actions */}
            <button id="admin-notif-btn" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", padding: "8px 10px", cursor: "pointer", position: "relative", color: "var(--text-secondary)", fontSize: "1rem" }}>
              🔔
              <span style={{ position: "absolute", top: "4px", right: "4px", width: "8px", height: "8px", background: "var(--red-400)", borderRadius: "99px" }} />
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div className="avatar" style={{ width: 32, height: 32, background: "linear-gradient(135deg, var(--brand-600), var(--brand-700))", color: "white" }}>
                SA
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="admin-content">

          {/* Page title */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "4px" }}>
                  Selamat Pagi, <span className="gradient-text">Admin</span> 👋
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                  Sabtu, 17 Mei 2025 • Data diperbarui real-time
                </p>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button id="admin-export-btn" className="btn-secondary">
                  📥 Export
                </button>
                <button id="admin-report-btn" className="btn-primary">
                  📊 Generate Laporan
                </button>
              </div>
            </div>
          </div>

          {/* Stat Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className={`stat-card ${stat.color} animate-in`}>
                {/* BG pattern */}
                <div
                  style={{
                    position: "absolute",
                    right: 16,
                    top: 16,
                    fontSize: "2.5rem",
                    opacity: 0.15,
                  }}
                >
                  {stat.icon}
                </div>

                <div style={{ marginBottom: "12px", fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 600 }}>
                  {stat.label}
                </div>
                <div
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "1.8rem",
                    fontWeight: 900,
                    color: "var(--text-primary)",
                    marginBottom: "8px",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span
                    className={`badge ${stat.positive ? "badge-green" : "badge-red"}`}
                    style={{ fontSize: "0.68rem" }}
                  >
                    {stat.positive ? "↑" : "↓"} {stat.change}
                  </span>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{stat.sub}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts & Tables Row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
              marginBottom: "24px",
            }}
          >
            {/* Revenue Chart */}
            <div className="admin-card">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "4px" }}>Grafik Pendapatan</h3>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>7 hari terakhir</p>
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  {["Minggu ini", "Bulan ini"].map((filter, i) => (
                    <button
                      key={filter}
                      className={i === 0 ? "btn-primary" : "btn-secondary"}
                      style={{ padding: "5px 12px", fontSize: "0.72rem" }}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bar chart */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "12px",
                  height: "140px",
                  paddingBottom: "20px",
                  borderBottom: "1px solid var(--border-subtle)",
                }}
              >
                {chartData.map((bar) => (
                  <div
                    key={bar.label}
                    style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                  >
                    <div
                      className="chart-bar"
                      style={{ width: "100%", height: `${bar.value}%` }}
                      title={`${bar.label}: ${bar.value}%`}
                    />
                    <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{bar.label}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                <div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Total Minggu Ini</div>
                  <div style={{ fontFamily: "Outfit, sans-serif", fontSize: "1.1rem", fontWeight: 800, color: "var(--brand-400)" }}>Rp 1.42M</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Rata-rata/Hari</div>
                  <div style={{ fontFamily: "Outfit, sans-serif", fontSize: "1.1rem", fontWeight: 800, color: "var(--blue-400)" }}>Rp 203K</div>
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div className="admin-card">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "4px" }}>Produk Terlaris</h3>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Berdasarkan penjualan bulan ini</p>
                </div>
                <a href="/produk" id="view-all-products" className="btn-secondary" style={{ padding: "5px 12px", fontSize: "0.72rem" }}>
                  Lihat Semua
                </a>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {topProducts.map((product, i) => (
                  <div
                    key={product.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "10px 12px",
                      background: "var(--bg-main)",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        background: "var(--bg-sidebar)",
                        borderRadius: "var(--radius-md)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.1rem",
                        flexShrink: 0,
                      }}
                    >
                      {product.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-primary)" }}>
                        {product.name}
                      </div>
                      <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                        Terjual {product.sold.toLocaleString("id-ID")}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text-primary)" }}>
                        {product.revenue}
                      </div>
                      <span className="badge badge-green" style={{ fontSize: "0.65rem" }}>
                        ↑ {product.growth}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="admin-card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)" }}>
              <div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "4px" }}>Pesanan Terbaru</h3>
                <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Real-time order tracking</p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button id="filter-orders-btn" className="btn-secondary" style={{ padding: "5px 12px", fontSize: "0.72rem" }}>
                  Filter ▾
                </button>
                <a href="/pesanan" id="view-all-orders" className="btn-primary" style={{ padding: "5px 12px", fontSize: "0.72rem" }}>
                  Lihat Semua
                </a>
              </div>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID Pesanan</th>
                    <th>Pelanggan</th>
                    <th>Produk</th>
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
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <div
                            className="avatar"
                            style={{
                              width: 26,
                              height: 26,
                              background: "linear-gradient(135deg, var(--blue-500), var(--purple-500))",
                              color: "white",
                              fontSize: "0.6rem",
                            }}
                          >
                            {order.customer.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{order.customer}</span>
                        </div>
                      </td>
                      <td>{order.product}</td>
                      <td>
                        <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>
                          {order.amount}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${statusColor[order.status] ?? "badge-blue"}`}>
                          {order.status}
                        </span>
                      </td>
                      <td style={{ color: "var(--text-muted)", fontSize: "0.78rem" }}>{order.time}</td>
                      <td>
                        <button
                          className="btn-secondary"
                          style={{ padding: "4px 10px", fontSize: "0.72rem" }}
                          id={`detail-order-${order.id}`}
                        >
                          Detail
                        </button>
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
