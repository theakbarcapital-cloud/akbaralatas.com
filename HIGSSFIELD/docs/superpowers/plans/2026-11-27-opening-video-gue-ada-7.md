# Video Opening "Gue Ada 7" — Rencana Produksi

> **Untuk agen pelaksana:** WAJIB pakai superpowers:subagent-driven-development atau superpowers:executing-plans untuk menjalankan rencana ini task demi task. Langkah memakai checkbox (`- [ ]`) untuk pelacakan.

**Tujuan:** Membuat video opening 30 detik, 16:9, 720p, "Gue Ada 7" (Akbar AI + 6 dunia produk + lorong pintu + ajakan) untuk blok paling atas halaman depan akbaralatas.com.

**Arsitektur:**
1. Soul ID Akbar → foto kunci per adegan (disetujui user).
2. 4 segmen video Seedance 2.5 (draft dulu, lalu final 720p).
3. Dirakit dengan ffmpeg: audio VO ElevenLabs, musik, SFX, subtitle, label produk, blur + fade logo.

**Alat:**
- Higgsfield CLI (`higgsfield`; jangan pakai `hf`, karena di laptop ini `hf` = Hugging Face)
- Seedance 2.5, Soul 2.0, GPT Image 2.6, Sonilo Music / Seed Audio
- ffmpeg 8, Python + Pillow

**Spec:**
- `docs/2026-11-27-opening-video-gue-ada-7-design.md`: naskah, tabel dunia, match cut, batas credit.
- `docs/seedance-2.5-prompting-notes.md`: aturan prompt dan template.
- Storyboard: `storyboard/storyboard-sketch-dunia-v3.png`.

**Catatan:** Folder ini bukan repo git, jadi tidak ada langkah commit. Sebagai gantinya, tiap task diakhiri **gerbang persetujuan** dan **catatan credit**.

## Batasan Global

- Durasi akhir **30,0 detik**, **1280×720**, 16:9, H.264. Video di-loop dan auto-play tanpa suara.
- **Batas credit fase 1: 500.** Sebelum setiap `generate create`, jalankan `generate cost` lalu catat di `production/ledger.md`. **Berhenti dan tanya user** kalau total pemakaian akan melewati **450**.
- Akbar tampil **dengan persetujuannya**, dari fotonya sendiri.
- Teks VO harus persis seperti ini:
  - VO 1: "Halo! Selamat datang di akbaralatas.com. Di sini gue bagi cara pake AI buat usaha dan konten lo."
  - VO 2: "Yuk, masuk! Pilih dunia lo."
  - VO 3 (narasi S2): "Dulu gue ngerjain semuanya sendirian…"
  - VO 4 (narasi S9): "…dan bakal banyak lagi."
- Teks di layar harus persis seperti ini:
  - "Dulu gue ngerjain semuanya sendirian…"
  - "...dan bakal banyak lagi"
  - "Semua Akbar di video ini dibuat pakai AI · Clone Yourself With AI"
  - "akbaralatas.com"
  - "Pake AI Jadi Mudah"
- Label produk persis seperti tabel bagian 4 di spec.
- Setiap prompt Seedance memuat: `No music. No subtitles, no captions, no on-screen text.` dan pengunci jumlah orang.
- Semua teks dan label ditambahkan **saat perakitan**, tidak pernah oleh model.
- Dilarang: klise AI (hologram biru, otak menyala, tangan robot), dan janji jadwal produk baru.

## Fokus Review

1. **Lip sync bahasa Indonesia meleset.** Gerak bibir harus pas dengan VO. Dites di Task 2 sebelum foto kunci final dibuat.
2. **Moderasi menolak wajah orang nyata.** Video tetap harus bisa dibuat. Dites di Task 2; kalau ditolak, berhenti dan tanya user.
3. **Jumlah Akbar salah atau ada pantulan** (2 Akbar di dunia yang seharusnya 1, wajah beda di lorong). Dicek per frame di Task 3 dan Task 4.
4. **Model menempelkan subtitle/teks sendiri** (selain kata "ADS" di roket dan "BARU" di kardus). Dicek per frame di Task 4.
5. **Teks tidak terbaca di HP saat mute.** Subtitle dan label harus terbaca pada lebar 360 px. Dicek di Task 6.

---

## Struktur file

```
inputs/photos/            5–20 foto Akbar (dari user)
inputs/audio/vo1.*        VO 1 (dari user, ≤ 6,0 dtk)
inputs/audio/vo2.*        VO 2 (dari user, ≤ 2,5 dtk)
inputs/audio/vo3.*        VO 3 narasi S2 (dari user, ≤ 2,5 dtk)
inputs/audio/vo4.*        VO 4 narasi S9 (dari user, ≤ 2,5 dtk)
inputs/logo.png           opsional
production/ledger.md      catatan credit + job id + prompt tiap generate
production/prompts/       satu file .txt per prompt (s1.txt, segB.txt, …)
production/keyframes/     s1 s2 w1 w2 w3 w4 w5 w6 s9 s10 (.png) + keyframes-sheet.png
production/drafts/        segA..segD_draft.mp4
production/final/         segA..segD_720p.mp4
production/audio/         music.*, whoosh.*
production/edit/assemble.py   script perakitan ffmpeg
production/edit/captions.ass  subtitle + label
out/gue-ada-7_16x9_720p.mp4   hasil akhir
out/gue-ada-7_poster.jpg      gambar poster
```

**Pembagian segmen video** (durasi Seedance harus bilangan bulat 4–30):

| Segmen | Isi | Detik di timeline | Durasi generate | Audio referensi |
|---|---|---|---|---|
| A | S1 | 0–6 | 6 | vo1 |
| B | S2 + W1 + W2 + W3 | 6–15,5 | 10 | — |
| C | W4 + W5 + W6 + S9 | 15,5–26 | 11 | — |
| D | S10 | 26–28,5 (+ akhir untuk blur sampai 30) | 4 | vo2 |

Total ±31 detik generate: draft ±93 credit, final 720p ±217 credit.

---

### Task 1: Persiapan, cek bahan, dan Soul ID Akbar

**File:**
- Buat: semua folder di atas, `production/ledger.md`
- Buat: `production/keyframes/soul-test.png`

**Interface:**
- Menghasilkan: `SOUL_ID` (dicatat di ledger) untuk Task 2–3.
- Menghasilkan: durasi vo1 dan vo2 (dicatat di ledger).

- [ ] **Langkah 1: Cek bahan dari user.**
  Jalankan `ls inputs/photos | wc -l` → harus 5–20.
  Jalankan `ffprobe -v error -show_entries format=duration -of csv=p=0 inputs/audio/vo1.*` → ≤ 6,0.
  Jalankan perintah yang sama untuk vo2, vo3, dan vo4 → masing-masing ≤ 2,5.
  Kalau ada yang kurang atau terlalu panjang, berhenti dan minta user.
- [ ] **Langkah 2: Catat saldo awal di ledger.**
  Jalankan `higgsfield account status`.
  Format ledger: tabel `waktu | task | model | job_id | credit | total_terpakai`.
> **Update 2026-11-27:** Soul ID diganti dengan **character sheet 4 panel** di `output/character-sheet/`:
> - `01-front-closeup.png`
> - `02-three-quarter-closeup.png`
> - `03-side-closeup.png`
> - `04-full-body.png`
>
> Keempat file ini dipakai sebagai `--image` di foto kunci (GPT Image 2.6) dan di Seedance. Langkah 3–4 di bawah hanya dipakai kalau user nanti menyediakan ≥ 5 foto asli.

- [ ] **Langkah 3: Latih Soul ID.**
  Jalankan `higgsfield soul-id create --name "Akbar" --soul-2 --image <tiap foto> --json`, lalu `higgsfield soul-id wait <id>`.
  Catat ID dan selisih saldo di ledger.
- [ ] **Langkah 4: Tes kemiripan wajah.**
  Generate 1 gambar `text2image_soul_v2 --soul-id <SOUL_ID>` dengan prompt S1 dari spec, lalu simpan sebagai `soul-test.png`.
- [ ] **Langkah 5: Gerbang.**
  Tunjukkan `soul-test.png` ke user. Lanjut hanya kalau user bilang wajahnya mirip Akbar.
  Kalau belum mirip, latih ulang dengan foto yang lebih bervariasi (paling banyak 1 kali).

### Task 2: Tes risiko (draft murah) — lip sync, moderasi, gaya dunia

**File:**
- Buat: `production/drafts/test_lipsync.mp4`, `production/drafts/test_noir.mp4`
- Buat: `production/prompts/test_lipsync.txt`, `production/prompts/test_noir.txt`

**Interface:**
- Memakai: `SOUL_ID` dan `soul-test.png` dari Task 1, serta `inputs/audio/vo2.*`.
- Menghasilkan: keputusan **jalur lip sync** (`seedance` atau `intone`), dicatat di ledger untuk Task 4.

- [ ] **Langkah 1: Tes lip sync.**
  Generate `seedance_2_5 --mode omni_reference --start-image production/keyframes/soul-test.png --audio inputs/audio/vo2.* --duration 4 --draft true`.
  Prompt: template S10 dari prompting notes, tanpa adegan masuk pintu.
- [ ] **Langkah 2: Cek hasil lip sync.**
  Putar `test_lipsync.mp4` dengan suara. Harus lolos 3 hal:
  - bibir bergerak sesuai suku kata "Yuk, masuk! Pilih dunia lo.",
  - wajah tetap Akbar,
  - tidak ada subtitle.

  Kalau gagal, tes cadangan `intone --character_images soul-test.png --audio vo2` dengan biaya dicek dulu. Jalur yang lolos dicatat.
- [ ] **Langkah 3: Cek moderasi.**
  Kalau job ditolak karena moderasi, berhenti dan laporkan ke user.
- [ ] **Langkah 4: Tes satu dunia bergaya.**
  Generate `seedance_2_5 --mode omni_reference --image soul-test.png --duration 4 --draft true` dengan prompt dunia noir (W2).
  Harus lolos 3 hal: hitam-putih, tepat 1 Akbar, tidak ada teks.
- [ ] **Langkah 5: Gerbang.**
  Tunjukkan kedua klip ke user, lalu catat credit. Perkiraan ±24–40 credit.

### Task 3: Foto kunci 10 adegan

**File:**
- Buat: `production/keyframes/{s1,s2,w1,w2,w3,w4,w5,w6,s9,s10}.png`
- Buat: `production/keyframes/keyframes-sheet.png`
- Buat: `production/prompts/kf_*.txt`

**Interface:**
- Memakai: `SOUL_ID`.
- Menghasilkan: 10 PNG 16:9 dengan nama di atas, untuk Task 4.

- [ ] **Langkah 1: Generate 9 foto kunci realistis.**
  Untuk s1, s2, w1, w2, w3, w5, w6, s9, s10 pakai `text2image_soul_v2 --soul-id <SOUL_ID>`, 16:9, dengan isi dari tabel bagian 4–5 di spec.
  Komposisi tiap dunia harus memuat **benda penyambung match cut** dari tabel spec:
  - w1 ada jendela menyala,
  - w2 ada jendela hujan + kaca pembesar,
  - w3 ada layar bundar,
  - w5 ada awan,
  - w6 ada buku terbuka.
- [ ] **Langkah 2: Generate w4 (kartun 2D).**
  Pakai `nano_banana_flash --image production/keyframes/s1.png` dengan prompt "same man as a flat 2D cartoon character…".
- [ ] **Langkah 3: Rakit lembar foto kunci.**
  Gabungkan ke `keyframes-sheet.png` dengan pola script `storyboard` sebelumnya (grid 2×5 + keterangan).
- [ ] **Langkah 4: Cek sendiri tiap frame.**
  - Hitung jumlah Akbar: tiap dunia 1, s9 boleh banyak tapi wajahnya harus sama.
  - Tidak boleh ada cermin atau pantulan.
  - Tidak boleh ada teks, kecuali "ADS" dan "BARU".
  - Frame yang gagal di-generate ulang, paling banyak 2 kali per frame.
- [ ] **Langkah 5: Gerbang.**
  User menyetujui `keyframes-sheet.png`. Perkiraan biaya < 10 credit.

### Task 4: Draft 4 segmen Seedance 2.5

**File:**
- Buat: `production/prompts/seg{A,B,C,D}.txt`
- Buat: `production/drafts/seg{A,B,C,D}_draft.mp4`
- Buat: `production/drafts/frames/` (frame cek)

**Interface:**
- Memakai: foto kunci dari Task 3, VO dari Task 1, dan jalur lip sync dari Task 2.
- Menghasilkan: 4 `draft_job_id` (dicatat di ledger) untuk Task 5.

- [ ] **Langkah 1: Tulis 4 prompt.**
  Ikuti format prompting notes: peran tiap gambar diikat (`Image N is …`), penanda waktu bulat yang bersambung, satu gerakan kamera per beat, transisi match cut sesuai tabel spec, dan baris larangan standar.
  - Seg B dan C: foto kunci adegan pertama segmen jadi `--start-image` (Seg B: s2, Seg C: w4), dan foto kunci adegan berikutnya jadi `--image` ("World 2 looks like Image 3").
  - Seg A harus **berakhir dengan Akbar melambai**, tangan kanan terangkat di sisi kiri frame seperti di `s1.png`, untuk match cut tangan ke S2. Tulis ini di beat terakhir prompt.
  - Seg A dan D: `--audio` VO + transkrip kata per kata (atau jalur Intone kalau itu yang lolos di Task 2).
- [ ] **Langkah 2: Generate draft.**
  Tiap segmen: `generate cost` → catat di ledger → `generate create seedance_2_5 --mode omni_reference --draft true --duration <tabel> --aspect_ratio 16:9 --wait --json`.
- [ ] **Langkah 3: Cek per frame.**
  Ambil 1 frame per detik: `ffmpeg -i segX_draft.mp4 -vf fps=1 production/drafts/frames/segX_%02d.png`, lalu lihat semuanya. Harus lolos:
  - jumlah Akbar benar per dunia,
  - tidak ada teks liar atau pantulan,
  - urutan dunia sesuai spec,
  - match cut terbaca.
- [ ] **Langkah 4: Ulang segmen yang gagal.**
  Paling banyak 1 putaran ulang untuk segmen yang gagal, dengan prompt diperbaiki. Total draft ≤ 180 credit.
- [ ] **Langkah 5: Gerbang.**
  Rakit draft kasar dengan ffmpeg concat, tunjukkan ke user, dan dapatkan persetujuan sebelum render final.

### Task 5: Render final 720p

**File:**
- Buat: `production/final/seg{A,B,C,D}_720p.mp4`

**Interface:**
- Memakai: 4 `draft_job_id` dari Task 4.
- Menghasilkan: 4 klip 720p untuk Task 6.

- [ ] **Langkah 1: Pastikan cara melanjutkan draft.**
  Jalankan `higgsfield model get seedance_2_5`. Pastikan `--draft_job_id <id> --resolution 720p` melanjutkan draft yang sama.
  Kalau tidak bisa, render ulang dengan prompt dan seed yang sama.
- [ ] **Langkah 2: Cek biaya.**
  `generate cost` untuk keempat segmen. Total ledger setelahnya harus ≤ 450; kalau lebih, tanya user dulu.
- [ ] **Langkah 3: Generate final 720p.**
  Generate keempat segmen dan unduh hasilnya.
- [ ] **Langkah 4: Cek hasil final.**
  `ffprobe` tiap file → 1280×720. Cek frame seperti di Task 4, Langkah 3.
  Kalau satu segmen rusak, ulang sekali; ulangan kedua butuh izin user.

### Task 6: Audio, perakitan, dan ekspor

**File:**
- Buat: `production/audio/music.*`, `production/audio/whoosh.*`
- Buat: `production/edit/captions.ass`, `production/edit/assemble.py`
- Buat: `out/gue-ada-7_16x9_720p.mp4`, `out/gue-ada-7_poster.jpg`

**Interface:**
- Memakai: 4 klip final, `inputs/audio/vo1.*`, `inputs/audio/vo2.*`, dan `inputs/logo.png` (opsional).
- Menghasilkan: video final 30,0 detik dan gambar poster.

- [ ] **Langkah 1: Buat musik dan SFX.**
  - Musik: `sonilo_music` 30 detik, prompt "light upbeat modern background music that gradually speeds up, no vocals".
  - SFX: `seed_audio` untuk satu *whoosh* pendek.

  Cek biaya dan catat di ledger.
- [ ] **Langkah 2: Tulis `captions.ass` sesuai timeline spec.**
  - Subtitle VO 1 di 0–6.
  - "Dulu gue ngerjain semuanya sendirian…" di 6–8 (sekaligus subtitle VO 3).
  - Label produk per dunia di 8–23.
  - "...dan bakal banyak lagi" + baris pengungkapan AI di 23–26.
  - Subtitle VO 2 di 26–28,5.
  - Font tebal, dan tinggi teks minimal ±5% tinggi frame supaya terbaca di HP.
- [ ] **Langkah 3: Tulis `assemble.py`.**
  Perintah: `python assemble.py --final-dir production/final --vo1 … --vo2 … --music … --whoosh … --captions … --out out/gue-ada-7_16x9_720p.mp4`.

  Isinya memanggil ffmpeg untuk:
  1. potong dan sambung segmen ke timeline spec. Di detik 6 (match cut tangan S1→S2), geser dan zoom awal Seg B (±5%, lewat `crop`/`scale`) supaya posisi tangan menimpa frame terakhir Seg A;
  2. buang audio asli model;
  3. taruh vo1 di 0, vo3 di 6, vo4 di 23, dan vo2 di 26 (argumen `--vo3`, `--vo4` ditambahkan);
  4. musik turun volumenya saat VO berbicara;
  5. whoosh di tiap match cut (6, 8, 10,5, 13, 15,5, 18, 20,5, 23);
  6. bakar `captions.ass` ke video;
  7. 28,5–30: blur makin kuat (`gblur`) dari frame terakhir segmen D, lalu "akbaralatas.com" fade in (logo PNG kalau ada) disusul "Pake AI Jadi Mudah";
  8. ekspor H.264 1280×720 + AAC, `-movflags +faststart`.
- [ ] **Langkah 4: Cek teknis.**
  `ffprobe` → durasi 30,0 ± 0,1, 1280×720, video H.264 + audio AAC.
  Ambil frame di 1, 7, 9, 12, 14, 17, 19, 22, 24, 27, 29,8 detik lalu lihat semuanya. Teks harus sesuai Batasan Global dan terbaca saat diperkecil ke lebar 360 px.
- [ ] **Langkah 5: Buat poster.**
  Ambil frame 0 jadi `out/gue-ada-7_poster.jpg`.
- [ ] **Langkah 6: Gerbang akhir.**
  Kirim video + poster ke user, plus ringkasan ledger (total credit terpakai, sisa saldo). Tanyakan apakah mau upscale ke 1080p (cek biaya `bytedance_video_upscale` dulu) dan kapan lanjut ke fase 2 (9:16).
