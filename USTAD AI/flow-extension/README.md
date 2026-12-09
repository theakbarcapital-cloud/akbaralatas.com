# Extension: Ustad AI Studio → Google Flow

Panel kecil di halaman Google Flow. Fungsinya:
- mengambil daftar shot dari dashboard lokal;
- mengisi prompt ke Flow;
- melampirkan referensi tokoh;
- menekan Generate;
- menyimpan hasil gambar (resolusi penuh) langsung ke shot yang benar di dashboard.

## Pasang (sekali saja)

1. Jalankan dashboard: `npm --prefix remotion run dashboard`
2. Buka `chrome://extensions` di Chrome.
3. Aktifkan **Developer mode** (pojok kanan atas).
4. Klik **Load unpacked**, lalu pilih folder `flow-extension` ini.
5. Buka https://flow.google.com dan masuk ke sebuah **project**. Panel "◆ Ustad AI → Flow" muncul di kanan bawah.

Setelah file extension diubah, klik ikon ↻ pada kartu extension di `chrome://extensions`, lalu muat ulang tab Flow.

## Pemakaian

1. Pilih episode di panel.
2. Centang shot yang ingin dibuat gambarnya, atau pilih **Semua**.
3. Klik **Generate yang dicentang**, lalu konfirmasi. Setiap generate memakai kredit Flow.
4. Untuk setiap shot, extension akan:
   - beralih ke mode **Gambar, 9:16, x jumlah**;
   - mengisi prompt;
   - melampirkan referensi;
   - menekan Generate;
   - menunggu hasil;
   - menyimpannya ke `aset/<episode>/<shot>/img_vN.*`.
5. Buka dashboard. Gambar muncul otomatis di tab Shot (dashboard memuat ulang perubahan setiap ±4 detik). Tinggal pilih ★.

**Sumber prompt per shot:**
- **prompt**: kolom "Prompt gambar" di dashboard (diutamakan).
- **visual**: kalau prompt gambar masih kosong, dipakai *awalan gaya + deskripsi visual dari naskah*. Ini bisa dimatikan di ⚙.
- Shot berjenis "Klip jadi" dilewati.

## Referensi tokoh

Di ⚙ ada pemetaan **tokoh → nama aset di Flow**, misalnya `"Nisa": "nisa_master"`. Kalau nama tokoh disebut di deskripsi visual atau dialog shot, extension mencari aset dengan nama itu di pemilih bahan Flow, lalu menambahkannya ke prompt.

- Unggah gambar character sheet ke project Flow sekali, dengan nama file yang sama, misalnya `nisa_master.png`.
- File di kolom "referensi" shot (misalnya `raka_master.png`) dicari dengan cara yang sama. Kalau belum ada di Flow, extension mencoba mengunggahnya dari folder `karakter/` di dashboard.

## Rename otomatis sheet karakter

Untuk episode **KARAKTER**, setiap gambar sheet yang berhasil dibuat langsung di-rename di Flow sesuai nama shot (`nisa_master`, `zahra_closeup`, …), supaya shot berikutnya bisa melampirkannya sebagai referensi. Kalau "Gambar per shot" lebih dari 1, gambar pertama mendapat nama utama dan sisanya `_alt1`, `_alt2`. Fitur ini bisa dimatikan di ⚙. Kalau rename gagal, log panel menampilkan peringatan; ganti nama manual di Flow (klik gambar → nama di kiri atas).

## Batasan

- Extension menekan tombol seperti manusia, tidak memakai API tersembunyi. **Kalau Flow meminta verifikasi atau generate gagal, antrean berhenti** dan Anda yang menyelesaikannya.
- Ada jeda antar-shot (default 20 dtk). Jangan diset terlalu cepat.
- Extension bergantung pada tampilan Flow saat ini (dicek 2 Desember 2026, UI berbahasa Indonesia). Kalau Google mengubah tampilan, selektor di `content.js` (objek `SEL`) perlu diperbarui.
- Pemilihan gambar terbaik dan QC tetap manual di dashboard.
