import { neon } from "@neondatabase/serverless";

export function sql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error("DATABASE_URL belum diatur");
  return neon(url);
}

const SEED = [
  ["Cuci Kiloan Reguler", 7000, "Kiloan", "Cuci, kering, dan lipat. Selesai 2 hari."],
  ["Cuci Setrika Express", 10000, "Express", "Selesai 24 jam, sudah disetrika."],
  ["Setrika Saja", 5000, "Kiloan", "Pakaian bersih disetrika per kilo."],
  ["Cuci Bedcover", 35000, "Satuan", "Single sampai king, dicuci dan dikeringkan."],
  ["Cuci Sepatu", 30000, "Satuan", "Bagian luar dan dalam, dikeringkan 1 hari."],
];

export async function ensureTable() {
  const q = sql();
  await q`CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    nama TEXT NOT NULL,
    harga INTEGER NOT NULL CHECK (harga >= 0),
    kategori TEXT NOT NULL DEFAULT 'Kiloan',
    deskripsi TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
  const [{ n }] = await q`SELECT count(*)::int AS n FROM products`;
  if (n === 0) {
    for (const [nama, harga, kategori, deskripsi] of SEED) {
      await q`INSERT INTO products (nama, harga, kategori, deskripsi) VALUES (${nama}, ${harga}, ${kategori}, ${deskripsi})`;
    }
  }
}

export async function getProducts() {
  await ensureTable();
  return sql()`SELECT id, nama, harga, kategori, deskripsi FROM products ORDER BY id DESC`;
}
