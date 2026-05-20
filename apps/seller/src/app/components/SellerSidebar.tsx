"use client";

import Link from "next/link";

const navGroups = [
  {
    group: "Beranda",
    items: [
      { label: "Dashboard", icon: "⬡", href: "/", id: "seller-nav-dashboard" },
      { label: "Performa Toko", icon: "📈", href: "/performa", id: "seller-nav-performa" },
    ],
  },
  {
    group: "Katalog",
    items: [
      { label: "Daftar Produk", icon: "📦", href: "/produk", id: "seller-nav-produk" },
      { label: "Tambah Produk", icon: "➕", href: "/produk/tambah", id: "seller-nav-tambah" },
      { label: "Stok & Varian", icon: "🗃️", href: "/stok", id: "seller-nav-stok" },
      { label: "Kategori", icon: "🗂️", href: "/kategori", id: "seller-nav-kategori" },
    ],
  },
  {
    group: "Penjualan",
    items: [
      { label: "Pesanan Masuk", icon: "🛒", href: "/pesanan", id: "seller-nav-pesanan", badge: "8" },
      { label: "Pengiriman", icon: "🚚", href: "/pengiriman", id: "seller-nav-kirim" },
      { label: "Retur & Refund", icon: "🔄", href: "/retur", id: "seller-nav-retur" },
    ],
  },
  {
    group: "Keuangan",
    items: [
      { label: "Saldo & Pencairan", icon: "💰", href: "/saldo", id: "seller-nav-saldo" },
      { label: "Laporan Penjualan", icon: "📊", href: "/laporan", id: "seller-nav-laporan" },
    ],
  },
  {
    group: "Promosi",
    items: [
      { label: "Voucher Toko", icon: "🎫", href: "/voucher", id: "seller-nav-voucher" },
      { label: "Iklan Produk", icon: "📣", href: "/iklan", id: "seller-nav-iklan" },
    ],
  },
  {
    group: "Pengaturan",
    items: [
      { label: "Profil Toko", icon: "🏪", href: "/profil", id: "seller-nav-profil" },
      { label: "Pengaturan", icon: "⚙️", href: "/pengaturan", id: "seller-nav-pengaturan" },
    ],
  },
];

interface SellerSidebarProps {
  activePage?: string;
}

export default function SellerSidebar({ activePage = "/" }: SellerSidebarProps) {
  return (
    <aside className="seller-sidebar">
      {/* Logo */}
      <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid var(--border-subtle)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: 36, height: 36,
              background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))",
              borderRadius: "10px",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1.1rem",
              flexShrink: 0,
              boxShadow: "var(--shadow-brand)",
            }}
          >
            🏪
          </div>
          <div>
            <div style={{ fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: "0.95rem", color: "var(--text-primary)", lineHeight: 1 }}>
              Seller<span style={{ color: "var(--brand-400)" }}> Center</span>
            </div>
            <div style={{ fontSize: "0.62rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginTop: "2px" }}>
              Sumber Berkah
            </div>
          </div>
        </div>

        {/* Store info */}
        <div
          style={{
            marginTop: "14px",
            padding: "10px 12px",
            background: "rgba(14,165,233,0.08)",
            border: "1px solid rgba(14,165,233,0.15)",
            borderRadius: "var(--radius-md)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: 32, height: 32,
              background: "linear-gradient(135deg, var(--brand-600), var(--brand-700))",
              borderRadius: "var(--radius-md)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1.1rem",
            }}
          >
            📱
          </div>
          <div>
            <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)" }}>iStore Official</div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <span className="badge badge-green" style={{ fontSize: "0.6rem", padding: "1px 6px" }}>⭐ Top Seller</span>
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: "12px 10px", flex: 1, overflow: "auto" }}>
        {navGroups.map((group) => (
          <div key={group.group} style={{ marginBottom: "18px" }}>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.09em", padding: "0 8px", marginBottom: "6px" }}>
              {group.group}
            </div>
            {group.items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                id={item.id}
                className={`nav-item${activePage === item.href ? " active" : ""}`}
              >
                <span className="icon">{item.icon}</span>
                <span style={{ flex: 1 }}>{item.label}</span>
                {(item as any).badge && (
                  <span
                    className="badge badge-red"
                    style={{ fontSize: "0.62rem", padding: "1px 6px", marginLeft: "auto" }}
                  >
                    {(item as any).badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      {/* Profile */}
      <div style={{ padding: "14px 14px", borderTop: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
        <div className="avatar" style={{ width: 34, height: 34, background: "linear-gradient(135deg, var(--brand-600), var(--brand-700))", color: "white" }}>
          IS
        </div>
        <div style={{ flex: 1, overflow: "hidden" }}>
          <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)" }}>iStore Official</div>
          <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>seller@istore.id</div>
        </div>
        <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>⋮</span>
      </div>
    </aside>
  );
}
