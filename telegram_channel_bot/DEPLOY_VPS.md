# Panduan Deploy Bot Telegram Akbaralatas ke VPS (24/7)

Dokumen ini berisi langkah lengkap untuk memasang dan menjalankan **Akbaralatas Telegram Channel Bot** (`@akbaralatas_bot`) di VPS Linux (Ubuntu/Debian) agar berjalan otomatis 24 jam penuh.

---

## 1. Persiapan File Sebelum Dikirim ke Pengelola VPS

> ⚠️ **PENTING:**
> - **Matikan bot di laptop/PC terlebih dahulu** (`Ctrl + C`) sebelum dijalankan di VPS. Satu `BOT_TOKEN` **tidak boleh** berjalan di 2 tempat bersamaan (akan error `Conflict`).
> - Folder `.venv/`, `__pycache__/`, dan `.pytest_cache/` **tidak perlu** ikut di-zip/di-upload (nanti dibuat ulang otomatis di VPS).

File & folder yang **wajib ada** untuk di-upload ke VPS:
```text
telegram_channel_bot/
├── bot.py
├── config.py
├── database.py
├── formatter.py
├── handlers.py
├── poster.py
├── scheduler.py
├── seed_data.py
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
├── .env              <-- berisi BOT_TOKEN & ADMIN_IDS (kirim via jalur aman)
├── media/            <-- opsional, jika ada gambar/video lokal
└── data/             <-- opsional, bawa jika sudah ada edit konten/media di DB
```

Pastikan isi file `.env` sudah benar:
```env
BOT_TOKEN=ISI_TOKEN_DARI_BOTFATHER
CHANNEL_ID=-1001272016305
CHANNEL_USERNAME=@akbaralatass
ADMIN_IDS=1269981093
DEFAULT_POST_TIME=09:00
TIMEZONE=Asia/Jakarta
DB_PATH=data/bot_data.db
MEDIA_DIR=media
```
*(Jika lebih dari 1 admin, pisahkan `ADMIN_IDS` dengan koma, contoh: `ADMIN_IDS=1269981093,987654321`).*

---

## 2. Langkah di VPS (Pilih Cara A atau Cara B)

Misalkan folder proyek diletakkan di `/opt/akbaralatas-bot` (boleh diubah sesuai kebutuhan).

```bash
mkdir -p /opt/akbaralatas-bot
# Upload isi folder telegram_channel_bot ke /opt/akbaralatas-bot
cd /opt/akbaralatas-bot
```

Pastikan hak akses file `.env` aman:
```bash
chmod 600 .env
mkdir -p data media
```

---

### Cara A — Menggunakan Docker Compose (Paling Praktis, Rekomendasi)

Jika Docker belum terpasang di Ubuntu/Debian:
```bash
curl -fsSL https://get.docker.com | sh
```

Jalankan bot di background (`restart: unless-stopped` sudah dikonfigurasi di `docker-compose.yml`):
```bash
cd /opt/akbaralatas-bot
docker compose up -d --build
```

**Cek apakah bot sudah berjalan normal:**
```bash
docker compose ps
docker compose logs -f --tail=50
```
Jika muncul log seperti ini, artinya bot sudah sukses online:
```text
__main__ | Memulai bot untuk channel @akbaralatass (-1001272016305)...
scheduler | Jadwal harian diset ke 09:00 (Asia/Jakarta)
telegram.ext.Application | Application started
```
*(Tekan `Ctrl + C` untuk keluar dari tampilan log — bot tetap berjalan di background).*

**Perintah operasional Docker harian:**
- Restart bot (misal setelah ubah `.env`): `docker compose restart`
- Stop bot: `docker compose down`
- Rebuild setelah update kode: `docker compose up -d --build`

---

### Cara B — Tanpa Docker (Python Virtualenv + `systemd`)

Cocok jika tidak ingin memakai Docker. Pastikan **Python 3.10+** sudah terpasang (`python3 --version`).

#### 1. Install dependensi Python
Di Ubuntu/Debian, install paket venv terlebih dahulu jika belum ada:
```bash
sudo apt update && sudo apt install -y python3-venv python3-pip
```

Buat virtual environment dan install library:
```bash
cd /opt/akbaralatas-bot
python3 -m venv .venv
.venv/bin/pip install --upgrade pip
.venv/bin/pip install -r requirements.txt
```

#### 2. Uji coba jalan manual sebentar
```bash
.venv/bin/python bot.py
```
Jika sudah muncul `Application started`, hentikan dengan `Ctrl + C`, lalu lanjut buat service agar berjalan permanen di background.

#### 3. Buat Service `systemd` (Auto-Restart & Auto-Start saat Boot)
Buat file `/etc/systemd/system/akbaralatas-bot.service`:
```bash
sudo tee /etc/systemd/system/akbaralatas-bot.service > /dev/null <<'EOF'
[Unit]
Description=Akbaralatas Telegram Channel Auto-Poster Bot
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=root
WorkingDirectory=/opt/akbaralatas-bot
ExecStart=/opt/akbaralatas-bot/.venv/bin/python bot.py
Restart=always
RestartSec=5
Environment=PYTHONUNBUFFERED=1

[Install]
WantedBy=multi-user.target
EOF
```
*(Jika menjalankan dengan user non-root, ubah `User=root` dan sesuaikan kepemilikan folder: `sudo chown -R namauser:namauser /opt/akbaralatas-bot`).*

#### 4. Aktifkan & Jalankan Service
```bash
sudo systemctl daemon-reload
sudo systemctl enable --now akbaralatas-bot
sudo systemctl status akbaralatas-bot
```

**Perintah operasional `systemd` harian:**
- Lihat log live: `sudo journalctl -u akbaralatas-bot -f`
- Restart bot (misal setelah edit `.env`): `sudo systemctl restart akbaralatas-bot`
- Stop bot: `sudo systemctl stop akbaralatas-bot`

---

## 3. Verifikasi Setelah Deploy Selesai

Setelah pengelola VPS memastikan log sudah `Application started`:
1. Buka Telegram dan chat ke **`@akbaralatas_bot`**.
2. Ketik `/start` → pastikan dashboard admin muncul.
3. Klik **🔌 Test Channel** (atau ketik `/testchannel`) → pastikan muncul:
   `✅ Koneksi Channel OK! Status Bot: Admin (siap posting 🚀)`
4. Cek jam posting dan antrian hari dengan `/status`.

---

## 4. Backup & Troubleshooting Singkat

- **Backup Database & Media:** Seluruh perubahan teks, urutan hari, `file_id` media, dan log tersimpan di `/opt/akbaralatas-bot/data/bot_data.db` (plus file lokal di `/opt/akbaralatas-bot/media/` jika ada). Cukup backup 2 folder ini secara berkala.
- **Error `Conflict: terminated by other getUpdates request`:** Masih ada proses bot lain yang berjalan memakai token yang sama (misal di laptop atau container lama). Pastikan hanya **1** proses `bot.py` yang hidup.
- **Error `Chat not found` / `Not enough rights`:** Pastikan `@akbaralatas_bot` masih berstatus **Administrator** di channel `@akbaralatass` dengan izin **Post Messages** aktif.
- **Jam posting tidak sesuai WIB:** Cek `TIMEZONE=Asia/Jakarta` di `.env`, lalu restart bot.
