/* Mit Deutsch A1.1 — Themenkreis 3, Seite 37: Personen beschreiben (Schülerhandbuch) */

const SCHUELER_DATA = {
  tabs: [
    { id: "beginn", label: "Beginn" },
    { id: "woerter", label: "Neue Wörter" },
    { id: "text6", label: "Der Text · Aufgabe 6a & 6b" },
    { id: "tragen", label: "Das Verb «tragen»" },
    { id: "uebungen", label: "Übungen (1–5)" },
    { id: "schreiben", label: "Schreiben" },
    { id: "zusammenfassung", label: "Zusammenfassung" }
  ],

  /* 0. BEGINN */
  beginn: {
    book: "Mit Deutsch A1.1 · Schülerbuch",
    unitPage: "Themenkreis 3 · Seite 37",
    heading: "Was lernen wir heute?",
    topic: "Personen beschreiben und das Verb «tragen»"
  },

  /* 1. NEUE WÖRTER (Yalnızca 'Hört zu und zeigt!', tek kategori, ses + Türkçe karşılık butonu) */
  neueWoerter: [
    { article: "die", word: "Haare", artClass: "art-die-pl", cardClass: "border-die-pl", tr: "saçlar", audio: "die_haare.mp3", svg: "haare" },
    { article: "die", word: "Augen", artClass: "art-die-pl", cardClass: "border-die-pl", tr: "gözler", audio: "die_augen.mp3", svg: "augen" },
    { article: "das", word: "Kopftuch", artClass: "art-das", cardClass: "border-das", tr: "başörtüsü", audio: "das_kopftuch.mp3", svg: "kopftuch" },
    { article: "die", word: "Figur", artClass: "art-die-sg", cardClass: "border-die-sg", tr: "vücut tipi / fizik", audio: "die_figur.mp3", svg: "figur" },
    { article: "die", word: "Nachbarn", artClass: "art-die-pl", cardClass: "border-die-pl", tr: "komşular", audio: "die_nachbarn.mp3", svg: "nachbarn" },
    { article: "", word: "kurz", artClass: "", cardClass: "border-adj", tr: "kısa", audio: "kurz.mp3", svg: "hair_kurz" },
    { article: "", word: "halblang", artClass: "", cardClass: "border-adj", tr: "orta uzunlukta", audio: "halblang.mp3", svg: "hair_halblang" },
    { article: "", word: "lang", artClass: "", cardClass: "border-adj", tr: "uzun", audio: "lang.mp3", svg: "hair_lang" },
    { article: "", word: "glatt", artClass: "", cardClass: "border-adj", tr: "düz (saç)", audio: "glatt.mp3", svg: "hair_glatt" },
    { article: "", word: "lockig", artClass: "", cardClass: "border-adj", tr: "kıvırcık (saç)", audio: "lockig.mp3", svg: "hair_lockig" },
    { article: "", word: "dick", artClass: "", cardClass: "border-adj", tr: "kilolu / şişman", audio: "dick.mp3", svg: "fig_dick" },
    { article: "", word: "vollschlank", artClass: "", cardClass: "border-adj", tr: "balık etli", audio: "vollschlank.mp3", svg: "fig_vollschlank" },
    { article: "", word: "schlank", artClass: "", cardClass: "border-adj", tr: "zayıf / ince", audio: "schlank.mp3", svg: "fig_schlank" },
    { article: "", word: "groß", artClass: "", cardClass: "border-adj", tr: "uzun boylu", audio: "gross.mp3", svg: "fig_gross" },
    { article: "", word: "klein", artClass: "", cardClass: "border-adj", tr: "kısa boylu", audio: "klein.mp3", svg: "fig_klein" },
    { article: "", word: "blond", artClass: "", cardClass: "border-adj", tr: "sarışın / sarı saçlı", audio: "blond.mp3", svg: "hair_blond" },
    { article: "", word: "braun", artClass: "", cardClass: "border-adj", tr: "kahverengi", audio: "braun.mp3", colorHex: "#6f4e37" },
    { article: "", word: "schwarz", artClass: "", cardClass: "border-adj", tr: "siyah", audio: "schwarz.mp3", colorHex: "#1e293b" },
    { article: "", word: "blau", artClass: "", cardClass: "border-adj", tr: "mavi", audio: "blau.mp3", colorHex: "#2563eb" },
    { article: "", word: "grün", artClass: "", cardClass: "border-adj", tr: "yeşil", audio: "gruen.mp3", colorHex: "#16a34a" }
  ],

  /* 2. DER TEXT · AUFGABE 6a & 6b */
  text6: {
    videoPath: "media/metin_video.mp4",
    instruction: "Schaut euch das Video und lest den Text!",
    paragraphs: [
      "Hier sind meine Mutter, unsere Nachbarn Frau Müller und Herr Müller. Meine Mutter trägt ein Kopftuch. Sie heißt Funda und ist 39 Jahre alt. Meine Mutter ist groß und ihre Augen sind braun.",
      "Frau Müllers Vorname ist Sandra. Frau Müller ist 40 Jahre alt. Sie ist blond und ihre Augen sind grün. Sie ist groß und vollschlank. Ihre Haare sind halblang.",
      "Herr Müllers Vorname ist Alex. Herr Müller ist 43 Jahre alt. Er ist groß und schlank. Seine Haare sind kurz und braun. Seine Augen sind blau."
    ],
    task6a: {
      question: "6a. Wer trägt ein Kopftuch?",
      options: ["Funda", "Sandra", "Alex"],
      answer: "Funda",
      wrongHint: "Falsch! Lies den ersten Abschnitt im Text noch einmal.",
      rightMsg: "Richtig! Meine Mutter (Funda) trägt ein Kopftuch."
    },
    task6bRows: [
      {
        person: "Funda",
        alter: "39",
        figurOptions: ["groß", "klein", "schlank"],
        figurAns: "groß",
        haareOptions: ["– (Kopftuch)", "blond, halblang", "kurz, braun"],
        haareAns: "– (Kopftuch)",
        augenOptions: ["braun", "grün", "blau"],
        augenAns: "braun"
      },
      {
        person: "Sandra",
        alter: "40",
        figurOptions: ["groß, vollschlank", "groß, schlank", "klein, dick"],
        figurAns: "groß, vollschlank",
        haareOptions: ["blond, halblang", "kurz, braun", "schwarz, lockig"],
        haareAns: "blond, halblang",
        augenOptions: ["grün", "braun", "blau"],
        augenAns: "grün"
      },
      {
        person: "Alex",
        alter: "43",
        figurOptions: ["groß, schlank", "groß, vollschlank", "klein, schlank"],
        figurAns: "groß, schlank",
        haareOptions: ["kurz, braun", "blond, halblang", "lang, glatt"],
        haareAns: "kurz, braun",
        augenOptions: ["blau", "grün", "braun"],
        augenAns: "blau"
      }
    ]
  },

  /* 3. DAS VERB «TRAGEN» */
  verbTragen: {
    text: "Hier sind meine Mutter, unsere Nachbarn Frau Müller und Herr Müller. Meine Mutter trägt ein Kopftuch. Sie heißt Funda und ist 39 Jahre alt. Meine Mutter ist groß und ihre Augen sind braun.",
    conjugation: [
      { pronoun: "ich", formHtml: "trag<strong>e</strong>", audio: "ich_trage.mp3" },
      { pronoun: "du", formHtml: "tr<span class='sig-umlaut'>ä</span>g<strong>st</strong>", audio: "du_traegst.mp3" },
      { pronoun: "er / sie / es", formHtml: "tr<span class='sig-umlaut'>ä</span>g<strong>t</strong>", audio: "er_sie_es_traegt.mp3" }
    ],
    firstOptions: ["ich", "du", "wir"],
    secondOptions: ["wir", "er, sie, es", "sie (çoğul)"]
  },

  /* 4. ÜBUNGEN (1–5: Ekran görüntülerindeki 5 etkinlik birebir) */
  uebungen: {
    /* Übung 1 (1.png — Görsel ↔ Kelime Eşleştirme) */
    ub1Images: [
      { id: "lang", svg: "hair_lang" },
      { id: "vollschlank", svg: "fig_vollschlank" },
      { id: "halblang", svg: "hair_halblang" },
      { id: "dick", svg: "fig_dick" },
      { id: "kurz", svg: "hair_kurz" },
      { id: "schlank", svg: "fig_schlank" }
    ],
    ub1Words: ["schlank", "vollschlank", "halblang", "lang", "kurz", "dick"],

    /* Übung 2 (2.png — tragen 4 soru) */
    ub2Items: [
      {
        id: "u2-1",
        sentence: "1. Ich ...... ein Kopftuch.",
        options: ["trage", "trägst", "trägt"],
        answer: "trage",
        hint: "Hinweis: Bei «ich» bleibt «a» (Endung: -e)."
      },
      {
        id: "u2-2",
        sentence: "2. Du ...... ein Kopftuch.",
        options: ["trägt", "trägst", "trage"],
        answer: "trägst",
        hint: "Hinweis: Bei «du» wird «a» zu «ä» und die Endung ist «-st»."
      },
      {
        id: "u2-3",
        sentence: "3. Funda ...... ein Kopftuch.",
        options: ["trägt", "trage", "trägst"],
        answer: "trägt",
        hint: "Hinweis: Funda = sie (3. Person). «a» wird zu «ä» und die Endung ist «-t»."
      },
      {
        id: "u2-4",
        sentence: "4. Frau Müller ...... ein Kopftuch.",
        options: ["trage", "trägt", "trägst"],
        answer: "trägt",
        hint: "Hinweis: Frau Müller = sie (3. Person). «a» wird zu «ä» und die Endung ist «-t»."
      }
    ],

    /* Übung 3 (3.png — Görselli 3 çoktan seçmeli soru) */
    ub3Items: [
      {
        id: "u3-1",
        svg: "hair_kurz",
        sentence: "1. Meine Haare sind ...",
        options: ["kurz", "lang", "schlank", "dick"],
        answer: "kurz",
        hint: "Hinweis: Schau dir die Haare auf dem Bild genau an!"
      },
      {
        id: "u3-2",
        svg: "eyes_orange",
        sentence: "2. Meine ... sind orange.",
        options: ["Haare", "Alter", "Augen", "Figur"],
        answer: "Augen",
        hint: "Hinweis: Was siehst du auf dem Bild? (Plural: sind)"
      },
      {
        id: "u3-3",
        svg: "fig_dick",
        sentence: "3. Meine Figur ist ...",
        options: ["schlank", "dick", "klein", "lockig"],
        answer: "dick",
        hint: "Hinweis: Schau dir die Figur auf dem Bild an!"
      }
    ],

    /* Übung 4 (4.png — Defne görseli + metin içi açılır kutular) */
    ub4Blanks: [
      { id: "u4-1", options: ["lockig", "schlank", "dick", "vollschlank"], answer: "schlank" },
      { id: "u4-2", options: ["kurz", "halblang", "lang"], answer: "lang" },
      { id: "u4-3", options: ["blau", "braun", "grün"], answer: "grün" }
    ],

    /* Übung 5 (5.png — 8 kelimelik kelime havuzu + 4 boşluklu metin) */
    ub5Bank: ["trage", "groß", "Figur", "Augen", "Haare", "klein", "Name", "Alter"],
    ub5Answers: ["groß", "Haare", "Augen", "trage"]
  },

  /* 5. SCHREIBEN (TRANSFER) */
  schreiben: {
    instruction: "Beschreibt eine berühmte Person!",
    beispiel: "Beispiel (Hande Erçel): Das ist Hande Erçel. Sie ist groß und schlank. Ihre Haare sind lang, glatt und braun. Ihre Augen sind braun.",
    initialQA: [
      {
        author: "Öğrenci Sorusu",
        question: "Hocam, 'Meine Haare' derken neden 'mein' değil de 'meine' yazıyoruz?",
        teacherReply: "Öğretmen Yanıtı: 'die Haare' Almancada çoğul bir isimdir. Çoğul isimlerin artikeli 'die' olduğu için iyelik kelimesi de sonuna '-e' alır: 'meine Haare sind...'."
      }
    ]
  },

  /* 6. ZUSAMMENFASSUNG */
  zusammenfassung: {
    nouns: ["die Haare", "die Augen", "das Kopftuch", "die Figur"],
    verbForms: ["ich trage", "du trägst", "er / sie / es trägt"],
    checklist: [
      "Kendi saç rengimi, uzunluğunu ve şeklini Almanca söyleyebilirim.",
      "Göz rengimi ve vücut tipimi ('Meine Augen sind...', 'Ich bin...') ifade edebilirim.",
      "'tragen' fiilini ich, du ve er/sie/es öznelerine göre doğru çekimleyebilirim.",
      "Ünlü bir kişiyi veya arkadaşımı fiziksel özellikleriyle tanıtabilirim."
    ]
  }
};