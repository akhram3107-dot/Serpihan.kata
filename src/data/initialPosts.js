export const RUBRICS = [
  "Semua",
  "Puisi",
  "Cerpen",
  "Resensi",
  "Kata-Kata",
  "Esai",
  "Feature",
  "Keseharian",
  "Berita",
];

// Foto kurasi siap pakai yang muncul langsung di panel Sampul Karya pada dasbor
export const CURATED_COVERS = [
  {
    id: "cov-1",
    label: "Sunyi & Tanah",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "cov-2",
    label: "Senja & Jeda",
    url: "https://images.unsplash.com/photo-1495616880078-8562b42dc190?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "cov-3",
    label: "Meja & Aksara",
    url: "https://images.unsplash.com/photo-1455390582262-044cdec277a8?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "cov-4",
    label: "Kabut Pagi",
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=80",
  },
];

export const DEFAULT_SITE_META = {
  eyebrow: "LEMBARAN SASTRA & CATATAN PRIBADI",
  title: "Serpihan Kata",
  heroTitle: "Kepingan suara yang dirawat dalam aksara.",
  subtitle:
    "Sebuah ruang sunyi untuk menghimpun puisi, cerpen, resensi buku, dan kata-kata pendek yang sempat singgah di meja tulis.",
  author: "AA",
  theme: "paper",
};

export const INITIAL_POSTS = [
  {
    id: "sk-1",
    rubric: "Puisi",
    title: "SAAT PULANG",
    subtitle: "Catatan tentang jeda, keikhlasan, dan perjalanan yang menepi",
    excerpt:
      "Pelan-pelan keikhlasan membungkus raga, menutupi wajah yang dulu sering dipuja.",
    content:
      "Pelan-pelan keikhlasan membungkus raga,\nmenutupi wajah yang dulu sering dipuja.\n\nDi ujung perjalanan yang tidak lagi meminta,\nsetiap langkah belajar mengenal rumah\nbukan sekadar atap dan dinding,\nmelainkan damai yang akhirnya pulang.",
    coverImage: CURATED_COVERS[0].url,
    author: "AA",
    date: "12 Des 2026",
    readTime: "3 mnt baca",
    status: "Terbit",
    featured: true,
    likes: 24,
    liked: false,
    bookmarked: true,
  },
  {
    id: "sk-2",
    rubric: "Puisi",
    title: "Hujan di Ujung Sore",
    subtitle: "Untuk sore yang datang tanpa aba-aba",
    excerpt:
      "Langit menurunkan jeda di atas genting-genting tua, dan nama yang lama diam ikut basah.",
    content:
      "Langit menurunkan jeda di atas genting-genting tua,\ndan nama yang lama diam ikut basah.\n\nTak ada yang benar-benar tergesa pulang;\nhanya langkah-langkah yang belajar mengenal\nbagaimana rindu mengeja dirinya sendiri.",
    coverImage: CURATED_COVERS[1].url,
    author: "AA",
    date: "10 Des 2026",
    readTime: "2 mnt baca",
    status: "Terbit",
    featured: false,
    likes: 18,
    liked: false,
    bookmarked: false,
  },
  {
    id: "sk-3",
    rubric: "Resensi",
    title: "Membaca Ulang Narasi Sunyi",
    subtitle: "Catatan pembacaan atas prosa kontemporer",
    excerpt:
      "Bagaimana ruang kosong, kalimat pendek, dan ketegangan batin menggerakkan cerita tanpa suara keras.",
    content:
      "Karya sastra yang kuat sering kali tidak berteriak lewat konflik besar, melainkan menekan lewat keheningan antar-dialog.\n\nLewat pilihan diksi yang hemat namun presisi, pembaca diajak menyusun makna dari potongan-potongan kecil yang sengaja dibiarkan terbuka.",
    coverImage: CURATED_COVERS[2].url,
    author: "AA",
    date: "07 Des 2026",
    readTime: "4 mnt baca",
    status: "Terbit",
    featured: false,
    likes: 15,
    liked: true,
    bookmarked: false,
  },
  {
    id: "sk-4",
    rubric: "Kata-Kata",
    title: "Pecahan Kalimat di Meja Tulis",
    subtitle: "Potongan kalimat sebelum lupa",
    excerpt:
      "Tidak semua yang pelan berarti tertinggal; kadang ia sedang merapikan pijakan.",
    content:
      "1. Tidak semua yang pelan berarti tertinggal; kadang ia sedang merapikan pijakan.\n2. Tuliskan sebelum ragu sempat menawar.\n3. Di setiap akhir kalimat, selalu ada kemungkinan memulai lagi.",
    coverImage: CURATED_COVERS[3].url,
    author: "AA",
    date: "04 Des 2026",
    readTime: "1 mnt baca",
    status: "Terbit",
    featured: false,
    likes: 29,
    liked: false,
    bookmarked: true,
  },
  {
    id: "sk-5",
    rubric: "Esai",
    title: "Merawat Arsip Pribadi di Era Cepat",
    subtitle: "Mengapa menyimpan tulisan sendiri tetap relevan",
    excerpt:
      "Di tengah arus linimasa yang cepat tenggelam, arsip pribadi memberi ruang untuk menengok kembali.",
    content:
      "Arsip pribadi bukan sekadar tumpukan teks lama, melainkan peta pertumbuhan cara berpikir dan merasakan.\n\nSaat kita membaca ulang catatan beberapa bulan lalu, kita menemukan jejak proses yang sering luput ketika sedang terburu-buru.",
    coverImage: CURATED_COVERS[2].url,
    author: "AA",
    date: "01 Des 2026",
    readTime: "4 mnt baca",
    status: "Terbit",
    featured: false,
    likes: 12,
    liked: false,
    bookmarked: false,
  },
];
