# Ledger produksi — plan: docs/superpowers/plans/2026-11-27-opening-video-gue-ada-7.md

Saldo awal eksekusi (2026-11-27): 611.94 credit. Pemakaian sebelum eksekusi (storyboard + character sheet) tidak dihitung ke batas 500.

## Rulings
- Ruling: Soul ID diganti character sheet 4 panel (output/character-sheet/*) sebagai --image — user hanya punya 2 foto (Soul ID butuh ≥5) dan sudah menyetujui character sheet — kalau salah: wajah kurang konsisten antar dunia, diatasi dengan latih Soul ID kalau user menyediakan ≥5 foto.
- Ruling: foto kunci memakai gpt_image_2_6 (1k, high) dengan referensi character sheet, bukan text2image_soul_v2 — tidak ada Soul ID — kalau salah: kemiripan wajah lebih rendah, cek di gerbang foto kunci.
- Ruling: pakaian dasar Akbar = polo marun polos + jeans gelap (sesuai character sheet), bukan overshirt dari storyboard — karakter asli user — kalau salah: ganti prompt pakaian saja.
- Ruling: Task 1 langkah 1 (audio) ditunda; Task 3 + tes noir dikerjakan dulu — audio VO belum diserahkan — kalau salah: tidak ada, lip sync dites begitu audio masuk.

## Credit
| waktu | task | model | job_id | credit | total_terpakai |
|---|---|---|---|---|---|
| 15:58 | T3 | gpt_image_2_6 kf_s1 | 03cbe38d-1e23-47a1-92c7-60dcd43edada | 1.25 | |
| 15:58 | T3 | gpt_image_2_6 kf_s2 | 2fad25c1-73d1-403c-9cd3-9a5460ac1d8c | 1.25 | |
| 15:58 | T3 | gpt_image_2_6 kf_w3 | 566111f3-ea2f-444c-850b-46b1d32481d6 | 1.25 | |
| 15:58 | T3 | gpt_image_2_6 kf_w4 | d913d50e-1328-4d8b-9460-d1106a19b65f | 1.25 | |
| 15:58 | T3 | gpt_image_2_6 kf_w5 | a43567dd-d7b8-4c4d-8141-7ff4c4747c2e | 1.25 | |
| 15:58 | T3 | gpt_image_2_6 kf_w6 | b1efc90d-64dd-4335-b021-373007a07e54 | 1.25 | |
| 15:58 | T3 | gpt_image_2_6 kf_s9 | 15b99622-c6df-4389-bf45-b0b26ec3939c | 1.25 | |
| 15:58 | T3 | gpt_image_2_6 kf_s10 | 61ecac9e-ccae-403d-b704-91d973f8e8ac | 1.25 | |
| 15:59 | T3 | gpt_image_2_6 kf_w1 | fbf03d4e-924a-4dfc-b0be-7d633cbba88d | 1.25 | |
| 15:59 | T3 | gpt_image_2_6 kf_w2 | d06528f3-a438-40d2-af5f-377a8162c277 | 1.25 | |
- Ruling: generate paralel maksimal 8 job (batas concurrent plan plus) — 2 job ditolak tanpa biaya — kalau salah: tidak ada.
| 16:02 | T2 | seedance_2_5 draft test_noir | 9185538d-9942-4329-9280-ff3e2c0f0ba2 | 12 | |

Subtotal setelah T3 + tes noir: 24.5 credit (batas 500). Tes noir: lolos moderasi, hitam-putih, 1 orang, wajah konsisten, tanpa teks.
| 16:09 | T3 | gpt_image_2_6 kf_s2 v2 (match cut tangan) | e38ca1a4-7fa0-4c8d-822b-df0fde982c02 | 1.25 | |
- Ruling: posisi tangan S1/S2 di foto kunci selisih ±5% lebar frame; penyelarasan akhir dilakukan saat perakitan (geser/zoom awal Seg B), bukan generate ulang — frame terakhir video Seg A tetap akan berbeda dari foto kunci — kalau salah: match cut terasa melompat; perbaiki di editing tanpa credit.
- Ruling: Seg B digenerate 11 dtk (bukan 10) dan Seg C 12 dtk (bukan 11) supaya tiap beat punya rentang detik bulat ≥ 2,5 dtk; kelebihannya dipotong saat perakitan — Seedance hanya membaca detik bulat — kalau salah: +6 credit draft.
| 16:13 | T4 | seedance_2_5 draft segB 11s | 40d23661-af22-4379-8de8-3b130f0e171c | 33 | |
| 16:13 | T4 | seedance_2_5 draft segC 12s | b01ae5b2-a0e0-4452-9996-cc8687b49ae7 | 36 | |

Subtotal setelah draft Seg B + C: 94.75 credit (batas 500). Cek frame: jumlah orang benar, wajah konsisten, dunia sesuai urutan. Catatan: beberapa transisi keluar sebagai dissolve (bukan potong tajam) — dirapikan saat perakitan dengan memotong di frame yang pas. Tombol bertulisan LAUNCH (teks diegetik) diterima.
- Ruling: teks LAUNCH di tombol W3 diterima — bagian dari properti dunia, bukan subtitle — kalau salah: ulang Seg B (±33 credit draft).
- Feedback user: jangan generate apa pun sebelum user bilang OK. Transisi roket→kartun belum nyambung. Karakter terlihat belum realistis/cartoonish. Semua perbaikan menunggu OK.
| 16:20 | realism test | gpt_image_2_6 s1 | b1b4f22c-e4c2-474d-b67f-8e77440a904d | | |
| 16:20 | realism test | nano_banana_pro s1 | 9486d7c6-956d-44dd-b5d1-51ca0b27a0ce | | |
Tes realisme S1: GPT Image 2.6 (1.25) + Nano Banana Pro (2) = 3.25 credit. Subtotal produksi: 98 credit.
- Hasil: GPT 2.6 dengan foto asli sebagai acuan paling mirip wajah asli + tekstur kulit membaik; Nano Banana Pro paling 'foto' tapi wajah bergeser (lebih panjang, rambut lurus) dan logo H di polo muncul lagi.
- Ruling: s1 diganti realism/s1_gpt.png (dipilih user); foto kunci lama disimpan di keyframes/v1_old — kalau salah: kembalikan dari v1_old.
| 16:30 | T4 | seedance_2_5 draft segB_sb (storyboard+foto asli) 11s | 38de0932-ea5c-4043-9fac-fc1749c2b385 | 33 | ±131 |
- Hasil tes segB_sb: GAGAL. Gaya sketsa pensil storyboard terbawa ke seluruh video (jadi animasi ilustrasi), wajah meniru sketsa, ada artefak kertas oranye. Instruksi 'jangan tiru gaya' tidak dipatuhi. Pelajaran: jangan pakai panel storyboard sketsa sebagai referensi Seedance. Subtotal: ±131 credit.
| 16:34 | T3 v2 | gpt_image_2_6 kf_s2 (realistis) | e5185b02-7002-4d96-8464-30230f4ac813 | 1.25 | |
| 16:34 | T3 v2 | gpt_image_2_6 kf_w1 (realistis) | 58750e30-a979-4904-a253-4e23eb796897 | 1.25 | |
| 16:34 | T3 v2 | gpt_image_2_6 kf_w2 (realistis) | 4754649d-ebbb-44e6-bb53-97077bd60213 | 1.25 | |
| 16:34 | T3 v2 | gpt_image_2_6 kf_w3 (realistis) | 92f547fc-d76b-4ae0-98ea-b99832420536 | 1.25 | |
| 16:34 | T3 v2 | gpt_image_2_6 kf_w5 (realistis) | fa56b295-795e-4ed3-a60e-d2c45e4c7d01 | 1.25 | |
| 16:34 | T3 v2 | gpt_image_2_6 kf_w6 (realistis) | f5dac84e-c699-4406-b00f-49c7a24eef9f | 1.25 | |
| 16:34 | T3 v2 | gpt_image_2_6 kf_s9 (realistis) | 5335f410-c9b5-4958-96a4-8eee768f9919 | 1.25 | |
| 16:34 | T3 v2 | gpt_image_2_6 kf_s10 (realistis) | 23bd42c7-6f1d-4609-bdba-ae7cbe16de4a | 1.25 | |
| 16:34 | T3 v2 | gpt_image_2_6 kf_w4 (realistis) | df4fbc63-44fb-49dc-a899-09305ecaff62 | 1.25 | |
Subtotal setelah foto kunci v2 realistis: ±142.25 credit (batas 500). Cek: wajah realistis & konsisten, 1 orang per dunia, teks hanya ADS/BARU.
| 16:47 | T4 v2 | seedance_2_5 draft segC 12s | 48dbe075-5f04-45a1-907f-1b2f9e7fb51d | 36 | |
| 16:47 | T4 v2 | seedance_2_5 draft segB 11s | dc7c8296-ef43-4cca-b201-400a66ccdbf6 | 33 | |
Subtotal setelah draft v2 Seg B + C: ±211.25 credit (batas 500). Cek: realistis, wajah konsisten, transisi roket→kartun ada. Catatan: layar HP di Seg B ~2.0–2.6 dtk berisi teks UI acak (dipotong saat editing); roket di akhir Seg B masih di layar kanan, bukan tengah atas (diselaraskan dengan crop/zoom saat editing).
