/* Mit Deutsch A1.1 (S. 37) — Etkileşimli Uygulama Mantığı */

const state = {
  currentTab: "beginn",
  supportMode: true,
  completedTasks: new Set(),
  totalTasks: 11,
  collectedTokens: new Set(),
  qaList: [...LESSON_DATA.transfer.initialQA],
  checklistDone: new Set()
};

/* --- ÖZEL VEKTÖR SVG ÇİZİMLERİ (PPTX SLAYTLARIYLA UYUMLU) --- */
function getSvgIcon(key) {
  const svgs = {
    haare: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="34" r="16" fill="#f3c69f"/><path d="M14 34 C14 14, 50 14, 50 34 L52 52 L44 52 L44 32 C44 22, 20 22, 20 32 L20 52 L12 52 Z" fill="#f59f00"/></svg>`,
    augen: `<svg width="64" height="64" viewBox="0 0 64 64"><ellipse cx="20" cy="32" rx="11" ry="7" fill="#fff" stroke="#334155" stroke-width="2"/><circle cx="20" cy="32" r="4" fill="#2b8a3e"/><ellipse cx="44" cy="32" rx="11" ry="7" fill="#fff" stroke="#334155" stroke-width="2"/><circle cx="44" cy="32" r="4" fill="#2b8a3e"/></svg>`,
    kopftuch: `<svg width="64" height="64" viewBox="0 0 64 64"><path d="M14 32 C14 12, 50 12, 50 32 L52 54 L12 54 Z" fill="#2f9e44"/><circle cx="32" cy="33" r="13" fill="#f3c69f"/><circle cx="28" cy="31" r="1.8" fill="#1e293b"/><circle cx="36" cy="31" r="1.8" fill="#1e293b"/><path d="M28 38 Q32 41 36 38" stroke="#b91c1c" stroke-width="2" fill="none"/></svg>`,
    figur: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="14" r="7" fill="#e03131"/><rect x="22" y="23" width="20" height="22" rx="6" fill="#e03131"/><rect x="24" y="46" width="6" height="14" rx="2" fill="#e03131"/><rect x="34" y="46" width="6" height="14" rx="2" fill="#e03131"/></svg>`,
    hair_kurz: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="34" r="15" fill="#f3c69f"/><path d="M17 30 C17 16, 47 16, 47 30 C42 22, 22 22, 17 30 Z" fill="#6f4e37"/></svg>`,
    hair_halblang: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="34" r="15" fill="#f3c69f"/><path d="M15 32 C15 15, 49 15, 49 32 L50 44 L43 44 L43 30 C43 22, 21 22, 21 30 L21 44 L14 44 Z" fill="#6f4e37"/></svg>`,
    hair_lang: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="15" fill="#f3c69f"/><path d="M14 32 C14 14, 50 14, 50 32 L52 58 L44 58 L44 30 C44 22, 20 22, 20 30 L20 58 L12 58 Z" fill="#6f4e37"/></svg>`,
    hair_blond: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="15" fill="#f3c69f"/><path d="M14 32 C14 14, 50 14, 50 32 L51 54 L44 54 L44 30 C44 22, 20 22, 20 30 L20 54 L13 54 Z" fill="#fcc419"/></svg>`,
    fig_dick: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="13" r="6" fill="#495057"/><rect x="16" y="21" width="32" height="24" rx="10" fill="#495057"/><rect x="22" y="46" width="8" height="14" rx="3" fill="#495057"/><rect x="34" y="46" width="8" height="14" rx="3" fill="#495057"/></svg>`,
    fig_vollschlank: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="13" r="6" fill="#495057"/><rect x="19" y="21" width="26" height="24" rx="8" fill="#495057"/><rect x="23" y="46" width="7" height="14" rx="3" fill="#495057"/><rect x="34" y="46" width="7" height="14" rx="3" fill="#495057"/></svg>`,
    fig_schlank: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="13" r="6" fill="#495057"/><rect x="24" y="21" width="16" height="24" rx="5" fill="#495057"/><rect x="25" y="46" width="5" height="14" rx="2" fill="#495057"/><rect x="34" y="46" width="5" height="14" rx="2" fill="#495057"/></svg>`,
    nachbarn: `<svg width="64" height="64" viewBox="0 0 64 64"><polygon points="6,30 18,18 30,30" fill="#e03131"/><rect x="9" y="30" width="18" height="22" fill="#74c0fc"/><polygon points="34,30 46,18 58,30" fill="#2f9e44"/><rect x="37" y="30" width="18" height="22" fill="#ffd43b"/></svg>`,
    pair_height: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="20" cy="12" r="5" fill="#1b4965"/><rect x="14" y="19" width="12" height="36" rx="4" fill="#1b4965"/><circle cx="44" cy="28" r="4" fill="#d97706"/><rect x="39" y="34" width="10" height="21" rx="3" fill="#d97706"/></svg>`,
    pair_hairtype: `<svg width="64" height="64" viewBox="0 0 64 64"><path d="M12 16 L12 48 M18 16 L18 48 M24 16 L24 48" stroke="#6f4e37" stroke-width="3"/><path d="M40 16 Q45 22 40 28 Q35 34 40 40 Q45 46 40 50 M48 16 Q53 22 48 28 Q43 34 48 40 Q53 46 48 50" stroke="#6f4e37" stroke-width="3" fill="none"/></svg>`
  };
  return svgs[key] || "";
}

/* --- ÖĞRETMEN SES DOSYASI OYNATICI (media/*.mp3) --- */
let currentAudio = null;
function playWordAudio(filename, label) {
  const statusEl = document.getElementById("media-status");
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  const audio = new Audio(`media/${filename}`);
  currentAudio = audio;
  statusEl.textContent = `Çalınıyor: ${label} (media/${filename})`;

  audio.play().catch(() => {
    statusEl.textContent = `Ses dosyası bekleniyor: media/${filename} (Klasöre eklediğinizde otomatik çalar)`;
  });
}

/* --- İLERLEME TAKİBİ --- */
function markCompleted(id) {
  state.completedTasks.add(id);
  const pct = Math.min(100, Math.round((state.completedTasks.size / state.totalTasks) * 100));
  document.getElementById("progress-label").textContent =
    `Ders İlerlemesi: %${pct} (${state.completedTasks.size}/${state.totalTasks} etkileşim tamamlandı)`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById("progress-track").setAttribute("aria-valuenow", pct);
}

/* --- SEKME MENÜSÜ --- */
function renderTabs() {
  const nav = document.getElementById("section-tabs");
  nav.innerHTML = "";
  LESSON_DATA.tabs.forEach((tab) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.className = `tab-btn ${state.currentTab === tab.id ? "active" : ""}`;
    btn.setAttribute("aria-selected", state.currentTab === tab.id ? "true" : "false");
    btn.textContent = tab.label;
    btn.onclick = () => switchTab(tab.id);
    nav.appendChild(btn);
  });
}

function switchTab(tabId) {
  state.currentTab = tabId;
  renderTabs();
  renderMain();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* --- ANA İÇERİK YÖNETİMİ --- */
function renderMain() {
  const main = document.getElementById("main-content");
  main.innerHTML = "";
  if (state.currentTab === "beginn") renderBeginn(main);
  else if (state.currentTab === "einfuehrung") renderEinfuehrung(main);
  else if (state.currentTab === "praesentation") renderPraesentation(main);
  else if (state.currentTab === "erarbeitung") renderErarbeitung(main);
  else if (state.currentTab === "uebung") renderUebung(main);
  else if (state.currentTab === "transfer") renderTransfer(main);
  else if (state.currentTab === "zusammenfassung") renderZusammenfassung(main);
}

/* 0. BEGINN */
function renderBeginn(main) {
  const b = LESSON_DATA.beginn;
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Beginn: ${b.topicDe} (${b.topicTr})</h2>
        <p class="card-subtitle"><strong>Ders Kitabı:</strong> ${b.bookTitle} • <strong>Bölüm & Sayfa:</strong> ${b.unitInfo}</p>
      </div>
      <span class="tag">Ders Tanıtımı</span>
    </div>

    <div class="feedback hint" style="margin-bottom:18px;">
      <strong>Hoş Geldiniz! (Willkommen!)</strong><br>
      Bu derste <em>Mit Deutsch A1.1</em> ders kitabının <strong>37. sayfasındaki</strong> metin ve etkinlikler üzerinden kendimizin ve çevremizdeki kişilerin fiziksel özelliklerini (saç, göz, boy, vücut yapısı ve kıyafet/aksesuar) Almanca olarak betimlemeyi öğreneceğiz.
    </div>

    <h3>Bu Derste Neler Öğreneceğiz? (Lernziele)</h3>
    <div class="grid-3">
      ${b.goals.map((g) => `
        <div class="card" style="background:var(--surface-alt); margin-bottom:0;">
          <span class="tag">Hedef ${g.num}</span>
          <h4 style="margin:10px 0 6px; color:var(--primary);">${g.de}</h4>
          <p style="margin:0; font-size:0.92rem;">${g.tr}</p>
        </div>
      `).join("")}
    </div>

    <div class="step-nav-footer">
      <span></span>
      <button type="button" class="btn btn-primary" onclick="switchTab('einfuehrung')">
        1. Aşama: Einführungsphase (Kelimeleri Öğren) →
      </button>
    </div>
  `;
  main.appendChild(sec);
}

/* 1. EINFÜHRUNGSPHASE (ALIŞTIRMASIZ, YALNIZCA ÖĞRETİM + ARTİKEL RENK KODU + GÖRSEL + ÖĞRETMEN SESİ) */
function renderEinfuehrung(main) {
  const e = LESSON_DATA.einfuehrung;
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Phase 1: Einführungsphase (Görsel ve Renk Kodlu Kelime Öğretimi)</h2>
        <p class="card-subtitle">Hör zu und zeig! — Dinleyin, tekrar edin ve kendi üzerinizde gösterin. (Bu aşamada test yoktur, kelimeleri tanıyoruz.)</p>
      </div>
      <span class="tag">Kelime & Telaffuz</span>
    </div>

    <div class="legend-bar" aria-label="Artikel Renk Anahtarı">
      <span><strong>Artikel Renk Kodları:</strong></span>
      <span class="legend-pill"><span class="art-die-sg">die</span> = Dişil Tekil (Kırmızı)</span>
      <span class="legend-pill"><span class="art-das">das</span> = Nötr Tekil (Yeşil)</span>
      <span class="legend-pill"><span class="art-die-pl">die</span> = Çoğul / Plural (Turuncu)</span>
    </div>

    <h3>1. Temel İsimler (Nomen)</h3>
    <div class="grid-4">
      ${e.coreNouns.map((n) => `
        <div class="visual-card ${n.cardClass}">
          <div class="svg-box" aria-hidden="true">${getSvgIcon(n.svg)}</div>
          <div class="word-main"><span class="${n.artClass}">${n.article}</span> ${n.word}</div>
          <div class="word-tr">${n.tr}</div>
          <span class="word-note">${n.note}</span>
          <button type="button" class="btn btn-primary btn-sm" onclick="playWordAudio('${n.audio}', '${n.article} ${n.word}')">
            🔊 Sesli Dinle
          </button>
        </div>
      `).join("")}
    </div>

    <h3 style="margin-top:22px;">2. Neue Wörter: Haare (Saç Uzunluğu Sıralaması)</h3>
    <div class="grid-3">
      ${e.hairLengths.map((h) => `
        <div class="visual-card border-adj">
          <div class="svg-box" aria-hidden="true">${getSvgIcon(h.svg)}</div>
          <div class="word-main">${h.word}</div>
          <div class="word-tr">${h.tr}</div>
          <span class="word-note">${h.note}</span>
          <button type="button" class="btn btn-secondary btn-sm" onclick="playWordAudio('${h.audio}', '${h.word}')">
            🔊 Sesli Dinle
          </button>
        </div>
      `).join("")}
    </div>

    <h3 style="margin-top:22px;">3. Neue Wörter: Figur (Vücut Yapısı)</h3>
    <div class="grid-3">
      ${e.figureTypes.map((f) => `
        <div class="visual-card border-adj">
          <div class="svg-box" aria-hidden="true">${getSvgIcon(f.svg)}</div>
          <div class="word-main">${f.word}</div>
          <div class="word-tr">${f.tr}</div>
          <span class="word-note">${f.note}</span>
          <button type="button" class="btn btn-secondary btn-sm" onclick="playWordAudio('${f.audio}', '${f.word}')">
            🔊 Sesli Dinle
          </button>
        </div>
      `).join("")}
    </div>

    <h3 style="margin-top:22px;">4. Zıt Anlamlı Sıfat Çiftleri ve Diğer Kelimeler</h3>
    <div class="grid-2">
      ${e.oppositePairs.map((p) => `
        <div class="visual-card border-adj">
          <div class="svg-box" aria-hidden="true">${getSvgIcon(p.svg)}</div>
          <div class="word-main">${p.left} ↔ ${p.right}</div>
          <span class="word-note">${p.extra}</span>
          <div class="controls-row">
            <button type="button" class="btn btn-secondary btn-sm" onclick="playWordAudio('${p.audioLeft}', '${p.left}')">🔊 1. Kelime</button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="playWordAudio('${p.audioRight}', '${p.right}')">🔊 2. Kelime</button>
          </div>
        </div>
      `).join("")}
      ${e.extraWords.map((ex) => `
        <div class="visual-card ${ex.cardClass}">
          <div class="svg-box" aria-hidden="true">${getSvgIcon(ex.svg)}</div>
          <div class="word-main"><span class="${ex.artClass}">${ex.article}</span> ${ex.word}</div>
          <div class="word-tr">${ex.tr}</div>
          <span class="word-note">${ex.note}</span>
          <button type="button" class="btn btn-primary btn-sm" onclick="playWordAudio('${ex.audio}', '${ex.word}')">🔊 Sesli Dinle</button>
        </div>
      `).join("")}
    </div>

    <h3 style="margin-top:22px;">5. Göz ve Saç Renkleri (Farben)</h3>
    <div class="grid-4">
      ${e.colors.map((c) => `
        <div class="visual-card">
          <div style="width:42px; height:42px; border-radius:50%; background:${c.hex};"></div>
          <div class="word-main">${c.word}</div>
          <div class="word-tr">${c.tr}</div>
          <button type="button" class="btn btn-secondary btn-sm" onclick="playWordAudio('${c.audio}', '${c.word}')">🔊 Dinle</button>
        </div>
      `).join("")}
    </div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('beginn')">← Beginn</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('praesentation')">
        2. Aşama: Präsentationsphase (Metin & Video) →
      </button>
    </div>
  `;
  main.appendChild(sec);
}

/* 2. PRÄSENTATIONSPHASE (METİN + YÖNERGE + TIKLAYINCA AÇILAN VİDEO + GLOBALVERSTEHEN 6a & 6b) */
function renderPraesentation(main) {
  const p = LESSON_DATA.praesentation;
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Phase 2: Präsentationsphase — ${p.titleDe}</h2>
        <p class="card-subtitle"><strong>${p.instructionDe}</strong><br>${p.instructionTr}</p>
      </div>
      <span class="tag">Okuma & İzleme</span>
    </div>

    <div class="controls-row" style="margin-bottom:12px;">
      <button type="button" class="btn btn-accent" id="btn-toggle-video">🎬 Metin Videosunu Aç / Kapat</button>
      <button type="button" class="btn btn-secondary" id="btn-toggle-spickzettel">💡 Bilinmeyen Kelimeler İpucu Kartı (Semantisierung)</button>
    </div>

    <div class="video-drawer" id="video-box" style="display:none;">
      <p style="margin:0 0 8px; font-weight:600;">Video zum Text (<em>media/metin_video.mp4</em>)</p>
      <video id="lesson-video" controls preload="metadata">
        <source src="${p.videoPath}" type="video/mp4" />
        Tarayıcınız video etiketini desteklemiyor.
      </video>
      <p id="video-fallback-msg" style="display:none; margin:8px 0 0; color:#fbbf24; font-size:0.88rem;">
        Not: Video dosyası henüz klasörde bulunamadı. Kendi hazırladığınız videoyu <strong>media/metin_video.mp4</strong> adıyla klasöre koyduğunuzda burada doğrudan oynatılacaktır.
      </p>
    </div>

    <div id="spickzettel-box" class="card" style="display:none; background:var(--surface-alt); margin-top:12px;">
      <h4 style="margin-top:0;">Kelime Anlamı Çıkarma Rehberi (Semantisierungstechniken)</h4>
      <div class="grid-2">
        ${p.semantisationNotes.map((s) => `
          <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid var(--border);">
            <span class="tag">${s.tech}</span>
            <p style="margin:6px 0 2px;"><strong>${s.word}</strong></p>
            <p style="margin:0; font-size:0.88rem; color:var(--text-muted);">${s.desc}</p>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="reading-box" style="margin-top:14px;">
      ${p.paragraphs.map((para) => `<p>${para}</p>`).join("")}
    </div>

    <h3 style="margin-top:22px;">Überprüfen des Globalverstehens (Genel Anlama Kontrolü)</h3>

    <div class="card" style="background:var(--surface-alt);">
      <p><strong>${p.task6a.questionDe}</strong><br><small>${p.task6a.questionTr}</small></p>
      <div class="controls-row" id="t6a-opts"></div>
      <div id="t6a-fb" aria-live="polite"></div>
    </div>

    <div class="card" style="background:var(--surface-alt);">
      <p><strong>6b. Lies den Text noch einmal und ergänze die Tabelle!</strong><br>
      <small>Metni tekrar okuyun ve Funda, Sandra ve Alex'e ait bilgileri tablodan seçerek tamamlayın.</small></p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Alter</th>
              <th>Figur</th>
              <th>Haare</th>
              <th>Augen</th>
            </tr>
          </thead>
          <tbody>
            ${p.task6bRows.map((row, idx) => `
              <tr>
                <td><strong>${row.person}</strong></td>
                <td>${row.alter}</td>
                <td>
                  <select class="form-control" id="tb-fig-${idx}" aria-label="${row.person} Figur">
                    <option value="">Seçiniz...</option>
                    ${row.figurOptions.map((o) => `<option value="${o}">${o}</option>`).join("")}
                  </select>
                </td>
                <td>
                  <select class="form-control" id="tb-haar-${idx}" aria-label="${row.person} Haare">
                    <option value="">Seçiniz...</option>
                    ${row.haareOptions.map((o) => `<option value="${o}">${o}</option>`).join("")}
                  </select>
                </td>
                <td>
                  <select class="form-control" id="tb-aug-${idx}" aria-label="${row.person} Augen">
                    <option value="">Seçiniz...</option>
                    ${row.augenOptions.map((o) => `<option value="${o}">${o}</option>`).join("")}
                  </select>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <button type="button" class="btn btn-primary" id="btn-check-6b">Tabloyu Kontrol Et</button>
      <div id="t6b-fb" aria-live="polite"></div>
    </div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('einfuehrung')">← 1. Einführung</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('erarbeitung')">
        3. Aşama: Erarbeitungsphase (SOS Dil Bilgisi) →
      </button>
    </div>
  `;
  main.appendChild(sec);

  // Video aç/kapat
  const vBox = sec.querySelector("#video-box");
  const vid = sec.querySelector("#lesson-video");
  vid.onerror = () => {
    sec.querySelector("#video-fallback-msg").style.display = "block";
  };
  sec.querySelector("#btn-toggle-video").onclick = () => {
    vBox.style.display = vBox.style.display === "none" ? "block" : "none";
  };

  // Spickzettel aç/kapat
  const spBox = sec.querySelector("#spickzettel-box");
  sec.querySelector("#btn-toggle-spickzettel").onclick = () => {
    spBox.style.display = spBox.style.display === "none" ? "block" : "none";
  };

  // 6a soru
  const t6aOpts = sec.querySelector("#t6a-opts");
  const t6aFb = sec.querySelector("#t6a-fb");
  p.task6a.options.forEach((opt) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn btn-secondary";
    b.textContent = opt;
    b.onclick = () => {
      if (opt === p.task6a.answer) {
        markCompleted("p2-6a");
        t6aFb.innerHTML = `<div class="feedback success">✓ ${p.task6a.rightExplanation}</div>`;
      } else {
        t6aFb.innerHTML = `<div class="feedback error">✕ Yanlış seçim. ${p.task6a.wrongHint}</div>`;
      }
    };
    t6aOpts.appendChild(b);
  });

  // 6b tablo kontrolü
  sec.querySelector("#btn-check-6b").onclick = () => {
    let errors = 0;
    p.task6bRows.forEach((row, idx) => {
      const f = sec.querySelector(`#tb-fig-${idx}`).value;
      const h = sec.querySelector(`#tb-haar-${idx}`).value;
      const a = sec.querySelector(`#tb-aug-${idx}`).value;
      if (f !== row.figurAns || h !== row.haareAns || a !== row.augenAns) errors++;
    });
    const fb = sec.querySelector("#t6b-fb");
    if (errors === 0) {
      markCompleted("p2-6b");
      fb.innerHTML = `<div class="feedback success">✓ Harika! Tablodaki tüm kişi bilgilerini (Funda, Sandra ve Alex) eksiksiz tamamladınız.</div>`;
    } else {
      fb.innerHTML = `<div class="feedback error">✕ ${errors} satırda eksik veya uyumsuz bilgi var. Metindeki ilgili kişinin paragrafını tekrar kontrol edip yeniden deneyin.</div>`;
    }
  };
}

/* 3. ERARBEITUNGSPHASE (SOS: SAMMELN -> ORDNEN -> SYSTEMATISIEREN) */
function renderErarbeitung(main) {
  const er = LESSON_DATA.erarbeitung;
  const sec = document.createElement("section");
  sec.className = "card";

  // Metni tıklanabilir kelimelere böl
  const wordsHtml = er.sammelnText.split(" ").map((raw, i) => {
    const clean = raw.replace(/[.,!?]/g, "");
    const isCollected = state.collectedTokens.has(clean);
    return `<span class="word-token ${isCollected ? "collected" : ""}" tabindex="0" role="button" data-clean="${clean}" id="tok-${i}">${raw}</span>`;
  }).join(" ");

  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Phase 3: Erarbeitungsphase — SOS Yöntemi ile Dil Bilgisi Keşfi</h2>
        <p class="card-subtitle">Sammeln (Topla) → Ordnen (Sınıflandır) → Systematisieren (Kuralı Oluştur)</p>
      </div>
      <span class="tag">Induktive Grammatik</span>
    </div>

    <h3>1. Adım: SAMMELN (Metinden Hedef Yapıları Seçin)</h3>
    <p><strong>Yönerge:</strong> Aşağıdaki metinde geçen <strong>«trägt»</strong> fiiline ve çoğul kullanılan <strong>«Augen»</strong> ile <strong>«Haare»</strong> kelimelerine tıklayarak onları toplayın (<span id="collect-count">${state.collectedTokens.size}/3</span> bulundu):</p>
    <div class="token-text" id="sammeln-box">${wordsHtml}</div>
    <div id="sammeln-fb" aria-live="polite"></div>

    <h3 style="margin-top:22px;">2. Adım: ORDNEN (Toplanan Yapıları Tabloda Sınıflandırın)</h3>
    <div class="grid-2">
      <div class="card" style="background:var(--surface-alt); margin-bottom:0;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>Das Verb «tragen» (Signalgrammatik: a → ä)</strong>
          <button type="button" class="btn btn-secondary btn-sm" onclick="playWordAudio('tragen.mp3', 'tragen çekimi')">🔊 Dinle</button>
        </div>
        <table>
          <thead><tr><th>Kişi Zamiri</th><th>Çekim</th><th>Kök Değişimi</th></tr></thead>
          <tbody>
            <tr><td>ich</td><td>trag<strong>e</strong></td><td>a (değişmez)</td></tr>
            <tr><td>du</td><td>tr<span class="sig-umlaut">ä</span>g<strong>st</strong></td><td><strong>a → ä</strong></td></tr>
            <tr><td>er / sie / es</td><td>tr<span class="sig-umlaut">ä</span>g<strong>t</strong></td><td><strong>a → ä</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="card" style="background:var(--surface-alt); margin-bottom:0;">
        <strong>Tekil ve Çoğul Yapı Sınıflandırması</strong>
        <table>
          <thead><tr><th>Tekil (Singular → ist)</th><th>Çoğul (Plural → sind)</th></tr></thead>
          <tbody>
            <tr>
              <td><span class="art-die-sg">Meine Figur</span> <strong>ist</strong> schlank.</td>
              <td><span class="art-die-pl">Meine Haare</span> <strong>sind</strong> braun.</td>
            </tr>
            <tr>
              <td><span class="art-der">Mein Vorname</span> <strong>ist</strong> Alex.</td>
              <td><span class="art-die-pl">Ihre Augen</span> <strong>sind</strong> grün.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <h3 style="margin-top:22px;">3. Adım: SYSTEMATISIEREN (Kuralı Kendiniz Tamamlayın)</h3>
    <div id="sys-wrap"></div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('praesentation')">← 2. Präsentation</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('uebung')">
        4. Aşama: Übungsphase (5 Etkileşimli Alıştırma) →
      </button>
    </div>
  `;
  main.appendChild(sec);

  // Sammeln tıklama mantığı
  const sFb = sec.querySelector("#sammeln-fb");
  sec.querySelectorAll(".word-token").forEach((el) => {
    const handlePick = () => {
      const clean = el.dataset.clean;
      if (er.targetWords.includes(clean)) {
        state.collectedTokens.add(clean);
        sec.querySelectorAll(`.word-token[data-clean="${clean}"]`).forEach((m) => m.classList.add("collected"));
        sec.querySelector("#collect-count").textContent = `${state.collectedTokens.size}/3`;
        if (state.collectedTokens.size === 3) {
          markCompleted("p3-sammeln");
          sFb.innerHTML = `<div class="feedback success">✓ Harika! Metindeki 'trägt', 'Augen' ve 'Haare' sözcüklerinin tamamını topladınız.</div>`;
        } else {
          sFb.innerHTML = `<div class="feedback hint">✓ '${clean}' kelimesi toplandı! Kalan hedef kelimeleri seçmeye devam edin.</div>`;
        }
      } else {
        el.classList.add("wrong-tap");
        setTimeout(() => el.classList.remove("wrong-tap"), 600);
        sFb.innerHTML = `<div class="feedback error">Bu kelime hedef yapılar arasında değil. Yalnızca <strong>trägt</strong>, <strong>Augen</strong> veya <strong>Haare</strong> kelimelerine tıklayın.</div>`;
      }
    };
    el.onclick = handlePick;
    el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handlePick(); } };
  });

  // Systematisieren soruları
  const sysWrap = sec.querySelector("#sys-wrap");
  er.systematisierenRules.forEach((r) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.background = "var(--surface-alt)";
    card.innerHTML = `
      <strong>${r.title}</strong>
      <p>${r.prompt}</p>
      <div class="controls-row" id="opts-${r.id}"></div>
      <div id="fb-${r.id}" aria-live="polite"></div>
    `;
    const ow = card.querySelector(`#opts-${r.id}`);
    const fb = card.querySelector(`#fb-${r.id}`);
    r.options.forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-secondary btn-sm";
      b.textContent = opt;
      b.onclick = () => {
        if (opt === r.answer) {
          markCompleted(r.id);
          fb.innerHTML = `<div class="feedback success">✓ ${r.rightExplanation}</div>`;
        } else {
          fb.innerHTML = `<div class="feedback error">✕ ${r.wrongHint}</div>`;
        }
      };
      ow.appendChild(b);
    });
    sysWrap.appendChild(card);
  });
}

/* 4. ÜBUNGSPHASE (5 BASAMAKLI ETKİLEŞİMLİ ALIŞTIRMA — CEVABI ELE VERMEYEN İPUÇLARI) */
function renderUebung(main) {
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Phase 4: Übungsphase (Kelime → Cümle → Metin Düzeyi)</h2>
        <p class="card-subtitle">Sunumunuzdaki 5 basamaklı dijital alıştırma akışının etkileşimli uygulaması. Yanlış seçimlerde ipucunu okuyup tekrar deneyin.</p>
      </div>
      <span class="tag">5 Basamaklı Alıştırma</span>
    </div>
    <div id="ub-list"></div>
    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('erarbeitung')">← 3. Erarbeitung (SOS)</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('transfer')">
        5. Aşama: Transferphase & Soru-Cevap →
      </button>
    </div>
  `;
  main.appendChild(sec);

  const list = sec.querySelector("#ub-list");
  LESSON_DATA.uebung.forEach((u) => {
    const item = document.createElement("div");
    item.className = "card";
    item.style.background = "var(--surface-alt)";
    item.innerHTML = `
      <span class="tag">${u.level}</span>
      <h4 style="margin:8px 0 6px;">${u.title}</h4>
      <p style="font-size:1.02rem;"><strong>${u.prompt}</strong></p>
      <p class="support-only" style="font-size:0.88rem; color:#92400e;">💡 ${u.hintSupport}</p>
      <div class="controls-row" id="opts-${u.id}"></div>
      <div id="fb-${u.id}" aria-live="polite"></div>
    `;
    const ow = item.querySelector(`#opts-${u.id}`);
    const fb = item.querySelector(`#fb-${u.id}`);
    u.options.forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-secondary";
      b.textContent = opt;
      b.onclick = () => {
        if (opt === u.answer) {
          markCompleted(u.id);
          fb.innerHTML = `<div class="feedback success">✓ ${u.rightExplanation}</div>`;
        } else {
          // ÖNEMLİ: Doğru cevabı kesinlikle göstermez, yalnızca düşündürücü ipucu verir!
          fb.innerHTML = `<div class="feedback error">✕ ${u.wrongHint}</div>`;
        }
      };
      ow.appendChild(b);
    });
    list.appendChild(item);
  });
}

/* 5. TRANSFERPHASE (SERBEST YAZI + YEREL MEDYA ÖNİZLEME + KOPYALA/İNDİR + ÖĞRETMEN SORU-CEVAP) */
function renderTransfer(main) {
  const tr = LESSON_DATA.transfer;
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Phase 5: Transferphase — Zielaufgabe (Bağımsız Üretim & Ratespiel)</h2>
        <p class="card-subtitle">Kendinizi veya sınıftan bir arkadaşınızı (adını söylemeden — Ratespiel) betimleyin; çalışmanızı kopyalayın veya .txt olarak indirin.</p>
      </div>
      <span class="tag">Hedef Görev</span>
    </div>

    <div class="grid-2">
      <div class="card" style="background:var(--surface-alt);">
        <h3 style="margin-top:0;">1. Serbest Yazı ve Yerel Medya Önizleme Alanı</h3>

        <label for="tr-author"><strong>Öğrenci Adı / Sınıf:</strong></label>
        <input type="text" id="tr-author" class="form-control" style="margin-bottom:10px;" placeholder="Örn: Ahmet Y. — 9/A" />

        <div class="support-only" style="background:#fff; padding:10px; border-radius:8px; border:1px solid var(--border); font-size:0.86rem; margin-bottom:10px;">
          <strong>Destekli Mod Cümle Kalıpları (Redemittel S. 37):</strong><br>
          • Hallo! Ich bin [Ad] / Das ist eine Person aus der Klasse.<br>
          • Meine / Seine / Ihre Figur ist schlank (und groß).<br>
          • Meine / Seine / Ihre Haare sind kurz und braun.<br>
          • Meine / Seine / Ihre Augen sind grün.<br>
          • Sie / Er trägt ein Kopftuch / eine Brille.
        </div>

        <label for="tr-text"><strong>Almanca Betimleme Metniniz (En az 5 cümle):</strong></label>
        <textarea id="tr-text" rows="6" class="form-control" placeholder="Almanca metninizi buraya yazın..."></textarea>

        <div style="margin-top:12px;">
          <label for="tr-media"><strong>İsteğe Bağlı Ses / Video / Görsel Kaydı Ekle (Yerel Önizleme):</strong></label>
          <input type="file" id="tr-media" class="form-control" accept="audio/*,video/*,image/*" />
          <small style="color:var(--text-muted); display:block; margin-top:4px;">
            Gizlilik Notu: Seçtiğiniz dosya yalnızca kendi cihazınızda önizlenir, internete veya sunucuya yüklenmez.
          </small>
          <div id="tr-media-preview" style="margin-top:8px;"></div>
        </div>

        <div class="controls-row" style="margin-top:14px;">
          <button type="button" class="btn btn-primary" id="btn-tr-check">Öz Denetim Yap</button>
          <button type="button" class="btn btn-secondary" id="btn-tr-copy">📋 Metni Kopyala</button>
          <button type="button" class="btn btn-accent" id="btn-tr-download">💾 Çalışmayı İndir (.txt)</button>
        </div>
        <div id="tr-fb" aria-live="polite"></div>
      </div>

      <div>
        <div class="card">
          <h3 style="margin-top:0;">2. Öğretmen Değerlendirme Ölçütleri (Rubrik)</h3>
          <ul style="padding-left:18px; font-size:0.92rem;">
            ${tr.rubric.map((r) => `<li style="margin-bottom:6px;">${r}</li>`).join("")}
          </ul>
          <div class="feedback hint">
            <strong>Öğretmen Dönüt Rehberi:</strong> Öğrenciler metinlerini kopyalayıp/indirip sınıf panosuna veya öğretmene ilettiğinde, öğretmen yukarıdaki 5 ölçüt üzerinden geri bildirim verir ve sınıfta <em>Ratespiel (Tahmin Oyunu)</em> oynanır.
          </div>
        </div>

        <div class="card" style="background:var(--surface-alt);">
          <h3 style="margin-top:0;">3. Öğrenci – Öğretmen Soru-Cevap Alanı</h3>
          <p class="card-subtitle">Konuyla ilgili sorunuzu yazıp öğretmeninize iletmek üzere kopyalayabilir veya panoya ekleyebilirsiniz.</p>
          <textarea id="qa-input" rows="2" class="form-control" placeholder="Öğretmeninize sormak istediğiniz soruyu yazın..."></textarea>
          <div class="controls-row" style="margin-top:8px;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-qa-add">Soruyu Panoya Ekle</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-qa-copy">📋 Soruyu Kopyala</button>
          </div>
          <div id="qa-board" style="margin-top:12px;"></div>
        </div>
      </div>
    </div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('uebung')">← 4. Übung</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('zusammenfassung')">
        Son Bölüm: Zusammenfassung (Ders Özeti) →
      </button>
    </div>
  `;
  main.appendChild(sec);

  // Yerel medya önizleme
  sec.querySelector("#tr-media").onchange = (e) => {
    const file = e.target.files[0];
    const prev = sec.querySelector("#tr-media-preview");
    prev.innerHTML = "";
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (file.type.startsWith("audio/")) {
      prev.innerHTML = `<audio controls src="${url}" style="width:100%;"></audio>`;
    } else if (file.type.startsWith("video/")) {
      prev.innerHTML = `<video controls src="${url}" style="width:100%; max-height:220px; border-radius:8px;"></video>`;
    } else if (file.type.startsWith("image/")) {
      prev.innerHTML = `<img src="${url}" alt="Öğrenci yüklemesi önizlemesi" style="max-width:100%; max-height:200px; border-radius:8px;" />`;
    }
  };

  // Öz denetim
  sec.querySelector("#btn-tr-check").onclick = () => {
    const txt = sec.querySelector("#tr-text").value.trim();
    const fb = sec.querySelector("#tr-fb");
    const sentences = txt.split(/[.!?]+/).filter((s) => s.trim().length > 2);
    const issues = [];
    if (sentences.length < 5) issues.push(`En az 5 cümle yazmalısınız (Şu an: ${sentences.length} cümle).`);
    if (!/(haare|augen|figur)/i.test(txt)) issues.push("Metinde 'Haare', 'Augen' veya 'Figur' kelimelerinden en az birini kullanın.");
    if (!/(ist|sind|bin)/i.test(txt)) issues.push("Fiziksel özellikleri bağlamak için 'bin / ist / sind' fiillerini kullanın.");

    if (issues.length === 0) {
      markCompleted("p5-transfer");
      fb.innerHTML = `<div class="feedback success">✓ Harika! Metniniz temel yapı ölçütlerini karşılıyor. Şimdi 'Metni Kopyala' veya 'Çalışmayı İndir (.txt)' butonunu kullanabilirsiniz.</div>`;
    } else {
      fb.innerHTML = `<div class="feedback error"><strong>Geliştirme İpuçları:</strong><ul>${issues.map((i) => `<li>${i}</li>`).join("")}</ul></div>`;
    }
  };

  // Kopyala & İndir
  const getExportText = () => {
    const author = sec.querySelector("#tr-author").value.trim() || "Öğrenci";
    const body = sec.querySelector("#tr-text").value.trim();
    return `Mit Deutsch A1.1 (S. 37) — Personen beschreiben\nÖğrenci: ${author}\nTarih: ${new Date().toLocaleDateString("tr-TR")}\n----------------------------------------\n${body}`;
  };

  sec.querySelector("#btn-tr-copy").onclick = () => {
    const fb = sec.querySelector("#tr-fb");
    navigator.clipboard.writeText(getExportText()).then(() => {
      fb.innerHTML = `<div class="feedback success">✓ Çalışma panoya kopyalandı! Öğretmeninize yapıştırıp gönderebilirsiniz.</div>`;
    }).catch(() => {
      fb.innerHTML = `<div class="feedback hint">Metni seçip Ctrl+C ile kopyalayabilirsiniz.</div>`;
    });
  };

  sec.querySelector("#btn-tr-download").onclick = () => {
    const blob = new Blob([getExportText()], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Personen_beschreiben_S37_Calisma.txt";
    a.click();
  };

  // Soru-Cevap Panosu
  const renderQA = () => {
    const board = sec.querySelector("#qa-board");
    board.innerHTML = state.qaList.map((item) => `
      <div style="background:#fff; border:1px solid var(--border); border-radius:8px; padding:10px; margin-bottom:8px; font-size:0.88rem;">
        <strong>${item.author}:</strong> ${item.question}
        <div style="margin-top:6px; padding-top:6px; border-top:1px dashed var(--border); color:var(--primary);">
          ${item.teacherReply}
        </div>
      </div>
    `).join("");
  };
  renderQA();

  sec.querySelector("#btn-qa-add").onclick = () => {
    const q = sec.querySelector("#qa-input").value.trim();
    if (!q) return;
    state.qaList.unshift({
      author: sec.querySelector("#tr-author").value.trim() || "Öğrenci Sorusu",
      question: q,
      teacherReply: "Öğretmen Yanıtı Bekleniyor — Soruyu kopyalayıp öğretmeninize iletebilirsiniz."
    });
    sec.querySelector("#qa-input").value = "";
    renderQA();
  };

  sec.querySelector("#btn-qa-copy").onclick = () => {
    const q = sec.querySelector("#qa-input").value.trim();
    if (q) navigator.clipboard.writeText(`Soru (Mit Deutsch A1.1 S. 37): ${q}`);
  };
}

/* 6. ZUSAMMENFASSUNG (SLAYT 15 ÖZETİ & ÖZ DEĞERLENDİRME) */
function renderZusammenfassung(main) {
  const z = LESSON_DATA.zusammenfassung;
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Zusammenfassung: Das war’s! (Ders Özeti)</h2>
        <p class="card-subtitle">Bugün <em>Mit Deutsch A1.1 — Seite 37</em> dersinde öğrendiğimiz temel yapıların özeti.</p>
      </div>
      <span class="tag">Kapanış & Özet</span>
    </div>

    <div class="grid-3">
      ${z.summaryCards.map((c) => `
        <div class="card" style="background:var(--surface-alt); margin-bottom:0;">
          <h4 style="margin-top:0; color:var(--primary);">${c.title}</h4>
          <ul style="padding-left:18px; margin-bottom:0;">
            ${c.items.map((it) => `<li style="margin-bottom:5px;">${it}</li>`).join("")}
          </ul>
        </div>
      `).join("")}
    </div>

    <div class="card" style="margin-top:18px; background:#fffdf7; border-color:#f59e0b;">
      <h3 style="margin-top:0;">Kendi Kendini Değerlendirme (Selbsteinschätzung — Ich kann...)</h3>
      <p style="font-size:0.92rem; color:var(--text-muted);">Ders sonunda yapabildiğiniz becerileri işaretleyin:</p>
      <div id="check-list-wrap"></div>
    </div>

    <div class="feedback success">
      <strong>Super gearbeitet! Tschüss, bis bald!</strong> — Tüm aşamaları tamamladınız. Üst menüden istediğiniz aşamaya geri dönüp tekrar yapabilirsiniz.
    </div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('transfer')">← 5. Transfer & Soru-Cevap</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('beginn')">Başa Dön (Beginn)</button>
    </div>
  `;
  main.appendChild(sec);

  const wrap = sec.querySelector("#check-list-wrap");
  z.checklist.forEach((text, idx) => {
    const id = `chk-${idx}`;
    const label = document.createElement("label");
    label.style.display = "flex";
    label.style.alignItems = "center";
    label.style.gap = "8px";
    label.style.marginBottom = "8px";
    label.style.cursor = "pointer";
    label.innerHTML = `<input type="checkbox" ${state.checklistDone.has(id) ? "checked" : ""} /> <span>${text}</span>`;
    label.querySelector("input").onchange = (e) => {
      if (e.target.checked) {
        state.checklistDone.add(id);
        markCompleted("p6-summary");
      } else {
        state.checklistDone.delete(id);
      }
    };
    wrap.appendChild(label);
  });
}

/* --- MOD DEĞİŞTİRİCİ & BAŞLATMA --- */
document.getElementById("btn-mode-support").onclick = () => {
  state.supportMode = true;
  document.body.classList.remove("independent-mode");
  document.getElementById("btn-mode-support").classList.add("active");
  document.getElementById("btn-mode-support").setAttribute("aria-pressed", "true");
  document.getElementById("btn-mode-independent").classList.remove("active");
  document.getElementById("btn-mode-independent").setAttribute("aria-pressed", "false");
};

document.getElementById("btn-mode-independent").onclick = () => {
  state.supportMode = false;
  document.body.classList.add("independent-mode");
  document.getElementById("btn-mode-independent").classList.add("active");
  document.getElementById("btn-mode-independent").setAttribute("aria-pressed", "true");
  document.getElementById("btn-mode-support").classList.remove("active");
  document.getElementById("btn-mode-support").setAttribute("aria-pressed", "false");
};

renderTabs();
renderMain();