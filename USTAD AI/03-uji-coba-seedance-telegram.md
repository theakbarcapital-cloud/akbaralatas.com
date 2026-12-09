# Kit Uji Coba: Image-to-Video Seedance 2.5 (via Bot Telegram)

Tujuan: boss bisa langsung mencoba satu episode pendek (format #2, ±30 dtk) dengan alur:
**gambar dibuat dulu → dikirim ke bot Telegram Seedance 2.5 bersama prompt gerakan → hasil klip digabung saat editing.**

## Alur kerja

```
1. Buat "kartu karakter" (1×)        → Google Flow (generator gambar)
2. Buat gambar tiap shot              → Google Flow, pakai kartu karakter sebagai referensi
3. Gambar + prompt gerakan            → Bot Telegram Seedance 2.5  (klip 8 dtk per shot, dipotong saat editing)
4. Gabung klip + teks + musik + CTA   → CapCut / editor lain
```

Kenapa gambar dibuat terpisah dulu: di image-to-video, **gambar = frame pertama**. Wajah, baju, warna, dan gaya 3D semuanya ditentukan oleh gambar. Seedance hanya menggerakkan. Kalau gambarnya konsisten, videonya juga konsisten.

Bonus: hasil yang sama bisa dibandingkan dengan **Veo di Google Flow** (gambar yang sama, prompt yang sama), sehingga perbandingan kualitas dan biayanya adil.

## Tips prompt gerakan Seedance

- Tulis dalam **bahasa Inggris** (umumnya lebih akurat).
- Fokus pada **gerakan dan kamera**, jangan mendeskripsikan ulang isi gambar panjang lebar.
- Satu shot = **satu aksi utama**. Terlalu banyak aksi dalam 5 dtk biasanya berantakan.
- Sebutkan gerakan kamera secara eksplisit: *slow push-in, static shot, slow pan left, handheld*.
- Tambahkan penutup untuk menjaga kestabilan: *"consistent character, no morphing, smooth motion"*.
- Kalau bot punya opsi **audio**, matikan, karena musik ditambahkan saat editing.
- **Jangan minta AI menulis teks atau UI di layar HP.** Hasilnya pasti berantakan. Buat layar HP **kosong/menyala polos**, lalu **tempel screenshot asli Ustad AI** saat editing.

## Langkah 1: kartu karakter (sekali saja)

Prompt gambar (Flow):

```
Character reference sheet, 3D animated family-film style, soft cinematic lighting.
A young Indonesian Muslim man, 24 years old, slim, short neat black hair, light beard stubble,
warm brown skin, kind tired eyes. Wearing a plain white collared shirt with a dark navy cardigan
and black trousers. Front view, three-quarter view, side view, and close-up face, neutral grey
background. Consistent proportions.
```

Simpan hasil terbaik. Gambar ini dipakai sebagai **referensi** di setiap shot berikutnya.

## Langkah 2 & 3: episode uji "47 Penolakan"

Cerita: pemuda sudah 47 kali ditolak kerja, bertanya ke Ustad AI "Apakah Allah tidak mendengar doaku?", mendapat jawaban berdalil, tetap ikhtiar, lalu diterima kerja.

### Shot 1: Masalah (5 dtk)
**Teks editing:** "47 lamaran. 47 penolakan."

Prompt gambar:
```
[use character reference] 3D animated family-film style. The young man sits alone on the wet
stone steps outside a modern office building in Jakarta, rainy grey afternoon, holding a soggy
brown job application folder, shoulders slumped, looking down. Cool blue-grey colour palette,
cinematic, vertical 9:16.
```
Prompt gerakan (Seedance):
```
Rain falls steadily. The man slowly lowers his head and lets out a heavy sigh, his grip on the
folder loosens. Slow camera push-in toward him. Consistent character, no morphing, smooth motion.
```

### Shot 2: Titik terendah dan bertanya (5 dtk)
**Teks editing:** "Malam itu, dia bertanya..."

Prompt gambar:
```
[use character reference] 3D animated family-film style. Night, a small simple rented room
(kos-kosan), the young man sits on a thin mattress against the wall, face lit only by the blue glow
of his smartphone, eyes glistening with held-back tears. Dark room, single phone light source,
vertical 9:16.
```
Prompt gerakan:
```
The man slowly starts typing on his phone with his thumb, pauses, blinks back tears, then
continues typing. Static camera, very subtle slow zoom in. Consistent character, no morphing.
```

### Shot 3: "Shot Ustad AI", layar HP (4–5 dtk)
**Dibuat saat editing, bukan dengan AI.** Rekam layar app Ustad AI asli: ketik *"Apakah Allah tidak mendengar doaku? Sudah 47 kali ditolak kerja"*, lalu tampilkan jawaban yang muncul (potong ke bagian dalil + sumber kitab).

Opsional, agar terasa sinematik: buat gambar tangan memegang HP dengan **layar hijau polos** dan gerakkan dengan Seedance (*"thumb scrolls slowly, phone held steady"*), lalu tempel rekaman layar di atasnya.

### Shot 4: Reaksi (5 dtk)
**Teks editing:** (tanpa teks, atau potongan jawaban)

Prompt gambar:
```
[use character reference] 3D animated family-film style. Close-up of the young man's face at
night lit by phone glow, a single tear on his cheek, expression shifting from sadness to calm
realisation. Vertical 9:16.
```
Prompt gerakan:
```
A tear rolls down his cheek, then his expression softens and he gives a small, relieved smile
and slowly exhales. Static close-up, shallow depth of field. Consistent character, no morphing.
```

### Shot 5: Tetap ikhtiar dan doa (5 dtk)
**Teks editing:** "Dia terus berikhtiar. Dan terus berdoa."

Prompt gambar:
```
[use character reference] 3D animated family-film style. Early dawn, the young man in a white
koko shirt and peci sits on a prayer mat in his small room, hands raised in du'a, soft golden
light entering through a small window. Peaceful warm palette, vertical 9:16.
```
Prompt gerakan:
```
He keeps his hands raised in prayer, eyes closed, lips moving softly. Dawn light slowly grows
brighter through the window, dust particles float in the light beam. Slow camera push-in.
Consistent character, no morphing.
```

### Shot 6: Hasil (5 dtk)
**Teks editing:** "Lamaran ke-48."

Prompt gambar:
```
[use character reference] 3D animated family-film style. Bright sunny morning in front of the same
office building, the young man in his white shirt and navy cardigan holds his phone to his ear,
eyes wide with joyful disbelief. Warm vibrant colour palette, vertical 9:16.
```
Prompt gerakan:
```
He listens to the phone, his face breaks into a huge joyful smile, he covers his mouth with his
free hand, then looks up to the sky in gratitude. Slow orbit camera movement. Consistent
character, no morphing.
```

### Kartu ayat dan CTA (dibuat saat editing)
- Layar gelap, teks serif:
  *"Karena sesungguhnya bersama kesulitan ada kemudahan. Sesungguhnya bersama kesulitan ada kemudahan."* (QS. Al-Insyirah: 5–6)
- End card: *"Komen 'sabar' kalau kamu juga sedang menunggu."* + logo Ustad AI + "Download di Play Store".

> Terjemahan ayat dan potongan jawaban app tetap **dicek ustadz** sebelum diunggah.

## Yang dicatat saat uji coba

Supaya keputusan tools nanti berdasarkan data, catat per shot:

| Shot | Tools | Percobaan ke- | Biaya/kredit | Waktu tunggu | Wajah konsisten? | Gerakan natural? | Catatan |
|---|---|---|---|---|---|---|---|
| 1 | Seedance 2.5 (bot) | | | | | | |
| 1 | Veo (Flow) | | | | | | |
| ... | | | | | | | |

## Catatan soal bot pihak ketiga

- Gambar dan prompt yang dikirim ke bot **diteruskan ke pihak lain**. Aman untuk gambar karakter fiksi, tapi **jangan kirim** materi rahasia (desain app yang belum rilis, data user, dsb).
- Cek apakah bot menyediakan **resolusi 1080p** dan **rasio 9:16**, serta apakah hasilnya diberi **watermark**.
- Cek **hak pakai komersial** hasil video di syarat penggunaan bot atau provider-nya, karena video ini untuk iklan.
