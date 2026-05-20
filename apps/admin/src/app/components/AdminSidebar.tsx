"use client";

import { useState } from "react";
import Link from "next/link";

const navGroups = [
  {
    group: "Overview",
    items: [
      { label: "Dashboard", icon: "⬡", href: "/", id: "nav-dashboard" },
      { label: "Analytics", icon: "📊", href: "/analytics", id: "nav-analytics" },
      { label: "Laporan", icon: "📋", href: "/laporan", id: "nav-laporan" },
    ],
  },
  {
    group: "Marketplace",
    items: [
      { label: "Produk", icon: "📦", href: "/produk", id: "nav-produk" },
      { label: "Pesanan", icon: "🛒", href: "/pesanan", id: "nav-pesanan" },
      { label: "Kategori", icon: "🗂️", href: "/kategori", id: "nav-kategori" },
      { label: "Flash Sale", icon: "⚡", href: "/flash-sale", id: "nav-flash" },
    ],
  },
  {
    group: "Pengguna",
    items: [
      { label: "Pelanggan", icon: "👥", href: "/pelanggan", id: "nav-pelanggan" },
      { label: "Seller", icon: "🏪", href: "/seller", id: "nav-seller" },
      { label: "Verifikasi", icon: "✅", href: "/verifikasi", id: "nav-verifikasi" },
    ],
  },
  {
    group: "Keuangan",
    items: [
      { label: "Transaksi", icon: "💳", href: "/transaksi", id: "nav-transaksi" },
      { label: "Pembayaran", icon: "💰", href: "/pembayaran", id: "nav-pembayaran" },
      { label: "Penarikan", icon: "🏦", href: "/penarikan", id: "nav-penarikan" },
    ],
  },
  {
    group: "Sistem",
    items: [
      { label: "Pengaturan", icon: "⚙️", href: "/pengaturan", id: "nav-pengaturan" },
      { label: "Log Aktivitas", icon: "📝", href: "/log", id: "nav-log" },
    ],
  },
];

interface AdminSidebarProps {
  activePage?: string;
}

export default function AdminSidebar({ activePage = "/" }: AdminSidebarProps) {
  return (
    <aside className="admin-sidebar">
      {/* Logo */}
      <div
        style={{
          padding: "20px 16px 16px",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: 36,
              height: 36,
              background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.1rem",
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
                fontSize: "1rem",
                color: "var(--text-primary)",
                lineHeight: 1,
              }}
            >
              Sumber<span style={{ color: "var(--brand-400)" }}> Berkah</span>
            </div>
            <div
              style={{
                fontSize: "0.62rem",
                color: "var(--text-muted)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                marginTop: "2px",
              }}
            >
              Admin Console
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: "12px 10px", flex: 1, overflow: "auto" }}>
        {navGroups.map((group) => (
          <div key={group.group} style={{ marginBottom: "20px" }}>
            <div
              style={{
                fontSize: "0.65rem",
                fontWeight: 700,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.09em",
                padding: "0 8px",
                marginBottom: "6px",
              }}
            >
              {group.group}
            </div>
            {group.items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                id={item.id}
                className={`sidebar-nav-item${activePage === item.href ? " active" : ""}`}
              >
                <span className="icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.href === "/" && (
                  <span className="live-dot" style={{ marginLeft: "auto" }} />
                )}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      {/* Admin profile */}
      <div
        style={{
          padding: "14px 14px",
          borderTop: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          cursor: "pointer",
        }}
      >
        <div
          className="avatar"
          style={{
            width: 34,
            height: 34,
            background: "linear-gradient(135deg, var(--brand-600), var(--brand-700))",
            color: "white",
          }}
        >
          SA
        </div>
        <div style={{ flex: 1, overflow: "hidden" }}>
          <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)", textOverflow: "ellipsis", whiteSpace: "nowrap", overflow: "hidden" }}>
            Super Admin
          </div>
          <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
            admin@sumberberkah.id
          </div>
        </div>
        <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>⋮</span>
      </div>
    </aside>
  );
}
