import "./globals.css";
import { NAMA_USAHA } from "../lib/config";

export const metadata = {
  title: `${NAMA_USAHA} – Daftar Harga`,
  description: "Daftar harga layanan laundry kiloan, satuan, dan express.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600&family=Zilla+Slab:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
