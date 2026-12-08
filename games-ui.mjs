(() => {
const {
  TTS_WORDS,
  SCRAMBLED_WORDS,
  SENTENCE_ROUNDS,
  isTextAnswerCorrect,
  isTokenOrderCorrect,
} = globalThis.SLNGames;

function makeElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function makeButton(className, text) {
  const button = makeElement("button", className, text);
  button.type = "button";
  return button;
}

function appendReward(container, challenge, answerLabel) {
  if (container.querySelector(`[data-reward-id="${challenge.id}"]`)) return;

  const card = makeElement("article", "writing-reward");
  card.dataset.rewardId = challenge.id;
  const heading = makeElement("h6", "reward-title", `Jawaban benar: ${answerLabel}`);
  const paragraphLabel = makeElement("p", "reward-label", "Contoh paragraf");
  const paragraph = makeElement("p", "reward-paragraph", challenge.reward.paragraph);
  const poemLabel = makeElement("p", "reward-label", "Contoh dua baris puisi");
  const poem = makeElement("blockquote", "reward-poem");

  challenge.reward.poem.forEach((line) => poem.append(makeElement("span", "", line)));
  card.append(heading, paragraphLabel, paragraph, poemLabel, poem);
  container.prepend(card);
}

function createTtsGame() {
  const panel = makeElement("section", "game-panel tts-game");
  panel.id = "game-panel-tts";
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", "game-tab-tts");

  const intro = makeElement("div", "game-panel-heading");
  const headingWrap = makeElement("div");
  const heading = makeElement("h5", "", "Teka-Teki Silang");
  const description = makeElement(
    "p",
    "",
    "Isi tiga istilah dasar menulis. Setiap jawaban benar membuka contoh paragraf dan puisi.",
  );
  headingWrap.append(heading, description);

  const resetButton = makeButton("game-reset", "Ulangi TTS");
  intro.append(headingWrap, resetButton);

  const playArea = makeElement("div", "tts-layout");
  const grid = makeElement("div", "crossword-grid");
  grid.setAttribute("role", "group");
  grid.setAttribute("aria-label", "Kotak Teka-Teki Silang");

  const occupied = new Map();
  const starts = new Map();

  TTS_WORDS.forEach((word) => {
    starts.set(`${word.row}:${word.col}`, word.number);
    [...word.answer].forEach((letter, index) => {
      const row = word.row + (word.direction === "down" ? index : 0);
      const col = word.col + (word.direction === "across" ? index : 0);
      occupied.set(`${row}:${col}`, letter);
    });
  });

  for (let row = 1; row <= 7; row += 1) {
    for (let col = 1; col <= 6; col += 1) {
      const key = `${row}:${col}`;
      const cell = makeElement("div", occupied.has(key) ? "crossword-cell" : "crossword-cell is-blocked");

      if (occupied.has(key)) {
        const number = starts.get(key);
        if (number) cell.append(makeElement("span", "crossword-number", String(number)));

        const input = document.createElement("input");
        input.type = "text";
        input.inputMode = "text";
        input.maxLength = 1;
        input.autocomplete = "off";
        input.dataset.row = String(row);
        input.dataset.col = String(col);
        input.setAttribute("aria-label", `Kotak baris ${row}, kolom ${col}`);
        cell.append(input);
      }

      grid.append(cell);
    }
  }

  const side = makeElement("div", "tts-side");
  const clueHeading = makeElement("h6", "", "Petunjuk");
  const clueList = makeElement("ol", "clue-list");

  TTS_WORDS.forEach((word) => {
    const item = makeElement("li");
    const button = makeButton("clue-button");
    button.dataset.wordId = word.id;
    button.append(
      makeElement(
        "strong",
        "",
        `${word.number}. ${word.direction === "across" ? "Mendatar" : "Menurun"}`,
      ),
      makeElement("span", "", word.clue),
    );
    button.addEventListener("click", () => {
      grid.querySelector(`[data-row="${word.row}"][data-col="${word.col}"]`)?.focus();
    });
    item.append(button);
    clueList.append(item);
  });

  const checkButton = makeButton("game-primary", "Periksa Jawaban");
  const status = makeElement("p", "game-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  side.append(clueHeading, clueList, checkButton, status);
  playArea.append(grid, side);

  const rewards = makeElement("div", "reward-list");
  rewards.setAttribute("aria-label", "Contoh tulisan dari jawaban benar");
  const completed = new Set();

  function readWord(word) {
    return [...word.answer]
      .map((_, index) => {
        const row = word.row + (word.direction === "down" ? index : 0);
        const col = word.col + (word.direction === "across" ? index : 0);
        return grid.querySelector(`[data-row="${row}"][data-col="${col}"]`)?.value ?? "";
      })
      .join("")
      .toUpperCase();
  }

  grid.addEventListener("input", (event) => {
    const input = event.target.closest("input");
    if (!input) return;
    input.value = input.value.replace(/[^a-zA-Z]/g, "").slice(-1).toUpperCase();
  });

  checkButton.addEventListener("click", () => {
    const correctNow = TTS_WORDS.filter(
      (word) => !completed.has(word.id) && readWord(word) === word.answer,
    );

    correctNow.forEach((word) => {
      completed.add(word.id);
      clueList.querySelector(`[data-word-id="${word.id}"]`)?.classList.add("is-complete");
      appendReward(rewards, word, word.answer);
    });

    if (correctNow.length) {
      status.className = "game-status is-success";
      status.textContent = completed.size === TTS_WORDS.length
        ? "Semua jawaban benar. Tiga contoh tulisan sudah terbuka."
        : `${correctNow.length} jawaban benar. Contoh tulisan baru sudah terbuka.`;
    } else {
      status.className = "game-status is-error";
      status.textContent = "Belum ada jawaban baru yang tepat. Baca petunjuk dan coba lagi.";
    }
  });

  resetButton.addEventListener("click", () => {
    grid.querySelectorAll("input").forEach((input) => {
      input.value = "";
    });
    completed.clear();
    clueList.querySelectorAll(".clue-button").forEach((button) => button.classList.remove("is-complete"));
    rewards.replaceChildren();
    status.className = "game-status";
    status.textContent = "TTS dimulai kembali.";
    grid.querySelector("input")?.focus();
  });

  panel.append(intro, playArea, rewards);
  return panel;
}

function createScrambleGame() {
  const panel = makeElement("section", "game-panel scramble-game");
  panel.id = "game-panel-scramble";
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", "game-tab-scramble");
  panel.hidden = true;

  const intro = makeElement("div", "game-panel-heading");
  const headingWrap = makeElement("div");
  const heading = makeElement("h5", "", "Acak Kata");
  const description = makeElement(
    "p",
    "",
    "Temukan istilah menulis dari huruf yang diacak, lalu gunakan contoh yang terbuka sebagai inspirasi.",
  );
  headingWrap.append(heading, description);
  const resetButton = makeButton("game-reset", "Ulangi Game");
  intro.append(headingWrap, resetButton);

  const round = makeElement("div", "word-round");
  const progress = makeElement("p", "round-progress");
  const scrambled = makeElement("p", "scrambled-word");
  const hint = makeElement("p", "word-hint");
  const inputLabel = makeElement("label", "answer-label", "Jawabanmu");
  inputLabel.htmlFor = "scramble-answer";
  const input = document.createElement("input");
  input.id = "scramble-answer";
  input.className = "game-input";
  input.type = "text";
  input.autocomplete = "off";
  input.spellcheck = false;

  const actions = makeElement("div", "game-actions");
  const checkButton = makeButton("game-primary", "Periksa Jawaban");
  const nextButton = makeButton("game-secondary", "Kata Berikutnya");
  nextButton.hidden = true;
  actions.append(checkButton, nextButton);

  const status = makeElement("p", "game-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  round.append(progress, scrambled, hint, inputLabel, input, actions, status);

  const rewards = makeElement("div", "reward-list");
  rewards.setAttribute("aria-label", "Contoh tulisan dari jawaban benar");
  let roundIndex = 0;

  function renderRound() {
    const challenge = SCRAMBLED_WORDS[roundIndex];
    progress.textContent = `Tantangan ${roundIndex + 1} dari ${SCRAMBLED_WORDS.length}`;
    scrambled.textContent = challenge.scrambled;
    hint.textContent = `Petunjuk: ${challenge.hint}`;
    input.value = "";
    input.disabled = false;
    checkButton.disabled = false;
    nextButton.hidden = true;
    nextButton.textContent = roundIndex === SCRAMBLED_WORDS.length - 1 ? "Mainkan Lagi" : "Kata Berikutnya";
    status.className = "game-status";
    status.textContent = "";
  }

  checkButton.addEventListener("click", () => {
    const challenge = SCRAMBLED_WORDS[roundIndex];
    if (!input.value.trim()) {
      status.className = "game-status is-error";
      status.textContent = "Ketik jawaban sebelum memeriksa.";
      input.focus();
      return;
    }

    if (!isTextAnswerCorrect(input.value, challenge.answer)) {
      status.className = "game-status is-error";
      status.textContent = "Hurufnya belum tersusun tepat. Gunakan petunjuk dan coba lagi.";
      input.focus();
      input.select();
      return;
    }

    appendReward(rewards, challenge, challenge.answer);
    status.className = "game-status is-success";
    status.textContent = "Jawaban benar. Contoh paragraf dan puisi sudah terbuka.";
    input.disabled = true;
    checkButton.disabled = true;
    nextButton.hidden = false;
    nextButton.focus();
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !checkButton.disabled) checkButton.click();
  });

  nextButton.addEventListener("click", () => {
    if (roundIndex === SCRAMBLED_WORDS.length - 1) {
      roundIndex = 0;
      rewards.replaceChildren();
    } else {
      roundIndex += 1;
    }
    renderRound();
    input.focus();
  });

  resetButton.addEventListener("click", () => {
    roundIndex = 0;
    rewards.replaceChildren();
    renderRound();
    status.textContent = "Acak Kata dimulai kembali.";
    input.focus();
  });

  renderRound();
  panel.append(intro, round, rewards);
  return panel;
}

function createSentenceGame() {
  const panel = makeElement("section", "game-panel sentence-game");
  panel.id = "game-panel-sentence";
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", "game-tab-sentence");
  panel.hidden = true;

  const intro = makeElement("div", "game-panel-heading");
  const headingWrap = makeElement("div");
  const heading = makeElement("h5", "", "Susun Kata");
  const description = makeElement(
    "p",
    "",
    "Pilih kata sesuai urutan agar menjadi kalimat yang utuh untuk pembuka, tindakan tokoh, dan penutup cerita.",
  );
  headingWrap.append(heading, description);
  const resetGameButton = makeButton("game-reset", "Ulangi Game");
  intro.append(headingWrap, resetGameButton);

  const round = makeElement("div", "sentence-round");
  const progress = makeElement("p", "round-progress");
  const prompt = makeElement("p", "sentence-prompt");
  const builderLabel = makeElement("p", "token-area-label", "Kalimatmu");
  const builder = makeElement("div", "sentence-builder");
  builder.setAttribute("aria-live", "polite");
  const poolLabel = makeElement("p", "token-area-label", "Pilihan kata");
  const pool = makeElement("div", "token-pool");

  const actions = makeElement("div", "game-actions sentence-actions");
  const checkButton = makeButton("game-primary", "Periksa Susunan");
  const clearButton = makeButton("game-secondary", "Kosongkan Susunan");
  const nextButton = makeButton("game-secondary", "Kalimat Berikutnya");
  nextButton.hidden = true;
  actions.append(checkButton, clearButton, nextButton);

  const status = makeElement("p", "game-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  round.append(progress, prompt, builderLabel, builder, poolLabel, pool, actions, status);

  const rewards = makeElement("div", "reward-list");
  rewards.setAttribute("aria-label", "Contoh tulisan dari susunan benar");
  let roundIndex = 0;
  let chosenIndexes = [];
  let locked = false;

  function renderTokens() {
    const challenge = SENTENCE_ROUNDS[roundIndex];
    builder.replaceChildren();
    pool.replaceChildren();

    if (!chosenIndexes.length) {
      builder.append(makeElement("span", "sentence-placeholder", "Pilih kata pertama untuk mulai menyusun."));
    }

    chosenIndexes.forEach((tokenIndex) => {
      const button = makeButton("word-token is-selected", challenge.tokens[tokenIndex]);
      button.disabled = locked;
      button.setAttribute("aria-label", `Keluarkan kata ${challenge.tokens[tokenIndex]}`);
      button.addEventListener("click", () => {
        chosenIndexes = chosenIndexes.filter((index) => index !== tokenIndex);
        renderTokens();
      });
      builder.append(button);
    });

    challenge.tokens.forEach((token, tokenIndex) => {
      if (chosenIndexes.includes(tokenIndex)) return;
      const button = makeButton("word-token", token);
      button.disabled = locked;
      button.dataset.token = token;
      button.setAttribute("aria-label", `Tambahkan kata ${token}`);
      button.addEventListener("click", () => {
        chosenIndexes.push(tokenIndex);
        renderTokens();
      });
      pool.append(button);
    });
  }

  function renderRound() {
    const challenge = SENTENCE_ROUNDS[roundIndex];
    chosenIndexes = [];
    locked = false;
    progress.textContent = `Tantangan ${roundIndex + 1} dari ${SENTENCE_ROUNDS.length}`;
    prompt.textContent = challenge.prompt;
    checkButton.disabled = false;
    clearButton.disabled = false;
    nextButton.hidden = true;
    nextButton.textContent = roundIndex === SENTENCE_ROUNDS.length - 1
      ? "Mainkan Lagi"
      : "Kalimat Berikutnya";
    status.className = "game-status";
    status.textContent = "";
    renderTokens();
  }

  checkButton.addEventListener("click", () => {
    const challenge = SENTENCE_ROUNDS[roundIndex];
    const candidate = chosenIndexes.map((index) => challenge.tokens[index]);

    if (!candidate.length) {
      status.className = "game-status is-error";
      status.textContent = "Pilih kata untuk menyusun kalimat terlebih dahulu.";
      pool.querySelector("button")?.focus();
      return;
    }

    if (!isTokenOrderCorrect(candidate, challenge.answer)) {
      status.className = "game-status is-error";
      status.textContent = "Urutannya belum tepat. Tekan kata pada kalimat untuk mengembalikannya.";
      return;
    }

    locked = true;
    appendReward(rewards, challenge, `${challenge.answer.join(" ")}.`);
    status.className = "game-status is-success";
    status.textContent = "Susunan benar. Contoh paragraf dan puisi sudah terbuka.";
    checkButton.disabled = true;
    clearButton.disabled = true;
    nextButton.hidden = false;
    renderTokens();
    nextButton.focus();
  });

  clearButton.addEventListener("click", () => {
    chosenIndexes = [];
    renderTokens();
    status.className = "game-status";
    status.textContent = "Susunan dikosongkan. Pilih kata pertama untuk mencoba lagi.";
    pool.querySelector("button")?.focus();
  });

  nextButton.addEventListener("click", () => {
    if (roundIndex === SENTENCE_ROUNDS.length - 1) {
      roundIndex = 0;
      rewards.replaceChildren();
    } else {
      roundIndex += 1;
    }
    renderRound();
    pool.querySelector("button")?.focus();
  });

  resetGameButton.addEventListener("click", () => {
    roundIndex = 0;
    rewards.replaceChildren();
    renderRound();
    status.textContent = "Susun Kata dimulai kembali.";
    pool.querySelector("button")?.focus();
  });

  renderRound();
  panel.append(intro, round, rewards);
  return panel;
}

function mount(root) {
  const section = makeElement("section", "writing-games");
  section.setAttribute("aria-labelledby", "writing-games-title");

  const intro = makeElement("header", "games-intro");
  const heading = makeElement("h4", "", "Studio Kata");
  heading.id = "writing-games-title";
  const goal = makeElement(
    "p",
    "",
    "Latihan ini membantu siswa mengembangkan kosakata, kalimat, puisi, dan cerpen melalui permainan singkat.",
  );
  intro.append(heading, goal);

  const tabs = makeElement("div", "game-tabs");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Pilih permainan literasi baca tulis");
  const ttsTab = makeButton("game-tab is-active", "TTS");
  ttsTab.id = "game-tab-tts";
  ttsTab.setAttribute("role", "tab");
  ttsTab.setAttribute("aria-selected", "true");
  ttsTab.setAttribute("aria-controls", "game-panel-tts");
  const scrambleTab = makeButton("game-tab", "Acak Kata");
  scrambleTab.id = "game-tab-scramble";
  scrambleTab.setAttribute("role", "tab");
  scrambleTab.setAttribute("aria-selected", "false");
  scrambleTab.setAttribute("aria-controls", "game-panel-scramble");
  scrambleTab.tabIndex = -1;
  const sentenceTab = makeButton("game-tab", "Susun Kata");
  sentenceTab.id = "game-tab-sentence";
  sentenceTab.setAttribute("role", "tab");
  sentenceTab.setAttribute("aria-selected", "false");
  sentenceTab.setAttribute("aria-controls", "game-panel-sentence");
  sentenceTab.tabIndex = -1;
  tabs.append(ttsTab, scrambleTab, sentenceTab);

  const ttsPanel = createTtsGame();
  const scramblePanel = createScrambleGame();
  const sentencePanel = createSentenceGame();
  const gameTabs = [ttsTab, scrambleTab, sentenceTab];
  const gamePanels = [ttsPanel, scramblePanel, sentencePanel];

  function activateGame(index, moveFocus = false) {
    gameTabs.forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      gamePanels[tabIndex].hidden = !active;
    });
    if (moveFocus) gameTabs[index].focus();
  }

  gameTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateGame(index));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % gameTabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + gameTabs.length) % gameTabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = gameTabs.length - 1;
      activateGame(nextIndex, true);
    });
  });

  section.append(intro, tabs, ttsPanel, scramblePanel, sentencePanel);
  root.append(section);
  root.dataset.ready = "true";
}

globalThis.SLNGamesUI = Object.freeze({ mount });
})();


/* SLN catalog V1: standalone game integration; legacy Studio Kata retained. */
(() => {
const catalog = {
  "baca-tulis": {
    "name": "Literasi Baca Tulis",
    "games": [
      {
        "title": "Teka-Teki Silang",
        "description": "Isi kata pada kotak silang.",
        "icon": "▦",
        "file": "01-teka-teki-silang.html"
      },
      {
        "title": "Acak Kata",
        "description": "Susun huruf menjadi kata yang tepat.",
        "icon": "🔤",
        "file": "02-acak-kata.html"
      },
      {
        "title": "Susun Kata",
        "description": "Susun kata menjadi kalimat.",
        "icon": "📝",
        "file": "03-susun-kata.html"
      },
      {
        "title": "Tebak Kata Baku",
        "description": "Kenali penulisan kata yang tepat.",
        "icon": "📖",
        "file": "04-tebak-kata-baku.html"
      }
    ]
  },
  "finansial": {
    "name": "Literasi Finansial",
    "games": [
      {
        "title": "Hitung Uang",
        "description": "Latih perhitungan uang.",
        "icon": "💵",
        "file": "05-hitung-uang.html"
      },
      {
        "title": "Belanja Cerdas",
        "description": "Ambil keputusan saat berbelanja.",
        "icon": "🛒",
        "file": "06-belanja-cerdas.html"
      },
      {
        "title": "Kebutuhan & Keinginan",
        "description": "Bedakan kebutuhan dan keinginan.",
        "icon": "🎯",
        "file": "07-kebutuhan-keinginan.html"
      },
      {
        "title": "Keputusan Finansial",
        "description": "Pilih keputusan keuangan yang tepat.",
        "icon": "💰",
        "file": "08-keputusan-finansial.html"
      }
    ]
  },
  "budaya-kewargaan": {
    "name": "Literasi Budaya dan Kewargaan",
    "games": [
      {
        "title": "Tebak Budaya",
        "description": "Kenali kekayaan budaya Nusantara.",
        "icon": "🎭",
        "file": "09-tebak-budaya.html"
      },
      {
        "title": "Pasangkan Budaya",
        "description": "Temukan pasangan budaya yang tepat.",
        "icon": "🤝",
        "file": "10-pasangkan-budaya.html"
      },
      {
        "title": "Puzzle Nusantara",
        "description": "Pecahkan tantangan tentang Nusantara.",
        "icon": "🧩",
        "file": "11-puzzle-nusantara.html"
      },
      {
        "title": "Jelajah Kebangsaan",
        "description": "Kenali kehidupan berbangsa.",
        "icon": "🇮🇩",
        "file": "12-jelajah-kebangsaan.html"
      }
    ]
  },
  "sains": {
    "name": "Literasi Sains",
    "games": [
      {
        "title": "Fakta atau Mitos Sains",
        "description": "Bedakan fakta dan mitos ilmiah.",
        "icon": "🌱",
        "file": "13-fakta-mitos-sains.html"
      },
      {
        "title": "Kelompokkan Sains",
        "description": "Kelompokkan objek dan peristiwa sains.",
        "icon": "♻️",
        "file": "14-kelompokkan-sains.html"
      },
      {
        "title": "Rantai Kehidupan",
        "description": "Kenali dampak dan hubungan sebab-akibat.",
        "icon": "🌳",
        "file": "15-rantai-kehidupan.html"
      },
      {
        "title": "Tebak Fenomena",
        "description": "Identifikasi fenomena dari petunjuknya.",
        "icon": "🔬",
        "file": "16-tebak-fenomena.html"
      }
    ]
  },
  "digital": {
    "name": "Literasi Digital",
    "games": [
      {
        "title": "Aman atau Bahaya",
        "description": "Kenali perilaku digital yang aman.",
        "icon": "🛡️",
        "file": "17-aman-atau-bahaya.html"
      },
      {
        "title": "Cek Fakta Digital",
        "description": "Bedakan fakta, hoaks dan risiko daring.",
        "icon": "🔎",
        "file": "18-cek-fakta-digital.html"
      },
      {
        "title": "Jejak Digitalku",
        "description": "Jaga privasi dan reputasi daring.",
        "icon": "👣",
        "file": "19-jejak-digitalku.html"
      },
      {
        "title": "Etika & Hak Cipta Digital",
        "description": "Gunakan karya digital secara bertanggung jawab.",
        "icon": "©️",
        "file": "20-etika-hak-cipta-digital.html"
      }
    ]
  },
  "numerasi": {
    "name": "Literasi Numerasi",
    "games": [
      {
        "title": "Belanja Cerdas Numerasi",
        "description": "Latih numerasi dalam transaksi.",
        "icon": "🧺",
        "file": "21-belanja-cerdas-numerasi.html"
      },
      {
        "title": "Data & Peluang",
        "description": "Baca data dan hitung peluang.",
        "icon": "📊",
        "file": "22-data-peluang.html"
      },
      {
        "title": "Pengukuran & Geometri",
        "description": "Pecahkan persoalan ukuran dan ruang.",
        "icon": "📐",
        "file": "23-pengukuran-geometri.html"
      },
      {
        "title": "Pola & Logika Angka",
        "description": "Temukan pola dan hubungan bilangan.",
        "icon": "🔢",
        "file": "24-pola-logika-angka.html"
      }
    ]
  }
};
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function reset(root) {
    if (document.fullscreenElement && root.contains(document.fullscreenElement)) {
      document.exitFullscreen?.().catch(() => {});
    }
    root.replaceChildren();
    delete root.dataset.catalogArea;
  }
  function mount(root, areaId) {
    const area = catalog[areaId];
    if (!area) { reset(root); return; }
    if (root.dataset.catalogArea === areaId) return;
    reset(root);
    root.dataset.catalogArea = areaId;
    const list = el('section','sln-catalog');
    list.append(el('h4','sln-catalog-title','SLN Mini Games'),el('p','sln-catalog-note','Pilih permainan untuk melatih '+area.name.toLowerCase()+'. Progres tersimpan di browser ini.'));
    const grid = el('div','sln-catalog-grid');
    const player = el('section','sln-player');
    player.hidden = true;
    const toolbar = el('div','sln-player-toolbar');
    const back = el('button','sln-player-button','← Kembali ke katalog'); back.type='button';
    const heading = el('h4','sln-player-title');
    const full = el('button','sln-player-button','Layar penuh'); full.type='button';
    const external = el('a','sln-player-button','Buka tab baru'); external.target='_blank'; external.rel='noopener noreferrer';
    toolbar.append(back,heading,full,external);
    const frame = el('iframe','sln-player-frame');
    frame.setAttribute('allowfullscreen',''); frame.setAttribute('allow','fullscreen');
    player.append(toolbar,frame);
    let trigger = null;
    function showCatalog() {
      if (document.fullscreenElement === player) document.exitFullscreen?.().catch(()=>{});
      frame.removeAttribute('src'); player.hidden=true; list.hidden=false; trigger?.focus();
    }
    back.addEventListener('click',showCatalog);
    full.addEventListener('click',async()=>{
      try {
        if (document.fullscreenElement === player) { await document.exitFullscreen(); }
        else if (player.requestFullscreen) { await player.requestFullscreen(); }
        else { external.focus(); }
      } catch { external.focus(); }
    });
    player.addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement===player?'Keluar layar penuh':'Layar penuh';});
    for (const game of area.games) {
      const button=el('button','sln-game-card'); button.type='button';
      const mark=el('span','sln-game-mark',game.icon); mark.setAttribute('aria-hidden','true');
      button.append(mark,el('strong','sln-game-name',game.title),el('span','sln-game-description',game.description),el('span','sln-game-cta','Mulai bermain →'));
      button.addEventListener('click',()=>{
        trigger=button; heading.textContent=game.title; frame.title=game.title;
        frame.src='./'+game.file; external.href='./'+game.file;
        list.hidden=true; player.hidden=false; back.focus();
      });
      grid.append(button);
    }
    list.append(grid); root.append(list,player);
  }
  globalThis.SLNCatalog = Object.freeze({ mount, reset, catalog });
})();
