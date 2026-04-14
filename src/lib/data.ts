export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  publishDate: string;
  imageUrl: string;
  imageHint: string;
}

export const categories: Category[] = [
  { id: '1', name: 'Semua', slug: 'all' },
  { id: '2', name: 'Lokal', slug: 'lokal' },
  { id: '3', name: 'Olahraga', slug: 'olahraga' },
  { id: '4', name: 'Teknologi', slug: 'teknologi' },
  { id: '5', name: 'Bisnis', slug: 'bisnis' },
];

export const articles: Article[] = [
  {
    id: 'art-1',
    title: 'Inovasi Teknologi Terkini di Pusat Kota',
    summary: 'Pusat teknologi baru saja meluncurkan inisiatif digital untuk mendukung UMKM lokal agar lebih bersaing di pasar global.',
    content: 'Pusat teknologi baru saja meluncurkan inisiatif digital untuk mendukung UMKM lokal agar lebih bersaing di pasar global. Program ini mencakup pelatihan penggunaan AI untuk pemasaran dan sistem pembayaran digital yang lebih aman. Walikota menyatakan bahwa ini adalah langkah awal menuju "Smart City" yang inklusif bagi seluruh lapisan masyarakat.',
    category: 'teknologi',
    author: 'Andi Pratama',
    publishDate: '2023-11-20',
    imageUrl: 'https://picsum.photos/seed/tech-1/800/500',
    imageHint: 'modern technology'
  },
  {
    id: 'art-2',
    title: 'Turnamen Sepak Bola Lokal Memasuki Babak Final',
    summary: 'Antusiasme warga meningkat saat dua tim favorit akan bertemu di stadion utama pada akhir pekan ini.',
    content: 'Setelah melewati babak kualifikasi yang sengit, dua tim terbaik dari wilayah timur dan barat akhirnya akan bertemu di laga final. Pertandingan ini diharapkan menarik ribuan penonton. Panitia penyelenggara telah menyiapkan berbagai hiburan di sela-sela pertandingan untuk memeriahkan suasana.',
    category: 'olahraga',
    author: 'Siti Rahma',
    publishDate: '2023-11-21',
    imageUrl: 'https://picsum.photos/seed/sports-1/800/500',
    imageHint: 'sports stadium'
  },
  {
    id: 'art-3',
    title: 'Wajah Baru Taman Kota Pasca Renovasi',
    summary: 'Warga kini dapat menikmati fasilitas rekreasi baru yang lebih ramah lingkungan dan nyaman di pusat kota.',
    content: 'Taman kota yang sempat ditutup selama tiga bulan kini telah dibuka kembali dengan tampilan yang lebih segar. Penambahan jalur sepeda, taman bermain anak, dan area hijau yang lebih luas menjadi daya tarik utama. Walikota berharap taman ini bisa menjadi paru-paru kota sekaligus tempat berkumpul yang positif bagi warga.',
    category: 'lokal',
    author: 'Budi Santoso',
    publishDate: '2023-11-19',
    imageUrl: 'https://picsum.photos/seed/local-1/800/500',
    imageHint: 'city park'
  },
  {
    id: 'art-4',
    title: 'Strategi Ekonomi Baru Hadapi Inflasi',
    summary: 'Pakar ekonomi memberikan pandangan mengenai langkah-langkah yang harus diambil untuk menjaga stabilitas harga pangan.',
    content: 'Dalam seminar ekonomi terbaru, para pakar menekankan pentingnya diversifikasi sumber pangan dan penguatan rantai pasok lokal. Inflasi yang melanda pasar global menuntut pemerintah daerah untuk lebih proaktif dalam menjaga ketersediaan barang pokok agar harga tetap terjangkau oleh masyarakat menengah ke bawah.',
    category: 'bisnis',
    author: 'Linda Wijaya',
    publishDate: '2023-11-22',
    imageUrl: 'https://picsum.photos/seed/biz-1/800/500',
    imageHint: 'business chart'
  }
];