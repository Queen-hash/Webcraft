export interface Service {
  id: string
  name: string
  description: string
  shortDescription: string
  fitFor: string
  price: number
  originalPrice: number
  features: string[]
  ctaText: string
  timeline: string
  startsFrom?: boolean
  category: "company-profile" | "landing-page" | "product-catalog" | "custom"
}

export const services: Service[] = [
  {
    id: "company-profile",
    name: "Company Profile",
    shortDescription: "Profil perusahaan yang menjelaskan siapa Anda dalam satu halaman.",
    fitFor: "UMKM, klinik, kantor jasa, dan perusahaan yang butuh kehadiran online yang kredibel.",
    description:
      "Website profil perusahaan modern untuk menampilkan profil, visi misi, tim, produk atau jasa, galeri, dan kontak. Cocok untuk UMKM, startup, dan perusahaan yang butuh kehadiran online yang kredibel.",
    price: 3500000,
    originalPrice: 3500000,
    features: [
      "Beranda, tentang, layanan, galeri, dan kontak",
      "Desain mengikuti logo dan warna Anda",
      "Tampil rapi di ponsel dan desktop",
      "Formulir kontak dan tombol WhatsApp",
      "Peta lokasi dan jam buka",
      "Panel admin untuk mengubah kontak dan jam buka",
      "Judul dan deskripsi halaman siap untuk Google",
      "SSL dan hosting 1 tahun",
    ],
    ctaText: "Mulai Company Profile",
    timeline: "10-14 hari kerja",
    category: "company-profile",
  },
  {
    id: "landing-page",
    name: "Landing Page",
    shortDescription: "Satu halaman yang mengarahkan pengunjung ke satu tindakan.",
    fitFor: "Kampanye iklan, peluncuran produk, dan pendaftaran calon pelanggan.",
    description:
      "Landing page fokus konversi untuk kampanye pemasaran, peluncuran produk, atau pencarian calon pelanggan. Dirancang dengan struktur AIDA, copywriting persuasif, dan ajakan bertindak yang jelas.",
    price: 3000000,
    originalPrice: 3000000,
    features: [
      "Struktur dari masalah, solusi, lalu ajakan",
      "Copy yang ditulis ulang untuk produk Anda",
      "Testimoni dan logo dari materi yang Anda kirim",
      "FAQ dan tombol aksi yang selalu terlihat",
      "Formulir calon pelanggan dan pengalihan ke WhatsApp",
      "Siap dipasang GA4, Pixel, dan GTM",
      "Struktur siap diuji A/B",
      "SSL dan hosting 1 tahun",
    ],
    ctaText: "Mulai Landing Page",
    timeline: "7-10 hari kerja",
    category: "landing-page",
  },
  {
    id: "product-catalog",
    name: "Katalog Produk",
    shortDescription: "Katalog yang bisa disaring, lalu dipesan lewat WhatsApp.",
    fitFor: "Retail, grosir, dan distributor dengan produk lebih dari sepuluh.",
    description:
      "Katalog produk digital dengan filter kategori, pencarian, detail produk, keranjang sederhana, dan checkout lewat WhatsApp. Cocok untuk retail, grosir, dan distributor.",
    price: 6000000,
    originalPrice: 6000000,
    features: [
      "Filter kategori, ukuran, warna, dan harga",
      "Pencarian dan detail produk dengan galeri",
      "Keranjang dan pesanan lewat WhatsApp",
      "Varian warna dan ukuran per produk",
      "Dasbor untuk mengelola produk, pesan, dan kategori",
      "Notifikasi pesan baru lewat email atau WhatsApp",
      "Daftar keinginan dan bagikan produk",
      "SSL dan hosting 1 tahun",
    ],
    ctaText: "Mulai Katalog Produk",
    timeline: "14-21 hari kerja",
    category: "product-catalog",
  },
  {
    id: "custom",
    name: "Pengembangan Khusus",
    shortDescription: "Sistem yang dibuat mengikuti cara kerja Anda.",
    fitFor: "Dasbor, booking, membership, portal berita, atau integrasi API.",
    description:
      "Pengembangan website khusus untuk kebutuhan spesifik: dasbor admin, sistem booking, portal berita, membership, atau integrasi API eksternal. Dibangun dengan Next.js/React dan database.",
    price: 12000000,
    originalPrice: 12000000,
    startsFrom: true,
    features: [
      "Arsitektur dan database sesuai kebutuhan",
      "Login dan hak akses per peran",
      "Dasbor dan laporan khusus",
      "Integrasi pembayaran, SMS, atau CRM",
      "Fitur waktu nyata",
      "Pengujian otomatis sebelum rilis",
      "Rilis otomatis lewat GitHub Actions",
      "SSL, hosting, dan garansi bug 30 hari",
    ],
    ctaText: "Diskusikan Proyek Khusus",
    timeline: "Sesuai lingkup",
    category: "custom",
  },
]

export interface ProcessStep {
  id: number
  title: string
  description: string
  details: string[]
  icon: "MessageSquare" | "FileText" | "Code" | "Rocket" | "CheckCircle" | "Palette"
}

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: "Konsultasi dan Riset",
    description:
      "Memahami bisnis, target pasar, dan tujuan website Anda. Konsultasi awal tanpa biaya.",
    details: [
      "Wawancara kebutuhan 30-60 menit",
      "Analisis kompetitor dan pembanding",
      "Rekomendasi struktur dan fitur",
      "Estimasi waktu dan anggaran",
    ],
    icon: "MessageSquare",
  },
  {
    id: 2,
    title: "Desain dan Prototipe",
    description:
      "Membuat wireframe, desain UI, dan prototipe interaktif. Dua putaran revisi desain sampai disetujui.",
    details: [
      "Wireframe awal",
      "Sistem desain UI (warna, tipografi, komponen)",
      "Prototipe interaktif (Figma)",
      "Dua putaran revisi desain",
      "Serah terima ke pengembangan",
    ],
    icon: "Palette",
  },
  {
    id: 3,
    title: "Pengembangan",
    description:
      "Membangun website dengan kode yang rapi, responsif, dan siap SEO. Laporan kemajuan dikirim mingguan.",
    details: [
      "Menyiapkan proyek dan CI/CD",
      "Pengembangan frontend (Next.js/React)",
      "Backend dan database (jika diperlukan)",
      "Integrasi WhatsApp, Maps, dan Analytics",
    ],
    icon: "Code",
  },
  {
    id: 4,
    title: "Pengujian dan Peluncuran",
    description:
      "Uji fungsional, performa, aksesibilitas, dan lintas browser. Peluncuran ke produksi disertai pelatihan.",
    details: [
      "Pengujian fungsional dan UAT",
      "Pemeriksaan performa sebelum peluncuran",
      "Pemeriksaan aksesibilitas (target WCAG AA)",
      "Peluncuran ke produksi dan domain",
      "Pelatihan panel admin (panggilan video)",
    ],
    icon: "Rocket",
  },
  {
    id: 5,
    title: "Dukungan Setelah Peluncuran",
    description:
      "Bukan selesai di peluncuran. Garansi bug 30 hari, lalu paket perawatan opsional.",
    details: [
      "Perbaikan bug 30 hari setelah peluncuran",
      "Panduan update konten mandiri",
      "Pemantauan error selama masa garansi",
      "Paket perawatan bulanan tersedia",
    ],
    icon: "CheckCircle",
  },
]
