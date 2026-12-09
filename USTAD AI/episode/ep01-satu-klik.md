# EP01: "Satu Klik"

| | |
|---|---|
| **Durasi akhir** | ±30 detik |
| **Durasi generate per klip** | **8 detik** (Seedance 2.5, bot Telegram) |
| **Format** | #2 (tanpa dialog, cerita lewat teks di layar + musik) |
| **Pola integrasi** | #2 "Hampir salah langkah" |
| **Tokoh** | Raka, lihat [character sheet](../karakter/raka.md) |
| **Pertanyaan ke Ustad AI** | "Pinjol berbunga untuk modal usaha, boleh nggak?" |
| **Pesan** | Rezeki halal lebih berkah walau mulai dari kecil |
| **CTA** | Komen "halal" |
| **Rasio** | 9:16 vertikal |

## Sinopsis

Raka (28), penjual kopi keliling yang ingin membuka kedai, sudah tinggal satu klik dari mencairkan pinjol 10 juta berbunga harian. Ada yang mengganjal di hatinya, jadi ia bertanya ke Ustad AI. Jawabannya membuat ia membatalkan pinjaman dan memilih mulai dari gerobak kecil. Delapan bulan kemudian, kedainya ramai.

---

## ⏱️ Catatan durasi generate: 8 detik

- **Setiap shot digenerate 8 detik.** Total bahan mentah: 5 shot × 8 dtk = **40 detik**, lalu dipotong menjadi ±26 detik animasi + 5 detik kartu ayat & CTA = **±31 detik**.
- **Kenapa 8 detik kalau yang dipakai cuma 3–5 detik?** Awal dan akhir klip AI sering kurang bagus (gerakan baru mulai, atau mulai berubah bentuk di akhir). Klip 8 detik memberi ruang untuk **memilih potongan terbaik** di tengahnya.
- **Prompt gerakan sudah ditulis untuk mengisi 8 detik** dalam 2–3 tahap aksi (*first..., then..., finally...*), sehingga gerakannya tidak lambat/diam di separuh akhir.
- Di tabel bawah, kolom **"Ambil detik"** adalah saran potongan dari klip 8 detik. Silakan sesuaikan saat melihat hasilnya.
- **Perkiraan konsumsi:** 40 detik video per satu putaran lengkap. Anggap tiap shot butuh 2–3 kali generate sampai dapat yang bagus → **±80–120 detik generate per episode**. Catat biaya sebenarnya dari bot untuk perbandingan.
- Kalau bot punya opsi **audio**, matikan. Musik ditambahkan saat editing.

## 🖼️ Catatan bot Telegram: hanya gambar → video (tanpa referensi)

Bot hanya menerima **1 gambar (frame pertama) + prompt**. Ini tidak masalah, karena **referensi karakter hanya dipakai di tahap Google Flow** saat membuat gambar shot. Bot cukup menerima gambar shot yang sudah jadi.

```
Flow:      raka_master / closeup / ekspresi / kostumB  ──(referensi)──►  gambar shot 9:16
Telegram:  gambar shot + prompt gerakan  ──►  video 8 dtk
```

Konsekuensinya, **Seedance hanya "mengenal" Raka dari satu gambar itu.** Bagian yang tidak terlihat di gambar (sisi wajah lain, tangan yang tersembunyi) akan dikarang sendiri. Maka:

1. **Gambar shot harus sudah 100% benar sebelum dikirim.** Cek tahi lalat, peci, kostum. Wajah yang salah di gambar akan tetap salah di video.
2. **Sudut wajah di gambar = sudut wajah sepanjang video.** Buat gambar dengan sudut yang memang dibutuhkan. Hindari prompt yang membuat Raka **menoleh jauh**, **berbalik badan**, atau **keluar-masuk frame**.
3. **Gerakan kamera tipis saja** (push-in pelan, tilt kecil). Orbit atau pan besar memperlihatkan sisi yang tidak ada di gambar, sehingga wajahnya berubah.
4. **Jangan deskripsikan ulang ciri fisik Raka di prompt gerakan.** Cukup gerakan + kalimat penjaga: *"keep the face and outfit exactly the same as the input image"*.
5. **Wajah paling akurat di awal klip dan makin melenceng di akhir.** Kalau di detik 6–8 wajah mulai berubah, ambil potongan dari bagian yang lebih awal.

---

## Timeline

| Waktu akhir | Shot | Durasi pakai | Ambil detik (dari klip 8 dtk) | Teks di layar |
|---|---|---|---|---|
| 0:00–0:05 | 1. Jempol di atas tombol | 5 dtk | 0–5 | **"Tinggal satu klik. 10 juta cair."** |
| 0:05–0:10 | 2. Kios kosong, menghitung uang | 5 dtk | 3–8 | **"Tabungannya habis. Mimpinya: punya kedai kopi."** |
| 0:10–0:14 | 3. Ragu, menurunkan HP | 4 dtk | 3–7 | **"Tapi hatinya mengganjal..."** |
| 0:14–0:19 | 4. Layar Ustad AI | 5 dtk | 1–6 (+ mockup) | (pertanyaan & jawaban app) |
| 0:19–0:23 | 5. Gerobak, pembeli pertama | 4 dtk | 2–6 | **"Dia memilih mulai dari yang kecil. Tanpa riba."** *(kuning)* |
| 0:23–0:27 | 6. Kedai ramai | 4 dtk | 3–7 | **"8 bulan kemudian."** |
| 0:27–0:31 | Kartu ayat (Remotion) | 4 dtk | `ep01_ending.mp4` detik 0–4 | (lihat bawah) |
| 0:31–0:34 | End card CTA (Remotion) | 3 dtk | `ep01_ending.mp4` detik 4–7 | (lihat bawah) |

**Musik:** nasheed vokal/acapella yang lembut, atau piano tipis. Pelan dan sedikit tegang (shot 1–3), hangat dan naik di shot 5–6. SFX kecil: notifikasi HP (shot 1), riuh pembeli (shot 6).

**Gaya teks:** putih tebal + outline hitam, maks. 2 baris, sepertiga bawah. Kalimat kunci shot 5 dengan highlight kuning.

---

## Persiapan aset karakter

Buat dulu di Google Flow sesuai [karakter/raka.md](../karakter/raka.md):
- `raka_master.png` (turnaround, kostum A: kerja)
- `raka_closeup.png` (close-up kepala 4 sudut)
- `raka_kostumB.png` (kostum B: rumah malam)
- `raka_ekspresi.png` (6 ekspresi)

Setiap gambar shot di bawah **wajib** melampirkan referensi yang disebut.

---

## Shot 1: "Satu klik"
**Referensi:** `raka_closeup.png` + `raka_kostumB.png` (+ `raka_ekspresi.png` kalau ekspresi cemasnya kurang) · **Ambil:** detik 0–5

**Gambar (Flow, 9:16), versi final:**
```
Same character Raka from the reference images, 3D animated family-film style, cinematic lighting.
Night inside a small, simple rented room in Jakarta with a bare brick wall, a wall calendar, a
small shelf with books and a barred window showing city lights. Medium close-up from the front at
chest height. Raka holds a smartphone in one hand on the left side of the frame, the screen angled
toward the camera, his fingers wrapped around the back and edges of the phone so the whole screen
is clearly visible and not covered by any finger. With the index finger of his other hand he
points toward the screen, hovering just above it, almost touching it. The phone screen is a plain
blank bright white glow with no text and no icons. His face is in sharp focus in three-quarter
view on the right side of the frame, lit only by the cool glow of the screen, eyes looking down
at the phone screen: anxious expression, brows drawn together, lips slightly parted. He wears his
olive-green t-shirt and black peci; the small mole under his eye and his thin moustache and short
chin beard are visible. Dark room with deep blue shadows. Vertical 9:16 composition, the phone,
hand and face in the upper two-thirds of the frame, the lower third kept dark and simple for
on-screen text. No text, no logos, no watermark.
```

*(Diperbarui berdasarkan gambar terpilih v1: komposisi, latar kamar, dan pose telunjuk dipertahankan. Perbaikan yang ditambahkan: **mata melihat ke layar**, dan **jari pemegang HP di belakang/samping HP sehingga tidak menutupi layar**.)*

> Gambar v1 yang sudah ada tetap boleh dipakai. Prompt ini untuk generate ulang kalau ingin versi yang lebih rapi untuk editing layar.

**Kenapa begini:**
- **Layar putih polos, bukan hijau.** Layar hijau akan memantulkan cahaya hijau ke wajah Raka sehingga terlihat aneh. Layar putih menghasilkan cahaya HP yang natural, lalu tampilan pinjol fiktif ditempel di atasnya saat editing.
- **Kamera dari depan setinggi dada, bukan dari atas bahu.** Dari atas bahu, wajah Raka tidak akan terlihat. Dari depan, layar HP dan wajah cemasnya terlihat sekaligus.
- **Kalau memakai gambar hasil prompt baru** (mata sudah menatap layar), hapus bagian *"while his worried eyes shift down to look at the screen"* dari prompt gerakan.
- **Sepertiga bawah dibiarkan gelap** untuk teks "Tinggal satu klik. 10 juta cair."
- Tidak perlu memaksakan tahi lalat terlihat jelas, karena wajahnya sengaja agak blur.

**Cek sebelum dikirim ke bot:**
- [ ] Jempol tidak menyentuh layar dan jumlah jarinya normal (5)
- [ ] Layar benar-benar polos, tanpa tulisan atau ikon acak
- [ ] Peci dan kaos zaitun terlihat, wajah masih bisa dikenali sebagai Raka
- [ ] Rasio 9:16
- [ ] Kalau tangan terlihat aneh, generate ulang. Tangan adalah bagian yang paling sering rusak, dan Seedance akan memperparahnya saat bergerak
**Gerakan (Seedance, 8 dtk):**
```
First, his index finger slowly moves toward the phone screen, trembling slightly. Then it stops
just above the screen and hovers, hesitating, as he blinks and his worried brows tighten.
Finally, he swallows nervously and his finger pulls back a little. Static camera with only a very
subtle slow push-in, his whole face stays inside the frame. Keep the face, hands and outfit
exactly the same as the input image, the phone screen stays plain white, no morphing, smooth
natural motion.
```
*(Final untuk gambar terpilih **v2**: mata sudah menatap layar, telunjuk tangan lain menunjuk ke layar. Kamera dibuat hampir statis karena wajah Raka berada dekat tepi kanan frame, dan push-in besar akan memotong wajahnya.)*
**Editing:** tempel desain layar fiktif "Pinjaman disetujui Rp10.000.000 · Ajukan sekarang" di atas layar putih (**tanpa** nama/logo pinjol asli). Karena kamera hanya push-in pelan, cukup pakai keyframe skala/posisi di CapCut supaya tempelannya mengikuti layar.
**Status shot 1 (2026-12-01):** ✅ video `seedance25_c4f205ffdfa1.mp4` diterima. Wajah konsisten 8 detik penuh (tahi lalat, kumis, peci tetap), gerakan alis/mata/mulut natural. Catatan: resolusi hanya **496×864 (±480p), 24 fps**, dan ujung telunjuk sempat menyentuh/menimpa layar mulai detik ±2.
**Cara tempel layar pinjol untuk video ini:** desain UI berlatar **putih**, letakkan di atas layar, lalu set blend mode **Multiply** di CapCut. Area putih desain menjadi "tembus", jadi ujung jari tetap terlihat di atas layar tanpa perlu masking.

(Catatan untuk gambar v1 lama:) Di gambar v1, jari tangan yang memegang HP menutupi bagian bawah layar. Maka desain layar pinjol **berlatar putih dengan semua konten (nominal + tombol) di setengah atas**, lalu **crop/mask overlay hanya sampai di atas jari**. Bagian bawah tetap layar putih asli, sehingga jari tidak tertutup.

## Shot 2: "Mimpi kedai kopi"
**Referensi:** `raka_master.png` (+ `raka_closeup_A.png` kalau wajahnya kurang mirip) · **Ambil:** detik 3–8

**Gambar (Flow, 9:16), versi final:**
```
Same character Raka from the reference images, wearing his work outfit: plain olive-green t-shirt,
beige canvas apron with a small brown coffee-bean logo, black jeans and black peci. 3D animated
family-film style, cinematic lighting. Late evening inside an empty, unfinished small rented shop
space in Jakarta: bare grey cement walls, a dusty tiled floor, a rolling metal shutter half open
at the back showing the dark street, and a simple red-and-white sign reading "DISEWAKAN" leaning
against the wall. A single bare warm light bulb hangs from the ceiling, the corners of the room
fall into shadow. Medium shot from the front at eye level: Raka sits on an upturned blue plastic
crate in the centre of the frame, next to his old, slightly worn wooden coffee push-cart with a
thermos and a few glasses on it. He holds a thin stack of worn Indonesian rupiah banknotes in
both hands in front of his chest, looking down at the money with a tired, worried expression.
His face is clearly visible and well lit by the bulb, with the small mole under his eye, thin
moustache and short chin beard. Leave space around him on all sides; his head and peci are well
inside the frame. Vertical 9:16 composition, Raka and the cart in the upper two-thirds, the lower
third kept as simple dark floor for on-screen text. No other people, no logos, no watermark.
```

**Kenapa begini:**
- **Medium shot dari depan dan Raka di tengah frame.** Pelajaran dari shot 1: wajah yang terlalu dekat ke tepi frame bisa terpotong saat video bergerak. Di sini disisakan ruang di semua sisi.
- **Wajah sudah terlihat sejak gambar awal.** Rencana lama memakai kamera tilt dari uang ke wajah. Itu berisiko, karena wajah yang tidak ada di frame pertama akan dikarang sendiri oleh Seedance. Sekarang uang dan wajah sudah terlihat bersamaan.
- **Tulisan "DISEWAKAN".** Kalau hurufnya rusak atau salah eja, generate ulang, atau hapus bagian *"and a simple red-and-white sign..."* dari prompt. Ruangan kosong saja sudah cukup bercerita.

**Cek sebelum dikirim ke bot:**
- [ ] Celemek ada logo biji kopi, peci, dan kaos zaitun (kostum A)
- [ ] Jari pada kedua tangan yang memegang uang normal
- [ ] Wajah terang dan cukup besar untuk dikenali, tidak terlalu dekat ke tepi
- [ ] Gerobak tidak menutupi tubuh Raka
- [ ] Sepertiga bawah kosong/sederhana

**Status gambar shot 2 (2026-12-01):** ✅ v1 diterima. Komposisi, tulisan "DISEWAKAN", kostum A, dan tahi lalat sudah benar. Risiko: wajah Raka cukup kecil di frame (±12% lebar gambar), sehingga di output bot 480p wajahnya hanya ±60 px. Kalau wajah berubah di video, generate ulang gambar dengan framing lebih dekat: ganti *"Medium shot from the front at eye level"* menjadi *"Medium-full shot from the knees up, camera closer, Raka fills about half of the frame width"*.

**Status video shot 2 (2026-12-01):** ✅ `seedance25_cd9033922895.mp4` diterima. Dolly-in berhasil mulus dari wide ke medium close-up, wajah tetap konsisten (tahi lalat terlihat jelas di akhir), helaan napas di ±detik 4 dan tatapan ke atas di akhir sesuai naskah. Potongan diubah ke **detik 3–8** supaya berakhir di wajah yang menatap penuh harap. Resolusi tetap 496×864.

**Gerakan (Seedance, 8 dtk):**
```
First, Raka slowly counts the last few banknotes, moving them one by one with his fingers. Then he
stops, holds the small stack still and lets out a long sigh, his shoulders dropping. Finally, he
slowly lifts his head and gazes ahead into the empty room with a hopeful but worried expression.
The light bulb sways very slightly. Camera: a slow, steady dolly-in straight toward Raka throughout
the whole clip, starting from the wide view of the empty shop and ending as a medium close-up of
his face and hands, keeping him centred, smooth cinematic movement, no shaking. Keep the face,
hands and outfit exactly the same as the input image, no morphing, smooth natural motion.
```
*(Camera movement dipertegas: karena Raka di tengah dan ruangnya lega, dolly-in aman dan sekaligus membesarkan wajahnya yang kecil di gambar awal. Kalau wajahnya berubah saat kamera mendekat, kembali ke versi aman: "Static camera with only a very subtle slow push-in", lalu beri efek zoom pelan di CapCut.)*

## Shot 3: "Hatinya mengganjal"
**Referensi:** `raka_closeup.png` + `raka_kostumB.png` (+ gambar shot 1 sebagai referensi ruangan) · **Ambil:** detik 3–7

**Gambar (Flow, 9:16), versi final:**
```
Same character Raka from the reference images, wearing his home outfit: plain olive-green t-shirt,
grey checkered sarong and black peci, no apron. 3D animated family-film style, cinematic lighting.
Night, the same small rented room as before: bare brick wall, a wall calendar, a small shelf with
books and a barred window showing distant city lights. Medium shot from the front, camera slightly
below eye level: Raka sits on a thin mattress on the floor with his back against the brick wall,
knees slightly raised, holding his smartphone loosely in both hands at chest height with the screen
facing him (the screen is not visible to the camera). He has turned his head toward the barred
window on the right side of the frame, his face in clear three-quarter view: brows furrowed in
doubt, lips pressed together, a heavy, uncertain expression. Cool blue moonlight from the window
lights the side of his face, a faint warm glow from the phone lights his chin from below. His face
is clearly visible with the small mole under his eye, thin moustache and short chin beard. Raka is
in the centre of the frame with space around him on all sides, his head and peci well inside the
frame. Vertical 9:16 composition, Raka in the upper two-thirds, the lower third kept as a simple
dark floor and mattress edge for on-screen text. No text, no logos, no watermark.
```

**Kenapa begini:**
- **Ruangan dibuat sama dengan shot 1** (dinding bata, kalender, rak, jendela berteralis). Kalau Flow bisa menerima lebih dari satu referensi, lampirkan juga gambar shot 1 agar ruangannya konsisten.
- **Layar HP menghadap Raka dan tidak terlihat kamera,** jadi tidak ada layar yang perlu ditempel saat editing.
- **Wajah tiga perempat ke arah jendela, bukan profil penuh.** Di shot ini wajahnya tetap harus jelas terlihat, karena emosinya ada di wajah.
- **Raka di tengah dengan ruang lega,** pola yang terbukti aman di shot 2 untuk dolly-in.

**Cek sebelum dikirim ke bot:**
- [ ] Kostum B: kaos zaitun, sarung kotak abu (motif sama dengan `raka_kostumB.png`), peci, **tanpa celemek**
- [ ] Ruangan mirip shot 1
- [ ] Wajah tiga perempat terlihat jelas, tahi lalat ada
- [ ] Jari kedua tangan normal, layar HP tidak terlihat
- [ ] Sepertiga bawah sederhana/gelap

**Status video shot 3 (2026-12-01):** ✅ `seedance25_eca68b4fdbc2.mp4` diterima. Kamar menyambung dengan shot 1 (dinding bata, kalender, rak, jendela), wajah konsisten, akting sesuai urutan (menatap jendela → memejamkan mata → menghela napas → membuka mata → menatap HP), dolly-in mulus. Potongan **detik 3–7** berakhir saat Raka menatap HP, langsung menyambung ke shot 4. Catatan: motif sarung yang keluar **kotak-kotak gelap** (berbeda dari sheet kostum B). Ini jadi patokan untuk shot berikutnya. Kalender sekilas bertuliskan tahun "2024", tapi terlalu kecil untuk diperhatikan penonton.

**Gerakan (Seedance, 8 dtk):**
```
First, Raka keeps staring toward the window, deep in thought, blinking slowly. Then he slowly
lowers the phone onto his lap, closes his eyes and exhales deeply, his shoulders sinking. Finally,
he opens his eyes with a calmer, thoughtful look and slowly lowers his gaze toward the phone in
his lap. Camera: a slow, steady dolly-in toward Raka throughout the clip, from the medium shot to
a medium close-up of his face and shoulders, keeping him centred, smooth cinematic movement, no
shaking. Keep the face, hands and outfit exactly the same as the input image, the phone screen
stays facing him and not visible, no morphing, smooth natural motion.
```

## Shot 4: "Shot Ustad AI", tangan + layar mockup (5 dtk)
**Referensi:** gambar/frame dari video shot 3 (sarung kotak-kotak gelap, ruangan & cahaya) · **Ambil:** detik 1–6

> Sarung di shot 3 keluar motif kotak-kotak gelap. Supaya menyambung, pakai **screenshot frame shot 3** sebagai referensi (bukan `raka_kostumB.png`), dan ganti *"grey checkered sarong"* di prompt menjadi *"dark navy checkered sarong with thin white lines"*.

Keputusan 2026-12-01: **tidak memakai rekaman layar app asli.** Shot ini dibuat dari 2 lapis:
1. **Video AI:** tangan Raka memegang HP dengan layar putih polos (Flow → Seedance)
2. **Mockup layar chat Ustad AI** (sudah dibuat dengan logo & warna asli, lihat file di bawah), ditempel di atas layar dengan blend **Multiply**, lalu dianimasikan di CapCut

**Gambar (Flow, 9:16), versi POV (revisi 2026-12-01):**
```
First-person point-of-view shot through Raka's own eyes, looking down at his smartphone at night.
3D animated family-film style, cinematic lighting. We see only his two hands and forearms from his
own viewpoint, holding the smartphone upright in the centre of the frame at a comfortable reading
distance, the screen facing the viewer straight on, flat and not tilted, filling about half of the
frame height. The phone screen is a plain blank white glow with no text and no icons, softly lit,
not overexposed, with a thin dark phone frame clearly visible around it. His fingers hold only the
sides and back of the phone, every finger clearly visible and natural, no finger covering the
screen. Below the phone, out of focus, his lap is covered by a dark navy checkered sarong with thin
white lines, sitting on a grey cushion. The edges of the frame are a dark room with a hint of brick
wall, cool blue night tones, the screen glow gently lighting his hands. No face visible.
Vertical 9:16 composition, the phone in the upper-middle of the frame, the lower third kept dark
and simple for on-screen text. No text, no logos, no watermark.
```

**Kenapa direvisi ke POV:**
- Di prompt lama, layar menghadap kamera padahal Raka seharusnya sedang membacanya. Hasilnya tidak logis: Raka terlihat menatap bagian belakang HP. Hasil generate-nya juga aneh (HP terlalu besar, wajah terpotong di hidung, cahaya layar terlalu silau).
- **Sudut POV** (kamera = mata Raka) membuat layar menghadap penonton secara alami dan tetap datar, jadi mockup mudah ditempel. Penonton seolah ikut membaca jawaban Ustad AI bersama Raka.
- Wajah tidak perlu muncul. Identitas Raka terbaca dari **sarung kotak-kotak gelap** dan suasana kamar yang sama dengan shot 3.
- *"not overexposed"* supaya cahaya layar tidak membuat jari-jari terbakar putih.

**Cek sebelum dikirim ke bot:**
- [ ] Tidak ada wajah, sudut benar-benar dari mata Raka
- [ ] Layar putih polos, datar menghadap kamera, bingkai HP terlihat
- [ ] Tidak ada jari di atas layar, jumlah jari normal
- [ ] Sarung kotak-kotak gelap terlihat di bawah

**Gerakan (Seedance, 8 dtk):**
```
First-person view: the hands hold the phone steady while reading, with only slight natural
movement from breathing; the phone drifts very gently closer as if he leans in to read more
carefully. The screen stays plain white and flat toward the camera the whole time, no text
appears. Smooth, no shaking. Keep the hands, phone and sarong exactly the same as the input image,
no face appears, no morphing, smooth natural motion.
```
*(Animasi layar dibuat di editing, bukan oleh Seedance. Jempol yang men-scroll akan menutupi layar dan menyulitkan penempelan.)*

**Status shot 4 (2026-12-01):** ✅ Selesai. Video Seedance `seedance25_5ab87f89cb8f.mp4` (HP mendekat pelan, layar tetap putih) ditempeli mockup dengan **Remotion** (folder `remotion/`): layar dilacak otomatis per frame, versi "mengetik" berganti ke jawaban lengkap di detik 1, dan seluruh frame di-zoom ±1,9× ke HP. Hasil akhir: `aset/ep01/ep01_shot4_final.mp4` (5 dtk, 1080×1920). **Tidak perlu diedit lagi di CapCut**, langsung masukkan ke timeline.

**Isi mockup layar chat** (urutan dari atas):

| Elemen | Isi |
|---|---|
| Header | Logo + nama **Ustad AI** |
| Bubble user (kanan) | "Mau ambil pinjol berbunga harian buat modal buka kedai kopi. Boleh nggak menurut Islam?" |
| Bubble Ustad AI (kiri) | "Pinjaman yang mensyaratkan bunga, termasuk pinjol berbunga harian, tergolong **riba** yang dilarang dalam Islam. Allah berfirman: *'...Allah telah menghalalkan jual beli dan mengharamkan riba.'*" |
| Sumber (kecil, di bawah bubble) | 📖 QS. Al-Baqarah: 275 · Ijtima Ulama Komisi Fatwa MUI 2021 tentang pinjaman online |
| Lanjutan bubble (terlihat saat di-scroll) | "Sebagai gantinya, kamu bisa mulai dari modal yang ada, atau mencari kerja sama bagi hasil (musyarakah)." |

**File mockup (sudah dibuat, 1080×1933, latar putih untuk blend Multiply):**
- `aset/ep01/ep01_shot4_mockup_typing.png`: pertanyaan + Ustad AI sedang mengetik (•••)
- `aset/ep01/ep01_shot4_mockup.png`: pertanyaan + jawaban lengkap dengan dalil dan rujukan
- Sumber desain: `aset/ep01/mockup-shot4.html` (ubah teks di sini lalu render ulang kalau isi jawaban direvisi ustadz)

**Animasi di CapCut (5 dtk):**
- detik 0–1: tempel `ep01_shot4_mockup_typing.png` di layar HP (Multiply), ikuti layar dengan keyframe
- detik 1: ganti ke `ep01_shot4_mockup.png` dengan transisi fade cepat (jawaban "muncul")
- detik 1,5–4: zoom in pelan ke bagian ayat + rujukan. Beri **mask persegi bersudut bulat** seukuran layar HP pada lapisan mockup, supaya saat di-zoom tidak keluar dari bingkai HP
- detik 4–5: tahan di ayat agar terbaca

> ⚠️ Isi jawaban mockup **harus sesuai dengan cara Ustad AI benar-benar menjawab** pertanyaan ini, dan **wajib dicek ustadz** (teks ayat, sumber, dan penyebutan fatwa MUI) sebelum tayang. Video iklan tidak boleh menampilkan jawaban yang lebih "rapi" dari kemampuan app sebenarnya.

## Shot 5: "Tanpa riba"
**Referensi:** `raka_master.png` (+ `raka_closeup_A.png` kalau wajahnya kurang mirip) · **Ambil:** detik 2–6

**Gambar (Flow, 9:16), versi final:**
```
Same character Raka from the reference images, wearing his work outfit: plain olive-green t-shirt,
beige canvas apron with a small brown coffee-bean logo, black jeans and black peci. 3D animated
family-film style, cinematic lighting. Early morning on a quiet Jakarta street corner, soft
golden sunrise light, a few shophouses and a motorbike parked in the soft-focus background.
Medium shot from the front at eye level: Raka stands in the centre of the frame behind his small,
freshly cleaned wooden coffee push-cart, the same cart as before but now tidy, with a new
hand-painted wooden sign reading "Kopi Raka" on the front of the cart. On top of the cart sits a
traditional vintage manual lever espresso machine with polished brass and chrome, a long wooden-
handled lever pointing upward, a clear glass placed under its spout. Raka stands behind the
machine with one hand resting on the top of the lever, about to pull it down, smiling warmly and
hopefully.
On the left edge of the frame, a first customer is seen from behind and slightly to the side
(shoulder and back of the head only, no face visible), waiting. Raka's face is clearly visible
and well lit with the small mole under his eye, thin moustache and short chin beard. Space around
him on all sides, his head and peci well inside the frame. Vertical 9:16 composition, Raka and the
cart in the upper two-thirds, the lower third kept as simple pavement for on-screen text.
No other text, no logos, no watermark.
```

**Kenapa begini:**
- **Pembeli dilihat dari belakang, tanpa wajah.** Dengan begitu tidak ada karakter kedua yang wajahnya harus dijaga konsistensinya.
- **Gerobaknya sama dengan shot 2, tapi sudah rapi dan punya papan "Kopi Raka".** Penonton bisa melihat perubahannya: dari kios kosong di malam hari ke gerobak yang siap berjualan di pagi hari.
- **Peralihan suasana:** shot 1–4 gelap dan biru, shot 5 mulai hangat keemasan. Kontras ini yang menyampaikan "keputusan yang benar" tanpa kata-kata.
- Kalau tulisan "Kopi Raka" rusak, generate ulang, atau hapus papan dari prompt. Teks di layar sudah cukup bercerita.

**Cek sebelum dikirim ke bot:**
- [ ] Kostum A lengkap (celemek berlogo, peci, kaos zaitun)
- [ ] Gerobak mirip shot 2
- [ ] Mesin kopi tuas (lever) terlihat jelas, tangan di tuas normal dan tidak menyatu dengan mesin
- [ ] Wajah pembeli tidak terlihat
- [ ] Tulisan "Kopi Raka" terbaca benar

**Gambar terpilih shot 5 (2026-12-01):** ✅ versi **kopi tubruk/pour-over dengan ceret** (bukan mesin tuas), gerobak kayu baru dengan papan "Kopi Raka", ruko dan motor di latar, matahari pagi. Kostum A, tahi lalat, dan peci benar. Disimpan sebagai `aset/ep01/ep01_shot5_img.jpg`.
Catatan editing: sepertiga bawah gambar terisi gerobak dan papan "Kopi Raka". **Taruh teks shot ini di bagian atas frame** (area langit/ruko) supaya tidak menutupi papan.

**Gerakan (Seedance, 8 dtk):**
```
First, Raka slowly pours hot water from the steel kettle in a thin, steady circle into the
pour-over dripper, steam rising, and dark coffee drips into the glass below. Then he sets the
kettle down on the cart, lifts the glass with the coffee and holds it out toward the customer
with a warm smile and a small respectful nod. Finally, he looks at the customer with a quiet,
hopeful smile as the morning light grows warmer. Camera: a slow, steady dolly-in toward Raka
throughout the clip, from the medium shot to a medium shot of his upper body and the cart top,
keeping him centred, smooth cinematic movement, no shaking. Keep the face, hands, kettle and
outfit exactly the same as the input image, the customer stays seen from behind, no morphing,
smooth natural motion.
```

## Shot 6: "8 bulan kemudian"
**Referensi:** `raka_master.png` + `aset/ep01/ep01_shot5_img.jpg` (gaya papan "Kopi Raka" & wajah) · **Ambil:** detik 3–7

**Gambar (Flow, 9:16), versi final:**
```
Same character Raka from the reference images, wearing his work outfit: plain olive-green t-shirt,
beige canvas apron with a small brown coffee-bean logo, black jeans and black peci. 3D animated
family-film style, cinematic lighting. Bright warm afternoon. A small, cosy Indonesian coffee shop
with an open front, warm wooden counter, shelves with coffee jars, string lights, and a wooden
sign reading "Kopi Raka" above the counter, in the same hand-painted brown lettering style as the
sign on his old push-cart. Medium shot from the front at eye level, from outside
the counter: Raka stands in the centre of the frame behind the counter, laughing happily as he
hands two glasses of iced coffee across the counter. A few happy customers stand at the left and
right edges of the frame, seen from the side or from behind, some chatting, softly out of focus.
Raka's face is clearly visible and well lit, with the small mole under his eye, thin moustache and
short chin beard, a big joyful laugh. Space around him on all sides, his head and peci well inside
the frame. Warm vibrant colours, lively atmosphere. Vertical 9:16 composition, Raka and the
counter in the upper two-thirds, the lower third kept simple (the front of the counter) for
on-screen text. No other text, no logos, no watermark.
```

**Kenapa begini:**
- **Pembeli di tepi frame, dari samping/belakang, dan blur.** Fokus tetap di Raka, dan wajah-wajah figuran tidak berubah aneh saat bergerak.
- **Papan "Kopi Raka"** menyambung dengan papan di gerobak shot 5: dari gerobak menjadi kedai.
- Pola komposisi sama dengan shot 2 dan 5 (Raka di tengah, ruang lega), jadi aman untuk dolly-in.

**Cek sebelum dikirim ke bot:**
- [ ] Kostum A lengkap, wajah jelas, tahi lalat ada
- [ ] Tangan yang menyerahkan gelas normal
- [ ] Wajah pembeli tidak menonjol atau rusak
- [ ] Tulisan "Kopi Raka" terbaca benar

**Gerakan (Seedance, 8 dtk):**
```
First, Raka hands the two glasses across the counter with a big joyful laugh while customers chat
and move gently in the background. Then he wipes his hands on his apron and laughs again with a
customer. Finally, he pauses for a moment, glances slightly upward with a grateful smile and
quietly mouths "alhamdulillah". Camera: a slow, steady dolly-in toward Raka throughout the clip,
from the medium shot to a medium close-up, keeping him centred, smooth cinematic movement, no
shaking. Keep the face, hands and outfit exactly the same as the input image, no morphing, smooth
natural motion.
```

## Kartu ayat + End card (Remotion) ✅

Dibuat dengan Remotion (`remotion/src/AyatCard.tsx`, `remotion/src/EndCard.tsx`), dirender jadi satu klip:
**`aset/ep01/ep01_ending.mp4`**: 7 detik, 1080×1920 (kartu ayat 4 dtk + end card 3 dtk). Langsung taruh di akhir timeline.

**Kartu ayat (4 dtk):** latar hitam hangat dengan cahaya emas lembut. Teks Arab QS. Ath-Thalaq: 2–3 muncul lebih dulu, lalu terjemahan, lalu nama surah. Fade out di akhir.
> *"Barangsiapa bertakwa kepada Allah, niscaya Dia akan membukakan jalan keluar baginya, dan memberinya rezeki dari arah yang tidak disangka-sangka."*

Durasi dinaikkan dari 2,5 menjadi 4 detik agar ayat sempat terbaca. Total video menjadi **±34 detik**.

**End card (3 dtk):** latar hijau Ustad AI.
- Atas: **Komen "halal"** (kata "halal" berwarna emas) + "kalau kamu juga sedang berjuang dengan cara yang benar."
- Tengah: logo Ustad AI, nama "Ustad AI", "Jawaban berdasarkan kitab & dalil"
- Bawah: tombol emas berdenyut **"Tanya Ustad AI, gratis"** + "Download di Play Store"

> ⚠️ Teks Arab dan terjemahan ayat **wajib dicek ustadz**. Kalau ada revisi, ubah konstanta `AYAT_AR` / `AYAT_ID` di `remotion/src/AyatCard.tsx`, lalu render ulang: `npx remotion render Ending out/ep01_ending.mp4`.

---

## Daftar file yang dihasilkan

| File | Isi |
|---|---|
| `ep01_shot1_img.png` … `ep01_shot6_img.png` | Gambar dari Flow |
| `ep01_shot1_v1.mp4`, `_v2.mp4`, … | Klip 8 dtk dari Seedance (nomor versi per percobaan) |
| `ep01_shot4_mockup.png` | Mockup layar chat Ustad AI |
| `aset/ep01/ep01_shot4_final.mp4` | Shot 4 + layar Ustad AI (Remotion) |
| `aset/ep01/ep01_ending.mp4` | Kartu ayat + end card (Remotion) |
| `ep01_final.mp4` | Hasil editing akhir |

## Checklist sebelum tayang

- [ ] Wajah konsisten di semua shot (cek tahi lalat bawah mata kiri, peci, celemek/sarung sesuai kostum)
- [ ] Mockup layar shot 4 sesuai cara Ustad AI menjawab, memakai logo & warna asli app
- [ ] Terjemahan QS. Al-Baqarah 275 & Ath-Thalaq 2–3 serta potongan jawaban app **sudah dicek ustadz**
- [ ] Mockup layar pinjol fiktif, tanpa nama/logo perusahaan nyata
- [ ] Teks terbaca dalam waktu tayangnya
- [ ] Musik bebas royalti / berlisensi
