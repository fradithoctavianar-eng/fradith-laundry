"use client";
import { useActionState, useMemo, useState } from "react";
import { addProduct } from "./actions";
import { NAMA_USAHA, WA } from "../lib/config";

const rp = (v) => "Rp" + String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

export default function Catalog({ products, dbError }) {
  const [state, action, pending] = useActionState(addProduct, {});
  const [fk, setFk] = useState("Semua");
  const [so, setSo] = useState("n");
  const [sel, setSel] = useState("");
  const [qty, setQty] = useState("5");

  const list = useMemo(() => {
    let a = products.filter((p) => fk === "Semua" || p.kategori === fk);
    if (so === "a") a = [...a].sort((x, y) => x.harga - y.harga);
    if (so === "d") a = [...a].sort((x, y) => y.harga - x.harga);
    return a;
  }, [products, fk, so]);

  const cur = products.find((p) => String(p.id) === sel) || products[0];
  const satuan = cur?.kategori === "Satuan";
  let q = Number(qty) || 0;
  if (cur && !satuan && q > 0 && q < 3) q = 3;
  const total = cur ? Math.round(q * cur.harga) : 0;

  return (
    <>
      <section id="harga">
        <div className="hd"><h2>Daftar harga</h2><span className="mu">{products.length} layanan</span></div>
        <div className="kt">
          <form action={action}>
            <h3>Tambah produk</h3>
            <p className="mu" style={{ margin: "2px 0 0" }}>Data disimpan ke database Postgres.</p>
            <label htmlFor="nama">Nama produk</label>
            <input id="nama" name="nama" maxLength={80} placeholder="Contoh: Cuci Kiloan Reguler" />
            <label htmlFor="harga-in">Harga (Rp)</label>
            <input id="harga-in" name="harga" type="number" min="0" step="1" inputMode="numeric" placeholder="7000" />
            <label htmlFor="kat">Kategori</label>
            <select id="kat" name="kategori"><option>Kiloan</option><option>Satuan</option><option>Express</option></select>
            <label htmlFor="desk">Deskripsi</label>
            <textarea id="desk" name="deskripsi" maxLength={200} placeholder="Keterangan singkat produk" />
            <div className="err" role="alert">{state?.error}</div>
            <button className="btn" type="submit" disabled={pending}>{pending ? "Menyimpan..." : "Simpan produk"}</button>
            {state?.ok && <p className="mu" style={{ margin: "8px 0 0" }}>Produk tersimpan.</p>}
          </form>
          <div>
            <div className="tools">
              <div className="tabs">
                {["Semua", "Kiloan", "Satuan", "Express"].map((k) => (
                  <button key={k} type="button" className={k === fk ? "on" : ""} onClick={() => setFk(k)}>{k}</button>
                ))}
              </div>
              <select aria-label="Urutkan" value={so} onChange={(e) => setSo(e.target.value)}>
                <option value="n">Terbaru</option><option value="a">Harga termurah</option><option value="d">Harga termahal</option>
              </select>
            </div>
            {dbError && <p className="nt">Database belum terhubung. Periksa environment variable di Vercel.</p>}
            <ul>
              {list.map((p) => (
                <li key={p.id}>
                  <div className="r1"><span className="nm">{p.nama}</span><span className="ld" /><span className="pr">{rp(p.harga)}</span></div>
                  <div className="r2">
                    <span className="ds">{p.kategori}. {p.deskripsi}</span>
                    <span className="ac"><a href={wa(`Halo Admin ${NAMA_USAHA}, saya ingin memesan ${p.nama} (${rp(p.harga)}).`)} target="_blank" rel="noopener">Pesan</a></span>
                  </div>
                </li>
              ))}
              {!list.length && <li className="ds">Belum ada layanan di kategori ini. Tambahkan lewat formulir.</li>}
            </ul>
          </div>
        </div>
      </section>

      <section className="alt" id="hitung">
        <div className="hd"><h2>Hitung estimasi biaya</h2></div>
        <div className="calc">
          <div>
            <label htmlFor="cs">Layanan</label>
            <select id="cs" value={cur ? String(cur.id) : ""} onChange={(e) => setSel(e.target.value)}>
              {products.map((p) => <option key={p.id} value={p.id}>{p.nama} ({rp(p.harga)})</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="cq">{satuan ? "Jumlah (buah)" : "Berat (kg)"}</label>
            <input id="cq" type="number" min="0" step="0.5" inputMode="decimal" value={qty} onChange={(e) => setQty(e.target.value)} />
            <span className="mu">{satuan ? "" : "Minimal 3 kg."}</span>
          </div>
          <div>
            <span className="mu">Estimasi total</span>
            <b className="tot">{rp(total)}</b>
            {cur && <a className="pesan" target="_blank" rel="noopener" href={wa(`Halo Admin ${NAMA_USAHA}, saya ingin memesan ${cur.nama} ${q} ${satuan ? "buah" : "kg"}, estimasi ${rp(total)}.`)}>Pesan dengan jumlah ini</a>}
          </div>
        </div>
      </section>
    </>
  );
}
