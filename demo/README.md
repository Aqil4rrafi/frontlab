# Demo Rak Buku

Dari folder `demo`, jalankan `npm install` sekali lalu `npm run dev`. Buka http://localhost:4322/. Untuk membuat versi produksi, gunakan `npm run build`. Dari root repo, `npm run demo` juga tetap tersedia.

## Urutan live coding

1. Buka `src/pages/index.astro`. Tunjukkan urutan Hero dan Katalog di dalam DefaultLayout. Tukar posisi kedua section untuk memperlihatkan cara komposisi bekerja.
2. Buka `src/layouts/DefaultLayout.astro`. Tunjukkan lokasi slot, lalu ganti warna brand di `src/styles/globals.css`.
3. Edit teks di `src/sections/Hero.astro`. Di `src/sections/Katalog.astro` ubah lg:grid-cols-3 menjadi lg:grid-cols-2. Perkecil jendela untuk melihat breakpoint.
4. Buka `src/components/BookCard.astro`. Ubah desain sekali dan lihat semua kartu berubah. Perhatikan props book yang dikirim melalui map.
5. Tambah buku di `src/data/books.ts` dengan slug unik. Buka kartu baru dan telusuri params serta props di `src/pages/produk/[slug].astro`.
6. Untuk simulasi fetch, buka materi [Loading & Empty State](https://aqil4rrafi.github.io/frontlab/loading-empty-state/). Coba mode kosong dan gagal.

Gunakan `git diff -- demo` dari root repo untuk meninjau perubahan setelah presentasi.

## Atomic design

Telusuri dari bagian terkecil. Ubah ketebalan teks di Price, lalu buka koleksi dan detail untuk melihat efeknya di dua tempat.

| Tingkat | File | Tanggung jawab |
| --- | --- | --- |
| Atom | components/Price.astro | Mengubah angka menjadi harga rupiah |
| Molekul | components/BookCard.astro | Menyatukan judul, harga dan tautan |
| Organisme | sections/Katalog.astro | Mengulang kartu dan menangani koleksi kosong |
| Template | layouts/DefaultLayout.astro | Menyediakan kerangka dokumen dan slot |
| Halaman | pages/index.astro | Mengirim data dan menyusun section |
