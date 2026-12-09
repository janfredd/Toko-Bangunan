import articlePhoto1 from '../assets/images/article-photograph.jpg'
import articlePhoto2 from '../assets/images/article-photograph-2.jpg'
import articlePhoto3 from '../assets/images/article-photograph-3.jpg'
import articlePhoto4 from '../assets/images/article-photograph-4.jpg'
import heroPhoto from '../assets/images/hardware-store-photograph.jpg'
import isometricTools from '../assets/images/isometric-renovation-tools.jpg'
import storyPhoto from '../assets/images/store-conversation-photograph.jpg'
import teamPhoto1 from '../assets/images/employee-portrait.jpg'
import teamPhoto2 from '../assets/images/employee-portrait-2.jpg'
import teamPhoto3 from '../assets/images/employee-portrait-3.jpg'

export const images = {
  heroPhoto,
  isometricTools,
  storyPhoto,
  articlePhotos: [articlePhoto1, articlePhoto2, articlePhoto3, articlePhoto4],
  teamPhotos: [teamPhoto1, teamPhoto2, teamPhoto3],
}

export const store = {
  name: 'semua kawan.',
  descriptor: 'Toko Bangunan',
  tagline:
    'Kawan belanja material, teman cari solusi. Dari perbaikan kecil sampai rencana rumah impian.',
  whatsapp: '0878-4896-8733',
  whatsappHref:
    'https://wa.me/6287848968733?text=Halo%20Semua%20Kawan%2C%20saya%20mau%20tanya%20kebutuhan%20bahan.',
  email: 'fauzand7@gmail.com',
}

export const materialCategories = [
  'Semen & pasir',
  'Cat & pelapis',
  'Peralatan kerja',
  'Pipa & sanitasi',
  'Kayu & papan',
]

export const services = [
  {
    id: 'material-bangunan',
    title: 'Material Bangunan',
    icon: 'fa-solid fa-layer-group',
    summary: 'Dari semen sampai cat, cari kebutuhan proyek sesuai fungsi dan anggaranmu.',
    action: 'Pilih bahan yang pas',
    detail: {
      copy: 'Dari semen sampai cat, cari kebutuhan proyek sesuai fungsi dan anggaranmu. Kita bantu memilih bahan yang tepat untuk pekerjaan yang sedang kamu kerjakan.',
      checklist: [
        'Sebutkan jenis pekerjaan & volume yang dibutuhkan.',
        'Cek fungsi bahan sebelum memilih merek.',
        'Konfirmasi stok dan harga terbaru ke toko.',
      ],
      note: 'Ketersediaan, harga, dan merek mengikuti konfirmasi toko. Tidak ada janji stok pada konsep ini.',
    },
  },
  {
    id: 'pengiriman-material',
    title: 'Pengiriman Material',
    icon: 'fa-solid fa-truck-fast',
    summary: 'Bahan berat? Kita bantu rencanakan pengantaran ke lokasi proyekmu.',
    action: 'Kenali alur pengiriman',
    detail: {
      copy: 'Biar tenaga disimpan untuk membangun. Kita bantu atur pengantaran bahan dari toko ke lokasi proyekmu.',
      checklist: [
        'Kirim daftar material & perkiraan jumlah.',
        'Diskusikan area, akses jalan, dan jadwal.',
        'Konfirmasi ongkir sebelum pesanan diproses.',
      ],
      note: 'Jangkauan, jadwal, dan ongkir mengikuti konfirmasi toko. Tidak ada tarif atau janji pengiriman pada konsep ini.',
    },
  },
  {
    id: 'konsultasi-renovasi',
    title: 'Konsultasi Renovasi',
    icon: 'fa-solid fa-comments',
    summary: 'Ngobrol soal pilihan bahan dan kebutuhan awal sebelum mulai renovasi.',
    action: 'Ceritakan rencanamu',
    detail: {
      copy: 'Sebelum bongkar-bongkar, ngobrol dulu. Kita bantu pahami pilihan bahan dan urutan pekerjaan yang masuk akal untuk rencanamu.',
      checklist: [
        'Ceritakan kondisi ruang & target renovasi.',
        'Bahas pilihan bahan sesuai anggaran.',
        'Sepakati langkah awal sebelum belanja.',
      ],
      note: 'Konsultasi bersifat saran awal, bukan perhitungan struktur. Libatkan tenaga ahli untuk pekerjaan teknis.',
    },
  },
  {
    id: 'bantu-hitung',
    title: 'Bantu Hitung Kebutuhan',
    icon: 'fa-solid fa-calculator',
    summary: 'Bawa ukuran ruangmu. Kita bantu susun perkiraan belanja agar lebih terarah.',
    action: 'Siapkan daftar belanja',
    detail: {
      copy: 'Bawa ukuran ruangmu. Kita bantu susun perkiraan belanja supaya lebih terarah dan tidak berlebih.',
      checklist: [
        'Siapkan ukuran atau foto area kerja.',
        'Tentukan prioritas pekerjaan.',
        'Susun daftar belanja bersama tim toko.',
      ],
      note: 'Perkiraan bersifat indikatif; kebutuhan akhir menyesuaikan kondisi lapangan.',
    },
  },
]

export const testimonials = [
  {
    quote:
      'Awalnya bingung pilih cat. Setelah ngobrol, jadi paham mana yang cocok buat ruang tamu. Belanjanya lebih tenang.',
    initials: 'SA',
    name: 'Bu Sari',
    project: 'Renovasi ruang keluarga',
  },
  {
    quote:
      'Enak bisa tanya kebutuhan bahan dulu. Daftar belanja jadi lebih rapi, nggak asal ambil banyak.',
    initials: 'AN',
    name: 'Mas Andi',
    project: 'Perbaikan rumah',
  },
  {
    quote:
      'Bantu diskusi soal pengiriman, jadi kami bisa siapkan tempat bongkar sebelum material datang.',
    initials: 'JO',
    name: 'Pak Joko',
    project: 'Proyek teras rumah',
  },
]

export const team = [
  {
    role: 'Kawan pilih material',
    name: 'Bu Ida',
    description: 'Siap bantu cocokkan kebutuhan dan pilihan bahan.',
    note: 'Profil tim ilustratif',
    photo: teamPhoto1,
  },
  {
    role: 'Kawan konsultasi',
    name: 'Pak Nok',
    description: 'Teman diskusi untuk rencana perbaikan di rumah.',
    note: 'Profil tim ilustratif',
    photo: teamPhoto2,
  },
  {
    role: 'Kawan pengiriman',
    name: 'Mas Lutfi',
    description: 'Bantu rapikan pesanan sebelum berangkat.',
    note: 'Profil tim ilustratif',
    photo: teamPhoto3,
  },
]

export const values = {
  vision: {
    label: 'VISI',
    heading: 'Jadi kawan andalan untuk rumah yang lebih nyaman.',
    copy: 'Toko lingkungan yang mudah didekati, dengan pilihan bahan dan obrolan yang membantu.',
  },
  mission: [
    'Bantu memilih bahan sesuai kebutuhan, bukan sekadar jumlah belanja.',
    'Jelaskan pilihan dengan bahasa yang mudah dipahami.',
    'Bangun hubungan baik lewat pelayanan yang ramah dan jujur.',
  ],
}

export const articleCategories = [
  'Semua tips',
  'Kenali material',
  'Renovasi rumah',
  'Rencana & biaya',
]

export const articles = [
  {
    category: 'Cat & finishing',
    filterKey: 'kenali-material',
    title: 'Biar nggak salah pilih, kenali cat untuk tiap ruang',
    excerpt: 'Cat interior dan eksterior punya tugas berbeda. Ini panduan singkat sebelum belanja.',
    readingTime: '4 menit baca · Artikel contoh',
    image: articlePhoto1,
    url: 'https://www.dulux.co.id/id/inspirasi-warna/pilih-warna-cat-ruangan',
  },
  {
    category: 'Kenali material',
    filterKey: 'kenali-material',
    title: 'Kayu solid atau plywood? Sesuaikan dengan kebutuhan',
    excerpt: 'Kenali karakter bahan sebelum memilih papan untuk rak, meja, atau partisi.',
    readingTime: '5 menit baca · Artikel contoh',
    image: articlePhoto2,
    url: 'https://rumahmebel.id/perbandingan-furniture-kayu-solid-vs-plywood/',
  },
  {
    category: 'Renovasi rumah',
    filterKey: 'renovasi-rumah',
    title: 'Mau renovasi kamar mandi? Cek 5 hal ini dulu',
    excerpt: 'Dari kondisi pipa sampai lapisan kedap air, jangan terburu-buru memilih keramik.',
    readingTime: '6 menit baca · Artikel contoh',
    image: articlePhoto3,
    url: 'https://www.kompas.com/homey/read/2021/07/29/084500976/mau-renovasi-kamar-mandi-perhatikan-5-hal-ini-dulu',
  },
  {
    category: 'Rencana & biaya',
    filterKey: 'rencana-biaya',
    title: 'Cara menyusun anggaran renovasi yang lebih tenang',
    excerpt: 'Mulai dari prioritas, daftar material, hingga ruang untuk kebutuhan tak terduga.',
    readingTime: '4 menit baca · Artikel contoh',
    image: articlePhoto4,
    url: 'https://auragroup.id/tips-menyusun-anggaran-renovasi-rumah-pertama/',
  },
]

export const orderSteps = [
  {
    number: '01',
    title: 'Ceritakan kebutuhan',
    copy: 'Siapkan daftar bahan, ukuran ruang, atau foto area yang ingin diperbaiki.',
  },
  {
    number: '02',
    title: 'Bahas pilihan bersama',
    copy: 'Diskusikan bahan, jumlah, dan anggaran. Tanyakan juga ketersediaan stok.',
  },
  {
    number: '03',
    title: 'Atur langkah berikutnya',
    copy: 'Konfirmasi pesanan, lalu sepakati pengambilan atau rencana pengiriman.',
  },
]

export const contactChannels = [
  {
    icon: 'fa-solid fa-envelope',
    label: 'Email',
    value: store.email,
    href: `mailto:${store.email}`,
    note: 'Kirim pertanyaan kapan saja',
  },
  {
    icon: 'fa-solid fa-location-dot',
    label: 'Lokasi toko',
    value: 'Semua Kawan. UD',
    note: 'Lihat peta lokasi di bawah',
  },
  {
    icon: 'fa-solid fa-clock',
    label: 'Jam kunjungan',
    value: 'Senin – Sabtu, 08.00 – 16.30',
    note: 'Minggu tutup',
  },
]
