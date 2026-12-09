# Character Sheet: RAKA

Tokoh utama EP01 "Satu Klik". Bisa dipakai lagi di episode lain sebagai tokoh tetap seri Ustad AI.

## 1. Identitas

| | |
|---|---|
| **Nama** | Raka Pratama |
| **Usia** | 28 tahun |
| **Asal** | Pinggiran Jakarta (Bekasi), anak rantau dari keluarga sederhana |
| **Pekerjaan** | Penjual kopi gerobak keliling, bermimpi punya kedai sendiri |
| **Sifat** | Pekerja keras, ramah ke pembeli, agak pemalu, mudah cemas soal uang, tapi hatinya lurus |
| **Kebiasaan** | Selalu memakai peci hitam, mengelap gerobaknya tiap pagi, menyapa pembeli dengan "Kopi, Kak?" |
| **Busur cerita (EP01)** | Terdesak → tergoda jalan pintas (pinjol) → ragu → bertanya → memilih halal → berhasil |

## 2. Spesifikasi visual (WAJIB sama di setiap gambar)

| Bagian | Deskripsi | Prompt (Inggris) |
|---|---|---|
| Gaya render | Animasi 3D gaya film keluarga, pencahayaan sinematik lembut | *3D animated family-film style, soft cinematic lighting* |
| Wajah | Oval, tulang pipi sedikit tegas, mata cokelat tua agak sipit dan ramah | *oval face, slightly defined cheekbones, friendly dark brown almond eyes* |
| Kulit | Sawo matang hangat | *warm tan Southeast Asian skin* |
| Rambut | Hitam, pendek rapi, sedikit terlihat di bawah peci | *short neat black hair* |
| Jenggot/kumis | Kumis tipis + jenggot pendek rapi di dagu | *thin moustache and short neatly trimmed chin beard* |
| Tubuh | Sedang, tinggi rata-rata (±168 cm) | *medium build, average height* |
| Ciri khas | **Tahi lalat kecil di pipi bawah mata kanan Raka** (pada tampak depan terlihat di **sisi kiri gambar**). Penanda agar wajah mudah dicek konsistensinya. *Disesuaikan dengan hasil generate Flow yang sudah dipilih.* | *small mole under his left eye* (biarkan prompt ini apa adanya, karena hasilnya sudah konsisten) |

### Kostum

| Kode | Dipakai di | Isi kostum | Prompt (Inggris) |
|---|---|---|---|
| **A: Kerja** | Shot 2, 5, 6 | Kaos hijau zaitun polos, celemek krem dengan logo biji kopi kecil di dada, celana jeans hitam, sandal/sepatu kanvas hitam, peci hitam | *plain dark olive-green t-shirt, beige canvas work apron with a small brown coffee-bean logo on the chest, black jeans, black canvas shoes, black peci (songkok)* |
| **B: Rumah malam** | Shot 1, 3 | Kaos hijau zaitun yang sama, **tanpa celemek**, sarung kotak-kotak abu-abu, peci hitam | *same plain dark olive-green t-shirt, no apron, grey checkered sarong, black peci (songkok)* |

### Palet warna

| Elemen | Warna | Hex |
|---|---|---|
| Kaos | Hijau zaitun tua | `#4B5320` |
| Celemek | Krem/beige | `#D8C3A5` |
| Logo kopi | Cokelat kopi | `#6F4E37` |
| Peci | Hitam | `#1A1A1A` |
| Sarung | Abu kotak-kotak | `#7A7A7A` |

### Yang TIDAK boleh muncul

Kacamata, tato, anting, jubah/gamis Arab, sorban, rambut panjang, jenggot lebat, jam tangan mencolok, baju bermerek.
Prompt negatif (kalau Flow menyediakan kolomnya):
```
glasses, tattoo, earrings, robe, turban, long hair, thick long beard, brand logos, text, watermark,
extra fingers, deformed hands
```

## 3. Prompt untuk Google Flow

Buat semuanya dengan rasio **16:9** (supaya muat beberapa pose dalam satu gambar). Gambar shot nanti tetap **9:16**.

### 3a. Turnaround: sheet utama (WAJIB, buat paling awal)

```
Character turnaround reference sheet, 3D animated family-film style, soft even studio lighting,
plain light grey background. A young Indonesian Muslim man named Raka, 28 years old, medium build,
average height, oval face with slightly defined cheekbones, friendly dark brown almond eyes,
warm tan Southeast Asian skin, short neat black hair, thin moustache and short neatly trimmed chin
beard, small mole under his left eye. Wearing a plain dark olive-green t-shirt, a beige canvas work
apron with a small brown coffee-bean logo on the chest, black jeans, black canvas shoes and a black
peci (songkok). Full body shown in four poses side by side: front view, three-quarter view, side
profile, back view. Same character, same outfit, consistent proportions in every pose.
No text, no labels.
```

Generate beberapa kali, **pilih satu yang terbaik**, lalu simpan sebagai `raka_master.png`. Mulai saat ini, **semua gambar Raka wajib memakai `raka_master.png` sebagai referensi.**

### 3a-2. Close-up kepala dari beberapa sudut (WAJIB, dibuat setelah master)

Di sheet full body, wajah hanya kecil dan detailnya hilang. Padahal EP01 banyak memakai close-up dan sudut samping (shot 1 dari atas bahu, shot 3 menoleh ke jendela). Sheet ini memberi model data wajah beresolusi tinggi dari berbagai sudut.

```
[use raka_master as reference] Head and shoulders close-up turnaround sheet of the same character
Raka, 3D animated family-film style, soft even studio lighting, plain light grey background.
Wearing his black peci and olive-green t-shirt collar visible. Four views side by side at the same
scale: front view, three-quarter left view, left side profile, three-quarter right view.
Neutral calm expression. Clearly visible small mole under his left eye, thin moustache, short
trimmed chin beard. Same face, consistent features in every view. No text, no labels.
```

Simpan sebagai `raka_closeup.png`.

### 3b. Expression sheet (memakai referensi raka_master)

```
[use raka_master as reference] Facial expression reference sheet of the same character Raka,
3D animated family-film style, plain light grey background, head and shoulders only, wearing his
black peci and olive-green t-shirt. Six expressions in a 3x2 grid: neutral friendly smile,
anxious worried, doubtful thinking with furrowed brows, teary-eyed sadness, calm relieved smile,
big joyful laugh. Same face, same mole under left eye, consistent features. No text, no labels.
```

Simpan sebagai `raka_ekspresi.png`. Berguna untuk shot close-up (shot 1, 3).

### 3c. Kostum B: rumah malam (memakai referensi raka_master)

```
[use raka_master as reference] Character reference sheet of the same character Raka,
3D animated family-film style, plain light grey background. Same face and body, now wearing the
same plain dark olive-green t-shirt with no apron, a grey checkered sarong and his black peci.
Full body front view and three-quarter view side by side. Consistent proportions. No text.
```

Simpan sebagai `raka_kostumB.png`.

## 3d. Aset terpilih (review 2026-12-01)

Dari 8 hasil generate pertama di Flow:

| Simpan sebagai | Pilih | Alasan |
|---|---|---|
| `raka_master.png` | Full body celemek **versi 1** (sepatu hitam, tali celemek belakang simpul) | Wajahnya paling mirip dengan sheet close-up. Versi 2 lebih kartun (mata lebih besar, wajah lebih bulat) dan memakai sneakers bersol putih |
| `raka_closeup.png` | Close-up **tanpa celemek** | Untuk shot malam (kostum B: shot 1, 3). Kumis, jenggot dagu, dan tahi lalat terlihat jelas |
| `raka_closeup_A.png` | Close-up **dengan celemek** | Untuk close-up saat kerja (shot 5, 6). Lebih detail; pastikan tidak dicampur dengan close-up tanpa celemek dalam satu shot |
| `raka_ekspresi.png` | Expression sheet **tanpa tulisan label** | Versi yang ada label teksnya jangan dipakai, karena teksnya bisa ikut tergambar di shot |
| `raka_kostumB.png` | Sarung **versi 1** (kotak-kotak abu terang) | Lebih terbaca di adegan malam yang gelap. Yang penting: **pakai satu motif sarung saja** di seluruh episode |

Yang sudah konsisten di semua sheet: bentuk wajah, peci, kaos zaitun, celemek krem dengan logo biji kopi, kumis tipis + jenggot dagu.

## 4. Aturan konsistensi saat produksi

1. **Satu master, dipakai terus.** Jangan membuat gambar shot dari prompt teks saja, selalu lampirkan `raka_master.png` (+ `raka_kostumB.png` untuk shot malam).
2. **Deskripsi fisik jangan diubah-ubah.** Copy blok deskripsi di atas apa adanya ke setiap prompt kalau tokohnya terlihat melenceng.
3. **Cek tahi lalat di bawah mata kiri + celemek + peci** di setiap gambar shot. Kalau salah satu hilang atau berubah, generate ulang gambarnya. **Jangan lanjut ke video** dengan gambar yang sudah melenceng, karena Seedance tidak akan memperbaikinya.
4. Pilih referensi sesuai jenis shot:
   - **Wide/full body** (shot 2, 5, 6): `raka_master.png`
   - **Close-up / medium close-up / sudut samping** saat malam (shot 1, 3): `raka_closeup.png` + `raka_kostumB.png`
   - **Close-up saat kerja** (shot 5, 6 bila framing dekat): `raka_closeup_A.png`
   - **Ekspresi kuat** (sedih, tertawa): tambahkan `raka_ekspresi.png`
5. Simpan semua aset di satu folder: `aset/raka/` (master, closeup, ekspresi, kostum B).
