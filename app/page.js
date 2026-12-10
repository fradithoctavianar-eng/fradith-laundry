import Catalog from "./Catalog";
import { getProducts } from "../lib/db";
import { NAMA_USAHA, ALAMAT, JAM, WA, WA_TAMPIL, NAMA, NIM } from "../lib/config";

export const dynamic = "force-dynamic";

function Ill() {
  const s = (f, st) => ({ fill: f, stroke: st ? "var(--ink)" : "none", strokeWidth: 2 });
  return (
    <svg viewBox="0 0 280 240" xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id="st" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="6" height="12" style={{ fill: "var(--blue)" }} /></pattern></defs>
      <rect width="280" height="240" rx="14" style={s("var(--soft)")} />
      <rect x="40" y="172" width="200" height="40" rx="4" style={s("var(--card)", 1)} />
      <rect x="48" y="132" width="184" height="38" rx="4" style={s("url(#st)", 1)} />
      <rect x="36" y="92" width="208" height="38" rx="4" style={s("var(--blue)", 1)} />
      <rect x="46" y="54" width="188" height="36" rx="4" style={s("var(--card)", 1)} />
      <path d="M200 54 Q214 34 210 24" fill="none" style={{ stroke: "var(--red)", strokeWidth: 2 }} />
      <rect x="194" y="8" width="34" height="20" rx="3" style={s("var(--red)")} />
      <circle cx="202" cy="18" r="2.5" style={s("var(--bg)")} />
    </svg>
  );
}

export default async function Home() {
  let products = [];
  let dbError = false;
  try { products = await getProducts(); } catch (e) { dbError = true; }

  return (
    <>
      <div className="band" />
      <header className="w hero">
        <div>
          <h1>{NAMA_USAHA}</h1>
          <div className="top">
            <span>{ALAMAT}</span><span>{JAM}</span>
            <a href={`https://wa.me/${WA}?text=${encodeURIComponent(`Halo Admin ${NAMA_USAHA}, saya ingin bertanya layanan laundry.`)}`}>WhatsApp {WA_TAMPIL}</a>
          </div>
          <p className="intro">Cucian dijemput, dicuci terpisah per pelanggan, lalu diantar kembali dalam 2 hari. Kalau butuh cepat, pilih layanan Express yang selesai dalam 24 jam.</p>
        </div>
        <div className="ill" aria-hidden="true"><Ill /></div>
      </header>

      <main className="w">
        <Catalog products={products} dbError={dbError} />

        <section>
          <div className="hd"><h2>Yang kami kerjakan</h2></div>
          <dl>
            <dt>Dicuci terpisah</dt><dd>Satu pelanggan satu mesin, tidak dicampur. Deterjen yang dipakai aman untuk kulit sensitif.</dd>
            <dt>Selesai tepat waktu</dt><dd>Reguler 2 hari kerja, Express 24 jam. Bedcover dan sepatu butuh 3 hari.</dd>
            <dt>Jemput dan antar</dt><dd>Gratis sampai 3 km dari toko. Kirim lokasi lewat WhatsApp.</dd>
          </dl>
        </section>

        <section id="cara-pesan">
          <div className="hd"><h2>Cara memesan</h2></div>
          <ol>
            <li><b>Pilih layanan</b>Lihat daftar harga di atas, lalu tekan Pesan pada layanan yang dipilih.</li>
            <li><b>Kirim pesan WhatsApp</b>Tulis perkiraan berat cucian dan alamat jemput.</li>
            <li><b>Terima cucian</b>Kurir mengantar kembali cucian yang sudah rapi, lalu Anda membayar di tempat atau transfer.</li>
          </ol>
        </section>

        <section className="alt">
          <div className="hd"><h2>Kata pelanggan</h2></div>
          <div className="qs">
            <blockquote><p>“Selesai sehari lebih cepat dari janji, dan bajunya tidak bau apek. Cocok untuk anak kos.”</p><footer>Rizky, mahasiswa</footer></blockquote>
            <blockquote><p>“Bedcover yang biasanya saya jemur seharian kembali kering dan wangi.”</p><footer>Nadia, ibu rumah tangga</footer></blockquote>
            <blockquote><p>“Sepatu putih saya kembali bersih. Harganya sesuai yang tertulis, tidak ada tambahan.”</p><footer>Dimas, karyawan</footer></blockquote>
          </div>
        </section>

        <section id="faq">
          <div className="hd"><h2>Pertanyaan umum</h2></div>
          <details><summary>Apakah ada minimal berat cucian?</summary><p>Minimal 3 kg untuk layanan kiloan. Di bawah itu dihitung 3 kg.</p></details>
          <details><summary>Bagaimana jika pakaian rusak atau hilang?</summary><p>Hubungi kami maksimal 1 hari setelah cucian diterima. Kami cek bersama dan ganti sesuai kesepakatan.</p></details>
          <details><summary>Apakah jemput dan antar berbayar?</summary><p>Gratis sampai 3 km dari toko. Lebih dari itu dikenakan ongkos kirim.</p></details>
          <details><summary>Bisa bayar dengan apa?</summary><p>Tunai, transfer bank, atau QRIS saat cucian diantar.</p></details>
        </section>
      </main>

      <div className="band s" />
      <div className="ft"><div className="w"><span>Dibuat oleh {NAMA}, NIM {NIM}</span><span>Tugas Cloud Computing, di-deploy di Vercel</span></div></div>
    </>
  );
}
