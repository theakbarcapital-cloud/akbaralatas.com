"""Default 30-day Telegram status content for Akbaralatas channel."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class SeedPost:
    day: int
    week: int
    post_type: str  # "VALUE" or "PROMO"
    title: str
    body: str
    cta_url: str = ""
    cta_label: str = ""


DEFAULT_POSTS: list[SeedPost] = [
    # --- MINGGU 1 ---
    SeedPost(
        day=1,
        week=1,
        post_type="PROMO",
        title="MASTER CLAUDE ADS",
        body=(
            "🔥 Dulu butuh joki iklan, editor, sama copywriter. Sekarang? Cukup kamu + AI.\n"
            "Master Claude Ads: bikin, riset, sama analisa iklan FB pakai Claude — dari nol.\n"
            "97rb, sekali bayar, garansi uang kembali.\n"
            "👉 https://akbaralatas.com/produk/master-claude-ads"
        ),
        cta_url="https://akbaralatas.com/produk/master-claude-ads",
        cta_label="🔥 Ambil Master Claude Ads",
    ),
    SeedPost(
        day=2,
        week=1,
        post_type="VALUE",
        title="HOOK 3 DETIK",
        body=(
            "Mau tau kenapa iklan kamu di-scroll gitu aja? Bukan karena produknya jelek. Tapi karena 3 detik pertamanya ga ngasih alasan buat berhenti.\n\n"
            "Orang di FB/TikTok itu jempolnya lebih cepat dari otaknya. Mereka mutusin \"lanjut nonton apa skip\" dalam sekejap — sebelum sempet mikir.\n\n"
            "Contoh pembuka lemah: \"Halo semuanya, kali ini aku mau share…\" → di-skip.\n"
            "Contoh pembuka kuat: \"Berhenti bayar joki iklan. Ini cara ngiklan sendiri.\" → nyangkut.\n\n"
            "PR kamu hari ini: tulis ulang 1 pembuka video kamu, buat biar kalimat pertamanya langsung nyentil masalah atau rasa penasaran. Sisanya nomor dua."
        ),
    ),
    SeedPost(
        day=3,
        week=1,
        post_type="VALUE",
        title='MINDSET "1 ORANG = 1 TIM"',
        body=(
            "Dulu, buat jualan online serius, kamu butuh tim: ada yang bikin iklan, ada editor video, ada yang nulis caption, ada yang analisa data. Mahal, ribet, lambat.\n\n"
            "Sekarang beda. Satu orang yang ngerti tools-nya bisa ngerjain semua itu sendirian — dan lebih cepet.\n\n"
            "Tapi ini yang sering disalahpahami: bukan berarti kamu harus kerja lebih keras sampe begadang. Justru sebaliknya — kamu kerja lebih PINTER, bukan lebih banyak.\n\n"
            "Yang ketinggalan bukan yang ga punya tim, tapi yang masih nolak belajar tools-nya. Dunia ga nungguin."
        ),
    ),
    SeedPost(
        day=4,
        week=1,
        post_type="PROMO",
        title="PROMPT GEMINI",
        body=(
            "Kebanyakan orang pake AI masih \"tolong buatin…\". Hasilnya ya seadanya.\n"
            "Panduan Prompt Gemini: dari prompt asal jadi hasil rapi yang bikin orang ngira kamu punya tim.\n"
            "79rb\n"
            "👉 https://akbaralatas.com/produk/prompt-engineering-gemini"
        ),
        cta_url="https://akbaralatas.com/produk/prompt-engineering-gemini",
        cta_label="👉 Ambil Panduan Prompt Gemini",
    ),
    SeedPost(
        day=5,
        week=1,
        post_type="VALUE",
        title="KESALAHAN #1 PEMULA IKLAN",
        body=(
            "Ini kesalahan yang paling sering bikin orang nyerah: matiin iklan baru jalan sehari karena \"kayaknya ga laku\".\n\n"
            "Masalahnya, algoritma Meta itu butuh waktu belajar dulu — namanya learning phase. Hari pertama dia masih nyari-nyari siapa yang cocok sama iklan kamu. Datanya belum stabil. Mutusin di hari pertama itu kayak nilai masakan pas baru 5 menit dimasak.\n\n"
            "Yang bener: kasih waktu 2-3 hari, kumpulin minimal beberapa puluh klik, baru baca datanya. Lihat CTR, lihat cost per hasil, baru putusin lanjut atau stop.\n\n"
            "Buru-buru = buang duit sekaligus buang iklan yang sebenernya bisa menang."
        ),
    ),
    SeedPost(
        day=6,
        week=1,
        post_type="PROMO",
        title="AI TIMELAPSE",
        body=(
            "Video timelapse AI yang rame di FYP itu? Kamu bisa bikin sendiri. 🎬\n"
            "Tutorial + tools-nya lengkap, ga perlu skill edit.\n"
            "79rb\n"
            "👉 https://akbaralatas.com/produk/ai-timelapse"
        ),
        cta_url="https://akbaralatas.com/produk/ai-timelapse",
        cta_label="🎬 Ambil Tutorial AI Timelapse",
    ),
    SeedPost(
        day=7,
        week=1,
        post_type="PROMO",
        title="BUNDLE PAKET MASTER AI",
        body=(
            "Mau komplit sekalian? 🎁 Iklan FB + Iklan TikTok + Video AI + Animasi AI, 4 panduan jadi 1.\n"
            "Satuan 370rb — hari ini 299rb, akses selamanya.\n"
            "👉 https://akbaralatas.com/produk/paket-master-ai"
        ),
        cta_url="https://akbaralatas.com/produk/paket-master-ai",
        cta_label="🎁 Ambil Bundle Paket Master AI",
    ),
    # --- MINGGU 2 ---
    SeedPost(
        day=8,
        week=2,
        post_type="VALUE",
        title='YANG GA DILIAT DARI IKLAN "MENANG"',
        body=(
            "Orang suka liat satu iklan yang viral terus mikir \"enak ya, dia mah bakat\".\n\n"
            "Padahal yang ga keliatan: di belakang 1 iklan yang menang itu, ada 5-10 yang gagal duluan. Yang di-scroll, yang CTR-nya jeblok, yang ga ada closing.\n\n"
            "Bedanya orang yang berhasil sama yang berhenti bukan bakat — tapi yang satu terus nyoba sambil baca data, yang satu nyerah di percobaan ketiga.\n\n"
            "Jadi kalo iklan kamu belum nemu yang menang, itu bukan tanda kamu ga bisa. Itu bagian normal dari prosesnya. Gagal itu data, bukan vonis. Terusin."
        ),
    ),
    SeedPost(
        day=9,
        week=2,
        post_type="PROMO",
        title="MASTER TIKTOK ADS",
        body=(
            "TikTok Ads beda main sama FB. Asal pindah, budget kebakar.\n"
            "Setting campaign, targeting, sampe duplikat iklan yang udah menang — dibantu Claude.\n"
            "97rb\n"
            "👉 https://akbaralatas.com/produk/master-tiktok-ads"
        ),
        cta_url="https://akbaralatas.com/produk/master-tiktok-ads",
        cta_label="👉 Ambil Master TikTok Ads",
    ),
    SeedPost(
        day=10,
        week=2,
        post_type="VALUE",
        title="RAHASIA PROMPT YANG BAGUS",
        body=(
            "Kualitas jawaban AI itu 90% ditentuin sama cara kamu nanya. Ini bedanya:\n"
            "❌ \"buatin caption jualan.\"\n"
            "✅ \"buatin 5 caption jualan [produk], target [ibu rumah tangga], gaya santai, hook nyentil di kalimat pertama, akhiri dengan CTA beli.\"\n\n"
            "Liat bedanya? Yang kedua ngasih AI: produk apa, buat siapa, gaya apa, strukturnya gimana. Makin jelas kamu kasih konteks, makin bagus dan makin \"kamu banget\" hasilnya.\n\n"
            "Rumus gampangnya: Tugas + Untuk siapa + Gaya + Format. Simpen 4 kata ini, pake tiap kali nyuruh AI. Hasilnya langsung beda."
        ),
    ),
    SeedPost(
        day=11,
        week=2,
        post_type="PROMO",
        title="MASTER GOOGLE FLOW",
        body=(
            "Bikin video iklan tanpa kamera, editor, atau talent. 🎥\n"
            "Full pakai AI, dari ide sampe jadi.\n"
            "97rb\n"
            "👉 https://akbaralatas.com/produk/master-google-flow"
        ),
        cta_url="https://akbaralatas.com/produk/master-google-flow",
        cta_label="🎥 Ambil Master Google Flow",
    ),
    SeedPost(
        day=12,
        week=2,
        post_type="VALUE",
        title="KENAPA KECEPATAN ITU SENJATA",
        body=(
            "Cara lama bikin konten: brief ke editor → nunggu 3 hari → revisi → nunggu lagi 2 hari. Seminggu buat 1 video.\n"
            "Cara sekarang: ketik → 10 menit jadi → ga cocok? revisi detik itu juga.\n\n"
            "Kenapa ini penting banget? Karena di iklan, yang menang itu yang bisa NYOBA paling banyak. Makin cepet kamu bisa produksi, makin banyak variasi yang bisa diuji, makin cepet nemu yang nembus.\n\n"
            "Orang yang bisa bikin 10 video seminggu bakal ninggalin orang yang cuma bisa bikin 1 — bukan karena lebih berbakat, tapi karena dapet lebih banyak kesempatan menang. Kecepatan sekarang jadi keunggulan paling murah yang bisa kamu punya."
        ),
    ),
    SeedPost(
        day=13,
        week=2,
        post_type="PROMO",
        title="VIDEO ANIMASI AI (REMOTION 2D)",
        body=(
            "Pengen bikin video animasi sendiri tapi ga bisa desain? Bisa, pakai Claude. ✨\n"
            "Tutorial video + ebook lengkap, dari nol.\n"
            "79rb\n"
            "👉 https://akbaralatas.com/produk/video-iklan-2d-ai"
        ),
        cta_url="https://akbaralatas.com/produk/video-iklan-2d-ai",
        cta_label="✨ Ambil Video Animasi AI",
    ),
    SeedPost(
        day=14,
        week=2,
        post_type="PROMO",
        title="URGENSI AKHIR PEKAN",
        body=(
            "Yang nunda minggu lalu, sekarang nanya \"masih promo ga?\" 😅\n"
            "Harga promo rilis bisa naik kapan aja. Yang udah ambil udah praktek.\n"
            "Lihat semua produk\n"
            "👉 https://akbaralatas.com/paket-promo"
        ),
        cta_url="https://akbaralatas.com/paket-promo",
        cta_label="👉 Lihat Semua Produk Promo",
    ),
    # --- MINGGU 3 ---
    SeedPost(
        day=15,
        week=3,
        post_type="VALUE",
        title="KAMU GA NYARI IKLAN MENANG — KAMU NEMU",
        body=(
            "Ini salah paham paling mahal: orang mikir harus \"mikir keras\" sampe nemu ide iklan yang sempurna, baru jalan. Akhirnya mentok, ga jalan-jalan.\n\n"
            "Scaler besar mainnya beda. Mereka ga nebak mana yang bakal menang — mereka bikin 3-5 variasi, kasih budget kecil ke masing-masing, terus biarin DATA yang milih. Yang perform dinaikin, yang jeblok dimatiin.\n\n"
            "Jadi berhenti nunggu ide \"pasti menang\". Ga ada. Yang ada cuma nguji cepet, baca hasil, ulangi. Iklan menang itu ketemu di lapangan, bukan di kepala.\n\n"
            "Mulai dari 3 variasi hari ini. Biar data yang ngomong, bukan perasaan kamu."
        ),
    ),
    SeedPost(
        day=16,
        week=3,
        post_type="PROMO",
        title="MASTER CLAUDE ADS (ANGLE BEDA)",
        body=(
            "Bayar joki iklan 1-2 juta/bulan? Mending bisa ngiklan sendiri.\n"
            "Dari nol sampe bisa analisa hasil sendiri.\n"
            "Sekali bayar 97rb\n"
            "👉 https://akbaralatas.com/produk/master-claude-ads"
        ),
        cta_url="https://akbaralatas.com/produk/master-claude-ads",
        cta_label="🔥 Ambil Master Claude Ads",
    ),
    SeedPost(
        day=17,
        week=3,
        post_type="VALUE",
        title="CTR TINGGI TAPI GA ADA YANG BELI?",
        body=(
            "Ini kejadian yang bikin banyak orang bingung dan salah benerin. Iklan rame diklik, tapi penjualan nol. Terus mereka malah ganti-ganti iklan — padahal iklannya udah bagus.\n\n"
            "Kuncinya: pisahin tugas. IKLAN tugasnya cuma satu — narik orang buat ngeklik. CLOSING itu tugas halaman jualan (landing page). Dua hal beda.\n\n"
            "Kalo klik banyak tapi ga ada beli, berarti masalahnya BUKAN di iklan — tapi di halaman: mungkin harganya ga jelas, penawarannya ga meyakinkan, atau checkout-nya ribet/error.\n\n"
            "Jadi lain kali sebelum ganti iklan, tanya dulu: ini masalah klik, atau masalah closing? Salah diagnosa = benerin yang ga rusak, yang rusak dibiarin."
        ),
    ),
    SeedPost(
        day=18,
        week=3,
        post_type="PROMO",
        title="AI FOTO LEVEL UP",
        body=(
            "Foto produk ala studio, modal HP + AI. 📸 Ga perlu bayar fotografer.\n"
            "Cuma 35rb\n"
            "👉 https://akbaralatas.com/produk/ai-foto-level-up"
        ),
        cta_url="https://akbaralatas.com/produk/ai-foto-level-up",
        cta_label="📸 Ambil AI Foto Level Up",
    ),
    SeedPost(
        day=19,
        week=3,
        post_type="VALUE",
        title="TRIK HEMAT: DAUR ULANG YANG UDAH ADA",
        body=(
            "Kamu ga perlu selalu bikin konten dari nol. Yang capek itu di situ, dan sering ga perlu.\n\n"
            "Coba ini: ambil 1 video kamu yang paling banyak ditonton — yang udah kebukti disukai orang. Bikin 3 versi, tiap versi ganti cuma PEMBUKA-nya (3 detik pertama) dengan sudut berbeda.\n\n"
            "Di mata algoritma, itu dihitung 3 iklan \"baru\", padahal badan videonya sama. Modal konten yang udah ada, kamu dapet 3 peluang menang baru — tanpa syuting ulang.\n\n"
            "Prinsipnya: jangan buang yang udah perform. Peres sampe kering, baru bikin baru. Hemat waktu, hemat tenaga, nambah hasil."
        ),
    ),
    SeedPost(
        day=20,
        week=3,
        post_type="PROMO",
        title="PROMPT GEMINI (ANGLE BEDA)",
        body=(
            "AI bukan ajaib — tapi yang tau cara nyuruhnya, keliatan kayak punya tim.\n"
            "Kuasai promptnya, kuasai hasilnya.\n"
            "79rb\n"
            "👉 https://akbaralatas.com/produk/prompt-engineering-gemini"
        ),
        cta_url="https://akbaralatas.com/produk/prompt-engineering-gemini",
        cta_label="👉 Ambil Panduan Prompt Gemini",
    ),
    SeedPost(
        day=21,
        week=3,
        post_type="PROMO",
        title="BUNDLE PAKET MASTER AI",
        body=(
            "Daripada beli satu-satu, langsung komplit. 📦\n"
            "4 skill dalam 1 paket. Hemat 71rb, akses selamanya.\n"
            "299rb\n"
            "👉 https://akbaralatas.com/produk/paket-master-ai"
        ),
        cta_url="https://akbaralatas.com/produk/paket-master-ai",
        cta_label="📦 Ambil Bundle Paket Master AI",
    ),
    # --- MINGGU 4 ---
    SeedPost(
        day=22,
        week=4,
        post_type="VALUE",
        title='MITOS "HARUS BANYAK FOLLOWERS DULU"',
        body=(
            "Banyak yang nunda jualan karena ngerasa \"followers gw masih dikit, belum pantes jualan\". Padahal ini salah kaprah yang bikin rugi.\n\n"
            "Yang nentuin omzet jualan online itu bukan jumlah followers — tapi IKLAN dan PENAWARAN. Iklan nentuin siapa yang liat, penawaran nentuin mereka beli apa engga.\n\n"
            "Buktinya banyak: akun followers sedikit tapi omzetnya jalan, karena iklannya tepat sasaran.\n"
            "Sebaliknya, akun followers banyak tapi jualan sepi, karena cuma rame doang.\n\n"
            "Jadi kalo kamu nunggu followers banyak dulu baru mulai — kamu ketuker fokus. Followers itu bonus. Yang bikin duit itu iklan + penawaran yang bener. Mulai dari situ."
        ),
    ),
    SeedPost(
        day=23,
        week=4,
        post_type="PROMO",
        title="AI TIMELAPSE (ANGLE BEDA)",
        body=(
            "Konten yang bikin orang \"kok bisa?\" itu paling gampang viral.\n"
            "Timelapse AI salah satunya — kamu bisa bikin sendiri hari ini.\n"
            "79rb\n"
            "👉 https://akbaralatas.com/produk/ai-timelapse"
        ),
        cta_url="https://akbaralatas.com/produk/ai-timelapse",
        cta_label="🎬 Ambil Tutorial AI Timelapse",
    ),
    SeedPost(
        day=24,
        week=4,
        post_type="VALUE",
        title="YANG BIKIN GAGAL: BERHENTI KECEPETAN",
        body=(
            "Mau tau alasan nomor satu orang gagal jualan online? Bukan kurang pinter, bukan kurang modal. Tapi berhenti pas lagi deket sama hasil.\n\n"
            "Minggu pertama sepi itu NORMAL. Iklan belum stabil, orang belum kenal, sistem belum nemu ritmenya. Tapi di titik ini banyak yang mikir \"ah ga works nih\" terus berhenti.\n\n"
            "Padahal yang bertahan — sambil terus perbaiki, bukan ngulang hal yang sama — itu yang akhirnya nemu polanya. Dan begitu nemu, biasanya nyesel kenapa hampir nyerah.\n\n"
            "Konsisten itu bukan ngerjain hal yang sama terus. Tapi terus jalan sambil benerin. Jangan berhenti pas lampu di ujung terowongan udah keliatan."
        ),
    ),
    SeedPost(
        day=25,
        week=4,
        post_type="PROMO",
        title="MASTER TIKTOK ADS (ANGLE BEDA)",
        body=(
            "TikTok pasar paling rame sekarang — tapi paling cepet bakar budget kalo ngasal.\n"
            "Pelajari sistemnya dulu, baru main.\n"
            "97rb\n"
            "👉 https://akbaralatas.com/produk/master-tiktok-ads"
        ),
        cta_url="https://akbaralatas.com/produk/master-tiktok-ads",
        cta_label="👉 Ambil Master TikTok Ads",
    ),
    SeedPost(
        day=26,
        week=4,
        post_type="VALUE",
        title='"TOOLS AI APA YANG PALING BAGUS?"',
        body=(
            "Ini pertanyaan yang paling sering gw denger. Dan jawaban jujurnya mungkin ga enak: tools-nya nomor dua.\n\n"
            "Yang nomor satu itu TAU MAU NGAPAIN. AI secanggih apapun di tangan orang yang ga punya arah = tetep nol. Kayak ngasih mobil balap ke orang yang ga bisa nyetir.\n\n"
            "Gw sering liat orang gonta-ganti tools, langganan ini-itu, tapi hasilnya gitu-gitu aja. Masalahnya bukan di tools — tapi mereka ga tau mau bikin apa, buat siapa, dijual gimana.\n\n"
            "Jadi sebelum pusing milih tools, bereskan dulu arahnya: mau jual apa, ke siapa, pake konten model apa. Begitu arahnya jelas, tools apapun jadi senjata. Arah dulu, baru alat."
        ),
    ),
    SeedPost(
        day=27,
        week=4,
        post_type="PROMO",
        title="MASTER GOOGLE FLOW (ANGLE BEDA)",
        body=(
            "1 ide → video jadi, tanpa syuting. Itu yang bikin orang bisa produksi tiap hari.\n"
            "Master Google Flow ngajarin caranya.\n"
            "97rb\n"
            "👉 https://akbaralatas.com/produk/master-google-flow"
        ),
        cta_url="https://akbaralatas.com/produk/master-google-flow",
        cta_label="🎥 Ambil Master Google Flow",
    ),
    SeedPost(
        day=28,
        week=4,
        post_type="VALUE",
        title="BUAT YANG BARU GABUNG",
        body=(
            "Ringkasan buat kamu yang baru join channel ini: di sini kamu belajar bikin konten, iklan, sama video pakai AI — tanpa tim, tanpa skill desain, tanpa pengalaman.\n\n"
            "Tiap hari gw share tips yang bisa langsung dipraktekin. Coba scroll ke atas, banyak yang gratis dan bisa kamu pakai hari ini juga.\n\n"
            "Kalo udah ngerasa kebantu sama yang gratis, versi lengkap tiap topik ada produknya — biar kamu ga belajar mahal lewat trial-error sendiri.\n"
            "Lihat semua panduannya\n"
            "👉 https://akbaralatas.com/paket-promo"
        ),
        cta_url="https://akbaralatas.com/paket-promo",
        cta_label="👉 Lihat Semua Panduan",
    ),
    SeedPost(
        day=29,
        week=4,
        post_type="PROMO",
        title="BUNDLE + URGENSI",
        body=(
            "Akhir bulan nih. Yang dari kemarin naro di \"keranjang pikiran\" — ini reminder. 😄\n"
            "Paket komplit 299rb (normal 370rb), akses selamanya.\n"
            "👉 https://akbaralatas.com/produk/paket-master-ai"
        ),
        cta_url="https://akbaralatas.com/produk/paket-master-ai",
        cta_label="🎁 Ambil Paket Komplit 299rb",
    ),
    SeedPost(
        day=30,
        week=4,
        post_type="VALUE",
        title="PERTANYAAN YANG SEBENERNYA",
        body=(
            "Satu bulan terakhir kamu udah dapet puluhan tips gratis di sini. Tentang hook, prompt, iklan, konten, mindset. Semua udah dibagiin.\n\n"
            "Tapi gw mau jujur: ilmu doang ga ngubah apa-apa. Yang ngubah itu praktek.\n\n"
            "Pertanyaannya bukan lagi \"tools-nya apa\" atau \"caranya gimana\" — itu udah banyak di atas.\n"
            "Pertanyaannya: KAPAN kamu mulai?\n\n"
            "Karena yang mulai hari ini, bulan depan udah jauh di depan yang masih nonton doang sambil nyimpen tutorial \"buat nanti\". Dan \"nanti\" itu sering ga pernah dateng. Gas dari hal kecil, hari ini. 🚀"
        ),
    ),
]

SEED_BY_DAY: dict[int, SeedPost] = {post.day: post for post in DEFAULT_POSTS}
