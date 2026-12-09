# Uji Audio Seedance 2.5 (via bot Telegram)

Tujuan: memutuskan apakah suara bawaan Seedance cukup untuk **dialog**, **narasi**, dan **suara suasana**, atau narasi tetap perlu TTS terpisah.

**Gambar untuk semua tes:** `aset/ep01/ep01_shot5_img.jpg` (Raka di gerobak "Kopi Raka", wajah menghadap kamera, pembeli di kiri depan).
Memakai satu gambar yang sama untuk semua tes membuat yang berbeda hanya audionya.

**Total:** 4 generate × 8 dtk = 32 dtk.

**Format prompt (versi panjang, mendekati batas 2.500 karakter):** setiap prompt dibagi per bagian: `SCENE` (adegan), `TIMELINE` per detik, `VOICE` (suara), `SOUND` (suasana), `CAMERA`, `CONSISTENCY` (penjaga wajah), dan `AVOID` (yang dihindari). Panjang tiap prompt tertulis di judulnya. Salin isi blok kode apa adanya.

---

## Tes A: Dialog bahasa Indonesia di layar (lip-sync) · 2.451 karakter
Yang diuji: apakah bahasa Indonesia terdengar natural dan gerak bibirnya pas.

```
Vertical 9:16, 3D animated family-film style, warm golden sunrise light, matching the input image exactly.
SCENE: Raka, a young Indonesian coffee seller in a black peci, olive-green t-shirt and beige apron with a coffee-bean logo, stands behind his wooden push-cart with the sign "Kopi Raka" on a quiet Jakarta street at sunrise. A male customer in a dark jacket stands in the left foreground, seen from behind, partly out of frame.
TIMELINE:
0-3 s: Raka pours hot water from the silver kettle into the coffee dripper in a slow steady circle, steam rising. He glances at the customer with a warm smile and says in Indonesian: "Kopinya sebentar lagi ya, Bang."
3-6 s: He sets the kettle down on the cart with a light metal clink, lifts his eyes to the customer, his smile growing, and says happily with a small proud laugh: "Ini pembeli pertama saya hari ini, bismillah."
6-8 s: He slides the glass of black coffee forward across the cart with both hands and nods politely, still smiling. The customer's hand reaches in from the left and takes the glass.
VOICE: Raka speaks natural, fluent Indonesian with a casual Jakarta accent: the voice of a friendly young man in his late twenties, warm, mid-pitched, clear and unhurried. Every word is pronounced fully and correctly, exactly as written in the quotes, no extra words, no other language. His lips are precisely synchronised with every syllable. The customer stays silent.
SOUND: quiet early-morning street ambience: a motorbike passing far away, birds chirping, a distant street vendor calling, the soft trickle of pouring water, the clink of the kettle and the glass. The dialogue is clearly in front of the ambience. No background music, no narration, no singing.
CAMERA: static medium shot at eye level as in the input image, with only a very subtle slow push-in. Raka stays centred; his whole head, peci and the "Kopi Raka" sign stay inside the frame the entire time.
CONSISTENCY: keep Raka's face exactly the same as the input image in every frame: small mole under his left eye, thin moustache, short chin beard, black peci, olive-green t-shirt and apron. He never turns his head away from the camera more than slightly. The sign keeps the same readable text "Kopi Raka". Hands have five fingers and hold the kettle naturally.
AVOID: morphing, face changes, flickering, extra people appearing, on-screen text or subtitles, watermarks, sudden camera moves, exaggerated cartoon mouth movements.
```

## Tes B1 & B2: Narasi voice-over (narator tidak terlihat) · 2.449 karakter
Yang diuji: apakah Seedance bisa membuat narator, dan apakah **suaranya sama** jika digenerate dua kali.
Kirim prompt yang **persis sama dua kali** (B1, lalu B2).

```
Vertical 9:16, 3D animated family-film style, warm golden sunrise light, matching the input image exactly.
SCENE: Raka, a young Indonesian coffee seller in a black peci, olive-green t-shirt and beige apron with a coffee-bean logo, stands behind his wooden push-cart with the sign "Kopi Raka" on a quiet Jakarta street at sunrise. A male customer in a dark jacket stands in the left foreground, seen from behind, partly out of frame.
NARRATION: an off-screen narrator who is NOT visible tells the story in Indonesian. Raka does NOT speak at all; his mouth stays gently closed in a soft smile for the whole clip.
TIMELINE:
0-3 s: Raka quietly pours hot water from the silver kettle into the coffee dripper in a slow circle, steam rising. Narrator: "Dia memilih mulai dari yang kecil."
3-6 s: He sets the kettle down and looks at the glass with calm pride. Narrator, slower: "Tanpa riba. Tanpa utang."
6-8 s: He hands the glass of black coffee to the customer with both hands and nods gratefully. The customer's hand reaches in from the left and takes it. Silence from the narrator, only ambience.
VOICE: the narrator is a mature Indonesian man in his forties with a deep, warm, gentle and calm voice, like a documentary storyteller or a soft-spoken religious teacher. He speaks slowly with short pauses between sentences, fluent standard Indonesian, every word pronounced fully and correctly exactly as written in the quotes, no extra words, no other language. The voice sounds close and intimate, like a voice-over recorded in a studio, not coming from anyone in the scene.
SOUND: soft early-morning street ambience under the narration: distant traffic, birds chirping, the trickle of pouring water, a light clink of the glass. The narration is clearly in front. No background music, no singing, no dialogue from the characters.
CAMERA: static medium shot at eye level as in the input image, with only a very subtle slow push-in. Raka stays centred; his whole head, peci and the "Kopi Raka" sign stay inside the frame.
CONSISTENCY: keep Raka's face exactly the same as the input image in every frame: small mole under his left eye, thin moustache, short chin beard, black peci, olive-green t-shirt and apron. He never turns his head away from the camera more than slightly. Hands have five fingers.
AVOID: Raka moving his lips or talking, morphing, face changes, flickering, extra people, on-screen text or subtitles, watermarks, sudden camera moves.
```

## Tes C: Hanya suara suasana (tanpa bicara) · 2.344 karakter
Yang diuji: kualitas efek suara, dan apakah Seedance tetap diam jika tidak diminta bicara.

```
Vertical 9:16, 3D animated family-film style, warm golden sunrise light, matching the input image exactly.
SCENE: Raka, a young Indonesian coffee seller in a black peci, olive-green t-shirt and beige apron with a coffee-bean logo, stands behind his wooden push-cart with the sign "Kopi Raka" on a quiet Jakarta street at sunrise. A male customer in a dark jacket stands in the left foreground, seen from behind, partly out of frame.
AUDIO RULE: absolutely no speech, no dialogue, no narration, no humming, no music. Nobody talks. Only realistic diegetic sound from the scene.
TIMELINE:
0-3 s: Raka carefully pours hot water from the silver kettle into the coffee dripper in a slow circle, steam rising. Sound: a clear, soft trickle of hot water and a faint bubbling as the coffee drips into the glass.
3-6 s: He sets the kettle down on the wooden cart. Sound: a light metal clink of the kettle on wood, then a motorbike passing slowly in the distance from right to left.
6-8 s: He slides the glass of black coffee forward toward the customer and smiles silently. Sound: the soft scrape of glass on wood and a gentle clink as the customer's hand reaches in from the left and takes it.
SOUND BED: a quiet Jakarta street at sunrise throughout: birds chirping in the tree above, a light breeze moving the leaves, faint traffic far away, a rooster very far in the distance, the faint sizzle of a street-food cart frying somewhere down the road. Natural, realistic, well balanced, slightly warm, no reverb, nothing louder than the pouring water.
CAMERA: static medium shot at eye level as in the input image, with only a very subtle slow push-in. Raka stays centred; his whole head, peci and the "Kopi Raka" sign stay inside the frame the entire time.
CONSISTENCY: keep Raka's face exactly the same as the input image in every frame: small mole under his left eye, thin moustache, short chin beard, black peci, olive-green t-shirt and apron. His mouth stays closed in a calm, content smile. He never turns his head away from the camera more than slightly. Hands have five fingers and hold the kettle naturally. The sign keeps the readable text "Kopi Raka".
AVOID: any voice or music, tinny, robotic or distorted audio, clipping, morphing, face changes, flickering, extra people appearing, on-screen text or subtitles, watermarks, sudden camera moves.
```

---

## Lembar penilaian (isi setelah hasil keluar)

Simpan hasilnya sebagai `aset/uji-audio/A.mp4`, `B1.mp4`, `B2.mp4`, `C.mp4`.

| Kriteria | A | B1 | B2 | C |
|---|---|---|---|---|
| Kalimat bahasa Indonesia **benar dan lengkap** (tidak ada kata hilang atau ngawur) | ✅ 100% sama dengan naskah (Whisper) | | | — |
| Logat terdengar natural, bukan logat asing | ✅ aman, didengar user | | | — |
| Lip-sync pas (A) / mulut Raka tetap tertutup (B, C) | ✅ mulut bergerak tepat di 2 blok bicara | | | |
| Suara narator B1 = B2 (warna suara sama)? | — | | | — |
| Ada musik yang tidak diminta? | ✅ tidak ada | | | |
| Efek suara realistis dan pas dengan gerakan | ✅ suara tuang air naik nadanya saat gelas terisi; denting di detik 6,9 | | | |
| Wajah tetap konsisten | ✅ tahi lalat, peci, celemek tetap | | | |

### Catatan hasil Tes A (2026-12-02, `seedance25_c27d75728f2f.mp4` → `aset/uji-audio/A.mp4`)

- File: 480×854, 30 fps, 8,03 dtk, audio AAC stereo 44,1 kHz, tidak clipping.
- **Struktur audio mengikuti TIMELINE di prompt dengan rapi** (dibaca dari spektrogram):
  - 0,34–1,64 dtk: bicara (kalimat 1)
  - 1,9–3,5 dtk: suara air dituang
  - 3,9–6,5 dtk: bicara (kalimat 2)
  - 6,9 dtk: denting gelas, lalu suasana tenang sampai akhir
- **Visual:** pembeli mengambil gelas di akhir sesuai prompt. Kekurangannya: push-in **jauh lebih besar** dari "very subtle", dan papan "Kopi Raka" terpotong di bawah pada 2 detik terakhir. Untuk produksi, tulis kamera sebagai *"locked-off static camera, no zoom"* lalu tambahkan zoom sendiri saat merakit.
- **Transkrip Whisper (model `small`, lokal):**
  - `0,00–1,52` "Kopinya sebentar lagi ya, bang."
  - `3,56–6,36` "Ini pembeli pertama saya hari ini, bismillah."
  - Kedua kalimat **persis sama dengan naskah**, tanpa kata hilang atau tambahan. Keyakinan per kata 0,83–1,00, kecuali "bang" 0,52 (kata pendek di ujung kalimat).
  - Whisper juga memberi **timestamp per kata**. Inilah bahan caption per kata otomatis untuk dashboard.
- **Logat:** aman (didengar user, 2026-12-02).
- **Kesimpulan Tes A:** ✅ dialog tokoh di layar bisa langsung memakai audio Seedance.

## Cara membaca hasil

- **A bagus** → dialog tokoh di layar bisa langsung memakai audio Seedance.
- **B1 ≠ B2** (suara berbeda) → narasi **wajib TTS** terpisah. Ini hasil yang paling mungkin, karena bot tidak bisa diberi referensi suara.
- **B1 = B2 dan bagus** → narasi pendek per shot bisa dari Seedance, tapi tetap terbatas untuk kalimat yang tidak melewati potongan shot.
- **C bagus** → suara suasana diambil dari Seedance dan tidak perlu library SFX untuk banyak shot.
- Catat juga **biaya per generate** dan apakah bot punya pengaturan audio.
