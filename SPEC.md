# Spesifikasi: SLN Workspace

## Tujuan

Membuat presentasi web mandiri untuk SLN dengan metafora workspace dan dock macOS. Pengguna memilih satu bidang literasi dari dock utama, memasukkan password, lalu membuka jendela materi dengan delapan sub-dock.

Bidang literasi:

1. Literasi Baca Tulis
2. Literasi Numerasi
3. Literasi Digital
4. Literasi Sains
5. Literasi Budaya dan Kewargaan
6. Literasi Finansial

Sub-dock pada setiap bidang:

1. Pengertian
2. Latar Belakang dan Tujuan
3. Modul dan Juknis
4. Kelas
5. Proyek
6. Pengumpulan Proyek
7. Poster Implementasi
8. Tools Implementasi Literasi

### Tools Implementasi Literasi: Baca Tulis

- Tujuan awal: memberi latihan kosakata dan susunan kalimat sebagai pijakan menulis puisi dan cerpen.
- TTS memakai tiga istilah menulis yang saling berpotongan.
- Acak Kata memakai tiga ronde dengan huruf dan petunjuk.
- Susun Kata memakai tiga ronde token untuk pembuka, tindakan tokoh, dan penutup cerita.
- Setiap jawaban benar membuka satu contoh paragraf dan tepat dua baris puisi.
- Game hanya tampil pada bidang Literasi Baca Tulis; bidang lain tetap memakai placeholder.

## Perilaku Utama

- Halaman dibuka pada workspace kosong dengan top bar dan enam aplikasi di dock.
- Klik pada aplikasi literasi membuka dialog password yang menyebutkan bidang yang dipilih.
- Password sementara adalah `SLN2026` dan berlaku untuk semua bidang.
- Password tidak disimpan di local storage, session storage, cookie, atau URL.
- Password yang benar membuka jendela bidang literasi.
- Password yang salah menampilkan pesan yang jelas tanpa menghapus nilai input secara otomatis.
- Tombol batal, klik backdrop, dan tombol Escape menutup dialog password.
- Jendela dapat ditutup, diminimalkan, dipulihkan, dan diperbesar di dalam viewport.
- Jendela yang diminimalkan dipulihkan dengan menekan kembali dock bidang yang aktif.
- Delapan sub-dock mengganti panel konten tanpa memuat ulang halaman.
- Materi resmi yang belum tersedia ditampilkan sebagai placeholder berlabel `Konten belum tersedia`.
- Halaman tidak menampilkan angka, statistik, testimoni, nama, atau klaim yang belum diberikan pengguna.

## Batas Keamanan

Password sisi browser hanya menjadi gerbang presentasi. Nilainya tetap dapat dilihat melalui source code dan tidak boleh dianggap sebagai autentikasi untuk dokumen rahasia. Autentikasi yang benar memerlukan server dan berada di luar lingkup versi ini.

## Arah Desain

Reading this as: workspace materi literasi untuk tim pendidikan, dengan metafora macOS yang tenang dan berkarakter, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

- Palet utama: putih, abu-abu netral, biru, dan kuning sebagai aksen terbatas.
- Latar memakai warna dan bentuk CSS, tanpa membuat logo atau ilustrasi baru.
- Top bar menggunakan identitas teks `SLN Workspace` sampai logo resmi diberikan.
- Dock menggunakan enam ikon SVG relevan yang dibuat langsung di HTML, tanpa pustaka ikon eksternal.
- Aksen biru dan kuning dipakai bergantian untuk membantu orientasi, bukan sebagai dekorasi pada semua elemen.
- Enam dock harus terlihat bersamaan pada ponsel, menggunakan susunan dua baris tanpa gulir horizontal.
- Jendela memakai permukaan terang agar isi materi mudah dibaca.
- Efek kaca hanya digunakan pada top bar dan dock.
- Gerak dibatasi pada pembukaan jendela, hover, dan perubahan keadaan singkat.
- Tidak ada animasi berulang.
- `prefers-reduced-motion` menonaktifkan gerak yang tidak diperlukan.

## Responsivitas

- Desktop memakai sidebar sub-dock dan panel konten.
- Tablet mengurangi lebar sidebar serta ruang kosong.
- Ponsel mengubah sub-dock menjadi strip horizontal di atas konten.
- Dock utama menjadi area gulir horizontal internal pada layar sempit tanpa membuat halaman bergulir ke samping.
- Semua target interaktif memiliki area sentuh minimal 44 x 44 piksel.
- Jendela tidak boleh melewati viewport atau tertutup dock.
- Layout diuji pada lebar 320, 375, 768, 1024, dan 1440 piksel.

## Aksesibilitas

- Semua tombol memiliki nama yang dapat dibaca pembaca layar.
- Fokus keyboard selalu terlihat.
- Dialog password mengunci fokus dan mengembalikan fokus ke aplikasi pembuka setelah ditutup.
- Tab, Enter, Space, dan Escape bekerja sesuai fungsi kontrol.
- Navigasi sub-dock memakai pola `tablist`, `tab`, dan `tabpanel`.
- Status salah password tidak hanya dibedakan dengan warna dan diumumkan melalui `aria-live`.
- Kontras teks memenuhi WCAG AA.

## Teknologi

- HTML semantik.
- CSS tanpa framework.
- JavaScript ES module tanpa dependency eksternal.
- Node.js built-in test runner untuk pengujian logika.
- Server lokal Python hanya untuk menjalankan dan menguji halaman.

## Perintah

Jalankan lokal:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Buka:

```text
http://127.0.0.1:4173/SLN/
```

Jalankan pengujian:

```bash
node --test SLN/tests/*.test.mjs
```

Periksa sintaks:

```bash
node --check SLN/app.mjs
node --check SLN/data.mjs
```

## Struktur Proyek

```text
SLN/
  DESIGN.md             Arah visual dan alasan keputusan desain
  SPEC.md               Spesifikasi yang disetujui
  index.html            Struktur workspace, dialog, dock, dan jendela
  styles.css            Sistem visual serta aturan responsif
  data.mjs              Daftar bidang dan sub-dock
  app.mjs               State, password gate, jendela, dan navigasi
  tests/
    app.test.mjs        Pengujian password dan state jendela
```

## Gaya Kode

- Nama variabel dan fungsi menggunakan bahasa Inggris yang ringkas.
- Teks antarmuka menggunakan bahasa Indonesia.
- Data bidang dipisahkan dari manipulasi DOM.
- Fungsi logika murni diekspor agar dapat diuji tanpa browser.
- Tidak ada handler inline pada HTML.
- Tidak ada `innerHTML` untuk data yang dapat berubah.

Contoh bentuk data:

```js
export const literacyAreas = [
  {
    id: "baca-tulis",
    label: "Literasi Baca Tulis",
    accent: "#b7791f"
  }
];
```

## Strategi Pengujian

1. RED: tulis pengujian untuk password benar, password salah, pemilihan bidang, dan state jendela.
2. GREEN: implementasikan fungsi logika minimum sampai pengujian lulus.
3. REFACTOR: sambungkan fungsi ke DOM tanpa mengubah perilaku yang telah diuji.
4. Uji browser untuk keenam dock, delapan sub-dock, close, minimize, pemulihan lewat dock, maximize, Escape, serta fokus keyboard.
5. Uji visual dan overflow pada seluruh viewport sasaran.
6. Pastikan konsol bersih dari error dan semua resource lokal berstatus 200.

## Batas Pekerjaan

Selalu dilakukan:

- Menjaga seluruh perubahan di dalam folder `SLN`.
- Menguji setiap perilaku baru.
- Menggunakan placeholder yang terlihat jelas untuk konten yang belum tersedia.
- Menjaga layout keyboard dan ponsel tetap berfungsi.

Memerlukan persetujuan lebih dahulu:

- Mengubah password sementara.
- Menambahkan dependency atau framework.
- Membuat atau menggunakan logo, foto, ilustrasi, dan statistik.
- Menghubungkan backend atau autentikasi server.

Tidak dilakukan:

- Mengubah `index.html` atau aset milik halaman laporan Kutim.
- Menyimpan password di penyimpanan browser.
- Mengklaim password sisi browser sebagai perlindungan dokumen rahasia.
- Mengarang isi program, angka, nama, tanggal, atau bukti pelaksanaan.

## Kriteria Selesai

- Folder `SLN` dapat dijalankan secara mandiri melalui server lokal.
- Enam dock utama tampil dalam urutan yang diminta.
- Setiap dock meminta password sebelum membuka jendela.
- Password benar dan salah menghasilkan keadaan yang sesuai.
- Setiap jendela memiliki delapan sub-dock dalam urutan yang diminta.
- Seluruh kontrol dapat digunakan dengan mouse, sentuhan, dan keyboard.
- Tidak ada overflow halaman pada viewport sasaran.
- Tidak ada fokus yang hilang setelah dialog atau jendela ditutup.
- Tidak ada error atau warning pada konsol browser.
- Semua pengujian otomatis lulus.
- Delivery Gate antislop untuk UI, aksesibilitas, mobile, dan copy berstatus PASS.

## Pertanyaan Terbuka

1. Apakah password sementara `SLN2026` disetujui?
2. Apakah keenam bidang memakai password yang sama?
3. Apakah logo dan wallpaper resmi SLN akan diberikan kemudian?
4. Apakah materi resmi untuk delapan sub-dock akan diberikan setelah kerangka selesai?
