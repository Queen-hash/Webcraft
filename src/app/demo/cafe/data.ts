export interface MenuItem {
  name: string
  description: string
  price: string
}

export interface MenuCategory {
  id: string
  label: string
  note: string
  caption: string
  image: string
  imageAlt: string
  items: MenuItem[]
}

export interface GalleryPhoto {
  src: string
  alt: string
  caption: string
}

const photo = (id: string, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

export const menuCategories: MenuCategory[] = [
  {
    id: "dapur",
    label: "Dari dapur",
    note: "Dimasak setelah dipesan. Porsi rumahan, bukan porsi pamer.",
    caption: "Nasi, lauk, dan sayur yang disiapkan pagi itu.",
    image: photo("photo-1504674900247-0877df9cc836", 1000),
    imageAlt: "Aneka hidangan rumahan di atas meja kayu",
    items: [
      {
        name: "Nasi ayam bakar",
        description: "Ayam kampung bakar kecap, sambal terasi, lalapan.",
        price: "Rp 48.000",
      },
      {
        name: "Mie goreng Jawa",
        description: "Mie kuning, telur, kol, bawang goreng.",
        price: "Rp 38.000",
      },
      {
        name: "Soto betawi",
        description: "Kaldu susu, daging sapi, emping, acar.",
        price: "Rp 45.000",
      },
      {
        name: "Ikan nila goreng",
        description: "Sambal matah, nasi daun jeruk.",
        price: "Rp 52.000",
      },
      {
        name: "Gado-gado siram",
        description: "Sayur rebus, tahu tempe, bumbu kacang.",
        price: "Rp 36.000",
      },
      {
        name: "Nasi uduk ayam suwir",
        description: "Santan, ayam suwir, bawang goreng, kerupuk.",
        price: "Rp 40.000",
      },
    ],
  },
  {
    id: "kopi",
    label: "Kopi & minuman",
    note: "Kopi diseduh satu per satu. Bisa tanpa gula, tinggal bilang.",
    caption: "Kopi susu gula aren, diseduh setelah pesanan masuk.",
    image: photo("photo-1495474472287-4d71bcdd2085", 1000),
    imageAlt: "Secangkir kopi di atas meja kayu",
    items: [
      {
        name: "Kopi susu gula aren",
        description: "Espresso, susu segar, gula aren cair.",
        price: "Rp 28.000",
      },
      {
        name: "Americano",
        description: "Single origin Gayo, diseduh manual.",
        price: "Rp 26.000",
      },
      {
        name: "Cappuccino",
        description: "Espresso, susu steamed, busa tipis.",
        price: "Rp 30.000",
      },
      {
        name: "Es teh manis",
        description: "Teh tubruk, gula batu, es batu.",
        price: "Rp 15.000",
      },
      {
        name: "Jeruk peras",
        description: "Jeruk segar, tanpa sirup.",
        price: "Rp 18.000",
      },
      {
        name: "Cokelat panas",
        description: "Cokelat bubuk, susu, kayu manis.",
        price: "Rp 30.000",
      },
    ],
  },
  {
    id: "manis",
    label: "Roti & manis",
    note: "Untuk teman kopi sore, atau penutup setelah makan.",
    caption: "Roti dan kue kecil, dibuat di dapur yang sama.",
    image: photo("photo-1509440159596-0249088772ff", 1000),
    imageAlt: "Roti dan pastry di atas meja",
    items: [
      {
        name: "Pisang goreng",
        description: "Madu, kayu manis, gula halus.",
        price: "Rp 25.000",
      },
      {
        name: "Roti bakar srikaya",
        description: "Roti tawar tebal, srikaya buatan sendiri.",
        price: "Rp 24.000",
      },
      {
        name: "Kue lapis legit",
        description: "Satu potong, hangat dari oven.",
        price: "Rp 32.000",
      },
      {
        name: "Klepon",
        description: "Beras ketan, gula merah, kelapa parut.",
        price: "Rp 20.000",
      },
      {
        name: "Es krim kelapa",
        description: "Kelapa muda, tanpa pewarna.",
        price: "Rp 26.000",
      },
      {
        name: "Bubur sumsum",
        description: "Santan, gula jawa, daun pandan.",
        price: "Rp 22.000",
      },
    ],
  },
]

export const gallery: GalleryPhoto[] = [
  {
    src: photo("photo-1521017432531-fbd92d768814", 1000),
    alt: "Meja panjang dan kursi kayu di dalam kafe",
    caption: "Meja panjang untuk makan bersama.",
  },
  {
    src: photo("photo-1414235077428-338989a2e8c0", 1000),
    alt: "Interior restoran dengan lampu hangat",
    caption: "Cahaya sore di ruang utama.",
  },
  {
    src: photo("photo-1466978913421-dad2ebd01d17", 1000),
    alt: "Bar kopi dengan mesin espresso",
    caption: "Bar kopi, tempat pesanan diseduh.",
  },
  {
    src: photo("photo-1559339352-11d035aa65de", 1000),
    alt: "Meja makan yang sudah ditata untuk tamu",
    caption: "Meja yang disiapkan sebelum tamu datang.",
  },
]

export const openingHours = [
  { days: "Senin - Kamis", time: "08.00 - 22.00" },
  { days: "Jumat - Sabtu", time: "08.00 - 23.00" },
  { days: "Minggu", time: "08.00 - 22.00" },
]

export const address = {
  street: "Jl. Kemang Raya No. 18",
  area: "Jakarta Selatan 12730",
  full: "Jl. Kemang Raya No. 18, Jakarta Selatan 12730",
}

export const mapQuery = "-6.2607,106.8130"

export const mapEmbedSrc = `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`

const whatsappNumber = "6285926512865"

const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

export const deliveryLink = whatsappLink(
  "Halo WebCraft, saya ingin pesan antar dari demo Ruang Rasa. Boleh dibantu menu yang tersedia hari ini?"
)

export const contactLink = whatsappLink(
  "Halo WebCraft, saya ingin bertanya tentang menu serta reservasi meja di demo Ruang Rasa."
)

export interface ReservationDetail {
  name: string
  dateLabel: string
  time: string
  guests: string
}

export const reservationLink = ({ name, dateLabel, time, guests }: ReservationDetail) => {
  const lines = [
    "Halo WebCraft, saya ingin reservasi meja di demo Ruang Rasa.",
    name ? `Nama: ${name}` : "",
    `Tanggal: ${dateLabel}`,
    `Jam: ${time}`,
    `Jumlah tamu: ${guests} orang`,
    "Mohon konfirmasi ketersediaan meja. Terima kasih.",
  ].filter(Boolean)

  return whatsappLink(lines.join("\n"))
}
