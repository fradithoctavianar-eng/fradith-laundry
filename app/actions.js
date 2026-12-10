"use server";
import { revalidatePath } from "next/cache";
import { sql, ensureTable } from "../lib/db";

const KATEGORI = ["Kiloan", "Satuan", "Express"];

export async function addProduct(prev, formData) {
  const nama = String(formData.get("nama") || "").trim().slice(0, 80);
  const harga = Number(formData.get("harga"));
  const kategori = KATEGORI.includes(formData.get("kategori")) ? formData.get("kategori") : "Kiloan";
  const deskripsi = String(formData.get("deskripsi") || "").trim().slice(0, 200) || "Tanpa deskripsi.";
  if (!nama || !Number.isInteger(harga) || harga < 0) {
    return { error: "Isi nama produk dan harga (angka bulat) terlebih dahulu." };
  }
  try {
    await ensureTable();
    await sql()`INSERT INTO products (nama, harga, kategori, deskripsi) VALUES (${nama}, ${harga}, ${kategori}, ${deskripsi})`;
  } catch (e) {
    return { error: "Produk belum tersimpan. Periksa koneksi database." };
  }
  revalidatePath("/");
  return { ok: true };
}
