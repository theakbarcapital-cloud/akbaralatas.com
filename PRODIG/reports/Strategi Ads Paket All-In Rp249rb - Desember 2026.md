# Strategi Meta Ads: Paket Lengkap All-In (Rp249.000)

*Disusun 30 November 2026. Dasar: laporan "Best practice Meta Ads November 2026", catatan riset di `research_notes/`, data akun "irsad ads produk digital 1718" (Nov 2026), dan kode situs `PANDUAN-PRODUK-DIGITAL`.*

**Target:** ROAS minimal 2 · **Budget:** Rp2,5 juta/hari · **Produk:** `all-in` (20 produk, harga coret Rp1.320.000), LP `akbaralatas.com/all-in`

---

## 1. Ringkasan

1. **Satu kampanye Sales, satu ad set broad, optimasi ke Purchase.** Ini model 1-1-X. Budget Rp2,5 jt/hari cukup untuk ±150 pembelian/minggu, jauh di atas ambang 50/minggu. Jadi tidak perlu dan tidak boleh dipecah ke banyak ad set.
2. **Target CPA maksimal Rp112.000** (sudah termasuk PPN iklan 11%). Di atas angka itu ROAS 2 tidak tercapai.
3. **Jangan langsung Rp2,5 jt di 1 Desember.** CPM Indonesia naik 2–4x dari akhir November sampai akhir Desember (12.12, akhir tahun). Mulai Rp1 jt/hari, lalu naikkan ±20% tiap 3–4 hari selama ROAS ≥2. Rp2,5 jt tercapai dalam ±2,5 minggu.
4. **Kreatif adalah "targeting"-nya.** Siapkan 5–6 konsep yang benar-benar berbeda, bukan 20 variasi dari satu video.
5. **Dua hal paling menentukan di luar iklan:** kecepatan LP (hanya 56% klik yang sampai ke halaman di akun irsad) dan follow-up WA untuk pesanan yang belum dibayar.

---

## 2. Ekonomi unit: angka yang harus dijaga

Paket All-In **tidak punya order bump** (kode `lib/order-bump.js` sengaja tidak menawarkan bump untuk paket). Jadi nilai order selalu Rp249.000.

| Komponen | Angka |
|---|---|
| Nilai order (AOV) | Rp249.000 |
| CPA maksimal untuk ROAS 2 (angka Ads Manager, belum termasuk pajak) | Rp124.500 |
| **CPA maksimal untuk ROAS 2 setelah PPN 11%** | **Rp112.000** |
| CPA impas (asumsi refund 10%, fee bayar ~1%, PPN 11%) | ±Rp200.000 (ROAS blended ±1,25) |
| Pembelian/hari di budget Rp2,5 jt dengan CPA Rp112 rb | ±22 |
| Omzet/hari kalau target tercapai | ±Rp5,5 jt |

> ROAS 2 adalah target **untung**, bukan titik impas. Di antara ROAS 1,25 dan 2 Anda masih untung tipis. Di bawah 1,25 rugi.

### Apakah CPA Rp112 rb realistis?

Dari akun irsad bulan November: CPM Rp42.700, CTR link 3,1%, dan 56% klik sampai ke halaman. Jadi **biaya per kunjungan halaman ≈ Rp2.450**. CPA ditentukan oleh CPM dan konversi halaman (kunjungan → bayar):

| CPM \ Konversi halaman | 1% | 2% | 3% | 4% |
|---|---|---|---|---|
| Rp30.000 (Januari) | ROAS 1,4 | **2,9** | 4,3 | 5,8 |
| Rp45.000 (November) | 1,0 | 1,9 | **2,9** | 3,9 |
| Rp70.000 (puncak Desember) | 0,6 | 1,2 | 1,9 | **2,5** |

*[Inferensi, dengan asumsi CTR & rasio kunjungan sama dengan akun irsad.]*

**Artinya:** di bulan Desember Anda butuh konversi halaman **3–4%**. Ada dua tuas yang paling cepat menurunkan syarat itu:
- **Naikkan rasio klik → halaman terbuka dari 56% ke ≥75%.** Biaya per kunjungan langsung turun ±25%. `public/all-in.html` berukuran ±220 KB HTML ditambah banyak video. Kompres, lazy-load video, dan pastikan hero muncul <2 detik di 4G.
- **Selamatkan checkout yang belum dibayar** lewat WA follow-up (sudah ada di `lib/wa-followup.js`). Pembayaran VA/QRIS sering tertunda.

---

## 3. Wajib beres sebelum belanja iklan (Fase 0, 1–3 hari)

| # | Item | Kenapa | Cara cek |
|---|---|---|---|
| 1 | **Pilih akun iklan yang memegang pixel akbaralatas.com** | Akun bawaan di kode (`1392053332395676`) tidak terlihat di login Anda. Kampanye harus memakai pixel yang sama dengan situs | Events Manager → pixel situs → akun iklan yang terhubung |
| 2 | **Aktifkan Conversions API** di `/admin → Pixel Iklan` (isi Pixel ID + CAPI token) | `lib/konversi.js` sudah mengirim Purchase dari server saat pesanan lunas, lengkap dengan `value`, `currency=IDR`, email/HP ter-hash, `fbp/fbc`, dan `event_id` = nomor pesanan. Tapi ini baru jalan kalau token diisi | Pakai Test Event Code, lalu lakukan 1 pembelian uji dengan produk termurah |
| 3 | **Pastikan Purchase tercatat dengan nilai Rp249.000 dan tidak dobel** | Di akun irsad, nilai pembelian kosong sehingga ROAS tidak terbaca | Events Manager: Purchase menampilkan "Browser + Server", sudah ter-dedup, Event Match Quality ≥7 |
| 4 | **Tautan iklan membawa `?fbclid` / UTM sampai ke checkout** | Kode sudah menjaga ini (`lib/halaman-produk.js`). Jangan pakai shortlink yang membuang query | Klik iklan pratinjau, lalu cek cookie `_fbc` |
| 5 | **Matikan enhancement Advantage+ Creative yang mengubah teks di gambar** | Sejak 27 Juli 2026 Meta bisa menulis ulang teks di gambar, termasuk harga dan klaim | Panel Advantage+ creative di level iklan |
| 6 | **Copy aman kebijakan** | Klaim penghasilan ("cuan jutaan", "cari duit pake AI") adalah penyebab penolakan tertinggi. Headline LP "Cari duit pake AI" juga berisiko saat review | Jual *keterampilan*: "bikin iklan, konten, dan video pakai AI", bukan janji pendapatan |
| 7 | Isi NPWP/NIK di billing akun iklan | Supaya PPN 11% bisa dikreditkan (kalau Anda PKP) | Pengaturan pembayaran |
| 8 | Pastikan akbaralatas.com terdaftar **PSE privat** | Checkout di domain sendiri wajib PSE. Komdigi aktif menegakkannya sejak Oktober 2026 | Cek pse.komdigi.go.id |

---

## 4. Struktur kampanye

```
Kampanye: ALLIN - Sales - Purchase - Des26   (Advantage+ campaign budget)
└── Ad set: ALLIN - Broad ID 21+             (optimasi: Purchase, Highest Volume)
    ├── K1 Value stack / harga coret
    ├── K2 Founder story (Akbar)
    ├── K3 Demo hasil
    ├── K4 Testimoni pembeli
    ├── K5 Problem → solusi (statis teks)
    └── K6 Use-case UMKM
```

| Pengaturan | Nilai | Alasan |
|---|---|---|
| Objective | Sales | Purchase adalah event yang ingin dicari mesin |
| Budget | Level kampanye | Syarat status Advantage+ |
| Event optimasi | **Purchase** (bukan Leads/Registration seperti kampanye PR) | "Algoritmanya literal": optimasi ke daftar/klik menghasilkan pendaftar/pengklik, bukan pembeli |
| Bid | Highest Volume | Pasang Cost per Result Goal ±Rp115 rb hanya setelah stabil ≥50 purchase/minggu |
| Atribusi | 7-day click + 1-day view (default) | |
| Audiens | Advantage+ audience: Indonesia, usia minimum 21 | Hanya lokasi, usia minimum, dan eksklusi yang benar-benar mengikat. Interest cuma jadi saran |
| **Eksklusi** | Pembeli All-In 180 hari (custom audience dari event `Purchase_all-in` atau upload daftar pembeli) | Satu-satunya tuas yang pasti bekerja. **Jangan** kecualikan pembeli produk satuan: mereka calon pembeli All-In terbaik |
| Penempatan | Advantage+ (semua) | Cek breakdown mingguan. Kalau Threads/Audience Network buruk, pakai value rule untuk menurunkan bid |

**Jangan:** duplikasi ad set dengan targeting sama, memecah ke 3+ ad set, atau membuat kampanye retargeting terpisah. Retargeting sudah terjadi otomatis (±20–30% budget di audiens broad).

---

## 5. Kreatif: 6 konsep awal

Setiap konsep harus berbeda di **≥3 dari 5 dimensi**: gaya, tema pesan, tipe hook, format, dan juru bicara/visual. Variasi teks atau warna dari konsep yang sama dihitung sebagai **satu** kreatif oleh Meta.

| # | Konsep | Format | Hook (3 detik pertama) | Aset yang sudah ada |
|---|---|---|---|---|
| K1 | **Value stack**: 20 produk Rp1,32 jt → Rp249 rb | Carousel 20 cover + statis | "20 panduan AI, harga satu" | `produk_cover/*.webp` |
| K2 | **Founder story**: "Semua yang gue pakai buat jualan, gue bungkus jadi satu" | Video talking head 9:16, 30–45 detik | Wajah + kalimat personal | `akbar-alatas.webp`, `akbar-laptop.jpg` |
| K3 | **Demo hasil**: video/iklan yang dibuat dengan panduan di paket | Reels 15–25 detik, montase | Langsung tampilkan hasil video AI | `hasil/web/video/*.mp4` (Remotion, SpeakIt, ChatGercep) |
| K4 | **Testimoni pembeli** | Statis tangkapan layar / UGC | Kutipan pembeli | `hasil/web/testimoni/pembeli-*.webp`, `wa-testimoni.jpg` |
| K5 | **Problem → solusi**: "Bingung mulai AI dari mana? Beli satu-satu mahal" | Statis berbasis teks | Pertanyaan masalah | buat baru |
| K6 | **Use-case UMKM**: robot WA, balas review Google, foto produk | Demo layar 9:16 | "Toko lo bisa jawab chat jam 2 pagi" | `wa-robot-*.jpg`, `pantaureview/*.webp` |

Aturan produksi:
- Video 9:16, hook dan produk di 3 detik pertama, durasi praktis 15–30 detik. Taruh teks di luar ±14% atas dan ±35% bawah layar.
- Isi kelima slot primary text dan headline. Primary text terpotong di ±125 karakter, headline di mobile hanya ±27 karakter.
- Sebut "garansi uang kembali 100% (3 hari)" di copy, karena itu penurun risiko untuk harga Rp249 rb.
- Hindari klaim penghasilan. Fokus ke apa yang bisa dibuat atau dikerjakan.
- **Penyegaran:** tambah 2–3 konsep baru tiap 1–2 minggu. Konsep baru masuk ke **ad set yang sama**, bukan ad set baru.

---

## 6. Rencana budget & jadwal

Patokan minimum agar ad set bisa keluar dari learning: **CPA × 50 per minggu = Rp112 rb × 50 ≈ Rp5,6 jt/minggu (±Rp800 rb/hari)**. Rp1 jt/hari sudah di atas ambang itu.

| Periode | Budget/hari | Fokus | Catatan |
|---|---|---|---|
| Fase 0 (30 Nov–2 Des) | Rp0 | Tracking, LP, kreatif | Lihat bagian 3 |
| Minggu 1 (3–9 Des) | **Rp1 jt** | Learning. **Jangan edit** 3 hari pertama | Puncak CPM akhir Nov–Des |
| Minggu 2 (10–16 Des) | Rp1,2 → 1,45 jt | Naik 20% tiap 3–4 hari **hanya kalau** ROAS blended 3 hari ≥2 | Hati-hati di 12.12: jangan scale di hari itu |
| Minggu 3 (17–23 Des) | Rp1,75 → 2,1 jt | Tambah 2 konsep baru | 20–21 Des secara historis CPM tertinggi |
| Minggu 4+ (24 Des→) | **Rp2,5 jt** | Pertahankan kalau ROAS ≥2 | |
| Pertengahan Januari | Rp2,5 jt+ | **Waktu terbaik menguji konsep baru**: CPM terendah tahun ini (±Rp7–10 rb, 17–18 Jan) | Siapkan stok kreatif dari sekarang |

> Kalau tetap ingin Rp2,5 jt dari hari pertama: secara teknis bisa (di atas ambang minimum), tapi Anda membayar fase learning di CPM termahal tahun ini. Jalur bertahap lebih murah untuk mencari tahu konsep mana yang menang.

---

## 7. Aturan keputusan harian

**Ukur dengan ROAS blended dari database sendiri:** omzet All-In lunas (admin / Finance OS) ÷ belanja Meta termasuk PPN. Angka Ads Manager hanya untuk membandingkan iklan satu sama lain. Sejak 12 Nov 2026, on-device measurement bisa menaikkan purchase terlapor ±15% tanpa penjualan nyata.

| Kondisi (rolling 3 hari, setelah lewat 3 hari pertama) | Tindakan |
|---|---|
| ROAS blended ≥2,5 | Naikkan budget 20% |
| ROAS blended 2,0–2,5 | Tahan budget, tambah konsep baru |
| ROAS blended 1,3–2,0 | Tahan budget, cek funnel (lihat tabel di bawah), ganti iklan terlemah |
| ROAS blended <1,3 selama 3 hari | Turunkan budget 20%, cari kebocoran funnel |
| Satu iklan habis ≥Rp250 rb (±2× CPA) tanpa pembelian | Matikan iklan itu |
| Iklan baru tidak dapat jatah tayang | Biarkan 5–7 hari. Kalau tetap 0, iklan itu memang kalah lelang |

**Indikator awal (cek sebelum menyalahkan iklan):**

| Metrik | Sehat | Kalau di bawah, masalahnya di… |
|---|---|---|
| CTR link | ≥1,5% | Hook kreatif |
| Klik → halaman terbuka | ≥75% | Kecepatan LP |
| Biaya per kunjungan halaman | ≤Rp3.000 | CPM/kreatif |
| Kunjungan → Initiate Checkout | ≥8% | Isi LP / penawaran |
| Checkout → lunas | ≥50% | Metode bayar, WA follow-up |

---

## 8. Tuas tambahan untuk menaikkan ROAS (urut dampak)

1. **Nyalakan WA follow-up** untuk checkout yang belum dibayar. Sudah ada di admin, tinggal diaktifkan dan dibuat 1 pesan pengingat.
2. **Tambah order bump khusus All-In.** Contoh: AdPrompt Studio (Rp79 rb, belum termasuk paket) dengan harga bump ±Rp49 rb. Dengan 25% yang mengambil, AOV naik ke ±Rp261 rb dan CPA yang boleh dibayar naik ±Rp5 rb. Saat ini kode memblokir bump untuk paket, jadi perlu sedikit perubahan di `lib/order-bump.js`.
3. **Upsell setelah bayar** (konsultasi / StudioFlow). Nilai order yang bervariasi juga membuat optimasi berbasis nilai mungkin dilakukan nanti.
4. **Click-to-WhatsApp sebagai uji Fase 3 (Januari).** Untuk produk >Rp150 rb, closing via chat sepadan dengan langkah tambahannya. Syaratnya: optimasi ke purchase dan pembelian dari chat dikirim balik ke Meta. Jangan optimasi ke "conversation".

---

## 9. Checklist mingguan

- [ ] Rekonsiliasi: belanja Meta vs order backend (omzet All-In lunas) → ROAS blended
- [ ] Kolom **Creative diversity** di level ad set: target Medium/High
- [ ] Breakdown penempatan: Threads / WA Status / Audience Network wajar?
- [ ] Status "Creative fatigue" atau CTR turun >20% → siapkan konsep pengganti
- [ ] Tambah 2–3 konsep baru (ke ad set yang sama)
- [ ] Refund rate minggu ini (garansi 3 hari) → masukkan ke perhitungan ROAS bersih

---

*Label sumber mengikuti laporan induk: angka benchmark dan aturan Meta berasal dari "Best practice Meta Ads November 2026". Proyeksi ROAS/CPA di dokumen ini adalah inferensi dari data akun irsad bulan November dan perlu divalidasi dengan 7 hari data pertama.*
