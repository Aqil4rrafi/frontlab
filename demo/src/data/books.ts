export const books = [
  { slug: 'html', title: 'Dasar HTML', price: 45000, color: 'bg-orange-200', topic: 'Menyusun halaman dengan elemen semantik.' },
  { slug: 'css', title: 'Layout CSS', price: 59000, color: 'bg-lime-200', topic: 'Memilih Flexbox atau Grid untuk setiap bagian halaman.' },
  { slug: 'astro', title: 'Belajar Astro', price: 79000, color: 'bg-violet-200', topic: 'Menyusun komponen dan membangun rute dinamis.' },
]
export type Book = typeof books[number]
export const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
})
