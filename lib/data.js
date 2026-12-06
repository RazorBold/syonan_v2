export const CONTACT = {
  wa: '+62 858-7702-8913',
  waLink: 'https://wa.me/6285877028913',
  email: 'nurhayatialismi@gmail.com',
  hours: 'Senin – Sabtu, 08.00 – 20.00 WIB',
};

export const CATEGORIES = [
  { key: 'all', label: 'Semua' },
  { key: 'dashboard', label: 'Dashboard & IoT' },
  { key: 'web', label: 'Website & Aplikasi' },
  { key: 'brand', label: 'Branding, F&B & Properti' },
];

// img: screenshot (public/work/f-*.png), mock: 3D mockup (public/work/m-*.png)
export const PROJECTS = [
  { id: 'pdam', title: 'Smart Water Meter PDAM', cat: 'dashboard', service: 'Dashboard & IoT Monitoring', img: 'f-pdam', mock: 'm-pdam',
    desc: 'Monitoring pemakaian air, status perangkat, alarm, peta pelanggan, dan top customer.',
    feats: ['Peta sebaran titik pelanggan', 'Panel alarm dan notifikasi', 'Ringkasan pemakaian & status perangkat', 'Daftar top customer'] },
  { id: 'fleet', title: 'Fleet & Container Tracking', cat: 'dashboard', service: 'Dashboard & IoT Monitoring', img: 'f-fleet', mock: 'm-fleet',
    desc: 'Live monitoring armada dan container: peta, status perangkat, serta alarm operasional.',
    feats: ['Pelacakan posisi armada di peta', 'Status perangkat per unit', 'Alarm operasional', 'Ringkasan performa perjalanan'] },
  { id: 'burntbutter', title: 'Burnt Butter Order Management', cat: 'dashboard', service: 'Website & Aplikasi', img: 'f-burntbutter', mock: 'm-burntbutter', extra: ['f-bb-login'],
    desc: 'Sistem order internal: pesanan, pembayaran, produksi, packaging, hingga kalender pengiriman.',
    feats: ['Kalender pengiriman harian', 'Ringkasan pesanan & pembayaran', 'Alur produksi dan packaging', 'Halaman login bertema brand'] },
  { id: 'ticket', title: 'Operational Ticket Dashboard', cat: 'dashboard', service: 'Dashboard & IoT Monitoring', img: 'f-ticket', mock: 'm-ticket',
    desc: 'Monitoring tiket pekerjaan, status penanganan, durasi, dan daftar issue.',
    feats: ['Status tiket per tahap', 'Durasi penanganan', 'Daftar issue berjalan', 'Ringkasan beban kerja tim'] },
  { id: 'excel', title: 'Excel Recovery Dashboard', cat: 'dashboard', service: 'Excel & Otomasi Data', img: 'f-excel', mock: 'm-excel',
    desc: 'Dashboard Excel untuk KPI/recovery, tren MTD/YTD, perbandingan area, dan data operasional.',
    feats: ['Tren MTD dan YTD', 'Perbandingan performa antar area', 'Ringkasan KPI dalam satu lembar', 'Dibangun di atas Excel'] },

  { id: 'hyarta', title: 'Hyarta Ecovillage', cat: 'web', service: 'Website & Aplikasi', img: 'f-hyarta',
    desc: 'Website properti eco-village dengan model 3D 360°, sinematik tour, dan denah kawasan.',
    feats: ['Hero sinematik full-bleed', 'Akses model 3D & video tour', 'Denah lokasi & tipe rumah', 'Jadwalkan visit'] },
  { id: 'nexora', title: 'Nexora IoT Solutions', cat: 'web', service: 'Website & Aplikasi', img: 'f-nexora',
    desc: 'Company website solusi IoT end-to-end dengan nuansa telemetri real-time.',
    feats: ['Ticker telemetri live', 'Navigasi bernomor', 'Slider solusi', 'Tema gelap industrial'] },
  { id: 'kemenhaji', title: 'Kementerian Haji — Portal', cat: 'web', service: 'Website & Aplikasi', img: 'f-kemenhaji',
    desc: 'Konsep portal layanan instansi dengan akses cepat layanan jemaah.',
    feats: ['Panel layanan cepat', 'Slider informasi', 'Bilingual ID / EN', 'Nilai institusi'] },
  { id: 'bb-store', title: 'Burnt Butter Store', cat: 'web', service: 'Website & Aplikasi', img: 'f-bb-store',
    desc: 'Website toko pasta rumahan dengan menu, cek status pesanan, dan keranjang.',
    feats: ['Hero editorial hangat', 'Menu & keranjang', 'Cek status pesanan', 'Ikon nilai produk'] },
  { id: 'wedding', title: 'Wayan & Putri', cat: 'web', service: 'Website & Aplikasi', img: 'f-wedding',
    desc: 'Undangan pernikahan digital adat Bali dengan galeri, acara, dan ucapan.',
    feats: ['Hero sinematik', 'Musik latar', 'Galeri & detail acara', 'Kolom ucapan tamu'] },
  { id: 'pos', title: 'Synona POS', cat: 'web', service: 'Website & Aplikasi', img: 'f-pos', mock: 'm-pos',
    desc: 'Antarmuka aplikasi POS: katalog produk, kategori, keranjang, dan transaksi.',
    feats: ['Katalog produk dengan kategori', 'Alur keranjang dan pembayaran', 'Siap pakai di layar kasir', 'Dasar pengelolaan stok'] },
  { id: 'porto-syaiful', title: 'Website Portofolio Personal', cat: 'web', service: 'Website & Aplikasi', img: 'f-porto-syaiful', mock: 'm-porto-syaiful',
    desc: 'Landing page portofolio bertema gelap dengan hero karakter 3D dan status ketersediaan kerja.',
    feats: ['Hero ilustrasi 3D & aksen neon', 'Badge status kerja', 'Navigasi satu halaman', 'Tautan sosial menetap'] },
  { id: 'porto-iot', title: 'Website Portofolio — IoT & AI', cat: 'web', service: 'Website & Aplikasi', img: 'f-porto-iot', mock: 'm-porto-iot',
    desc: 'Portofolio solution architect dengan hero tipografi besar dan ringkasan keahlian.',
    feats: ['Hero tipografi besar', 'Badge peran profesional', 'Strip ringkasan pengalaman', 'Tag keahlian'] },
  { id: 'ferdinan', title: 'Ferdinan — Editorial Portfolio', cat: 'web', service: 'Website & Aplikasi', img: 'f-ferdinan', mock: 'm-ferdinan',
    desc: 'Portofolio jurnalis dengan kartu ID interaktif dan nuansa meja redaksi.',
    feats: ['Kartu ID interaktif', 'Tipografi nama raksasa', 'Bilingual ID / EN', 'Tema hijau editorial'] },
  { id: 'agusta', title: 'Agusta — Portal Penawaran', cat: 'web', service: 'Website & Aplikasi', img: 'f-agusta', mock: 'm-agusta',
    desc: 'Portal internal dari katalog sampai surat penawaran bertanda tangan.',
    feats: ['Login per peran', 'Katalog produk', 'Surat penawaran otomatis', 'Status persetujuan'] },
  { id: 'smk', title: 'SMK Muhammadiyah Ponpes Kudus', cat: 'web', service: 'Website & Aplikasi', img: 'f-smk', mock: 'm-smk',
    desc: 'Landing page sekolah: profil, program keahlian, berita, dan pendaftaran siswa baru.',
    feats: ['Hero editorial aksen kuning', 'Ajakan PPDB', 'Profil & berita kegiatan', 'Footer lengkap'] },
  { id: 'skripsi', title: 'SkripsiEngineer', cat: 'web', service: 'Website & Aplikasi', img: 'f-skripsi', mock: 'm-skripsi',
    desc: 'Landing page bimbingan skripsi teknik & sains dengan pengajuan kelas.',
    feats: ['Tiga nilai utama layanan', 'Form pilih bidang', 'Navigasi kelas & testimoni', 'Jalur masuk & daftar'] },

  { id: 'wahyujaya', title: 'Wahyu Jaya Group — 30 Years', cat: 'brand', service: 'Branding & Desain Grafis', img: 'f-wahyujaya', mock: 'm-wahyujaya',
    desc: 'Visual korporat perjalanan bisnis, manufaktur, distribusi, dan area operasional.',
    feats: ['Narasi perjalanan 30 tahun', 'Visual manufaktur & distribusi', 'Peta area operasional', 'Gaya korporat konsisten'] },
  { id: 'kalani', title: 'Kalani Villas — Sales Poster', cat: 'brand', service: 'Properti & Real Estate', img: 'f-kalani', mock: 'm-kalani',
    desc: 'Poster promosi penjualan villa dengan harga, fasilitas, dan informasi kontak.',
    feats: ['Harga sebagai fokus utama', 'Daftar fasilitas', 'Informasi kontak & QR', 'Siap unggah ke sosial media'] },
  { id: 'flavory', title: 'Flavory Brand Identity', cat: 'brand', service: 'Branding & Desain Grafis', img: 'f-flavory', mock: 'm-flavory',
    desc: 'Logo, palet warna, penerapan logo, dan arah visual untuk brand minuman.',
    feats: ['Logo utama & variasi', 'Palet warna brand', 'Contoh penerapan logo', 'Arah visual kemasan'] },
  { id: 'wanpaku', title: 'Wanpaku Sandwich', cat: 'brand', service: 'F&B & Product Marketing', img: 'f-wanpaku', mock: 'm-wanpaku',
    desc: 'Desain menu sandwich dengan pilihan varian, harga, dan ajakan pemesanan.',
    feats: ['Pilihan varian produk', 'Harga jelas terbaca', 'Foto produk sebagai fokus', 'Call to action'] },
  { id: 'alurtha', title: 'AlurTha Corporate Identity', cat: 'brand', service: 'Branding & Desain Grafis', img: 'f-alurtha', mock: 'm-alurtha',
    desc: 'Identitas visual konsultan pajak & keuangan: kartu nama, company profile, konten brand.',
    feats: ['Logo & identitas visual', 'Kartu nama', 'Company profile', 'Template konten brand'] },
  { id: 'skin', title: 'The Skin Committee — Company Profile', cat: 'brand', service: 'Branding & Desain Grafis', img: 'f-skin', mock: 'm-skin',
    desc: 'Presentasi company profile klinik estetika dengan gaya editorial yang tenang.',
    feats: ['Positioning brand', 'Visi-misi', 'Latar belakang brand', 'Gaya editorial'] },
  { id: 'deck', title: 'Ferdinan — Journalism Deck', cat: 'brand', service: 'Branding & Desain Grafis', img: 'f-deck-cover', extra: ['f-deck-stats'],
    desc: 'Deck portofolio jurnalis: cover sinematik dan visualisasi data produktivitas redaksi.',
    feats: ['Cover sinematik', 'Visualisasi data produksi berita', 'Tipografi editorial tegas', 'Siap presentasi'] },
];

export const HERO_RING = ['nexora', 'wahyujaya', 'pdam', 'kalani', 'wedding', 'flavory', 'fleet', 'hyarta', 'smk', 'ferdinan', 'bb-store', 'deck'];

export const SERVICES = [
  { n: 4, t: 'Dashboard & IoT Monitoring', d: 'Pantau perangkat, armada, kamera, dan operasional lapangan dari satu layar.', l: ['Dashboard monitoring real-time', 'Analitik CCTV berbasis AI', 'Visualisasi data & peta sebaran', 'Status perangkat & notifikasi alarm', 'Laporan operasional berkala'], cat: 'dashboard' },
  { n: 12, t: 'Website & Aplikasi', d: 'Company profile, landing page, hingga aplikasi bisnis seperti POS dan inventori.', l: ['Company profile & landing page', 'Website bisnis dan UMKM', 'UI/UX aplikasi web', 'Sistem POS & inventori'], cat: 'web' },
  { n: 1, t: 'Excel & Otomasi Data', d: 'Ubah pekerjaan laporan manual menjadi dashboard dan proses yang otomatis.', l: ['Dashboard Excel profesional', 'Otomasi laporan berulang', 'Formula & data processing', 'KPI tracker & template'], cat: 'dashboard' },
  { n: 5, t: 'Branding & Desain Grafis', d: 'Identitas visual yang konsisten, dari logo sampai materi komunikasi korporat.', l: ['Logo & identitas visual', 'Palet warna & panduan brand', 'Company profile & presentasi', 'Materi komunikasi korporat'], cat: 'brand' },
  { n: 2, t: 'F&B & Product Marketing', d: 'Menu, poster, dan konten produk yang siap tayang di media digital maupun cetak.', l: ['Desain menu & katalog', 'Poster & materi promosi', 'Konten media sosial', 'Visual marketplace / PDP'], cat: 'brand' },
  { n: 1, t: 'Properti & Real Estate', d: 'Materi penjualan properti yang rapi, informatif, dan terlihat premium.', l: ['Poster & banner penjualan', 'Brosur & company profile', 'Presentasi proyek', 'Materi digital promosi'], cat: 'brand' },
];

export const STEPS = [
  ['Konsultasi', 'Kami memahami tujuan, kebutuhan, referensi, dan batasan proyek Anda.'],
  ['Penawaran', 'Ruang lingkup, biaya, timeline, dan deliverables disepakati tertulis.'],
  ['Pengerjaan', 'Desain atau pengembangan dikerjakan sesuai kesepakatan awal.'],
  ['Review & Revisi', 'Masukan Anda ditindaklanjuti dalam batas revisi yang disepakati.'],
  ['Hasil Akhir', 'File hasil diserahkan beserta panduan penggunaan bila relevan.'],
];

export const PLANS = [
  { n: 'Starter', s: 'Kebutuhan sederhana dan proyek pertama.', f: ['Desain atau dokumen dasar', '1 jenis layanan', '2 kali revisi', 'Estimasi 3–5 hari kerja', 'Konsultasi via chat'] },
  { n: 'Standard', s: 'Kebutuhan bisnis yang lebih profesional.', f: ['Desain atau dokumen lebih lengkap', 'Hingga 3 jenis layanan', '3 kali revisi', 'Estimasi 5–7 hari kerja', 'Konsultasi prioritas'], hot: true },
  { n: 'Pro', s: 'Proyek kompleks dan kebutuhan custom.', f: ['Desain atau dokumen custom', 'Hingga 5 jenis layanan', '5 kali revisi', 'Estimasi 7–14 hari kerja', 'Konsultasi prioritas + meeting'] },
  { n: 'Custom', s: 'Kebutuhan khusus dan proyek skala besar.', f: ['Solusi sesuai kebutuhan', 'Jumlah layanan fleksibel', 'Revisi fleksibel', 'Estimasi menyesuaikan', 'Konsultasi intensif'] },
];

export const FAQ = [
  ['Layanan apa saja yang tersedia?', 'Desain & branding, website & aplikasi, dashboard & IoT monitoring, Excel & otomasi data, F&B & product marketing, serta materi properti & real estate.'],
  ['Bagaimana cara memulai proyek?', 'Ceritakan kebutuhan Anda lewat form atau WhatsApp. Kami jadwalkan konsultasi singkat, lalu mengirim penawaran tertulis.'],
  ['Bagaimana penentuan harganya?', 'Harga ditentukan setelah ruang lingkup jelas — jumlah layanan, kompleksitas, dan timeline. Semua dirinci di penawaran.'],
  ['Berapa lama pengerjaannya?', 'Desain sederhana sekitar 3–5 hari kerja; website dan dashboard menyesuaikan lingkup. Timeline disepakati di awal.'],
  ['Apakah bisa meminta revisi?', 'Bisa. Jumlah revisi mengikuti cakupan paket yang disepakati.'],
  ['Apakah domain dan hosting termasuk?', 'Biaya domain, hosting, lisensi, dan layanan pihak ketiga dirinci terpisah di penawaran, tanpa biaya tersembunyi.'],
  ['Apakah menerima proyek custom?', 'Ya, termasuk integrasi perangkat IoT, dashboard khusus, dan sistem internal.'],
  ['Bagaimana cara pembayarannya?', 'Umumnya DP di awal dan pelunasan setelah serah terima. Detail termin ada di penawaran.'],
  ['Apakah tersedia maintenance setelah proyek selesai?', 'Tersedia, sesuai kesepakatan — mulai dari perbaikan kecil hingga maintenance berkala.'],
];
