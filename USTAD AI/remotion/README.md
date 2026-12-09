# Remotion: animasi layar Ustad AI (EP01 shot 4)

Menempelkan mockup chat Ustad AI ke layar HP di video Seedance, mengikuti gerakan HP secara otomatis.

## Alur

1. Taruh video Seedance shot 4 di `public/shot4.mp4` (timpa file uji coba).
2. Lacak posisi layar putih per frame:
   ```
   python scripts/track_screen.py public/shot4.mp4 public/shot4_track.json
   ```
3. Render:
   ```
   npx remotion render Shot4 out/ep01_shot4_final.mp4
   ```
   Pratinjau interaktif: `npx remotion studio`

## Isi animasi (5 dtk, detik 1–6 dari klip 8 dtk)

- 0–1 dtk: layar menampilkan `mockup_typing.png` (Ustad AI sedang mengetik)
- 1 dtk: jawaban lengkap (`mockup_full.png`) muncul
- 0,4–3,6 dtk: seluruh frame di-zoom ±1,9× ke arah HP agar teks terbaca
- Mockup ditempel dengan blend **multiply**, jadi cahaya dan warna layar asli tetap terasa

Mockup berasal dari `../aset/ep01/`. Kalau isi jawaban direvisi, render ulang HTML-nya, salin ulang PNG ke `public/`, lalu render ulang video.
