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
    id: "landing-page",
    name: "Landing Page",
    shortDescription: "Satu halaman yang mengarahkan pengunjung ke satu tindakan.",
    fitFor: "Kampanye iklan, peluncuran produk, dan pendaftaran calon pelanggan.",
    description:
      "Landing page fokus konversi untuk kampanye pemasaran, peluncuran produk, atau pencarian calon pelanggan. Dirancang dengan struktur AIDA, copywriting persuasif, dan ajakan bertindak yang jelas.",
    price: 1500000,
    originalPrice: 1500000,
    features: [
      "1 halaman fokus konversi",
      "Copywriting dasar dari materi klien",
      "Tampilan responsif HP & desktop",
      "Tombol WhatsApp & formulir kontak",
      "Maksimal 2x revisi minor",
    ],
    ctaText: "Mulai Landing Page",
    timeline: "5–7 hari kerja",
    category: "landing-page",
  },
  {
    id: "company-profile",
    name: "Company Profile",
    shortDescription: "Profil perusahaan yang menjelaskan siapa Anda dalam satu halaman.",
    fitFor: "UMKM, klinik, kantor jasa, dan perusahaan yang butuh kehadiran online yang kredibel.",
    description:
      "Website profil perusahaan modern untuk menampilkan profil, visi misi, tim, produk atau jasa, galeri, dan kontak. Cocok untuk UMKM, startup, dan perusahaan yang butuh kehadiran online yang kredibel.",
    price: 2500000,
    originalPrice: 2500000,
    features: [
      "1 halaman lengkap (hingga 5 section utama: Beranda, Tentang, Layanan, Galeri, Kontak)",
      "Desain mengikuti logo & warna brand",
      "Peta lokasi & jam buka",
      "Tombol WhatsApp & formulir kontak",
      "Maksimal 2–3x revisi minor",
    ],
    ctaText: "Mulai Company Profile",
    timeline: "7–14 hari kerja",
    category: "company-profile",
  },
  {
    id: "product-catalog",
    name: "Katalog Produk",
    shortDescription: "Katalog yang bisa disaring, lalu dipesan lewat WhatsApp.",
    fitFor: "Retail, grosir, dan distributor dengan produk lebih dari sepuluh.",
    description:
      "Katalog produk digital dengan filter kategori, pencarian, detail produk, keranjang sederhana, dan checkout lewat WhatsApp. Cocok untuk retail, grosir, dan distributor.",
    price: 4500000,
    originalPrice: 4500000,
    features: [
      "Filter kategori/ukuran/warna/harga",
      "Pencarian & detail produk dengan galeri",
      "Keranjang & checkout langsung ke WhatsApp",
      "Dashboard admin dasar untuk kelola produk & kategori",
      "Maksimal 2–3x revisi minor",
    ],
    ctaText: "Mulai Katalog Produk",
    timeline: "14–21 hari kerja",
    category: "product-catalog",
  },
  {
    id: "custom",
    name: "Pengembangan Khusus",
    shortDescription: "Sistem yang dibuat mengikuti cara kerja Anda.",
    fitFor: "Dasbor, booking, membership, portal berita, atau integrasi API.",
    description:
      "Pengembangan website khusus untuk kebutuhan spesifik: dasbor admin, sistem booking, portal berita, membership, atau integrasi API eksternal. Dibangun dengan Next.js/React dan database.",
    price: 8000000,
    originalPrice: 8000000,
    startsFrom: true,
    features: [
      "Wajib briefing & analisis kebutuhan sebelum kesepakatan",
      "Arsitektur & database custom",
      "Sistem login & hak akses",
      "Dashboard & laporan khusus",
      "Integrasi API / pembayaran sesuai kebutuhan",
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
