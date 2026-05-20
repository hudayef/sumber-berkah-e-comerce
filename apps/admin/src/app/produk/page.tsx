"use client";

import AdminSidebar from "../components/AdminSidebar";

const products = [
  { id: "PRD-001", name: "iPhone 15 Pro Max 256GB Natural Titanium", category: "Smartphone", seller: "iStore Official", price: 21999000, stock: 45, status: "Aktif" },
  { id: "PRD-002", name: "Sony WH-1000XM5 Wireless Noise Cancelling", category: "Audio", seller: "Sony Center", price: 4299000, stock: 12, status: "Aktif" },
  { id: "PRD-003", name: "MacBook Air M2 256GB Space Gray", category: "Laptop", seller: "iStore Official", price: 18499000, stock: 0, status: "Habis" },
  { id: "PRD-004", name: "Samsung Odyssey G9 49\" Curved", category: "Monitor", seller: "Samsung Official", price: 24999000, stock: 5, status: "Aktif" },
  { id: "PRD-005", name: "Logitech MX Master 3S Wireless Mouse", category: "Aksesoris", seller: "Logitech Store", price: 1649000, stock: 88, status: "Aktif" },
];

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export default function AdminProductsPage() {
  return (
    <div className="admin-layout">
      <AdminSidebar activePage="/produk" />

      <div className="admin-main">
        <div className="admin-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <h1 style={{ fontFamily: "Outfit, sans-serif", fontSize: "1.2rem", fontWeight: 700 }}>
              Manajemen Produk
            </h1>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", background: "var(--bg-main)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", padding: "8px 12px", gap: "8px", width: "260px" }}>
              <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>🔍</span>
              <input type="text" placeholder="Cari nama produk, SKU, atau seller..." style={{ background: "transparent", border: "none", outline: "none", color: "var(--text-primary)", fontSize: "0.85rem", width: "100%" }} />
            </div>
            <button className="btn-primary" style={{ padding: "8px 16px", fontSize: "0.85rem", gap: "6px" }}>
              <span>➕</span> Tambah Produk
            </button>
          </div>
        </div>

        <div className="admin-content">
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)" }}>
              <div style={{ display: "flex", gap: "12px" }}>
                <select style={{ background: "var(--bg-main)", border: "1px solid var(--border-subtle)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: "8px", fontSize: "0.85rem", outline: "none" }}>
                  <option value="">Semua Kategori</option>
                  <option value="smartphone">Smartphone</option>
                  <option value="audio">Audio</option>
                  <option value="laptop">Laptop</option>
                </select>
                <select style={{ background: "var(--bg-main)", border: "1px solid var(--border-subtle)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: "8px", fontSize: "0.85rem", outline: "none" }}>
                  <option value="">Semua Status</option>
                  <option value="aktif">Aktif</option>
                  <option value="habis">Habis</option>
                  <option value="nonaktif">Nonaktif</option>
                </select>
              </div>
              <button className="btn-secondary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
                📥 Export CSV
              </button>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table>
                <thead>
                  <tr>
                    <th style={{ width: "40px" }}><input type="checkbox" /></th>
                    <th>ID Produk</th>
                    <th>Info Produk</th>
                    <th>Kategori</th>
                    <th>Harga</th>
                    <th>Stok</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td><input type="checkbox" /></td>
                      <td>
                        <span style={{ fontFamily: "monospace", color: "var(--brand-400)", fontWeight: 600, fontSize: "0.8rem" }}>
                          {product.id}
                        </span>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: "0.85rem", marginBottom: "4px" }}>{product.name}</div>
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>🏪 {product.seller}</div>
                      </td>
                      <td>
                        <span style={{ padding: "4px 8px", background: "var(--bg-main)", borderRadius: "6px", fontSize: "0.75rem", color: "var(--text-secondary)", border: "1px solid var(--border-subtle)" }}>
                          {product.category}
                        </span>
                      </td>
                      <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{formatRupiah(product.price)}</td>
                      <td>
                        <span style={{ fontWeight: 600, color: product.stock > 10 ? "var(--text-primary)" : "var(--red-400)" }}>{product.stock}</span>
                      </td>
                      <td>
                        <span className={`badge ${product.status === 'Aktif' ? 'badge-green' : 'badge-red'}`}>
                          {product.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button style={{ background: "transparent", border: "none", color: "var(--brand-400)", cursor: "pointer", fontSize: "1rem" }}>✏️</button>
                          <button style={{ background: "transparent", border: "none", color: "var(--red-400)", cursor: "pointer", fontSize: "1rem" }}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ padding: "16px 20px", borderTop: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", justifyContent: "space-between", color: "var(--text-muted)", fontSize: "0.85rem" }}>
              <div>Menampilkan 1-5 dari 1,204 produk</div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button disabled style={{ padding: "6px 12px", background: "var(--bg-main)", border: "1px solid var(--border-subtle)", borderRadius: "6px", color: "var(--text-muted)", cursor: "not-allowed" }}>Sebelumnya</button>
                <button style={{ padding: "6px 12px", background: "var(--bg-main)", border: "1px solid var(--border-subtle)", borderRadius: "6px", color: "var(--text-primary)", cursor: "pointer" }}>Selanjutnya</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
