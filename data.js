/* Mit Deutsch A1.1 — Themenkreis 3, Seite 37: Personen beschreiben
   Kaynaklar: Schülerbuch S. 37, Arbeitsbuch S. 27, Lehrerhandbuch S. 29 & Personen_beschreiben_S37.pptx
*/

const LESSON_DATA = {
  tabs: [
    { id: "beginn", label: "Beginn (Ders Tanıtımı)" },
    { id: "einfuehrung", label: "1. Einführung (Kelimeler)" },
    { id: "praesentation", label: "2. Präsentation (Metin & Video)" },
    { id: "erarbeitung", label: "3. Erarbeitung (SOS)" },
    { id: "uebung", label: "4. Übung (5 Alıştırma)" },
    { id: "transfer", label: "5. Transfer & Soru-Cevap" },
    { id: "zusammenfassung", label: "Zusammenfassung (Özet)" }
  ],

  /* 0. BEGINN */
  beginn: {
    bookTitle: "Mit Deutsch A1.1 — Schülerbuch",
    unitInfo: "Themenkreis 3: Die Gesellschaft • Seite 37",
    topicDe: "Personen beschreiben",
    topicTr: "Kişileri Fiziksel Özellikleriyle Betimleme",
    goals: [
      {
        num: "1",
        de: "Personen beschreiben",
        tr: "İnsanların saç, göz, boy ve vücut özelliklerini Almanca sıfatlarla ifade edebilme."
      },
      {
        num: "2",
        de: "die Adjektive (Gegensatzpaare & Farben)",
        tr: "Fiziksel betimleme sıfatlarını zıt anlamlı çiftler ve renklerle doğru kullanabilme."
      },
      {
        num: "3",
        de: "Das Verb «tragen»",
        tr: "Düzensiz 'tragen' (giymek/takmak) fiilini şimdiki zamanda (a → ä değişimiyle) doğru çekimleyebilme."
      }
    ]
  },

  /* 1. EINFÜHRUNGSPHASE (Yalnızca öğretim: artikel renk kodları + görsel + öğretmen ses kaydı; test yok) */
  einfuehrung: {
    coreNouns: [
      { article: "die", word: "Haare", artClass: "art-die-pl", cardClass: "border-die-pl", tr: "saçlar (Çoğul)", note: "die + Plural", audio: "die_haare.mp3", svg: "haare" },
      { article: "die", word: "Augen", artClass: "art-die-pl", cardClass: "border-die-pl", tr: "gözler (Çoğul)", note: "die + Plural", audio: "die_augen.mp3", svg: "augen" },
      { article: "das", word: "Kopftuch", artClass: "art-das", cardClass: "border-das", tr: "başörtüsü (Tekil)", note: "das (Nötr)", audio: "das_kopftuch.mp3", svg: "kopftuch" },
      { article: "die", word: "Figur", artClass: "art-die-sg", cardClass: "border-die-sg", tr: "vücut tipi / fizik (Tekil)", note: "die (Dişil)", audio: "die_figur.mp3", svg: "figur" }
    ],
    hairLengths: [
      { word: "kurz", tr: "kısa", note: "Sıralama: 1", audio: "kurz.mp3", svg: "hair_kurz" },
      { word: "halblang", tr: "orta uzunlukta / omuz hizasında", note: "Kelime Yapımı: halb + lang", audio: "halblang.mp3", svg: "hair_halblang" },
      { word: "lang", tr: "uzun", note: "Sıralama: 3", audio: "lang.mp3", svg: "hair_lang" }
    ],
    figureTypes: [
      { word: "dick", tr: "kilolu / şişman", note: "Zıt anlam: dick ≠ schlank", audio: "dick.mp3", svg: "fig_dick" },
      { word: "vollschlank", tr: "balık etli / toplu", note: "Kelime Yapımı: voll + schlank", audio: "vollschlank.mp3", svg: "fig_vollschlank" },
      { word: "schlank", tr: "zayıf / ince yapılı", note: "Zıt anlam: schlank ≠ dick", audio: "schlank.mp3", svg: "fig_schlank" }
    ],
    extraWords: [
      { article: "", word: "blond", artClass: "", cardClass: "border-adj", tr: "sarışın / sarı saçlı", note: "İngilizce: blond (Internationalismus)", audio: "blond.mp3", svg: "hair_blond" },
      { article: "die", word: "Nachbarn", artClass: "art-die-pl", cardClass: "border-die-pl", tr: "komşular (Tekil: der Nachbar)", note: "Örnek: Müllers wohnen in Haus 2. Sie sind unsere Nachbarn.", audio: "die_nachbarn.mp3", svg: "nachbarn" }
    ],
    oppositePairs: [
      { left: "groß (uzun boylu)", right: "klein (kısa boylu)", audioLeft: "gross.mp3", audioRight: "klein.mp3", svg: "pair_height", extra: "mittelgroß = mittel + groß (orta boylu)" },
      { left: "glatt (düz saç)", right: "lockig (kıvırcık saç)", audioLeft: "glatt.mp3", audioRight: "lockig.mp3", svg: "pair_hairtype", extra: "mittellang = mittel + lang (orta uzun)" }
    ],
    colors: [
      { word: "braun", tr: "kahverengi (saç/göz)", hex: "#6f4e37", audio: "braun.mp3" },
      { word: "schwarz", tr: "siyah (saç)", hex: "#1e293b", audio: "schwarz.mp3" },
      { word: "blau", tr: "mavi (göz)", hex: "#2563eb", audio: "blau.mp3" },
      { word: "grün", tr: "yeşil (göz)", hex: "#16a34a", audio: "gruen.mp3" }
    ]
  },

  /* 2. PRÄSENTATIONSPHASE */
  praesentation: {
    videoPath: "media/metin_video.mp4",
    titleDe: "6. Wer sind sie? (Schülerbuch S. 37)",
    instructionDe: "Schau dir zuerst das Video an und lies dann den Text leise für dich!",
    instructionTr: "Önce 'Videoyu Aç / İzle' butonuna tıklayarak metnin videosunu izleyin, ardından aşağıdaki okuma metnini sessizce okuyun.",
    paragraphs: [
      "Hier sind meine Mutter, unsere Nachbarn Frau Müller und Herr Müller. Meine Mutter trägt ein Kopftuch. Sie heißt Funda und ist 39 Jahre alt. Meine Mutter ist groß und ihre Augen sind braun.",
      "Frau Müllers Vorname ist Sandra. Frau Müller ist 40 Jahre alt. Sie ist blond und ihre Augen sind grün. Sie ist groß und vollschlank. Ihre Haare sind halblang.",
      "Herr Müllers Vorname ist Alex. Herr Müller ist 43 Jahre alt. Er ist groß und schlank. Seine Haare sind kurz und braun. Seine Augen sind blau."
    ],
    semantisationNotes: [
      { word: "das Kopftuch", tech: "Görsel & Gösterme", desc: "Fotoğraftaki Funda Hanım'ın taktığı başörtüsü." },
      { word: "die Nachbarn", tech: "Örnek Cümle (Kontext)", desc: "Yan evde oturan komşular (Frau Müller und Herr Müller)." },
      { word: "vollschlank", tech: "Kelime Yapımı (Wortbildung)", desc: "voll (dolu) + schlank (ince) = balık etli." },
      { word: "halblang", tech: "Kelime Yapımı & Sıralama", desc: "halb (yarım) + lang (uzun) = omuz hizasında, orta uzunlukta saç." }
    ],
    task6a: {
      questionDe: "6a. Globalverstehen: Wer trägt ein Kopftuch?",
      questionTr: "Metne ve videoya göre kim başörtüsü takıyor?",
      options: ["Funda (meine Mutter)", "Sandra (Frau Müller)", "Alex (Herr Müller)"],
      answer: "Funda (meine Mutter)",
      wrongHint: "İpucu: Metnin ilk iki cümlesine tekrar bakın. Kimin 'ein Kopftuch' taktığı yazıyor?",
      rightExplanation: "Doğru! 'Meine Mutter trägt ein Kopftuch. Sie heißt Funda.' (Annem Funda başörtüsü takıyor.)"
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

  /* 3. ERARBEITUNGSPHASE (SOS YÖNTEMİ) */
  erarbeitung: {
    sammelnText: "Hier sind meine Mutter, unsere Nachbarn Frau Müller und Herr Müller. Meine Mutter trägt ein Kopftuch. Sie heißt Funda und ist 39 Jahre alt. Meine Mutter ist groß und ihre Augen sind braun. Frau Müllers Vorname ist Sandra. Frau Müller ist 40 Jahre alt. Sie ist blond und ihre Augen sind grün. Sie ist groß und vollschlank. Ihre Haare sind halblang. Herr Müllers Vorname ist Alex. Herr Müller ist 43 Jahre alt. Er ist groß und schlank. Seine Haare sind kurz und braun. Seine Augen sind blau.",
    targetWords: ["trägt", "Augen", "Haare"],
    systematisierenRules: [
      {
        id: "sys1",
        title: "Kural 1: Düzensiz «tragen» Fiili (Vokalwechsel a → ä)",
        prompt: "'tragen' (giymek/takmak) fiilinde kök ünlüsü olan 'a' harfi yalnızca ___ öznelerinde 'ä' harfine dönüşür.",
        options: ["du ve er/sie/es", "ich ve wir", "ihr ve Sie"],
        answer: "du ve er/sie/es",
        wrongHint: "İpucu: Tablodaki çekimlere dikkatlice bakın: 'ich trage' (a değişmemiş). Hangi satırlarda 'ä' harfi var?",
        rightExplanation: "Harika! ich trage, ama du trÄgst ve er/sie/es trÄgt. (İngilizce: wear, Türkçe: giymek/takmak)."
      },
      {
        id: "sys2",
        title: "Kural 2: Tekil ve Çoğul İsimlerde Fiil ve İyelik Uyumu (meine = die + Plural)",
        prompt: "'die Haare' (saçlar) ve 'die Augen' (gözler) Almancada çoğul isimlerdir. Bu nedenle bu kelimelerle 'sein' fiili ___ olarak çekimlenir.",
        options: ["sind (Ihre Haare sind...)", "ist (Ihre Haare ist...)", "bin (Ihre Haare bin...)"],
        answer: "sind (Ihre Haare sind...)",
        wrongHint: "İpucu: Metindeki 'ihre Augen ___ braun' ve 'Ihre Haare ___ halblang' cümlelerini kontrol edin.",
        rightExplanation: "Doğru! Tekil isimlerde 'ist' (Meine Figur ist schlank), çoğul isimlerde ise 'sind' (Meine Haare sind braun / Meine Augen sind grün) kullanılır."
      }
    ]
  },

  /* 4. ÜBUNGSPHASE (5 BASAMAKLI ETKİLEŞİMLİ ALIŞTIRMA — CEVABI ELE VERMEYEN İPUÇLARIYLA) */
  uebung: [
    {
      id: "ub1",
      level: "Übung 1 (Wortebene — Kelime Düzeyi)",
      title: "Zıt Anlamlı Sıfatlar (Gegensatzpaare)",
      prompt: "'Meine Haare sind nicht kurz, sie sind ___.' (Saçlarım kısa değil, onlar ___.)",
      hintSupport: "İpucu: 'kurz' (kısa) sıfatının zıt anlamlısını düşünün.",
      options: ["lang", "lockig", "schlank"],
      answer: "lang",
      wrongHint: "Tekrar deneyin: Seçtiğiniz kelime saçın uzunluğuyla ilgili zıt anlamı vermiyor. 'kurz' (kısa) kelimesinin tersi nedir?",
      rightExplanation: "Doğru! kurz (kısa) ≠ lang (uzun)."
    },
    {
      id: "ub2",
      level: "Übung 2 (Satzebene — Cümle Düzeyi)",
      title: "Tekil / Çoğul Uyumu (ist vs. sind)",
      prompt: "Doğru cümleyi seçin: 'Alex hat blaue Augen. ___ Augen ___ blau.'",
      hintSupport: "İpucu: Alex erkektir (seine) ve 'Augen' çoğul bir isimdir.",
      options: [
        "Seine Augen sind blau.",
        "Seine Augen ist blau.",
        "Ihre Augen sind blau."
      ],
      answer: "Seine Augen sind blau.",
      wrongHint: "Tekrar deneyin: İki noktayı kontrol edin: 1) Alex erkek olduğu için 'seine' mi 'ihre' mi kullanılır? 2) 'Augen' çoğul olduğu için 'ist' mi 'sind' mi gelir?",
      rightExplanation: "Mükemmel! Erkek iyelik zamiri 'seine' + çoğul isim 'Augen' + çoğul fiil 'sind'."
    },
    {
      id: "ub3",
      level: "Übung 3 (Satzebene — Das Verb «tragen»)",
      title: "«tragen» Fiili Çekimi",
      prompt: "'Was ___ du heute? — Ich ___ eine Brille (gözlük), aber meine Mutter ___ ein Kopftuch.'",
      hintSupport: "İpucu: 'du' ve 'meine Mutter (sie)' öznelerinde a → ä dönüşümünü unutmayın.",
      options: [
        "trägst / trage / trägt",
        "tragst / trage / tragt",
        "trägt / trägst / trage"
      ],
      answer: "trägst / trage / trägt",
      wrongHint: "Tekrar deneyin: 'ich' öznesinde kök 'a' olarak kalır (trage), ancak 'du' ve 'er/sie/es' öznelerinde 'a' harfi 'ä' olur.",
      rightExplanation: "Doğru! du trägst, ich trage, meine Mutter (sie) trägt."
    },
    {
      id: "ub4",
      level: "Übung 4 (Textebene — Boşluk Doldurma Metni)",
      title: "Defne kendini tanıtıyor (Lückentext)",
      prompt: "'Hallo! Ich heiße Defne. Ich ___ 15 Jahre alt und ___ sehr schlank. Meine Haare ___ lang und lockig. Meine Augen ___ braun.' Boşluklara sırasıyla hangi fiiller gelmelidir?",
      hintSupport: "İpucu: 'ich' ile 'bin', çoğul isimler (Haare, Augen) ile 'sind' kullanılır.",
      options: [
        "bin / bin / sind / sind",
        "ist / bin / ist / sind",
        "bin / ist / sind / ist"
      ],
      answer: "bin / bin / sind / sind",
      wrongHint: "Tekrar deneyin: İlk iki cümlede özne 'ich' (ben), son iki cümlede ise özneler çoğul olan 'Meine Haare' ve 'Meine Augen'dir.",
      rightExplanation: "Harika! Ich bin 15... Ich bin schlank... Meine Haare sind... Meine Augen sind..."
    },
    {
      id: "ub5",
      level: "Übung 5 (Textebene — Arbeitsbuch S. 27 E-Mail Anlama)",
      title: "Zeynep'in E-Postası (Okuduğunu Anlama)",
      prompt: "Zeynep'in e-postasından: 'Ich bin groß und schlank. Meine Haare sind lang, glatt und braun. Meine Augen sind grün.' — Zeynep'in saçları nasıldır?",
      hintSupport: "İpucu: 'Meine Haare sind ...' cümlesindeki üç sıfatı bulun.",
      options: [
        "Uzun, düz ve kahverengi (lang, glatt und braun)",
        "Kısa, kıvırcık ve sarı (kurz, lockig und blond)",
        "Orta uzunlukta ve siyah (halblang und schwarz)"
      ],
      answer: "Uzun, düz ve kahverengi (lang, glatt und braun)",
      wrongHint: "Tekrar deneyin: Metindeki 'Meine Haare sind ...' ile başlayan cümleyi tekrar okuyun.",
      rightExplanation: "Doğru! Zeynep'in saçları uzun (lang), düz (glatt) ve kahverengidir (braun)."
    }
  ],

  /* 5. TRANSFERPHASE & SORU-CEVAP */
  transfer: {
    rubric: [
      "1. En az 5 tam ve anlamlı Almanca cümle kurulmuş mu?",
      "2. 'Meine Haare sind...' ve 'Meine Augen sind...' çoğul yapıları doğru kullanılmış mı?",
      "3. Boy ve vücut tipi ('Ich bin groß und schlank' veya 'Meine Figur ist...') doğru ifade edilmiş mi?",
      "4. Başka biri tanıtılıyorsa 'er/sie', 'seine/ihre' ve gerekirse 'trägt' doğru çekimlenmiş mi?",
      "5. İsimlerin baş harfleri (Haare, Augen, Figur, Kopftuch) büyük yazılmış mı?"
    ],
    initialQA: [
      {
        author: "Örnek Öğrenci Sorusu",
        question: "Hocam, 'Meine Haare' derken neden 'mein' değil de 'meine' yazıyoruz?",
        teacherReply: "Öğretmen Yanıtı: Çok güzel bir soru! 'das Haar' tekilken 'mein Haar' olur; ancak günlük Almancada saçlar çoğul olarak 'die Haare' şeklinde kullanılır. Çoğul isimlerin artikeli 'die' olduğu için iyelik zamiri de sonuna '-e' alır: 'meine Haare sind...'."
      },
      {
        author: "Örnek Öğrenci Sorusu",
        question: "'Sie ist blond' cümlesinde neden 'Sie hat blond' demiyoruz?",
        teacherReply: "Öğretmen Yanıtı: 'blond' (sarışın) bir sıfattır; bu nedenle 'sein' fiiliyle kullanılır (Sie ist blond). 'Braune Haare' gibi isim tamlaması kurarsak 'Sie hat braune Haare' diyebiliriz."
      }
    ]
  },

  /* 6. ZUSAMMENFASSUNG (SLAYT 15 ÖZETİ) */
  zusammenfassung: {
    summaryCards: [
      { title: "4 Temel İsim & Artikelleri", items: ["die Haare (çoğul - Turuncu)", "die Augen (çoğul - Turuncu)", "das Kopftuch (nötr - Yeşil)", "die Figur (dişil - Kırmızı)"] },
      { title: "Das Verb «tragen» (a → ä)", items: ["ich trage", "du trägst", "er / sie / es trägt"] },
      { title: "Altın Dil Bilgisi Kuralı", items: ["meine = die + Plural (Meine Haare sind...)", "Tekil isim = ist (Meine Figur ist...)", "Sıfatlar yüklemde ek almaz (Sie ist blond.)"] }
    ],
    checklist: [
      "Kendi saç rengimi, uzunluğunu ve şeklini Almanca söyleyebilirim.",
      "Göz rengimi ve vücut tipimi ('Meine Augen sind...', 'Ich bin...') ifade edebilirim.",
      "'tragen' fiilini ich, du ve er/sie/es öznelerine göre doğru çekimleyebilirim.",
      "Sınıftan bir arkadaşımı adını söylemeden tarif edebilirim (Ratespiel)."
    ]
  }
};