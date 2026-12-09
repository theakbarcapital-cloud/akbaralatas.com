# Referensi 2: "Dokter yang Terdampar & Doa Seorang Ibu"

Sumber: video Reels yang dikirim user 2026-12-02 (720×1280, 30 fps, **±85 detik**, ada audio). Watermark akun refleksi Islami. Analisis berasal dari ±42 frame (1 frame per 2 detik); audio belum ditranskrip.

## Ringkasan cerita (diperkirakan dari visual + caption)

1. Seorang **dokter bedah** di pesawat terlihat gelisah. Badai, petir, pesawat **mendarat darurat** di bandara kecil (caption: "4:02", "CONFIRMED", "SEVERE").
2. Di bandara ia berdebat dengan petugas: ia harus segera ke **operasi**, tapi semua penerbangan dibatalkan. Ia menyewa mobil.
3. Badai makin parah, ia **berteduh** di rumah batu di lembah. Seorang **nenek** menyambutnya ("SHELTER").
4. Di dalam, cucu/anak nenek **sakit** di ranjang ("UNWELL", "SON"). Nenek bercerita ia terus berdoa agar ada **dokter spesialis** yang bisa mengoperasi ("SPECIALIST", "SURGERY").
5. Twist: sang tamu menunjukkan **kartu identitas dokternya**. Dialah spesialis itu ("SUBHANALLAH"). Pesawatnya dibelokkan Allah ke pintu rumah nenek ("GROUNDED", "CAR", "ENTIRE", "DUA", "POWER", "MOUNTAINS").
6. Pagi cerah, anak membaik. **Kartu ayat** ditumpuk di frame terakhir: QS Ghafir 40:60 *"Berdoalah kepada-Ku, niscaya Aku kabulkan"* + satu kalimat refleksi.

## Pola yang bisa diambil

| Aspek | Referensi ini | EP01 kita sekarang | Implikasi |
|---|---|---|---|
| Durasi | ±85 dtk | ±31 dtk | Cerita lebih panjang, ada twist |
| Penceritaan | **Narasi voice-over** + caption **satu kata per layar** (putih tebal, tengah-bawah) | Tanpa dialog, teks kalimat | Perlu tahap **TTS narasi** + caption per kata otomatis |
| Jumlah shot | ±28–35 shot, rata-rata ±2–3 dtk | 6 shot × 4–5 dtk | Generate 8 dtk per shot jadi boros |
| Gerak | Banyak shot hanya **push-in pelan pada gambar** (beberapa frame berurutan = gambar sama, makin zoom). Gerak penuh hanya di momen kunci | Semua shot video Seedance | Ada 2 jenis shot: **gambar + zoom** (gratis) dan **video AI** (berbayar) |
| Konsistensi karakter | 2 tokoh utama + anak, wajah dan kostum konsisten di semua shot, lokasi berulang (kabin, bandara, rumah) | 1 tokoh | Library karakter **dan lokasi** jadi wajib |
| Penutup | Ayat di atas frame terakhir (font serif emas) + 1 kalimat refleksi, **tanpa CTA** | Kartu ayat + end card CTA | Tetap pakai CTA Ustad AI; gaya ayat serif di atas frame bisa ditiru |
| Tempat Ustad AI | Tidak ada (akun refleksi, bukan app) | Shot layar HP | Cerita "doa dikabulkan" cocok dengan pola **Bertanya di titik terendah**: nenek bertanya ke Ustad AI "doa apa supaya anak sembuh?" |

## Dampak ke dashboard (`04-konsep-dashboard-studio.md`)

1. **Tab baru "Narasi"**, di antara Naskah dan Gambar: naskah narasi → **TTS** (ElevenLabs sudah terhubung sebagai konektor) → transkrip dengan **timestamp per kata** → caption per kata dibuat otomatis, dan durasi tiap shot mengikuti narasi.
   - **Kenapa tidak memakai audio bawaan Seedance 2.5 untuk narasi?** Seedance 2.5 memang menghasilkan suara, dialog, dan lip-sync sendiri. Tapi lewat bot Telegram tidak bisa memberi referensi suara, jadi suara narator akan berbeda di tiap klip 8 dtk. Narasi juga tidak bisa menyambung melewati potongan shot, dan shot `diam + zoom` tidak punya audio sama sekali. Maka: **narasi pakai TTS satu track**, audio Seedance hanya dipakai untuk **suara suasana** (hujan, bandara, api) dan **dialog tokoh yang terlihat bicara di layar**. Di tab Rakit, tiap take punya pilihan audio: pakai, kecilkan, atau mute.
2. **Tipe shot** di kartu shot: `diam + zoom` (dirakit di Filmcraft/Remotion, tanpa biaya generate) atau `video Seedance`. Untuk video 85 dtk dengan ±30 shot, misalnya hanya 8–10 momen kunci yang dibuat video, bisa menghemat ±70% biaya generate.
3. **Library lokasi**, di samping library karakter (kabin pesawat, bandara, rumah nenek), supaya latar konsisten antar-shot.
4. **Template penutup "ayat di atas frame terakhir"** sebagai alternatif kartu ayat hitam.
