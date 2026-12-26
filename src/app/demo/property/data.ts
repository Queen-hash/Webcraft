export interface Property {
  id: string
  title: string
  type: string
  locationKey: string
  locationLabel: string
  price: number
  priceLabel: string
  bedrooms: number
  bathrooms: number
  area: number
  photos: string[]
  lat: number
  lng: number
}

export interface FilterOption {
  value: string
  label: string
  min?: number
  max?: number
}

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`

export const locationOptions: FilterOption[] = [
  { value: "all", label: "Semua lokasi" },
  { value: "jakarta-selatan", label: "Jakarta Selatan" },
  { value: "jakarta-pusat", label: "Jakarta Pusat" },
  { value: "bandung", label: "Bandung" },
]

export const priceOptions: FilterOption[] = [
  { value: "all", label: "Semua harga", min: 0, max: Infinity },
  { value: "lt1", label: "Di bawah Rp 1 M", min: 0, max: 1 },
  { value: "1to2", label: "Rp 1 M sampai 2 M", min: 1, max: 2 },
  { value: "gt2", label: "Di atas Rp 2 M", min: 2, max: Infinity },
]

export const properties: Property[] = [
  {
    id: "kemang",
    title: "Rumah Mewah Kemang",
    type: "Rumah",
    locationKey: "jakarta-selatan",
    locationLabel: "Jakarta Selatan",
    price: 1.8,
    priceLabel: "Rp 1,8 M",
    bedrooms: 4,
    bathrooms: 3,
    area: 320,
    photos: [
      photo("photo-1600585154526-990dced4db0d"),
      photo("photo-1600566753190-17f0baa2a6c3"),
      photo("photo-1600607688969-a5bfcd646154"),
    ],
    lat: -6.2607,
    lng: 106.8115,
  },
  {
    id: "senopati",
    title: "Apartemen Senopati",
    type: "Apartemen",
    locationKey: "jakarta-selatan",
    locationLabel: "Jakarta Selatan",
    price: 2.6,
    priceLabel: "Rp 2,6 M",
    bedrooms: 2,
    bathrooms: 2,
    area: 118,
    photos: [
      photo("photo-1613490493576-7fde63acd811"),
      photo("photo-1613977257363-707ba9348227"),
      photo("photo-1560518883-ce09059eeffa"),
    ],
    lat: -6.2276,
    lng: 106.8095,
  },
  {
    id: "menteng",
    title: "Townhouse Menteng",
    type: "Townhouse",
    locationKey: "jakarta-pusat",
    locationLabel: "Jakarta Pusat",
    price: 0.95,
    priceLabel: "Rp 950 Jt",
    bedrooms: 3,
    bathrooms: 2,
    area: 165,
    photos: [
      photo("photo-1512917774080-9991f1c4c750"),
      photo("photo-1568605114967-8130f3a36994"),
      photo("photo-1570129477492-45c003edd2be"),
    ],
    lat: -6.1944,
    lng: 106.8229,
  },
  {
    id: "suropati",
    title: "Rumah Taman Suropati",
    type: "Rumah",
    locationKey: "jakarta-pusat",
    locationLabel: "Jakarta Pusat",
    price: 3.2,
    priceLabel: "Rp 3,2 M",
    bedrooms: 5,
    bathrooms: 4,
    area: 410,
    photos: [
      photo("photo-1583608205776-bfd35f0d9f83"),
      photo("photo-1576941089067-2de3c901e126"),
      photo("photo-1580587771525-78b9dba3b914"),
    ],
    lat: -6.2045,
    lng: 106.822,
  },
  {
    id: "dago",
    title: "Rumah Dago Bandung",
    type: "Rumah",
    locationKey: "bandung",
    locationLabel: "Bandung",
    price: 1.2,
    priceLabel: "Rp 1,2 M",
    bedrooms: 3,
    bathrooms: 2,
    area: 210,
    photos: [
      photo("photo-1592595896551-12b371d546d5"),
      photo("photo-1600121848594-d8644e57abab"),
    ],
    lat: -6.8555,
    lng: 107.6098,
  },
  {
    id: "pasteur",
    title: "Apartemen Pasteur",
    type: "Apartemen",
    locationKey: "bandung",
    locationLabel: "Bandung",
    price: 0.8,
    priceLabel: "Rp 800 Jt",
    bedrooms: 2,
    bathrooms: 1,
    area: 76,
    photos: [
      photo("photo-1600585152915-d208bec867a1"),
      photo("photo-1600210492486-724fe5c67fb0"),
    ],
    lat: -6.905,
    lng: 107.6028,
  },
]

const whatsappNumber = "6285926512865"

export const heroPhoto = photo("photo-1600596542815-ffad4c1539a9")

export const whatsappLink = (property: Property) => {
  const message = `Halo WebCraft, saya tertarik dengan ${property.title} di ${property.locationLabel} dari demo Prima Properti. Boleh info lebih lanjut?`
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const whatsappInquiryLink = () => {
  const message = "Halo WebCraft, saya ingin bertanya tentang unit yang tersedia di demo Prima Properti."
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}
