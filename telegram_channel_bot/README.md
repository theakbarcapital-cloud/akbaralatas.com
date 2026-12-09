# Akbaralatas Telegram Channel Bot

Bot Telegram otomatis untuk mengelola dan memposting **30 Status Telegram (Value + Promo)** ke channel **Akbaralatas** (`t.me/akbaralatass` / `id: -1001272016305`).

## Fitur Utama

1. **Auto-Post Harian Terjadwal (WIB)**
   - Otomatis memposting 1 status per hari (Hari 1 s/d Hari 30) sesuai jam yang diatur (`Asia/Jakarta`).
   - Bisa diubah jamnya kapan saja langsung dari Telegram (`/settime 09:00`).
   - Bisa dijeda (`/pause`), dilanjutkan (`/resume`), atau diatur loop kembali ke Hari 1 setelah Hari 30 (`/loop on|off`).
2. **30 Konten Sudah Terisi Lengkap**
   - Seluruh 30 status (`VALUE` & `PROMO`) dari PDF sudah masuk ke database saat pertama kali jalan.
   - Setiap promo otomatis dilengkapi tombol CTA inline yang bisa di-ON/OFF (`/cta on|off`).
3. **Support Foto & Video Produk di Tiap Promo**
   - Pasang gambar/video langsung via chat Telegram (`/setmedia 1`, lalu kirim foto/video), **atau** taruh file di folder `media/` dengan nama `day_01.jpg`, `day_06.mp4`, dst.
4. **Dashboard Admin Interaktif di DM Telegram**
   - Preview sebelum tayang (`/next`, `/preview 1`), edit teks (`/edit 1`), posting manual dengan konfirmasi (`/post 1`), ubah urutan hari (`/setday 5`), test koneksi channel (`/testchannel`), dan lihat riwayat posting.
   - Aman: hanya Telegram User ID di `ADMIN_IDS` yang bisa mengontrol bot.

---

## Cara Setup (3 Menit)

### 1. Buat Bot di `@BotFather`
1. Buka Telegram, cari **@BotFather**.
2. Kirim `/newbot`, isi nama bot (misal: `Akbaralatas Channel Bot`) dan username bot (harus berakhiran `bot`, misal: `akbaralatas_autopost_bot`).
3. Salin **Bot Token** yang diberikan.

### 2. Jadikan Bot sebagai Admin Channel
1. Buka channel **Akbaralatas** (`t.me/akbaralatass`).
2. Masuk ke **Manage Channel** → **Administrators** → **Add Administrator**.
3. Cari username bot yang baru dibuat, lalu pastikan izin **Post Messages** aktif.

### 3. Install & Konfigurasi `.env`
```powershell
cd telegram_channel_bot
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
```

Edit file `.env` dan isi `BOT_TOKEN`:
```env
BOT_TOKEN=123456789:ABCdef...
CHANNEL_ID=-1001272016305
CHANNEL_USERNAME=@akbaralatass
ADMIN_IDS=
DEFAULT_POST_TIME=09:00
TIMEZONE=Asia/Jakarta
```

### 4. Dapatkan `ADMIN_IDS` & Jalankan Bot
1. Jalankan bot pertama kali:
   ```powershell
   python bot.py
   ```
2. Chat `/start` atau `/myid` ke bot dari akun Telegram kamu / boss kamu.
3. Bot akan membalas User ID kamu (misal `123456789`).
4. Masukkan ID tersebut ke `.env`:
   ```env
   ADMIN_IDS=123456789
   ```
   *(Jika ada 2 admin, pisahkan koma: `ADMIN_IDS=123456789,987654321`)*
5. Restart `python bot.py`, lalu ketik `/start` dan klik **🔌 Test Channel** untuk memastikan bot siap memposting ke `@akbaralatass`.

---

## Menjalankan 24/7 via Docker (Opsional)

```bash
docker compose up -d --build
```
Database SQLite (`data/bot_data.db`) dan folder `media/` otomatis tersimpan sebagai volume persisten.

## Menjalankan Unit Test

```powershell
pytest -v
```
