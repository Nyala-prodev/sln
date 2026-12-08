# Arah Desain SLN Workspace

## Design Read

Portal literasi untuk pengguna sekolah dan pemerintah daerah, memakai bahasa visual terang yang rapi dan institusional. Dial: ENERGY 2 / RHYTHM 2 / MOTION 1.

## Konsep

SLN tetap memakai metafora workspace dan dock, tetapi karakter visualnya mengikuti portal Kutim yang terang. Enam bidang literasi menjadi enam aplikasi yang selalu terlihat. Satu jendela materi menjaga pengguna tetap fokus pada satu bidang dan satu bagian dalam satu waktu.

## Keputusan dan alasan

- Warna: putih menjadi bidang utama agar materi terasa ringan dan mudah dibaca; biru memberi orientasi tindakan; kuning menjadi aksen lokal yang terbatas.
- Layout: dock berisi enam aplikasi dalam satu baris pada layar lebar dan dua baris pada ponsel agar Literasi Finansial tidak tersembunyi.
- Tipografi: Roboto dipakai karena bentuknya netral, jelas pada ukuran antarmuka, dan sesuai permintaan pemilik.
- Spasi: jarak rapat pada kontrol dan lebih lapang pada konten membedakan area kerja dari area baca.
- Kartu: hanya jendela materi dan dialog yang memakai permukaan terangkat karena keduanya benar-benar berada di atas workspace.
- Ikon: setiap ikon menggambarkan bidangnya secara langsung, seperti buku, kalkulator, perangkat digital, lab, bangunan kewargaan, dan dompet.
- Motif: bidang biru dan kuning bersudut serta huruf SLN besar menjadi identitas workspace tanpa memakai gambar baru.
- Bayangan: hanya dock, jendela, dan dialog yang diberi bayangan untuk menjelaskan elevasi.
- Efek kaca: hanya top bar dan dock memakai blur ringan agar konsisten dengan metafora workspace.
- Gerak: transisi singkat hanya menjelaskan buka, tutup, dan perubahan ukuran jendela; reduced motion menonaktifkannya.

## Palet

- Putih `#ffffff`: bidang utama.
- Abu terang `#f5f5f7`: workspace dan navigasi sekunder.
- Tinta `#1d1d1f`: teks utama.
- Abu teks `#5f6368`: teks pendamping.
- Biru `#0071e3`: tindakan, fokus, dan separuh identitas bidang.
- Kuning `#f59e0b`: aksen lokal dan separuh identitas bidang.
- Merah `#e5534b`: kontrol tutup dan pesan salah.

Hijau tidak digunakan sebagai warna antarmuka. Kontrol maximize memakai biru agar palet tetap konsisten.

## Tipografi

Roboto dimuat dari Google Fonts dengan fallback Arial dan sans-serif. Heading memakai bobot 700 sampai 800, sedangkan isi memakai 400 sampai 500.

## Responsivitas

- Di atas 840 piksel, delapan bagian materi berada di sidebar kiri.
- Di bawah 840 piksel, bagian materi menjadi strip horizontal.
- Di bawah 520 piksel, enam aplikasi dock tersusun tiga kolom dan dua baris.
- Jendela selalu menyisakan ruang untuk dock dan tidak keluar dari viewport.

## Perilaku kontrol

- Merah menutup jendela.
- Kuning meminimalkan jendela.
- Biru memperbesar atau mengembalikan ukuran jendela.
- Dock bidang yang aktif memulihkan jendela yang sedang diminimalkan tanpa meminta password lagi.

## Aksesibilitas

- Semua tombol memiliki nama yang jelas dan target minimal 44 x 44 piksel.
- Fokus keyboard memakai garis biru yang selalu terlihat.
- Dialog password menahan fokus dan mengembalikannya ke dock pemicu.
- Tab mendukung tombol panah, Home, dan End.
- Informasi tidak bergantung pada warna saja.
- Kontras teks minimal WCAG AA.

## Konten dan akses

Setiap sub-dock tetap diberi label `Konten belum tersedia` sampai materi resmi diberikan. Password demonstrasi adalah `SLN2026`; pemeriksaan browser ini bukan pengamanan untuk dokumen rahasia.

## Studio Kata

- TTS memakai grid silang karena hubungan antaristilah perlu terlihat, bukan disajikan sebagai kuis teks biasa.
- Acak Kata memakai satu tantangan per layar agar siswa fokus pada satu kosakata.
- Susun Kata memakai token yang dapat dipindahkan melalui klik agar tetap mudah dipakai dengan mouse, keyboard, dan layar sentuh.
- Contoh paragraf dan puisi muncul setelah jawaban benar sebagai umpan balik yang langsung dapat dibaca.
- Biru menandai tindakan dan jawaban aktif; teks status tetap menjelaskan benar atau salah tanpa bergantung pada warna.
