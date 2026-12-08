(() => {
const ACCESS_PASSWORD = "SLN2026";

const LITERACY_AREAS = Object.freeze([
  {
    id: "baca-tulis",
    name: "Literasi Baca Tulis",
    shortName: "Baca Tulis",
    accent: "blue",
    icon: "book",
  },
  {
    id: "numerasi",
    name: "Literasi Numerasi",
    shortName: "Numerasi",
    accent: "yellow",
    icon: "calculator",
  },
  {
    id: "digital",
    name: "Literasi Digital",
    shortName: "Digital",
    accent: "blue",
    icon: "laptop",
  },
  {
    id: "sains",
    name: "Literasi Sains",
    shortName: "Sains",
    accent: "yellow",
    icon: "flask",
  },
  {
    id: "budaya-kewargaan",
    name: "Literasi Budaya dan Kewargaan",
    shortName: "Budaya",
    accent: "blue",
    icon: "landmark",
  },
  {
    id: "finansial",
    name: "Literasi Finansial",
    shortName: "Finansial",
    accent: "yellow",
    icon: "wallet",
  },
]);

const SECTIONS = Object.freeze([
  {
    id: "pengertian",
    label: "Pengertian",
    description: "Kenali makna literasi, kemampuan yang dikembangkan, dan contoh penerapannya di sekolah.",
  },
  {
    id: "latar-belakang-tujuan",
    label: "Latar Belakang dan Tujuan",
    description: "Pahami alasan pengembangan literasi serta tujuan pembelajaran bagi siswa dan guru.",
  },
  {
    id: "modul-juknis",
    label: "Modul dan Juknis",
    description: "Panduan bagi guru untuk mempersiapkan, melaksanakan, dan melaporkan proyek literasi.",
  },
  {
    id: "fasilitas-ketentuan",
    label: "Fasilitas dan Ketentuan Program",
    description: "Perbandingan fasilitas Paket Dasar, Lengkap, dan Optimal serta ketentuan pemanfaatannya.",
  },
  {
    id: "kelas",
    label: "Kelas",
    description: "Urutan belajar yang disarankan, deskripsi kelas, dan akses langsung ke Nyalaakademi.",
  },
  {
    id: "proyek",
    label: "Proyek",
    description: "Panduan praktik untuk mendampingi siswa, dari persiapan hingga hasil dan pelaporan.",
  },
  {
    id: "pengumpulan-proyek",
    label: "Pengumpulan Proyek",
    description: "Panduan lima langkah mengunggah proyek melalui dashboard Nyalanesia.",
  },
  {
    id: "tools-implementasi",
    label: "Tools Implementasi Literasi",
    description: "Ruang untuk perangkat bantu, templat, serta tautan pendukung implementasi.",
  },
  {
    id: "dokumen-lampiran",
    label: "Dokumen dan Lampiran",
    description: "Referensi dokumen pendukung dan lampiran proyek.",
  },
]);

globalThis.SLN_DATA = Object.freeze({ ACCESS_PASSWORD, LITERACY_AREAS, SECTIONS });
})();
