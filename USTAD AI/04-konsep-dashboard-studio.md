# Konsep: "Ustad AI Studio", Dashboard Produksi Video

Tujuan: semua tahap produksi episode ada di **satu tempat**, memakai pipeline yang sudah jalan di EP01 (Flow → Seedance via Telegram → Remotion), tanpa bolak-balik antara file markdown, folder aset, terminal, dan CapCut.

---

## 1. Pipeline sekarang (EP01) dan titik sakitnya

| # | Tahap | Alat sekarang | Manual / otomatis | Titik sakit |
|---|---|---|---|---|
| 1 | Ide → naskah (pertanyaan, shot list, teks layar, prompt) | Claude Code → `episode/ep01-*.md` | semi | Naskah panjang di markdown, susah dipantau statusnya |
| 2 | Referensi karakter | Google Flow | manual | File referensi tercecer, harus ingat mana yang dilampirkan per shot |
| 3 | Gambar shot 9:16 | Google Flow | manual | Copy prompt satu-satu, versi gambar (v1, v2) tidak tercatat |
| 4 | Gambar → video 8 dtk | Bot Telegram Seedance | manual | Kirim/unduh manual, nama file acak (`seedance25_c4f2…mp4`), take tidak tercatat |
| 5 | Shot layar Ustad AI | HTML mockup → PNG → `track_screen.py` → Remotion `Shot4` | semi (terminal) | Harus jalankan 3 perintah, isi jawaban di-hardcode |
| 6 | Kartu ayat + end card | Remotion `AyatCard`, `EndCard` | semi (terminal) | Teks di-hardcode di komponen |
| 7 | Rakit final (potong, teks, overlay, musik) | CapCut | manual | Paling lama; trim "ambil detik" dari naskah diketik ulang |

**Kesimpulan:** tahap 2–3 tetap manual (Google Flow tidak punya API), tetapi tahap 1, 4 (opsional), 5, 6, dan **7** bisa diotomatiskan. Tahap 7 adalah penghemat waktu terbesar.

---

## 2. Bentuk aplikasinya

Aplikasi web **lokal** (jalan di PC ini, dibuka di browser `localhost`), karena render Remotion dan script Python berjalan di mesin lokal.

```
┌──────────────────────── Ustad AI Studio (localhost) ────────────────────────┐
│ Episode  │  Library (karakter, musik, SFX)  │  Antrean render  │  Biaya     │
├──────────┴──────────────────────────────────────────────────────────────────┤
│ EP01 "Satu Klik"                                                            │
│ [Brief]─[Naskah]─[Gambar]─[Video]─[Layar App]─[Ending]─[Rakit]─[Selesai]    │
│   ✅       ✅       5/6      4/6       ✅          ✅       ⏳                   │
└─────────────────────────────────────────────────────────────────────────────┘
```

Data tetap **berbasis file** di folder ini (cocok dengan struktur sekarang), jadi bisa juga diedit lewat Claude Code:

```
episode/ep01/episode.json     ← sumber kebenaran: brief, shot list, prompt, status, take terpilih, trim
aset/ep01/shot1/img_v1.jpg, img_v2.jpg, take1.mp4, take2.mp4 ...
karakter/raka/ (master, closeup, kostumB, ekspresi)
```

---

## 3. Halaman dan alurnya

### A. Beranda: papan episode
Kartu per episode dengan progres per tahap (seperti kanban). Klik kartu → masuk ke editor episode.

### B. Editor episode (8 tab sesuai tahap)

**1. Brief**: form isian: pertanyaan ke Ustad AI, pola integrasi (dropdown 6 pola dari `02-pola-integrasi`), tokoh, pesan, CTA, format, durasi target.

**2. Naskah**: tombol **"Buat naskah dengan Claude"** → menghasilkan shot list lengkap (sinopsis, teks layar, prompt gambar, prompt gerakan 8 dtk, saran "ambil detik", checklist QC, jawaban Ustad AI + dalil + sumber kitab). Semua bisa diedit langsung per shot. Aturan yang sudah dipelajari di EP01 (layar putih bukan hijau, kamera tipis, kalimat penjaga wajah, gerakan 3 tahap) dimasukkan sebagai aturan tetap di prompt sistem, jadi tidak perlu diulang tiap episode.

**3. Gambar (semi-manual, Google Flow)**: satu kartu per shot:
- prompt gambar + tombol **Copy**
- daftar referensi karakter yang wajib dilampirkan + tombol **buka folder**
- area **drag & drop** hasil gambar dari Flow (bisa banyak versi)
- checklist QC (jari 5, layar polos, peci terlihat, 9:16) → pilih ⭐ versi terpilih

**4. Video (Seedance)**: satu kartu per shot, dua mode:
- **Mode manual (langsung bisa):** tombol copy prompt gerakan + unduh gambar terpilih → kirim ke bot → drag & drop mp4 hasilnya. File otomatis diberi nama `shot3_take2.mp4`.
- **Mode otomatis (fase 3):** dashboard mengirim gambar + prompt ke bot Telegram dan menarik mp4 balik sendiri (lihat bagian 5).
- **Batas prompt bot: 2.500 karakter.** Kotak prompt gerakan punya penghitung karakter (`1.840 / 2.500`) yang berubah merah bila lewat batas, dan tombol Copy dikunci sampai prompt dipendekkan. Claude juga diberi aturan ini saat membuat naskah, termasuk ruang untuk dialog dalam tanda kutip dan deskripsi suara suasana.
- Untuk tiap take: pemutar video + **slider trim in/out** (default dari "ambil detik" di naskah), catatan QC, pilih ⭐ take terpilih.

**5. Layar App (shot Ustad AI)**: form: teks pertanyaan, jawaban, kutipan dalil, sumber kitab → template mockup dirender jadi PNG otomatis → tombol **"Lacak layar"** (menjalankan `track_screen.py`) → pratinjau hasil tempel. Menggantikan 3 perintah terminal sekarang.

**6. Ending**: form kartu ayat (teks Arab, terjemahan, sumber) + end card (CTA, logo) → pratinjau langsung.

**7. Rakit**: timeline **otomatis tersusun** dari shot list: klip terpilih (sudah ter-trim) + teks layar (putih tebal outline, highlight kuning) + overlay layar fiktif (blend multiply) + shot layar app + ending + musik & SFX dari library. Pratinjau langsung di browser (Remotion Player), geser-geser durasi bila perlu, lalu **Render final MP4 1080×1920**.
Opsi cadangan: **"Ekspor ke CapCut"**: menyalin semua klip yang sudah ter-trim dan bernomor urut ke satu folder, kalau masih ingin finishing manual.

**8. Selesai**: file final, caption posting, hashtag, catatan performa nanti.

### C. Library
Karakter (sheet + file referensi, dipakai ulang antar-episode), musik/nasheed, SFX, template teks, template mockup layar.

### D. Biaya & log
Jumlah generate per shot, total detik Seedance, take yang terbuang. Data ini menjawab "berapa biaya per episode" yang ingin dicatat di naskah EP01.

---

## 4. Arsitektur teknis (ringkas)

```
Browser (Next.js UI)
   │
   ├── API lokal (Next.js route)
   │     ├── baca/tulis episode.json + simpan upload aset
   │     ├── Claude API  → naskah & jawaban Ustad AI
   │     ├── antrean job → python track_screen.py
   │     │               → Remotion render (Shot4, Ending, Episode)
   │     │               → (fase 3) Telegram client → bot Seedance
   │     └── ffmpeg      → thumbnail, info resolusi/fps
   │
   └── Remotion Player → pratinjau rakitan di browser
```

- **Remotion yang sudah ada dipakai ulang.** `Shot4`, `AyatCard`, `EndCard` diubah dari teks hardcode menjadi **menerima data dari episode.json** (props). Ditambah satu komposisi baru `Episode` yang merakit semuanya.
- **Satu catatan teknis dari EP01:** hasil Seedance hanya 496×864 @24fps. Komposisi `Episode` meng-upscale ke 1080×1920; nanti bisa ditambah langkah upscale AI terpisah kalau kualitasnya kurang.

---

## 4b. Filmcraft sebagai mesin rakit (pengganti CapCut)

[Filmcraft](https://github.com/storytold/filmcraft) adalah editor video non-linear open-source (MIT/Apache), aplikasi desktop Windows dengan **MCP server bawaan** (`filmcraft-cli mcp`) dan CLI. Filmcraft **bukan generator AI**, jadi yang digantikan adalah **CapCut di tahap Rakit**, bukan Flow atau Seedance.

**Pembagian kerja:**

| Bagian | Dikerjakan oleh |
|---|---|
| Overlay animasi (layar app ter-tracking, kartu ayat, end card) | Remotion → klip MP4 |
| Susun timeline: klip ter-trim, teks layar, musik, SFX | Dashboard → **Filmcraft** (lewat MCP/CLI, headless) |
| Finishing manual (geser, color grading, mixing audio) | Buka project yang sama di **aplikasi Filmcraft** |
| Export final MP4 1080×1920 | Filmcraft (`file.exportMedia` / `filmcraft-cli export`) |

**Alur di tab Rakit:**
1. Dashboard menulis file project `episode/ep01/ep01.fcproj` (format JSON, media hanya dirujuk lewat path) dari `episode.json`: urutan shot, titik trim, teks layar, musik.
2. Tombol **"Buka di Filmcraft"** → project terbuka di aplikasi untuk finishing manual bila perlu.
3. Tombol **"Render"** → `filmcraft-cli` export MP4 di latar belakang, progres tampil di dashboard.

Keuntungannya: rakitan otomatis dan finishing manual memakai **satu file project yang sama**. Tidak ada lagi ekspor ke CapCut lalu menyusun ulang dari nol.

**Yang perlu diuji dulu (Filmcraft masih alpha; penulisnya sendiri menilai ±56% "siap kerja"):**
- [ ] Blend mode **multiply** untuk tempelan layar pinjol shot 1. Kalau tidak ada, tempelan dikerjakan di Remotion seperti shot 4
- [ ] Teks putih tebal **ber-outline** + highlight kuning, dan keyframe posisi/skala
- [ ] Export 1080×1920 dari klip 496×864 @24fps, kualitas upscale-nya
- [ ] Kestabilan MCP `command_batch` untuk menyusun ±10 klip + teks sekaligus
- [ ] Instalasi: saat dicek, `filmcraft-cli.exe` belum ada di `%LOCALAPPDATA%\Programs\ArtCraft\FilmCraft\` (yang ada baru folder `Launcher`)

**Rencana cadangan:** kalau salah satu poin di atas gagal, tab Rakit memakai komposisi `Episode` di Remotion (rencana awal). Dashboard dibuat supaya mesin rakit bisa ditukar.

---

## 5. Soal otomasi bot Telegram

Bot Seedance adalah bot pihak ketiga, jadi otomasi hanya bisa dilakukan lewat **akun Telegram pribadi** (bukan bot API), menggunakan library seperti Telethon: dashboard "berperan" sebagai Anda mengirim gambar + prompt ke bot dan menunggu balasan video.

- ✅ Hemat klik, take langsung tercatat dengan nama rapi
- ⚠️ Memakai sesi login akun Telegram Anda; ada risiko melanggar aturan bot atau Telegram bila terlalu sering. Format balasan bot bisa berubah sewaktu-waktu
- Rekomendasi: **mulai dengan mode manual (drag & drop)**, otomasi belakangan bila volume produksi sudah tinggi

---

## 6. Tahapan pembangunan

| Fase | Isi | Hasil yang terasa |
|---|---|---|
| **1. Inti** | Papan episode, editor shot (upload gambar/take, pilih ⭐, trim), Layar App + Ending dari form, **Rakit otomatis + render** | CapCut tidak wajib lagi; EP01 bisa dirakit ulang dari dashboard sebagai uji |
| **2. Naskah AI** | Brief → naskah lengkap via Claude, library karakter, log biaya | Episode baru dari pertanyaan → shot list dalam hitungan menit |
| **3. Otomasi** | Telegram otomatis, upscale, caption & hashtag otomatis | Produksi beberapa episode paralel |

Uji keberhasilan fase 1: **EP01 dirakit ulang sepenuhnya di dashboard** dan hasilnya setara dengan versi CapCut.

---

## 7. Keputusan yang perlu dari Anda

1. ~~**Lokal atau online?**~~ ✅ **Diputuskan 2026-12-02: lokal saja** (hanya di PC ini, tanpa login/hosting).
2. ~~**CapCut:**~~ ✅ **Usulan 2026-12-02: diganti Filmcraft** (rakit otomatis lewat MCP + finishing manual di aplikasinya, lihat 4b). Masih menunggu uji kemampuan Filmcraft.
3. **Telegram otomatis:** mau dimasukkan di rencana (fase 3), atau tetap manual?
4. **Naskah AI:** pakai Claude API key (berbayar per pemakaian, langsung dari dashboard), atau naskah tetap dibuat lewat Claude Code lalu dashboard cukup membaca hasilnya?
