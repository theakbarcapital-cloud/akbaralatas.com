# Catatan Prompting Seedance 2.5 — untuk video "Gue Ada 7"

Dikumpulkan 2026-11-27. Sumbernya: skill `higgsfield-generate` yang terpasang di project ini, skema model di Higgsfield CLI, dan empat panduan di web (lihat bagian Sumber). Belum ada panduan resmi dari ByteDance yang bisa diverifikasi, dan panduan-panduan pihak ketiga ini kadang saling bertentangan. Bagian yang bertentangan ditandai ⚠️.

## 1. Fakta model di Higgsfield (dicek langsung dari CLI)

- **ID model:** `seedance_2_5`. Ini default resmi skill Higgsfield untuk video sinematik dan multi-shot.
- **Mode:**
  - `t2v`: hanya teks, tanpa media.
  - `omni_reference`: pakai referensi. Foto, start/end frame, dan audio masuk lewat mode ini.
  - `video_edit`: tepat 1 video referensi.
  - `video_extension`: memperpanjang video, `--extension_mode forward|backward`.
- **Referensi:** maksimal 50 item total, termasuk maksimal 30 gambar (start/end image ikut dihitung). Flag-nya `--image-references`/`--image`, `--video-references`/`--video`, `--audio-references`/`--audio`, `--start-image`, dan `--end-image`.
- **Durasi:** 4–30 detik dalam satu generate.
- **Resolusi:** 480p, 720p (default), 1080p. Skema juga mencantumkan 4k, tapi skill bilang 2.5 maksimal 1080p.
- **Audio:** `generate_audio` default **true**.
- **Draft:** `--draft true` untuk pratinjau murah. Hasilnya bisa dilanjutkan dengan `--draft_job_id`.
- **Harga** (dari `higgsfield generate cost`):

| Setting | 5 detik | per detik |
|---|---|---|
| draft / 480p | 15 credit | 3 |
| 720p | 35 credit | 7 |
| 1080p | 80 credit | 16 |

  Satu video 30 detik penuh di 1080p = **±480 credit sekali jalan**.

## 2. Struktur prompt

Rumus yang paling sering dipakai: **Subjek → Aksi → Kamera → Cahaya/Gaya → Audio → Batasan**.

- ⚠️ Higgsfield memakai blok berlabel (GLOBAL STYLE, SCENE, CHARACTERS, LOCATION, shot per shot, CAMERA, LIGHTING, AUDIO paling akhir). RunDiffusion menyarankan prosa biasa tanpa label. **Pilihan kita:** ikuti format Higgsfield, karena kita memakainya di Higgsfield.
- Panjang prompt boleh panjang. Sampel prompt yang berhasil rata-rata ±470 kata.
- **Satu aksi utama dan satu gerakan kamera per shot.** Kira-kira 3 beat kuat per generate.
- Pakai bahasa yang biasa saja. Kata sifat ekstrem membuat model berlebihan, misalnya tiba-tiba muncul mata menyala.

## 3. Timestamp dan multi-shot

- Seedance 2.5 **membaca timestamp**, sedangkan 2.0 tidak.
- Pakai detik bulat dan rentang yang bersambung tanpa celah: `0-4s`, `4-8s`, dan seterusnya.
- Tulis transisi di akhir tiap beat: `Hard cut.`, `match cut`, `whip pan`.
- ⚠️ Higgsfield masih memakai label "Shot 1 / Shot 2". Seadanse menyebut label itu sintaks 2.0. **Pilihan kita:** gabungkan keduanya, misalnya `0-4s — Shot 1: ...`.

## 4. Referensi dan konsistensi karakter

- **Ikat setiap file dengan satu peran**, misalnya `Image 1 is Akbar, the presenter.` Model tidak bisa diandalkan menebak peran dari kalimat seperti "images 1–4 respectively".
- Pakai sedikit referensi yang dipilih dengan sengaja. Referensi yang terlalu banyak dan campur aduk malah merusak hasil.
- Jangan tulis nama di dalam gambar referensi.
- Referensi yang tidak diberi label bisa membuat orang terduplikasi. Untuk kita ini justru sengaja, jadi harus dikendalikan (lihat bagian 6).
- Kalau file referensi diunggah ulang di urutan berbeda, `@image1` diam-diam menunjuk ke file yang salah. Pertahankan urutan file.

## 5. Lip sync dengan audio ElevenLabs

- Mode `omni_reference` + `--audio <file VO>`.
- **Tulis transkripnya kata per kata di prompt** dalam tanda kutip, lengkap dengan pembicara dan waktunya. Ini dilaporkan membuat sinkronisasi lebih rapat.
- Contoh: `0-6s: Akbar says, "Halo! Selamat datang di akbaralatas.com...", lips matching Audio 1 exactly.`
- ⚠️ **Bahasa Indonesia tidak disebut** di daftar bahasa yang didukung (biasanya EN, ZH, JA, KO, ES, FR, DE, PT). **Wajib tes dulu dengan draft** sebelum generate final.
- Audio hasil generate tetap kita ganti dengan file ElevenLabs saat perakitan.

## 6. Clone: banyak Akbar dalam satu frame

- Ini **bagian terlemah model**: interaksi banyak orang. Tidak ada panduan khusus untuk clone.
- Pakai **pengunci jumlah**: `exactly three men, all the same person as Image 1, never four.`
- Tutup celah duplikat liar: `no mirror, glass, or reflection showing an extra copy.`
- Bedakan clone lewat **properti dan pakaian**, misalnya `the clone wearing a headset`, bukan lewat wajah.
- **Naikkan jumlah clone sedikit demi sedikit.** Tes 2 Akbar dulu, lalu 4, baru 7. Untuk shot 7 Akbar, cadangannya adalah menyusun komposisi di foto kunci (Soul 2.0 / edit gambar) lalu dipakai sebagai `--start-image`.

## 7. Teks, subtitle, dan musik

- Model **otomatis menambahkan subtitle**. Selalu tulis `No subtitles, no captions, no on-screen text.`
- Tulis `No music.` karena musik dan semua teks (subtitle, label produk, kartu akhir) ditambahkan saat perakitan dengan ffmpeg.
- Sisakan ruang kosong di frame tempat label produk nanti ditaruh.

## 8. Larangan dan risiko

- ⚠️ Seadanse menyebut daftar larangan umum seperti "no blur, no artifacts" diabaikan. Higgsfield tetap memakai daftar larangan sebagai pagar. **Pilihan kita:** larangan hanya untuk hal spesifik (subtitle, musik, jumlah orang, pantulan), bukan daftar kualitas umum.
- Video dengan wajah orang nyata **bisa diblokir moderasi**. Tes satu draft wajah Akbar dulu.

## 9. Start/end frame, extension, draft

- `--start-image` + `--end-image` (mode `omni_reference`): jelaskan "jembatan" antara kedua frame. Cocok untuk efek clone keluar dari tubuh Akbar: frame awal 1 Akbar, frame akhir 2 Akbar.
- `video_extension forward`: memperpanjang hasil yang sudah bagus tanpa mengulang dari awal.
- Alur tes: **draft/480p** dulu → kalau sudah pas, render ulang di 720p/1080p.

## 10. Template prompt untuk proyek ini

**S1: Sambutan (lip sync)**
```
Image 1 is Akbar, the presenter. Audio 1 is Akbar's voice.
GLOBAL STYLE: realistic cinematic, warm Indonesian creator studio, tungsten practical lights, wooden desk, shelves and plants. Not futuristic.
0-6s — Shot 1: Medium shot, locked-off tripod at chest height. Akbar sits relaxed at his desk, looks into the lens and says warmly, "Halo! Selamat datang di akbaralatas.com. Di sini gue bagi cara pake AI buat usaha dan konten lo." Lips match Audio 1 exactly. Small natural hand gesture on "akbaralatas.com".
LIGHTING: soft key from window left, warm practicals behind.
AUDIO: Akbar's voice only. No music.
No subtitles, no captions, no on-screen text. Exactly one person in frame.
```

**Montase dunia W1–W3 (satu generate berpenanda waktu, ±7,5 detik)**
```
Image 1 is Akbar. Image 2 is the start frame of World 1. Every world shows exactly one man, the same person as Image 1.
0-2s — World 1, sleeping city at 3 a.m.: wide night shot of dark apartment blocks, only one window lit. Inside, Akbar in a headset types replies on a laptop while glowing chat bubbles float out of the window like lanterns. Slow push-in toward the lit window. Match cut on the window.
2-5s — World 2, black-and-white film noir: the window becomes a rain-streaked office window with venetian-blind shadows. Akbar in a trench coat and fedora leans over a desk and holds a magnifying glass over a printed one-star review. Push-in into the lens. Match cut on the lens.
5-7s — World 3, retro rocket mission control: the lens becomes a round console screen. Akbar in a headset slams a big orange LAUNCH button; on the big screen a rocket marked ADS lifts off and a chart arrow climbs. Tilt up following the rocket.
No music. No subtitles, no captions, no on-screen text except the word ADS on the rocket. Exactly one person per shot. No mirror or reflection showing an extra copy.
```

**S10: Ajakan lalu masuk pintu (lip sync)**
```
Image 1 is Akbar. Audio 1 is Akbar's voice. Start frame: Akbar standing beside a large open glowing door at the end of a long hallway full of doors.
0-3s — Shot 1: Medium shot, locked-off. Akbar holds the door open with one hand, smiles into the lens, beckons the viewer with the other hand and says, "Yuk, masuk! Pilih dunia lo." Lips match Audio 1 exactly. Then he turns and steps through the door into the bright light, which fills the frame.
In the background, a few men who are the same person as Image 1 wave cheerfully.
No music. No subtitles, no captions, no on-screen text.
```
(Blur dan fade in "akbaralatas.com" dibuat saat perakitan, bukan oleh model.)

## Sumber

- [Higgsfield: Seedance 2.5 Complete Prompting Guide](https://higgsfield.ai/blog/seedance-2-5-prompting-guide)
- [RunDiffusion: Seedance 2.5 Prompt Guide](https://www.rundiffusion.com/seedance-2-5-prompt-guide)
- [Seadanse: Seedance 2.5 Prompt Guide](https://seadanse.com/blog/seedance-2-5-prompt-guide)
- [Krea: Seedance 2.5 Prompt Guide](https://www.krea.ai/blog/seedance-2-5-prompt-guide)
- [OpenArt: Seedance 2.0 Handbook](https://openart.ai/blog/seedance-2-0-handbook/) (tips transkrip untuk lip sync)
- [Mage: How to Prompt Seedance](https://www.mage.space/models/seedance/prompting-guide)
- Skill lokal: `.agents/skills/higgsfield-generate/SKILL.md` dan `references/model-catalog.md`, `references/media-inputs.md`
