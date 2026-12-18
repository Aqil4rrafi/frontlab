# Frontlab

[Dokumentasi](https://aqil4rrafi.github.io/frontlab/) · [Demo Rak Buku](https://aqil4rrafi.github.io/frontlab/demo/)

Materi front-end dalam bahasa Indonesia dengan Astro 6 dan Tailwind CSS 4.

Gunakan Node.js 22.12+ dan jalankan `npm ci` sekali dari root repo.

| Perintah | Hasil |
| --- | --- |
| `npm run dev` | Dokumentasi di http://localhost:4321/ |
| `npm run demo` | Proyek live coding di http://localhost:4322/ |
| `npm run build` | Hasil build dokumentasi di dist/ |
| `npm run build:demo` | Hasil build demo di demo/dist/ |

Untuk membuka keduanya, gunakan dua terminal. Baca [panduan demo](demo/README.md) untuk urutan presentasi. Push ke main menjalankan workflow GitHub Pages untuk kedua situs.

## Live coding

Pilih **Kode lengkap & pratinjau**, lalu **Edit kode**. Editor memakai compiler Astro di browser dan menjalankan contoh satu file di iframe sandbox. Ubah teks, data, atau utility Tailwind. Pratinjau dimuat ulang setelah mengetik. Draf tersimpan per materi di localStorage profil browser itu. Gunakan **Buka draf** untuk melanjutkan atau **Reset** untuk memulihkan contoh awal. Hindari memasukkan rahasia. Jangan menjalankan kode dari sumber yang tidak dipercaya.

Untuk import komponen, akses server, atau proyek banyak file, pakai folder demo. Kamus class di sidebar dan panel Arti class menjelaskan kode asli.
