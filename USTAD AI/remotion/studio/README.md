# Ustad AI Studio (dashboard produksi)

Dashboard lokal untuk memproduksi episode dari satu tempat. Konsep lengkap ada di `../../04-konsep-dashboard-studio.md`.

## Menjalankan

```
cd remotion
npm run dashboard
```

Buka http://localhost:5173. Server API dan media berjalan di port 4100.

## Isi

| Tab | Fungsi |
|---|---|
| **Brief** | Pertanyaan ke Ustad AI, pola integrasi, tokoh, CTA, sinopsis |
| **Shot** | Per shot: prompt gambar (Copy), referensi, upload gambar Flow + pilih ★, checklist QC, prompt gerakan dengan penghitung **2.500 karakter**, upload take Seedance + pilih ★, pengaturan audio take, potongan mulai/selesai |
| **Ending** | Kartu ayat + end card dari form, dengan pratinjau langsung |
| **Rakit & Render** | Timeline otomatis, musik, pratinjau Player, tombol render MP4 1080×1920 |

Jenis shot:
- **Video Seedance**: take dari bot, dipotong sesuai mulai/selesai
- **Gambar + zoom**: gambar terpilih di-zoom pelan, tanpa biaya generate
- **Klip jadi**: klip yang sudah dirender, misalnya shot layar Ustad AI dari komposisi `Shot4`

## Data

- `episode/<id>/episode.json`: sumber data, tersimpan otomatis setiap ada perubahan
- `aset/<id>/<shot>/img_vN.*` dan `takeN.mp4`: file hasil upload
- `aset/<id>/render/<id>_final_<waktu>.mp4`: hasil render

## Kode

- `studio/server.ts`: API, penyajian media, antrean render (`npx remotion render … Episode`)
- `studio/web/`: UI (React + Vite)
- `src/Episode.tsx` + `src/episode-types.ts`: komposisi Remotion yang merakit episode dari `episode.json`. Dipakai untuk pratinjau dan render
