export type TransactionStatus = "lunas" | "menunggu" | "gagal"
export type Role = "admin" | "manajer" | "staf"
export type ViewId = "ringkasan" | "transaksi" | "pengguna" | "peran"
export type Permission =
  | "lihat.ringkasan"
  | "lihat.transaksi"
  | "ubah.transaksi"
  | "ekspor"
  | "lihat.pengguna"
  | "kelola.pengguna"
  | "lihat.peran"

export interface Transaction {
  id: string
  customer: string
  email: string
  date: string
  method: string
  status: TransactionStatus
  amount: number
  note: string
}

export type UserStatus = "aktif" | "menunggu" | "nonaktif"

export interface TeamUser {
  id: string
  name: string
  email: string
  role: Role
  status: UserStatus
  lastActive: string
}

export const statusLabel: Record<TransactionStatus, string> = {
  lunas: "Lunas",
  menunggu: "Menunggu",
  gagal: "Gagal",
}

export const userStatusLabel: Record<UserStatus, string> = {
  aktif: "Aktif",
  menunggu: "Menunggu",
  nonaktif: "Nonaktif",
}

export const roleOptions: { id: Role; label: string; description: string; scope: string }[] = [
  {
    id: "admin",
    label: "Admin",
    description: "Akses penuh ke seluruh panel, termasuk mengelola pengguna dan peran.",
    scope: "Semua menu",
  },
  {
    id: "manajer",
    label: "Manajer",
    description: "Melihat seluruh data operasional dan mengubah status transaksi.",
    scope: "Tanpa pengaturan peran",
  },
  {
    id: "staf",
    label: "Staf",
    description: "Membaca ringkasan dan transaksi. Tidak dapat mengubah atau mengekspor data.",
    scope: "Hanya baca",
  },
]

export const roleLabel: Record<Role, string> = {
  admin: "Admin",
  manajer: "Manajer",
  staf: "Staf",
}

export const permissionsByRole: Record<Role, Permission[]> = {
  admin: [
    "lihat.ringkasan",
    "lihat.transaksi",
    "ubah.transaksi",
    "ekspor",
    "lihat.pengguna",
    "kelola.pengguna",
    "lihat.peran",
  ],
  manajer: ["lihat.ringkasan", "lihat.transaksi", "ubah.transaksi", "ekspor", "lihat.pengguna"],
  staf: ["lihat.ringkasan", "lihat.transaksi"],
}

export function can(role: Role, permission: Permission) {
  return permissionsByRole[role].includes(permission)
}

export const navGroups: {
  label: string
  items: { id: ViewId; label: string; permission: Permission; hint: string }[]
}[] = [
  {
    label: "Ruang kerja",
    items: [
      { id: "ringkasan", label: "Ringkasan", permission: "lihat.ringkasan", hint: "Angka utama bulan ini" },
      { id: "transaksi", label: "Transaksi", permission: "lihat.transaksi", hint: "Cari dan tinjau pembayaran" },
    ],
  },
  {
    label: "Akses",
    items: [
      { id: "pengguna", label: "Pengguna", permission: "lihat.pengguna", hint: "Tim dan undangan" },
      { id: "peran", label: "Peran & izin", permission: "lihat.peran", hint: "Batas akses tiap peran" },
    ],
  },
]

export const allNavItems = navGroups.flatMap((group) => group.items)

export const permissionMatrix: { label: string; permission: Permission }[] = [
  { label: "Melihat ringkasan", permission: "lihat.ringkasan" },
  { label: "Melihat transaksi", permission: "lihat.transaksi" },
  { label: "Mengubah status transaksi", permission: "ubah.transaksi" },
  { label: "Mengekspor data", permission: "ekspor" },
  { label: "Melihat daftar pengguna", permission: "lihat.pengguna" },
  { label: "Mengundang dan mengelola pengguna", permission: "kelola.pengguna" },
  { label: "Melihat pengaturan peran", permission: "lihat.peran" },
]

export const revenuePeriodLabel = "1-30 November 2026"

// Nilai dalam juta rupiah. Data contoh, bukan data klien.
export const revenueByDay = [
  14.2, 12.8, 15.6, 13.1, 16.9, 11.4, 9.8, 17.3, 15.1, 14.6, 18.2, 16.4, 19.1, 15.8, 12.9,
  17.7, 20.3, 18.6, 16.1, 19.8, 22.4, 17.2, 14.9, 21.6, 23.1, 19.4, 17.8, 24.2, 21.9, 26.4,
]

export const sampleTransactions: Transaction[] = [
  {
    id: "TRX-2481",
    customer: "Rani Puspita",
    email: "rani@contoh.example",
    date: "2026-11-30T10:24:00",
    method: "Transfer bank",
    status: "lunas",
    amount: 4750000,
    note: "Paket layanan tahunan",
  },
  {
    id: "TRX-2480",
    customer: "Bagus Nugroho",
    email: "bagus@contoh.example",
    date: "2026-11-30T09:12:00",
    method: "QRIS",
    status: "lunas",
    amount: 1280000,
    note: "Pembayaran langganan bulanan",
  },
  {
    id: "TRX-2479",
    customer: "Siti Halimah",
    email: "siti@contoh.example",
    date: "2026-11-29T16:40:00",
    method: "Virtual account",
    status: "menunggu",
    amount: 8900000,
    note: "Menunggu verifikasi transfer",
  },
  {
    id: "TRX-2478",
    customer: "Andi Pratama",
    email: "andi@contoh.example",
    date: "2026-11-29T14:05:00",
    method: "Transfer bank",
    status: "lunas",
    amount: 2150000,
    note: "Perpanjangan layanan",
  },
  {
    id: "TRX-2477",
    customer: "Dewi Lestari",
    email: "dewi@contoh.example",
    date: "2026-11-28T11:33:00",
    method: "QRIS",
    status: "gagal",
    amount: 640000,
    note: "Pembayaran ditolak penerbit",
  },
  {
    id: "TRX-2476",
    customer: "Yusuf Maulana",
    email: "yusuf@contoh.example",
    date: "2026-11-28T10:02:00",
    method: "Virtual account",
    status: "lunas",
    amount: 12400000,
    note: "Paket layanan tahunan",
  },
  {
    id: "TRX-2475",
    customer: "Kartika Sari",
    email: "kartika@contoh.example",
    date: "2026-11-27T15:47:00",
    method: "Transfer bank",
    status: "lunas",
    amount: 3300000,
    note: "Pembelian paket tambahan",
  },
  {
    id: "TRX-2474",
    customer: "Hendra Wijaya",
    email: "hendra@contoh.example",
    date: "2026-11-27T09:20:00",
    method: "Tunai",
    status: "lunas",
    amount: 950000,
    note: "Pembayaran di tempat",
  },
  {
    id: "TRX-2473",
    customer: "Maya Anggraini",
    email: "maya@contoh.example",
    date: "2026-11-26T13:15:00",
    method: "QRIS",
    status: "menunggu",
    amount: 1750000,
    note: "Menunggu konfirmasi manual",
  },
  {
    id: "TRX-2472",
    customer: "Fajar Ramadhan",
    email: "fajar@contoh.example",
    date: "2026-11-26T08:44:00",
    method: "Virtual account",
    status: "lunas",
    amount: 6200000,
    note: "Paket layanan enam bulan",
  },
  {
    id: "TRX-2471",
    customer: "Nadia Safitri",
    email: "nadia@contoh.example",
    date: "2026-11-25T17:21:00",
    method: "Transfer bank",
    status: "lunas",
    amount: 2890000,
    note: "Perpanjangan layanan",
  },
  {
    id: "TRX-2470",
    customer: "Rio Setiawan",
    email: "rio@contoh.example",
    date: "2026-11-25T12:08:00",
    method: "QRIS",
    status: "lunas",
    amount: 1120000,
    note: "Pembayaran langganan bulanan",
  },
  {
    id: "TRX-2469",
    customer: "Laila Kusuma",
    email: "laila@contoh.example",
    date: "2026-11-24T16:02:00",
    method: "Virtual account",
    status: "gagal",
    amount: 4050000,
    note: "Virtual account kedaluwarsa",
  },
  {
    id: "TRX-2468",
    customer: "Arif Budiman",
    email: "arif@contoh.example",
    date: "2026-11-24T10:55:00",
    method: "Tunai",
    status: "lunas",
    amount: 780000,
    note: "Pembayaran di tempat",
  },
  {
    id: "TRX-2467",
    customer: "Putri Amelia",
    email: "putri@contoh.example",
    date: "2026-11-23T14:38:00",
    method: "Transfer bank",
    status: "menunggu",
    amount: 5600000,
    note: "Bukti transfer belum diunggah",
  },
  {
    id: "TRX-2466",
    customer: "Galih Permana",
    email: "galih@contoh.example",
    date: "2026-11-23T09:17:00",
    method: "QRIS",
    status: "lunas",
    amount: 1460000,
    note: "Pembayaran langganan bulanan",
  },
  {
    id: "TRX-2465",
    customer: "Intan Permatasari",
    email: "intan@contoh.example",
    date: "2026-11-22T11:26:00",
    method: "Virtual account",
    status: "lunas",
    amount: 7300000,
    note: "Paket layanan enam bulan",
  },
  {
    id: "TRX-2464",
    customer: "Bayu Saputra",
    email: "bayu@contoh.example",
    date: "2026-11-22T08:31:00",
    method: "Transfer bank",
    status: "lunas",
    amount: 2050000,
    note: "Perpanjangan layanan",
  },
]

export const sampleUsers: TeamUser[] = [
  {
    id: "USR-01",
    name: "Rani Puspita",
    email: "rani@contoh.example",
    role: "admin",
    status: "aktif",
    lastActive: "2026-11-30T09:12:00",
  },
  {
    id: "USR-02",
    name: "Bagus Nugroho",
    email: "bagus@contoh.example",
    role: "manajer",
    status: "aktif",
    lastActive: "2026-11-30T08:40:00",
  },
  {
    id: "USR-03",
    name: "Siti Halimah",
    email: "siti@contoh.example",
    role: "staf",
    status: "aktif",
    lastActive: "2026-11-29T16:05:00",
  },
  {
    id: "USR-04",
    name: "Yusuf Maulana",
    email: "yusuf@contoh.example",
    role: "manajer",
    status: "aktif",
    lastActive: "2026-11-28T13:22:00",
  },
  {
    id: "USR-05",
    name: "Dewi Lestari",
    email: "dewi@contoh.example",
    role: "staf",
    status: "menunggu",
    lastActive: "",
  },
  {
    id: "USR-06",
    name: "Fajar Ramadhan",
    email: "fajar@contoh.example",
    role: "staf",
    status: "aktif",
    lastActive: "2026-11-27T10:48:00",
  },
  {
    id: "USR-07",
    name: "Nadia Safitri",
    email: "nadia@contoh.example",
    role: "admin",
    status: "aktif",
    lastActive: "2026-11-26T15:31:00",
  },
  {
    id: "USR-08",
    name: "Rio Setiawan",
    email: "rio@contoh.example",
    role: "staf",
    status: "nonaktif",
    lastActive: "2026-10-18T09:04:00",
  },
  {
    id: "USR-09",
    name: "Kartika Sari",
    email: "kartika@contoh.example",
    role: "manajer",
    status: "menunggu",
    lastActive: "",
  },
]

const monthShort = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"]

function parseDateParts(value: string) {
  const date = value.slice(0, 10).split("-").map(Number)
  return { year: date[0], month: date[1], day: date[2] }
}

export function formatDate(value: string) {
  const { year, month, day } = parseDateParts(value)
  return `${day} ${monthShort[month - 1]} ${year}`
}

export function formatDateTime(value: string) {
  if (!value) return "Belum pernah"
  const time = value.slice(11, 16).replace(":", ".")
  return `${formatDate(value)}, ${time}`
}

function groupDigits(value: number) {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

export function formatRupiah(value: number) {
  return `Rp ${groupDigits(value)}`
}

function oneDecimal(value: number) {
  return (Math.round(value * 10) / 10).toFixed(1).replace(".", ",")
}

export function formatCompactRupiah(value: number) {
  if (value >= 1_000_000_000) return `Rp ${oneDecimal(value / 1_000_000_000)} M`
  if (value >= 1_000_000) return `Rp ${oneDecimal(value / 1_000_000)} jt`
  if (value >= 1_000) return `Rp ${groupDigits(value / 1_000)} rb`
  return formatRupiah(value)
}

export function formatDayLabel(index: number) {
  return `${index + 1} Nov`
}
