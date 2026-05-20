import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sumber Berkah — Platform Belanja Modern Indonesia",
  description:
    "Belanja ribuan produk terpercaya dari seller terverifikasi di seluruh Indonesia. Harga terbaik, pengiriman cepat, transaksi aman.",
  keywords: ["belanja online", "marketplace", "sumber berkah", "toko online", "produk berkualitas"],
  openGraph: {
    title: "Sumber Berkah — Platform Belanja Modern Indonesia",
    description: "Belanja ribuan produk terpercaya dengan harga terbaik dan pengiriman cepat.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}

