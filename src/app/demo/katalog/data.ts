export type CategoryId = "atasan" | "bawahan" | "luar" | "aksesori"

export interface Product {
  id: string
  name: string
  category: CategoryId
  price: number
  priceLabel: string
  colors: string[]
  sizes: string[]
  stock: "tersedia" | "terbatas" | "habis"
  description: string
  material: string
  photos: string[]
  featured?: boolean
}

export interface CategoryOption {
  id: CategoryId | "semua"
  label: string
}

export interface SizeGuideRow {
  size: string
  chest: string
  waist: string
  length: string
}

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`

export const categories: CategoryOption[] = [
  { id: "semua", label: "Semua" },
  { id: "atasan", label: "Atasan" },
  { id: "bawahan", label: "Bawahan" },
  { id: "luar", label: "Luar" },
  { id: "aksesori", label: "Aksesori" },
]

export const sizeOptions = ["S", "M", "L", "XL"] as const

export const colorOptions = [
  { id: "hitam", label: "Hitam", hex: "#1a1a1a" },
  { id: "putih", label: "Putih tulang", hex: "#efe9dd" },
  { id: "biru", label: "Biru pudar", hex: "#5b6b7c" },
  { id: "merah", label: "Merah bata", hex: "#a33b2a" },
  { id: "cokelat", label: "Cokelat", hex: "#6b4a35" },
] as const

export const priceRanges = [
  { id: "semua", label: "Semua harga", min: 0, max: Infinity },
  { id: "lt300", label: "Di bawah Rp 300 ribu", min: 0, max: 300000 },
  { id: "300to600", label: "Rp 300 sampai 600 ribu", min: 300000, max: 600000 },
  { id: "gt600", label: "Di atas Rp 600 ribu", min: 600000, max: Infinity },
] as const

export const products: Product[] = [
  {
    id: "kaos-katun-berat",
    name: "Kaos Katun Berat",
    category: "atasan",
    price: 189000,
    priceLabel: "Rp 189.000",
    colors: ["putih", "hitam", "biru"],
    sizes: ["S", "M", "L", "XL"],
    stock: "tersedia",
    description:
      "Kaos potongan lurus dari katun 240 gsm yang tebal tapi tidak gerah. Jahitan dua jarum di ujung lengan dan hem, jadi tidak melar setelah berkali-kali dicuci.",
    material: "100% katun combed 240 gsm",
    photos: [
      photo("photo-1521572163474-6864f9cf17ab"),
      photo("photo-1503341504253-dff4815485f1"),
    ],
    featured: true,
  },
  {
    id: "kemeja-linen",
    name: "Kemeja Linen Lengan Panjang",
    category: "atasan",
    price: 429000,
    priceLabel: "Rp 429.000",
    colors: ["putih", "biru", "cokelat"],
    sizes: ["S", "M", "L", "XL"],
    stock: "tersedia",
    description:
      "Kemeja linen dengan kerah satu potong dan kancing tanduk sintetis. Potongannya sedikit longgar, enak dipakai di luar atau diselipkan ke celana.",
    material: "55% linen, 45% katun",
    photos: [
      photo("photo-1596755094514-f87e34085b2c"),
      photo("photo-1602810318383-e386cc2a3ccf"),
    ],
    featured: true,
  },
  {
    id: "jaket-kerja",
    name: "Jaket Kerja Kanvas",
    category: "luar",
    price: 749000,
    priceLabel: "Rp 749.000",
    colors: ["cokelat", "hitam"],
    sizes: ["M", "L", "XL"],
    stock: "terbatas",
    description:
      "Jaket kanvas 12 oz dengan empat saku depan dan lapisan dalam katun. Warnanya akan memudar perlahan mengikuti pemakaian, makin lama makin enak dilihat.",
    material: "Kanvas 12 oz, lining katun",
    photos: [
      photo("photo-1551028719-00167b16eac5"),
      photo("photo-1544022613-e87ca75a784a"),
    ],
    featured: true,
  },
  {
    id: "celana-chino",
    name: "Celana Chino Lurus",
    category: "bawahan",
    price: 379000,
    priceLabel: "Rp 379.000",
    colors: ["hitam", "cokelat", "putih"],
    sizes: ["S", "M", "L", "XL"],
    stock: "tersedia",
    description:
      "Chino potongan lurus dengan pinggang sedang. Lima saku, termasuk saku koin di sisi kanan. Bisa dipakai kerja atau santai.",
    material: "98% katun, 2% elastane",
    photos: [
      photo("photo-1473966968600-fa801b869a1a"),
      photo("photo-1624378439575-d8705ad7ae80"),
    ],
  },
  {
    id: "kaus-oversize",
    name: "Kaus Oversize Grafis",
    category: "atasan",
    price: 249000,
    priceLabel: "Rp 249.000",
    colors: ["hitam", "putih"],
    sizes: ["M", "L", "XL"],
    stock: "tersedia",
    description:
      "Kaus oversize dengan sablon plastisol di bagian dada. Bahunya turun dan panjangnya sampai pinggul, pas untuk tampilan santai.",
    material: "100% katun 220 gsm",
    photos: [
      photo("photo-1576566588028-4147f3842f27"),
      photo("photo-1583743814966-8936f5b7be1a"),
    ],
  },
  {
    id: "rok-midi",
    name: "Rok Midi A-line",
    category: "bawahan",
    price: 329000,
    priceLabel: "Rp 329.000",
    colors: ["hitam", "merah"],
    sizes: ["S", "M", "L"],
    stock: "tersedia",
    description:
      "Rok midi potongan A-line dengan resleting samping dan karet di belakang pinggang. Panjang sampai betis, nyaman dipakai seharian.",
    material: "100% katun twill",
    photos: [
      photo("photo-1583496661160-fb5886a0aaaa"),
      photo("photo-1594633312681-425c7b97ccd1"),
    ],
  },
  {
    id: "cardigan-rajut",
    name: "Cardigan Rajut",
    category: "luar",
    price: 549000,
    priceLabel: "Rp 549.000",
    colors: ["putih", "cokelat", "hitam"],
    sizes: ["S", "M", "L", "XL"],
    stock: "habis",
    description:
      "Cardigan rajut dengan kancing depan dan saku samping. Rajutan sedang, cukup hangat untuk ruang ber-AC tanpa bikin gerah.",
    material: "70% katun, 30% wol",
    photos: [
      photo("photo-1434389677669-e08b4cac3105"),
      photo("photo-1576871337622-98d48d1cf531"),
    ],
  },
  {
    id: "tas-kanvas",
    name: "Tas Kanvas Genggam",
    category: "aksesori",
    price: 219000,
    priceLabel: "Rp 219.000",
    colors: ["putih", "hitam", "cokelat"],
    sizes: ["S"],
    stock: "tersedia",
    description:
      "Tas kanvas dengan dua genggam pendek dan satu tali panjang yang bisa dilepas. Ada saku dalam untuk ponsel dan dompet.",
    material: "Kanvas 14 oz",
    photos: [
      photo("photo-1553062407-98eeb64c6a62"),
      photo("photo-1544816155-12df9643f363"),
    ],
  },
  {
    id: "topi-baseball",
    name: "Topi Baseball Katun",
    category: "aksesori",
    price: 149000,
    priceLabel: "Rp 149.000",
    colors: ["hitam", "biru", "merah"],
    sizes: ["S"],
    stock: "tersedia",
    description:
      "Topi enam panel dengan tali belakang yang bisa disetel. Bagian dalam ada pita keringat katun, nyaman dipakai lama.",
    material: "100% katun twill",
    photos: [
      photo("photo-1588850561407-ed78c282e89b"),
      photo("photo-1521369909029-2afed882baee"),
    ],
  },
  {
    id: "sweater-polos",
    name: "Sweater Polos",
    category: "atasan",
    price: 399000,
    priceLabel: "Rp 399.000",
    colors: ["hitam", "putih", "biru"],
    sizes: ["S", "M", "L", "XL"],
    stock: "terbatas",
    description:
      "Sweater crew neck dengan rib di manset dan hem. Potongan sedang, tidak ketat di badan, cocok untuk cuaca sejuk.",
    material: "80% katun, 20% polyester",
    photos: [
      photo("photo-1556821840-3a63f95609a7"),
      photo("photo-1620799140408-edc6dcb6d633"),
    ],
  },
  {
    id: "celana-kargo",
    name: "Celana Kargo",
    category: "bawahan",
    price: 459000,
    priceLabel: "Rp 459.000",
    colors: ["hitam", "cokelat"],
    sizes: ["M", "L", "XL"],
    stock: "tersedia",
    description:
      "Celana kargo dengan saku samping berpenutup dan tali pinggang kain. Potongan lurus agak lebar, banyak ruang untuk barang bawaan.",
    material: "100% katun ripstop",
    photos: [
      photo("photo-1517445312882-bc9910d016b7"),
      photo("photo-1506629082955-511b1aa562c8"),
    ],
  },
  {
    id: "kemeja-flanel",
    name: "Kemeja Flanel",
    category: "atasan",
    price: 469000,
    priceLabel: "Rp 469.000",
    colors: ["merah", "biru", "cokelat"],
    sizes: ["S", "M", "L", "XL"],
    stock: "tersedia",
    description:
      "Kemeja flanel dengan motif kotak dan saku dada. Bisa dipakai terbuka sebagai lapisan luar di atas kaos.",
    material: "100% katun flanel",
    photos: [
      photo("photo-1588359348347-9bc6cbbb689e"),
      photo("photo-1598033129183-c4f50c736f10"),
    ],
  },
]

export const sizeGuide: SizeGuideRow[] = [
  { size: "S", chest: "92-96", waist: "76-80", length: "66" },
  { size: "M", chest: "96-100", waist: "80-84", length: "68" },
  { size: "L", chest: "100-106", waist: "84-90", length: "70" },
  { size: "XL", chest: "106-112", waist: "90-96", length: "72" },
]

export const whatsappNumber = "6285926512865"

export const formatRupiah = (value: number) =>
  `Rp ${value.toLocaleString("id-ID")}`

export const colorLabel = (id: string) =>
  colorOptions.find((color) => color.id === id)?.label ?? id

export const colorHex = (id: string) =>
  colorOptions.find((color) => color.id === id)?.hex ?? "#1a1a1a"

export interface CartLine {
  productId: string
  size: string
  color: string
  quantity: number
}

export const checkoutLink = (lines: CartLine[]) => {
  const rows = lines.map((line) => {
    const product = products.find((item) => item.id === line.productId)
    if (!product) return ""
    return `- ${product.name} (${colorLabel(line.color)}, ${line.size}) x${line.quantity}: ${formatRupiah(
      product.price * line.quantity
    )}`
  })
  const total = lines.reduce((sum, line) => {
    const product = products.find((item) => item.id === line.productId)
    return sum + (product ? product.price * line.quantity : 0)
  }, 0)

  const message = [
    "Halo WebCraft, saya ingin memesan produk berikut dari demo Lapis:",
    "",
    ...rows.filter(Boolean),
    "",
    `Total: ${formatRupiah(total)}`,
    "Mohon info ketersediaan dan ongkir. Terima kasih.",
  ].join("\n")

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const inquiryLink = () => {
  const message = "Halo WebCraft, saya ingin bertanya tentang produk di demo katalog Lapis."
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}
