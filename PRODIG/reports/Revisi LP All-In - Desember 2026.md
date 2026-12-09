# Daftar Revisi LP All-In (`/produk/all-in`)

*30 November 2026 · File: `PANDUAN-PRODUK-DIGITAL/public/all-in.html` · Terkait: `Strategi Ads Paket All-In Rp249rb - Desember 2026.md`, `creative_ads/BRIEF revisi - bundling all in 249.md`*

**Tujuan:** pengunjung dari iklan langsung paham apa yang dibeli, berapa harganya, dan bisa beli **dalam 5 detik pertama di HP**, tanpa menunggu animasi.

**Target sesudah revisi:** isi pertama tampil <1,5 detik · klik → halaman terbuka ≥75% · kunjungan → checkout ≥8% · checkout → lunas ≥50%.

---

## Kondisi sekarang (hasil cek 30 Nov, HP 375×812)

| Temuan | Data | Dampak |
|---|---|---|
| **Layar pembuka "tirai"** menutupi halaman | Isi pertama baru tampil di **4,3 detik**, padahal HTML selesai di 0,35 detik (koneksi cepat). Tirai = jeda 0,6 dtk + ucapan musim 1,8 dtk + animasi buka 0,9 dtk. Elemen hero baru muncul setelahnya | Orang dari iklan menatap layar gelap ±4 detik. Di 4G lebih lama. **Penyebab paling mungkin** banyak klik tidak jadi kunjungan |
| Video latar galaksi | 3 MB, `autoplay` + `preload="auto"` | Berebut bandwidth dengan teks dan tombol beli |
| Headline | "162 juta orang udah pakai AI. Yang **cuan** baru segelintir…" + "Cari **duit** pake AI" | Klaim penghasilan: risiko iklan/domain ditolak Meta. Tidak menjelaskan isi paket |
| Kata "cuan"/"duit" | 8× "cuan", 11× "duit", termasuk judul tab dan langkah 3 "Mulai cari duit pake AI" | Idem |
| Harga di layar pertama | **Tidak terlihat.** Harga baru muncul di bagian `#beli` di hampir paling bawah | Pengunjung iklan harus scroll jauh hanya untuk tahu harga |
| Tombol beli | 2 tombol di atas lompat ke `#beli` (bawah). Hanya 2 tautan langsung ke checkout | Langkah tambahan |
| Panjang halaman | 11 bagian, 17 video, ±37 gambar | Bagus untuk yang serius, berat untuk pembeli impulsif |
| Klaim angka | "3.600+ produk terjual" (hero), "3.678 pesanan dari produk digital" (bukti) | Database situs ini mencatat 240 pesanan / 145 lunas. Kalau angka 3.6k gabungan dari platform lain (mis. Lynk), **tulis sumbernya** |
| Popup "X baru beli…" | Menampilkan nama pembeli asli | Pastikan ada persetujuan di checkout (PP 33/2026 PDP berlaku 16 Jan 2027). Paling aman: nama depan + inisial kota saja, atau "Seseorang di Bandung" |
| Tombol tema langit/musim di header | 12 tombol (fajar, siang, Ramadhan, Lebaran…) | Distraksi, plus JS tambahan. Tidak membantu penjualan |
| `fbclid` & pixel | Lolos lewat redirect `/all-in` → `/produk/all-in` | ✅ Sudah benar, jangan diubah |

---

## Revisi P0 (wajib sebelum iklan jalan, ±0,5–1 hari kerja)

| # | Revisi | Detail | Cara cek selesai |
|---|---|---|---|
| P0-1 | **Matikan tirai untuk pengunjung iklan** | Jangan tampilkan `.tirai` kalau URL membawa `fbclid`, `ttclid`, atau `utm_source`. Lebih sederhana lagi: hapus untuk semua pengunjung. Hero langsung terlihat, tanpa `--tunda` | Isi pertama tampil <1,5 dtk di Lighthouse mobile |
| P0-2 | **Video galaksi tidak dimuat di awal** | `preload="none"` + poster. Mulai putar setelah `load`, dan hanya di desktop/Wi-Fi. Di HP cukup gambar poster (atau kompres video ke <600 KB) | Tidak ada unduhan .mp4 sebelum halaman tampil |
| P0-3 | **Ganti headline & semua kata "cuan/duit"** | H1 baru (pilih satu): **"20 panduan AI buat bikin iklan, konten, dan video jualan."** · "Semua cara gue pakai AI buat jualan, dalam satu paket." Subjudul: "Iklan FB & TikTok, video AI, foto produk, sampai robot WA. Step by step, akses seumur hidup." Ganti juga `<title>`, H2 penutup, dan langkah 3 ("Mulai cari duit…" → "Mulai praktik, dibantu sampai jalan") | Cari "cuan" dan "duit" di halaman = 0 (kecuali nama produk di daftar isi) |
| P0-4 | **Harga + tombol di layar pertama HP** | Di bawah subjudul: ~~Rp1.320.000~~ **Rp249.000** · "Sekali bayar · Akses seumur hidup · Garansi 100% (3 hari)". Tombol utama langsung ke `/checkout?p=all-in` (bukan `#beli`), dengan query iklan ikut terbawa | Screenshot 375×812: harga + tombol terlihat tanpa scroll |
| P0-5 | **Tombol beli melayang di HP** | Bar bawah muncul setelah scroll melewati hero: "Rp249rb · Ambil semua →". Sembunyikan saat bagian `#beli` sedang terlihat | Tombol terlihat di setiap posisi scroll |
| P0-6 | **Angka dan klaim harus bisa dipertanggungjawabkan** | "3.600+" / "3.678 pesanan": pakai angka asli, atau tulis sumbernya ("3.678 pesanan sejak 2024 di semua platform"). "Tanya gue 24 jam": ganti kalau tidak benar-benar 24 jam. "ROAS 2,78x": pastikan ada screenshot asli | Semua angka punya sumber |

---

## Revisi P1 (minggu pertama iklan)

| # | Revisi | Detail |
|---|---|---|
| P1-1 | **Susun ulang urutan bagian** (lihat urutan baru di bawah) | Isi paket dan harga naik ke atas. Cerita founder dan "dulu AI cuma buat nanya" turun |
| P1-2 | **Grid 20 cover produk di layar ke-2** | Grid 4×5 kecil, bisa diketuk untuk melihat nama. Ini jawaban "dapat apa?" |
| P1-3 | **Tabel nilai** | "Kalau beli satuan" → daftar 20 produk + harga → total Rp1.320.000 → "Di paket ini Rp249.000" (harga satuan sekarang sebenarnya Rp1.380.000, jadi klaim Rp1.320.000 aman) |
| P1-4 | **Tombol beli setelah setiap bagian bukti** | Setelah "Bukti", "Isi paket", dan "Garansi". Semua langsung ke checkout |
| P1-5 | **Video bukti: putar saat diketuk** | Semua video bukti `preload="none"` + poster (sebagian besar sudah). Batasi 1 video per kelompok di HP, sisanya di carousel |
| P1-6 | **Sembunyikan tombol tema langit/musim** di halaman iklan | Tetap boleh ada di katalog/beranda |
| P1-7 | **Pesan sama dengan iklan** | Hero memakai kalimat dan visual yang sama dengan video V2 (hasil AI → 20 panduan → Rp249 rb). Kalau nanti ada beberapa angle iklan, pakai `?a=` untuk mengganti headline hero tanpa membuat halaman baru |
| P1-8 | **FAQ menjawab keraguan dari video V1** | "Gaptek bisa?", "Kalau nggak kepake?", "Aksesnya berapa lama?", "Bayarnya pakai apa? (QRIS, VA, e-wallet)", "Bedanya sama beli satuan?" |

### Urutan bagian yang disarankan (HP)

| # | Bagian | Isi | Asal |
|---|---|---|---|
| 1 | **Hero** | H1 baru · subjudul · harga coret → Rp249rb · tombol · 3 label (sekali bayar, seumur hidup, garansi) | Revisi hero sekarang |
| 2 | **Isi paket** | Grid 20 cover + tabel nilai | `isi` + baru |
| 3 | **Bukti hasil** | 3–4 kelompok terkuat: video animasi AI, foto produk, robot WA, iklan ROAS | `hn` + `ht` (dipadatkan) |
| 4 | **Kenalan** | Akbar, singkat (2–3 kalimat + foto) | `kenalan` |
| 5 | **Cara kerja** | 3 langkah: bayar → masuk Member Area → praktik | Bagian "Caranya gampang" |
| 6 | **Testimoni** | Asli, dengan izin | `tsp` |
| 7 | **Penawaran + garansi** | Harga, tombol, garansi 100% | `beli` |
| 8 | **FAQ** | 5–6 pertanyaan | `faq` |
| 9 | **Penutup** | 1 kalimat + tombol | `penutup` |

Bagian `pernyataan`, `lengkap`, dan "Dulu AI cuma buat nanya-nanya" digabung atau dipangkas.

---

## Revisi P2 (setelah ±2.000 kunjungan iklan, berbasis data)

| # | Kapan | Tindakan |
|---|---|---|
| P2-1 | Kunjungan → checkout <4% | Uji **LP pendek khusus iklan** (`/all-in-iklan`, 5 bagian: hero, isi, bukti, garansi, FAQ). Uji bergantian per minggu, jangan bersamaan |
| P2-2 | Checkout → lunas <50% | Fokus ke halaman checkout & pembayaran: QRIS di urutan pertama, WA follow-up pending, tampilkan ulang harga + garansi di checkout |
| P2-3 | Video tertentu sering diputar (cek event) | Naikkan ke posisi atas |
| P2-4 | Ingin naikkan AOV | Order bump khusus All-In (mis. AdPrompt Studio Rp49 rb), perlu ubah `lib/order-bump.js` |

---

## Checklist uji setelah revisi

- [ ] Lighthouse mobile: isi pertama <1,5 dtk, LCP <2,5 dtk
- [ ] Buka dari HP dengan data seluler (bukan Wi-Fi): harga + tombol terlihat dalam 2 detik
- [ ] `https://akbaralatas.com/all-in?fbclid=TES&utm_source=fb` → tirai tidak muncul, `fbclid` sampai ke `/checkout`
- [ ] Pixel: PageView + ViewContent menembak sekali, InitiateCheckout saat klik tombol (cek Meta Pixel Helper / Events Manager)
- [ ] Tidak ada kata "cuan"/"duit" di hero, title, dan langkah
- [ ] Semua angka di halaman punya sumber
- [ ] `npm test` lulus (ada tes halaman seperti `hero-*.test.js`, `kinerja.test.js`, `performa.test.js` yang mungkin perlu disesuaikan)
