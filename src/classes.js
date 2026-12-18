// Only read class-bearing expressions. Strings in the rest of the lesson
// (API payloads, button labels, etc.) are not CSS.
export function namesIn(code) {
  const names = new Set()
  for (const [, expr] of code.matchAll(/class:list=\{\[([\s\S]*?)\]\}/g)) {
    if (expr) addStrings(expr)
  }
  function addStrings(expr) {
    for (const [, value] of expr.matchAll(/["']([^"']+)["']/g))
      for (const name of value.trim().split(/\s+/)) names.add(name)
  }
  for (const [, expr] of code.matchAll(/const tones = \{([^\n]*)\}/g)) addStrings(expr)
  for (const [, color] of code.matchAll(/color: '(bg-[\w-]+)'/g)) names.add(color)
  for (const [, name] of code.matchAll(/\.(primary|checkout|card)\b(?=\s*[,>{])/g)) names.add('.'+name)
  if (code.includes('bg-${color}-700')) names.add('bg-${color}-700')
  return [...names]
}

const meaning = {
  '.primary':'Selector CSS buatan sendiri untuk tombol aksi utama. Nilai latar dan padding mengikuti aturan .primary di contoh.',
  '.checkout':'Selector CSS untuk tombol checkout. Memakai token yang sama dengan .primary membuat kedua tombol konsisten.',
  '.card':'Selector CSS untuk wadah kartu. Selector .card > * memilih semua anak langsungnya.',
  'bg-${color}-700':'Ini pola dinamis yang keliru. Tailwind perlu melihat nama lengkap seperti bg-violet-700 di sumber agar CSS-nya dibuat.',
  flex:'Menata anak langsung dengan Flexbox. Secara default anak berjajar dalam satu baris.',
  'inline-flex':'Menata anak dengan Flexbox, sementara wadahnya bisa berdampingan dengan teks.',
  block:'Membuat elemen mulai di baris baru. Tautan kartu bisa memenuhi lebar wadahnya.',
  'inline-block':'Mempertahankan posisi dalam alur teks sambil mengizinkan lebar dan tinggi diatur.',
  'flex-1':'Mengizinkan item tumbuh dan menyusut dari basis 0%. Beberapa item flex-1 biasanya berbagi ruang secara merata.',
  'flex-col':'Menyusun anak Flexbox dari atas ke bawah. Cocok untuk judul, isi, lalu harga.',
  'flex-row':'Menyusun anak Flexbox searah baris teks, dari kiri ke kanan pada halaman ini.',
  'flex-wrap':'Memindahkan item Flexbox ke baris baru bila ruang habis.',
  'shrink-0':'Mencegah item Flexbox menyusut. Isi bisa meluap jika jumlah lebar anak dan gap melebihi wadah.',
  'items-center':'Memusatkan anak pada sumbu silang Flexbox atau sumbu blok Grid. Dalam flex-row, anak sejajar di tengah secara vertikal.',
  'justify-between':'Membagi sisa ruang di antara item pada sumbu utama. Item pertama dan terakhir menempel pada kedua ujung.',
  'self-start':'Menempatkan satu item di awal sumbu silang. Badge dalam flex-col bisa tetap selebar isinya.',
  grid:'Mengatur anak langsung dalam baris dan kolom CSS Grid. Gunakan grid-cols-* untuk menentukan jumlah kolom.',
  'grid-cols-[1fr_auto]':'Membuat dua kolom. Kolom kedua mengikuti ukuran konten, kolom pertama memakai sisa ruang. Garis bawah mewakili spasi.',
  '@container':'Menjadikan elemen acuan lebar bagi container query pada turunannya. Misalnya @md mengikuti lebar kartu, bukan layar.',
  'mx-auto':'Membagi sisa ruang horizontal ke kedua margin. Wadah dengan max-width akan berada di tengah.',
  'mt-auto':'Mengisi ruang kosong di atas elemen. Di dalam flex-col, ini mendorong harga ke bawah kartu.',
  'min-w-0':'Mengizinkan lebar minimum turun sampai nol agar item flex atau grid bisa menyusut meski teksnya panjang.',
  'max-w-prose':'Membatasi lebar ke 65ch, sekitar 65 kali lebar karakter angka 0 pada font aktif, agar baris mudah dibaca.',
  'w-fit':'Membuat lebar mengikuti isi dalam batas ruang yang tersedia.',
  'w-full':'Mengatur lebar menjadi 100% dari lebar acuan wadah.',
  'w-1/3':'Mengambil sepertiga lebar wadah. Tiga item seperti ini belum memperhitungkan gap.',
  'overflow-hidden':'Memotong konten yang melewati batas wadah. Hati-hati jika teks membesar.',
  'wrap-anywhere':'Mengizinkan teks panjang terpotong ke baris berikutnya di titik mana pun saat perlu, termasuk saat menghitung lebar minimum.',
  'aspect-[4/3]':'Menjaga perbandingan lebar dengan tinggi sebesar 4 banding 3 saat salah satu dimensi otomatis.',
  'object-contain':'Memuat gambar utuh tanpa mengubah proporsi. Ruang kosong bisa tersisa di sisi gambar.',
  'object-cover':'Memenuhi kotak dengan gambar tanpa mengubah proporsi. Bagian tepi bisa terpotong.',
  'font-body':'Memilih keluarga font dari token --font-body. Di contoh ini nilainya system-ui dengan cadangan sans-serif.',
  'font-mono':'Menggunakan font monospace agar setiap karakter mendapat lebar yang sama.',
  'font-medium':'Mengatur ketebalan huruf ke 500, sedikit lebih tebal dari teks normal.',
  'font-semibold':'Mengatur ketebalan huruf ke 600 untuk penekanan sedang.',
  'font-bold':'Mengatur ketebalan huruf ke 700 untuk penekanan kuat.',
  'leading-tight':'Menetapkan tinggi baris 1,25 kali ukuran huruf. Cocok untuk judul pendek.',
  'leading-[1.05]':'Mengatur tinggi baris 1,05 kali ukuran huruf agar baris judul besar lebih rapat.',
  'tracking-tight':'Merapatkan jarak antarhuruf sebesar 0,025em.',
  'tracking-widest':'Menambah jarak antarhuruf sebesar 0,1em. Cocok untuk label singkat.',
  uppercase:'Menampilkan teks dalam huruf kapital tanpa mengubah data aslinya.',
  capitalize:'Mengubah tampilan huruf pertama tiap kata menjadi kapital.',
  underline:'Memberi garis bawah pada teks, misalnya untuk menandai tautan.',
  antialiased:'Meminta penghalusan huruf skala abu-abu pada browser yang mendukungnya di macOS.',
  border:'Memberi garis tepi setebal 1px di semua sisi dengan gaya solid bawaan Tailwind.',
  'border-2':'Memberi garis tepi setebal 2px di semua sisi.',
  'border-b':'Memberi garis tepi bawah setebal 1px, misalnya untuk memisahkan header.',
  'border-t':'Memberi garis tepi atas setebal 1px, misalnya untuk memisahkan footer.',
  'border-t-transparent':'Membuat warna garis atas transparan. Pada spinner lingkaran, celah ini memperlihatkan gerak putaran.',
  'rounded-full':'Membulatkan sudut semaksimal mungkin. Kotak persegi menjadi lingkaran, persegi panjang menjadi kapsul.',
  'rounded-card':'Mengambil radius sudut dari token --radius-card yang ditetapkan ke 1rem di contoh.',
  'shadow-sm':'Menambahkan bayangan ringan di bawah elemen agar kartu tampak sedikit terangkat.',
  'shadow-md':'Memberi bayangan sedang yang lebih tegas daripada shadow-sm.',
  'cursor-pointer':'Mengubah kursor menjadi tangan saat menunjuk elemen. Perilaku klik tetap perlu disediakan.',
  'cursor-not-allowed':'Menampilkan kursor larangan. Gunakan atribut disabled untuk benar-benar menonaktifkan tombol.',
  'outline-2':'Menggambar garis fokus setebal 2px di luar batas elemen tanpa menggeser layout.',
  'outline-offset-4':'Memberi jarak 4px antara batas elemen dan garis fokus agar indikator mudah dibedakan.',
  'transition-transform':'Menghaluskan perubahan posisi, rotasi, dan skala. Durasi bawaan 150 ms.',
  'transition-shadow':'Menghaluskan perubahan bayangan, misalnya dari shadow-sm ke shadow-md.',
  'transition-all':'Menghaluskan semua perubahan properti yang bisa ditransisikan, termasuk lebar. Ini bisa menggeser elemen lain.',
  'duration-150':'Menetapkan durasi transisi ke 150 milidetik.',
  '-translate-x-12':'Menggeser tampilan elemen 3rem (48px) ke kiri. Nilai X negatif mengarah ke kiri.',
  'translate-x-12':'Menggeser tampilan elemen 3rem (48px) ke kanan. Nilai X positif mengarah ke kanan.',
  '-translate-y-12':'Menggeser tampilan elemen 3rem (48px) ke atas. Nilai Y negatif mengarah ke atas.',
  'translate-y-12':'Menggeser tampilan elemen 3rem (48px) ke bawah. Nilai Y positif mengarah ke bawah.',
  'translate-y-1':'Menggeser tampilan elemen ke bawah 0,25rem (4px) tanpa memindahkan elemen di sekitarnya.',
  '-translate-y-1':'Menggeser tampilan elemen ke atas 0,25rem (4px) tanpa menggeser elemen di sekitarnya.',
  'animate-spin':'Memutar elemen 360° setiap detik secara berulang dengan kecepatan tetap. Cocok untuk indikator memuat.',
}
const conditions = {
  sm:'lebar viewport minimal 40rem (640px)',
  md:'lebar viewport minimal 48rem (768px)',
  lg:'lebar viewport minimal 64rem (1024px)',
  '@md':'lebar induk @container terdekat minimal 28rem (448px)',
  hover:'kursor berada di atas elemen pada perangkat yang mendukung hover',
  'focus-visible':'elemen mendapat fokus dan browser menilai indikator fokus perlu terlihat, misalnya setelah menekan Tab',
  disabled:'kontrol dinonaktifkan, misalnya tombol dengan atribut disabled',
  'motion-safe':'pengguna tidak meminta pengurangan gerakan di pengaturan perangkat',
}
const spacing = {
  p:'Ruang dalam di semua sisi', px:'Ruang dalam di kiri dan kanan', py:'Ruang dalam di atas dan bawah',
  pt:'Ruang dalam di atas', pb:'Ruang dalam di bawah', mt:'Margin atas', mb:'Margin bawah',
  ml:'Margin kiri', my:'Margin atas dan bawah', gap:'Jarak antaritem Flexbox atau Grid',
  w:'Lebar', h:'Tinggi', size:'Lebar dan tinggi', 'min-h':'Tinggi minimum',
}
const rem = n => String(n).replace('.',',')+'rem ('+(n*16)+'px)'
const colors = {white:'putih',black:'hitam',violet:'ungu',orange:'jingga',lime:'hijau limau',zinc:'abu-abu netral',brand:'merek dari token --color-brand',paper:'kertas dari token --color-paper'}
function describe(key) {
  if (meaning[key]) return meaning[key]
  const [prefix,value] = key.split(/-(?=[^-]+$)/)
  if (spacing[prefix] && /^\d+$/.test(value)) return spacing[prefix]+' sebesar '+rem(Number(value)/4)+'.'
  if (spacing[prefix] && /^\[\d+px\]$/.test(value)) return spacing[prefix]+' tetap sebesar '+value.slice(1,-1)+'. Ukuran ini tidak mengikuti lebar layar.'
  if (prefix==='grid-cols' && /^\d+$/.test(value)) return 'Membagi Grid menjadi '+value+' kolom sama lebar setelah menyisihkan gap.'
  if (prefix==='opacity') return 'Menetapkan opasitas seluruh elemen beserta isinya ke '+value+'%. Semakin kecil nilainya, semakin transparan.'
  const sizes = {text:{xs:.75,sm:.875,lg:1.125,xl:1.25,'2xl':1.5,'3xl':1.875,'5xl':3,'7xl':4.5},'max-w':{xl:36,'3xl':48,'5xl':64,'6xl':72},rounded:{lg:.5,xl:.75,'2xl':1}}
  const n=sizes[prefix]?.[value]
  if(n) return ({text:'Ukuran huruf','max-w':'Lebar maksimum',rounded:'Radius setiap sudut'})[prefix]+' sebesar '+rem(n)+'.'
  const fluid=key.match(/^text-\[clamp\((.+?),(.+?),(.+?)\)\]$/)
  if(fluid) return 'Ukuran huruf mengikuti '+fluid[2]+' dengan batas minimum '+fluid[1]+' dan maksimum '+fluid[3]+'. Satu vw sama dengan 1% lebar viewport.'
  const color=key.match(/^(bg|text|border)-([a-z]+)(?:-(\d+))?(?:\/(\d+))?$/)
  if(color && colors[color[2]]) {
    const [,property,tone,shade,alpha]=color
    return 'Memberi warna '+colors[tone]+(shade?' tingkat '+shade+' ('+(+shade<=300?'terang':+shade>=800?'sangat gelap':'gelap')+')':'')+' pada '+({bg:'latar',text:'teks',border:'garis tepi'})[property]+(alpha?' dengan opasitas '+alpha+'%':'')+'.'
  }
}
export function explain(name) {
  const parts=name.split(':')
  const action=describe(parts.pop())
  if(!action || parts.some(p=>!conditions[p])) throw Error('Belum ada penjelasan untuk '+name)
  return {name,action,when:parts.length?'Berlaku saat '+parts.map(p=>conditions[p]).join(' dan ')+'.':''}
}
