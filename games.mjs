(() => {
const TTS_WORDS = Object.freeze([
  {
    id: "tts-cerita",
    number: 1,
    answer: "CERITA",
    clue: "Rangkaian peristiwa yang memiliki tokoh, latar, dan alur.",
    direction: "across",
    row: 4,
    col: 1,
    reward: {
      paragraph: "Pagi itu, Lila menemukan kunci kecil di bawah pot melati. Ia membawanya ke loteng dan membuka peti tua yang selama ini hanya hidup dalam cerita Nenek.",
      poem: [
        "Kunci kecil berkilau di telapak pagi,",
        "membuka cerita yang lama bersembunyi.",
      ],
    },
  },
  {
    id: "tts-rima",
    number: 2,
    answer: "RIMA",
    clue: "Persamaan bunyi yang memberi irama pada puisi.",
    direction: "down",
    row: 4,
    col: 3,
    reward: {
      paragraph: "Damar membaca puisinya perlahan agar bunyi pada akhir larik terdengar jelas. Rima yang teratur membuat teman-temannya mudah mengikuti suasana yang ia bangun.",
      poem: [
        "Angin bernyanyi di dahan cemara,",
        "senja kembali membawa suara.",
      ],
    },
  },
  {
    id: "tts-diksi",
    number: 3,
    answer: "DIKSI",
    clue: "Pilihan kata yang sengaja digunakan penulis.",
    direction: "down",
    row: 3,
    col: 4,
    reward: {
      paragraph: "Mira mengganti kata melihat menjadi menatap agar perasaan tokohnya terasa lebih kuat. Pilihan diksi itu membuat adegan singkat di halte menjadi lebih hidup.",
      poem: [
        "Kau menatap hujan di kaca jendela,",
        "setiap kata tumbuh menjadi cerita.",
      ],
    },
  },
]);

const SCRAMBLED_WORDS = Object.freeze([
  {
    id: "acak-imajinasi",
    scrambled: "JASIMAINI",
    answer: "IMAJINASI",
    hint: "Kemampuan membayangkan sesuatu yang belum terlihat.",
    reward: {
      paragraph: "Dengan imajinasi, Raka mengubah genangan di halaman menjadi samudra luas. Perahu kertasnya berlayar membawa pesan untuk sebuah pulau yang belum pernah ditemukan.",
      poem: [
        "Perahu kertas menyeberangi halaman,",
        "menuju pulau di ujung khayalan.",
      ],
    },
  },
  {
    id: "acak-suasana",
    scrambled: "NAASUSA",
    answer: "SUASANA",
    hint: "Perasaan yang dibangun dalam sebuah cerita atau puisi.",
    reward: {
      paragraph: "Lampu warung mulai padam ketika jalan kampung diselimuti kabut. Suasana sunyi membuat langkah Sari terdengar lebih keras daripada biasanya.",
      poem: [
        "Kabut turun memeluk jalan,",
        "sunyi mengetuk pelan-pelan.",
      ],
    },
  },
  {
    id: "acak-metafora",
    scrambled: "TAMAFERO",
    answer: "METAFORA",
    hint: "Perbandingan langsung yang memberi makna baru pada kata.",
    reward: {
      paragraph: "Bagi Nara, perpustakaan adalah jendela dunia. Metafora itu menjelaskan bagaimana buku membawanya melihat tempat dan pengalaman yang jauh.",
      poem: [
        "Buku adalah jendela tanpa pagar,",
        "membawa langkah melintasi gambar.",
      ],
    },
  },
]);

const SENTENCE_ROUNDS = Object.freeze([
  {
    id: "susun-hujan",
    prompt: "Susun kalimat pembuka yang membangun suasana.",
    tokens: ["serambi", "aroma", "Hujan", "ke", "tanah", "membawa"],
    answer: ["Hujan", "membawa", "aroma", "tanah", "ke", "serambi"],
    reward: {
      paragraph: "Hujan membawa aroma tanah ke serambi. Dari kursi kayu, Ayu melihat seekor burung berteduh sambil menunggu langit kembali terang.",
      poem: [
        "Hujan menitip aroma di serambi,",
        "burung kecil menunggu pagi kembali.",
      ],
    },
  },
  {
    id: "susun-tokoh",
    prompt: "Susun kalimat yang menunjukkan tindakan tokoh.",
    tokens: ["bawah", "menyimpan", "itu", "bantal", "surat", "di", "Tokoh"],
    answer: ["Tokoh", "itu", "menyimpan", "surat", "di", "bawah", "bantal"],
    reward: {
      paragraph: "Tokoh itu menyimpan surat di bawah bantal. Setiap malam ia membacanya kembali, berharap keberanian untuk mengirim balasan datang sebelum fajar.",
      poem: [
        "Surat terlipat di bawah bantal,",
        "menunggu berani sebelum fajar tinggal.",
      ],
    },
  },
  {
    id: "susun-senja",
    prompt: "Susun kalimat penutup yang terasa utuh.",
    tokens: ["cahaya", "cerita", "Senja", "terakhir", "dengan", "menutup"],
    answer: ["Senja", "menutup", "cerita", "dengan", "cahaya", "terakhir"],
    reward: {
      paragraph: "Senja menutup cerita dengan cahaya terakhir. Bima pulang membawa buku catatan baru dan sebuah janji untuk menulis lagi esok hari.",
      poem: [
        "Senja menutup halaman terakhir,",
        "esok membuka kata yang baru lahir.",
      ],
    },
  },
]);

function normalizeTextAnswer(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLocaleLowerCase("id-ID")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isTextAnswerCorrect(candidate, answer) {
  return normalizeTextAnswer(candidate) === normalizeTextAnswer(answer);
}

function isTokenOrderCorrect(candidateTokens, answerTokens) {
  return isTextAnswerCorrect(candidateTokens.join(" "), answerTokens.join(" "));
}

globalThis.SLNGames = Object.freeze({
  TTS_WORDS,
  SCRAMBLED_WORDS,
  SENTENCE_ROUNDS,
  normalizeTextAnswer,
  isTextAnswerCorrect,
  isTokenOrderCorrect,
});
})();
