/* Mit Deutsch A1.1 (S. 37) — Schülerhandbuch Uygulama Mantığı */

const state = {
  currentTab: "beginn",
  supportMode: true,
  completedTasks: new Set(),
  totalTasks: 11,
  foundTraegt: false,
  qaList: [...SCHUELER_DATA.schreiben.initialQA],
  checklistDone: new Set()
};

/* --- VEKTÖR ÇİZİMLER (SLAYTLAR VE ALIŞTIRMALARLA BİREBİR UYUMLU) --- */
function getSvgIcon(key) {
  const svgs = {
    haare: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="34" r="16" fill="#f3c69f"/><path d="M14 34 C14 14, 50 14, 50 34 L52 52 L44 52 L44 32 C44 22, 20 22, 20 32 L20 52 L12 52 Z" fill="#f59f00"/></svg>`,
    augen: `<svg width="64" height="64" viewBox="0 0 64 64"><ellipse cx="20" cy="32" rx="11" ry="7" fill="#fff" stroke="#334155" stroke-width="2"/><circle cx="20" cy="32" r="4" fill="#2b8a3e"/><ellipse cx="44" cy="32" rx="11" ry="7" fill="#fff" stroke="#334155" stroke-width="2"/><circle cx="44" cy="32" r="4" fill="#2b8a3e"/></svg>`,
    eyes_orange: `<svg width="64" height="64" viewBox="0 0 64 64"><ellipse cx="20" cy="32" rx="11" ry="7" fill="#fff" stroke="#334155" stroke-width="2"/><circle cx="20" cy="32" r="4.5" fill="#f97316"/><ellipse cx="44" cy="32" rx="11" ry="7" fill="#fff" stroke="#334155" stroke-width="2"/><circle cx="44" cy="32" r="4.5" fill="#f97316"/></svg>`,
    kopftuch: `<svg width="64" height="64" viewBox="0 0 64 64"><path d="M14 32 C14 12, 50 12, 50 32 L52 54 L12 54 Z" fill="#2f9e44"/><circle cx="32" cy="33" r="13" fill="#f3c69f"/><circle cx="28" cy="31" r="1.8" fill="#1e293b"/><circle cx="36" cy="31" r="1.8" fill="#1e293b"/><path d="M28 38 Q32 41 36 38" stroke="#b91c1c" stroke-width="2" fill="none"/></svg>`,
    figur: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="14" r="7" fill="#e03131"/><rect x="22" y="23" width="20" height="22" rx="6" fill="#e03131"/><rect x="24" y="46" width="6" height="14" rx="2" fill="#e03131"/><rect x="34" y="46" width="6" height="14" rx="2" fill="#e03131"/></svg>`,
    nachbarn: `<svg width="64" height="64" viewBox="0 0 64 64"><polygon points="6,30 18,18 30,30" fill="#e03131"/><rect x="9" y="30" width="18" height="22" fill="#74c0fc"/><polygon points="34,30 46,18 58,30" fill="#2f9e44"/><rect x="37" y="30" width="18" height="22" fill="#ffd43b"/></svg>`,
    hair_kurz: `<svg width="64" height="64" viewBox="0 0 64 64"><path d="M18 58 C18 48, 46 48, 46 58 Z" fill="#60a5fa"/><circle cx="32" cy="33" r="14" fill="#f3c69f"/><path d="M18 30 C18 16, 46 16, 46 30 C41 22, 23 22, 18 30 Z" fill="#6f4e37"/><circle cx="27" cy="32" r="1.6" fill="#1e293b"/><circle cx="37" cy="32" r="1.6" fill="#1e293b"/><path d="M28 38 Q32 41 36 38" stroke="#b91c1c" stroke-width="1.8" fill="none"/></svg>`,
    hair_halblang: `<svg width="64" height="64" viewBox="0 0 64 64"><path d="M18 58 C18 48, 46 48, 46 58 Z" fill="#60a5fa"/><path d="M16 32 C16 15, 48 15, 48 32 L49 44 L15 44 Z" fill="#6f4e37"/><circle cx="32" cy="33" r="13" fill="#f3c69f"/><path d="M19 29 C23 22, 41 22, 45 29" fill="#6f4e37"/><circle cx="27" cy="32" r="1.6" fill="#1e293b"/><circle cx="37" cy="32" r="1.6" fill="#1e293b"/><path d="M28 38 Q32 41 36 38" stroke="#b91c1c" stroke-width="1.8" fill="none"/></svg>`,
    hair_lang: `<svg width="64" height="64" viewBox="0 0 64 64"><path d="M18 58 C18 48, 46 48, 46 58 Z" fill="#60a5fa"/><path d="M15 32 C15 14, 49 14, 49 32 L51 56 L13 56 Z" fill="#6f4e37"/><circle cx="32" cy="32" r="13" fill="#f3c69f"/><circle cx="27" cy="31" r="1.6" fill="#1e293b"/><circle cx="37" cy="31" r="1.6" fill="#1e293b"/><path d="M28 37 Q32 40 36 37" stroke="#b91c1c" stroke-width="1.8" fill="none"/></svg>`,
    defne_portrait: `<svg width="84" height="84" viewBox="0 0 64 64"><path d="M18 58 C18 48, 46 48, 46 58 Z" fill="#fda4af"/><path d="M15 32 C15 14, 49 14, 49 32 L51 56 L13 56 Z" fill="#6f4e37"/><circle cx="32" cy="32" r="13" fill="#f3c69f"/><circle cx="27" cy="31" r="2" fill="#16a34a"/><circle cx="37" cy="31" r="2" fill="#16a34a"/><path d="M28 37 Q32 40 36 37" stroke="#b91c1c" stroke-width="1.8" fill="none"/></svg>`,
    hair_blond: `<svg width="64" height="64" viewBox="0 0 64 64"><path d="M14 32 C14 14, 50 14, 50 32 L51 54 L44 54 L44 30 C44 22, 20 22, 20 30 L20 54 L13 54 Z" fill="#fcc419"/><circle cx="32" cy="32" r="14" fill="#f3c69f"/></svg>`,
    hair_glatt: `<svg width="64" height="64" viewBox="0 0 64 64"><path d="M18 14 L18 52 M25 14 L25 52 M32 14 L32 52 M39 14 L39 52 M46 14 L46 52" stroke="#6f4e37" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    hair_lockig: `<svg width="64" height="64" viewBox="0 0 64 64"><path d="M20 14 Q26 21 20 28 Q14 35 20 42 Q26 49 20 54 M32 14 Q38 21 32 28 Q26 35 32 42 Q38 49 32 54 M44 14 Q50 21 44 28 Q38 35 44 42 Q50 49 44 54" stroke="#6f4e37" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
    fig_dick: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="13" r="6" fill="#495057"/><rect x="15" y="21" width="34" height="24" rx="10" fill="#495057"/><rect x="21" y="46" width="8" height="14" rx="3" fill="#495057"/><rect x="35" y="46" width="8" height="14" rx="3" fill="#495057"/></svg>`,
    fig_vollschlank: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="13" r="6" fill="#495057"/><rect x="19" y="21" width="26" height="24" rx="8" fill="#495057"/><rect x="23" y="46" width="7" height="14" rx="3" fill="#495057"/><rect x="34" y="46" width="7" height="14" rx="3" fill="#495057"/></svg>`,
    fig_schlank: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="13" r="6" fill="#495057"/><rect x="24" y="21" width="16" height="24" rx="5" fill="#495057"/><rect x="25" y="46" width="5" height="14" rx="2" fill="#495057"/><rect x="34" y="46" width="5" height="14" rx="2" fill="#495057"/></svg>`,
    fig_gross: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="10" r="6" fill="#1b4965"/><rect x="23" y="18" width="18" height="24" rx="5" fill="#1b4965"/><rect x="24" y="43" width="6" height="17" rx="2" fill="#1b4965"/><rect x="34" y="43" width="6" height="17" rx="2" fill="#1b4965"/></svg>`,
    fig_klein: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="26" r="5" fill="#d97706"/><rect x="25" y="33" width="14" height="16" rx="4" fill="#d97706"/><rect x="26" y="50" width="4.5" height="10" rx="2" fill="#d97706"/><rect x="33.5" y="50" width="4.5" height="10" rx="2" fill="#d97706"/></svg>`
  };
  return svgs[key] || "";
}

function getHeroIllustration() {
  return `
    <svg width="100%" height="150" viewBox="0 0 460 150" role="img" aria-label="Personen beschreiben">
      <rect x="10" y="10" width="440" height="130" rx="16" fill="#eef2f7"/>
      <!-- Person 1: Funda (Kopftuch) -->
      <path d="M72 68 C72 34, 128 34, 128 68 L132 126 L68 126 Z" fill="#2f9e44"/>
      <circle cx="100" cy="68" r="20" fill="#f3c69f"/>
      <circle cx="93" cy="65" r="2.5" fill="#6f4e37"/>
      <circle cx="107" cy="65" r="2.5" fill="#6f4e37"/>
      <path d="M94 75 Q100 80 106 75" stroke="#b91c1c" stroke-width="2.2" fill="none"/>
      <!-- Person 2: Sandra (blond, halblang) -->
      <path d="M196 126 C196 104, 264 104, 264 126 Z" fill="#1b4965"/>
      <path d="M198 66 C198 32, 262 32, 262 66 L265 96 L195 96 Z" fill="#fcc419"/>
      <circle cx="230" cy="66" r="20" fill="#f3c69f"/>
      <circle cx="223" cy="63" r="2.5" fill="#16a34a"/>
      <circle cx="237" cy="63" r="2.5" fill="#16a34a"/>
      <path d="M224 73 Q230 78 236 73" stroke="#b91c1c" stroke-width="2.2" fill="none"/>
      <!-- Person 3: Alex (kurz, braun) -->
      <path d="M328 126 C328 104, 392 104, 392 126 Z" fill="#d97706"/>
      <circle cx="360" cy="66" r="20" fill="#f3c69f"/>
      <path d="M340 60 C340 36, 380 36, 380 60 C372 48, 348 48, 340 60 Z" fill="#6f4e37"/>
      <circle cx="353" cy="63" r="2.5" fill="#2563eb"/>
      <circle cx="367" cy="63" r="2.5" fill="#2563eb"/>
      <path d="M354 73 Q360 78 366 73" stroke="#b91c1c" stroke-width="2.2" fill="none"/>
    </svg>
  `;
}

/* --- SES OYNATICI (Üstte 'Çalınıyor' yazısı göstermez) --- */
let currentAudio = null;
function playWordAudio(filename) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  const audio = new Audio(`media/${filename}`);
  currentAudio = audio;
  audio.play().catch(() => {});
}

/* --- İLERLEME ÇUBUĞU --- */
function markCompleted(id) {
  state.completedTasks.add(id);
  const pct = Math.min(100, Math.round((state.completedTasks.size / state.totalTasks) * 100));
  document.getElementById("progress-label").textContent = `Fortschritt: ${pct}%`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById("progress-track").setAttribute("aria-valuenow", pct);
}

/* --- SEKME MENÜSÜ --- */
function renderTabs() {
  const nav = document.getElementById("section-tabs");
  nav.innerHTML = "";
  SCHUELER_DATA.tabs.forEach((tab) => {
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

function renderMain() {
  const main = document.getElementById("main-content");
  main.innerHTML = "";
  if (state.currentTab === "beginn") renderBeginn(main);
  else if (state.currentTab === "woerter") renderWoerter(main);
  else if (state.currentTab === "text6") renderText6(main);
  else if (state.currentTab === "tragen") renderTragen(main);
  else if (state.currentTab === "uebungen") renderUebungen(main);
  else if (state.currentTab === "schreiben") renderSchreiben(main);
  else if (state.currentTab === "zusammenfassung") renderZusammenfassung(main);
}

/* 0. BEGINN */
function renderBeginn(main) {
  const b = SCHUELER_DATA.beginn;
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">${b.book}</h2>
        <p class="card-subtitle"><strong>${b.unitPage}</strong></p>
      </div>
    </div>

    <div style="text-align:center; padding:12px 0;">
      <div style="max-width:500px; margin:0 auto 16px;">${getHeroIllustration()}</div>
      <h3 style="color:var(--primary); font-size:1.35rem; margin-bottom:6px;">${b.heading}</h3>
      <p style="font-size:1.15rem; font-weight:700; margin:0;">${b.topic}</p>
    </div>

    <div class="step-nav-footer">
      <span></span>
      <button type="button" class="btn btn-primary" onclick="switchTab('woerter')">Neue Wörter →</button>
    </div>
  `;
  main.appendChild(sec);
}

/* 1. NEUE WÖRTER (Yalnızca 'Hört zu und zeigt!', tek kategori, ses + Türkçe karşılık butonu) */
function renderWoerter(main) {
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Neue Wörter</h2>
        <p class="card-subtitle"><strong>Hört zu und zeigt!</strong></p>
      </div>
    </div>

    <div class="grid-4">
      ${SCHUELER_DATA.neueWoerter.map((item, idx) => `
        <div class="visual-card ${item.cardClass}">
          <div class="svg-box" aria-hidden="true">
            ${item.svg ? getSvgIcon(item.svg) : `<div style="width:44px; height:44px; border-radius:50%; background:${item.colorHex};"></div>`}
          </div>
          <div class="word-main">
            ${item.article ? `<span class="${item.artClass}">${item.article}</span> ` : ""}${item.word}
          </div>
          <div class="controls-row">
            <button type="button" class="btn btn-primary btn-sm" onclick="playWordAudio('${item.audio}')">🔊 Hören</button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="toggleTrMeaning(${idx})">Türkçe</button>
          </div>
          <div id="tr-mean-${idx}" class="tr-reveal" style="display:none;">${item.tr}</div>
        </div>
      `).join("")}
    </div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('beginn')">← Beginn</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('text6')">Der Text · Aufgabe 6a & 6b →</button>
    </div>
  `;
  main.appendChild(sec);
}

function toggleTrMeaning(idx) {
  const el = document.getElementById(`tr-mean-${idx}`);
  if (el) el.style.display = el.style.display === "none" ? "inline-block" : "none";
}

/* 2. DER TEXT · AUFGABE 6a & 6b */
function renderText6(main) {
  const t = SCHUELER_DATA.text6;
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Der Text · Aufgabe 6a & 6b</h2>
        <p class="card-subtitle"><strong>${t.instruction}</strong></p>
      </div>
    </div>

    <div class="controls-row" style="margin-bottom:12px;">
      <button type="button" class="btn btn-accent" id="btn-video">das Video</button>
    </div>

    <div class="video-drawer" id="video-drawer" style="display:none;">
      <video controls preload="metadata">
        <source src="${t.videoPath}" type="video/mp4" />
      </video>
    </div>

    <div class="reading-box" style="margin-top:14px;">
      ${t.paragraphs.map((p) => `<p>${p}</p>`).join("")}
    </div>

    <div class="card" style="background:var(--surface-alt); margin-top:20px;">
      <p style="margin-top:0;"><strong>${t.task6a.question}</strong></p>
      <div class="controls-row" id="opts-6a"></div>
      <div id="fb-6a" aria-live="polite"></div>
    </div>

    <div class="card" style="background:var(--surface-alt);">
      <p style="margin-top:0;"><strong>6b. Lies den Text noch einmal und ergänze die Tabelle!</strong></p>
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
            ${t.task6bRows.map((row, idx) => `
              <tr>
                <td><strong>${row.person}</strong></td>
                <td>${row.alter}</td>
                <td>
                  <select class="form-control" id="s6b-fig-${idx}" aria-label="${row.person} Figur">
                    <option value="">...</option>
                    ${row.figurOptions.map((o) => `<option value="${o}">${o}</option>`).join("")}
                  </select>
                </td>
                <td>
                  <select class="form-control" id="s6b-haar-${idx}" aria-label="${row.person} Haare">
                    <option value="">...</option>
                    ${row.haareOptions.map((o) => `<option value="${o}">${o}</option>`).join("")}
                  </select>
                </td>
                <td>
                  <select class="form-control" id="s6b-aug-${idx}" aria-label="${row.person} Augen">
                    <option value="">...</option>
                    ${row.augenOptions.map((o) => `<option value="${o}">${o}</option>`).join("")}
                  </select>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <button type="button" class="btn btn-primary" id="btn-check-6b">Prüfen</button>
      <div id="fb-6b" aria-live="polite"></div>
    </div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('woerter')">← Neue Wörter</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('tragen')">Das Verb «tragen» →</button>
    </div>
  `;
  main.appendChild(sec);

  const vDrawer = sec.querySelector("#video-drawer");
  sec.querySelector("#btn-video").onclick = () => {
    vDrawer.style.display = vDrawer.style.display === "none" ? "block" : "none";
  };

  // 6a
  const opts6a = sec.querySelector("#opts-6a");
  const fb6a = sec.querySelector("#fb-6a");
  t.task6a.options.forEach((opt) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn btn-secondary";
    b.textContent = opt;
    b.onclick = () => {
      if (opt === t.task6a.answer) {
        markCompleted("t6a");
        fb6a.innerHTML = `<div class="feedback success">✓ ${t.task6a.rightMsg}</div>`;
      } else {
        fb6a.innerHTML = `<div class="feedback error">✕ ${t.task6a.wrongHint}</div>`;
      }
    };
    opts6a.appendChild(b);
  });

  // 6b — Sadece yanlış yapılan hücre kırmızı, doğrular yeşil işaretlenir
  sec.querySelector("#btn-check-6b").onclick = () => {
    const wrongCells = [];
    t.task6bRows.forEach((row, idx) => {
      const checks = [
        { el: sec.querySelector(`#s6b-fig-${idx}`), ans: row.figurAns, label: `${row.person} (Figur)` },
        { el: sec.querySelector(`#s6b-haar-${idx}`), ans: row.haareAns, label: `${row.person} (Haare)` },
        { el: sec.querySelector(`#s6b-aug-${idx}`), ans: row.augenAns, label: `${row.person} (Augen)` }
      ];
      checks.forEach((c) => {
        c.el.classList.remove("cell-correct", "cell-wrong");
        if (c.el.value === c.ans) {
          c.el.classList.add("cell-correct");
        } else {
          c.el.classList.add("cell-wrong");
          wrongCells.push(c.label);
        }
      });
    });

    const fb = sec.querySelector("#fb-6b");
    if (wrongCells.length === 0) {
      markCompleted("t6b");
      fb.innerHTML = `<div class="feedback success">✓ Richtig! Alles ist korrekt.</div>`;
    } else {
      fb.innerHTML = `<div class="feedback error">✕ Falsch: <strong>${wrongCells.join(", ")}</strong></div>`;
    }
  };
}

/* 3. DAS VERB «TRAGEN» (Yalnızca 'trägt' bulma, 3 zamir ses kaydı ve sade Türkçe kural açıklaması) */
function renderTragen(main) {
  const vt = SCHUELER_DATA.verbTragen;
  const sec = document.createElement("section");
  sec.className = "card";

  const tokensHtml = vt.text.split(" ").map((raw) => {
    const clean = raw.replace(/[.,!?]/g, "");
    const active = state.foundTraegt && clean === "trägt" ? "collected" : "";
    return `<span class="word-token ${active}" tabindex="0" role="button" data-clean="${clean}">${raw}</span>`;
  }).join(" ");

  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Das Verb «tragen»</h2>
        <p class="card-subtitle"><strong>tragen</strong> = giymek / takmak</p>
      </div>
    </div>

    <h3>1. Markiere das Wort «trägt» im Text!</h3>
    <div class="token-text" id="tragen-tokens">${tokensHtml}</div>
    <div id="tragen-find-fb" aria-live="polite"></div>

    <h3 style="margin-top:22px;">2. Hör zu und lies!</h3>
    <div class="table-wrap">
      <table>
        <tbody>
          ${vt.conjugation.map((row) => `
            <tr>
              <td><strong>${row.pronoun}</strong></td>
              <td style="font-size:1.08rem;">${row.formHtml}</td>
              <td>
                <button type="button" class="btn btn-primary btn-sm" onclick="playWordAudio('${row.audio}')">🔊 Hören</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <h3 style="margin-top:22px;">3. Kuralı Tamamla</h3>
    <div class="card" style="background:var(--surface-alt);">
      <p style="font-size:1.02rem; line-height:2;">
        <strong>"tragen"</strong> (giymek / takmak) fiilinde yalnızca
        <select id="rule-p1" class="inline-select" aria-label="Birinci kişi seçimi">
          <option value="">...</option>
          ${vt.firstOptions.map((o) => `<option value="${o}">${o}</option>`).join("")}
        </select>
        ve
        <select id="rule-p2" class="inline-select" aria-label="İkinci kişi seçimi">
          <option value="">...</option>
          ${vt.secondOptions.map((o) => `<option value="${o}">${o}</option>`).join("")}
        </select>
        kişilerinde <strong>"a"</strong> harfi <strong>"ä"</strong> olur.
      </p>
      <button type="button" class="btn btn-primary" id="btn-check-rule">Kontrol Et</button>
      <div id="fb-rule" aria-live="polite"></div>
    </div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('text6')">← Der Text · Aufgabe 6a & 6b</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('uebungen')">Übungen (1–5) →</button>
    </div>
  `;
  main.appendChild(sec);

  // Sadece 'trägt' bulma
  const findFb = sec.querySelector("#tragen-find-fb");
  sec.querySelectorAll(".word-token").forEach((tok) => {
    const pick = () => {
      if (tok.dataset.clean === "trägt") {
        state.foundTraegt = true;
        tok.classList.add("collected");
        markCompleted("tr-find");
        findFb.innerHTML = `<div class="feedback success">✓ Richtig! Meine Mutter <strong>trägt</strong> ein Kopftuch. (trägt = giyiyor / takıyor)</div>`;
      } else {
        tok.classList.add("wrong-tap");
        setTimeout(() => tok.classList.remove("wrong-tap"), 500);
        findFb.innerHTML = `<div class="feedback error">✕ Markiere nur das Wort <strong>«trägt»</strong>.</div>`;
      }
    };
    tok.onclick = pick;
    tok.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } };
  });

  // Kural tamamlama
  sec.querySelector("#btn-check-rule").onclick = () => {
    const p1 = sec.querySelector("#rule-p1").value;
    const p2 = sec.querySelector("#rule-p2").value;
    const fb = sec.querySelector("#fb-rule");
    if (p1 === "du" && p2 === "er, sie, es") {
      markCompleted("tr-rule");
      fb.innerHTML = `<div class="feedback success">✓ Doğru! "tragen" fiilinde yalnızca <strong>du</strong> ve <strong>er, sie, es</strong> kişilerinde "a" harfi "ä" olur (du tr<strong>ä</strong>gst, er/sie/es tr<strong>ä</strong>gt).</div>`;
    } else {
      fb.innerHTML = `<div class="feedback error">✕ Tabloya tekrar bakın: Hangi iki satırda "a" harfi kırmızı "ä" harfine dönüşmüş?</div>`;
    }
  };
}

/* 4. ÜBUNGEN (1–5: Ekran görüntülerindeki 5 etkinliğin birebir etkileşimli karşılıkları) */
function renderUebungen(main) {
  const ub = SCHUELER_DATA.uebungen;
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Übungen</h2>
        <p class="card-subtitle"><strong>Macht die Übungen!</strong></p>
      </div>
    </div>

    <!-- ÜBUNG 1 (1.png: Görsel - Kelime Eşleştirme) -->
    <div class="card" style="background:var(--surface-alt);">
      <h3 style="margin-top:0;">Übung 1</h3>
      <div class="match-grid">
        <div class="match-col" id="u1-left"></div>
        <div class="match-col" id="u1-right"></div>
      </div>
      <div id="fb-u1" aria-live="polite"></div>
    </div>

    <!-- ÜBUNG 2 (2.png: tragen 4 soru) -->
    <div class="card" style="background:var(--surface-alt);">
      <h3 style="margin-top:0;">Übung 2</h3>
      <div id="u2-wrap"></div>
    </div>

    <!-- ÜBUNG 3 (3.png: Görselli 3 çoktan seçmeli soru) -->
    <div class="card" style="background:var(--surface-alt);">
      <h3 style="margin-top:0;">Übung 3</h3>
      <div id="u3-wrap"></div>
    </div>

    <!-- ÜBUNG 4 (4.png: Defne metin içi açılır kutular) -->
    <div class="card" style="background:var(--surface-alt);">
      <h3 style="margin-top:0;">Übung 4</h3>
      <div style="text-align:center; margin-bottom:12px;">${getSvgIcon("defne_portrait")}</div>
      <div style="background:#fff; padding:16px; border-radius:10px; border:1px solid var(--border); font-size:1.05rem; line-height:2.2;">
        Ich heiße Defne. Ich bin 15 Jahre alt. Ich bin groß und
        <select id="u4-1" class="inline-select" aria-label="Lücke 1">
          <option value="">...</option>
          ${ub.ub4Blanks[0].options.map((o) => `<option value="${o}">${o}</option>`).join("")}
        </select>.
        Meine Haare sind
        <select id="u4-2" class="inline-select" aria-label="Lücke 2">
          <option value="">...</option>
          ${ub.ub4Blanks[1].options.map((o) => `<option value="${o}">${o}</option>`).join("")}
        </select>
        und braun. Meine Augen sind
        <select id="u4-3" class="inline-select" aria-label="Lücke 3">
          <option value="">...</option>
          ${ub.ub4Blanks[2].options.map((o) => `<option value="${o}">${o}</option>`).join("")}
        </select>.
      </div>
      <button type="button" class="btn btn-primary" id="btn-check-u4" style="margin-top:12px;">Prüfen</button>
      <div id="fb-u4" aria-live="polite"></div>
    </div>

    <!-- ÜBUNG 5 (5.png: 8 kelimelik havuz + 4 boşluklu metin) -->
    <div class="card" style="background:var(--surface-alt);">
      <h3 style="margin-top:0;">Übung 5</h3>
      <div class="word-bank" id="u5-bank"></div>
      <div style="background:#fff; padding:16px; border-radius:10px; border:1px solid var(--border); font-size:1.06rem; line-height:2.4;">
        Ich heiße Şükrü. Ich bin
        <span class="cloze-slot active-slot" tabindex="0" role="button" data-slot="0" id="u5-slot-0">...</span>
        und schlank. Meine
        <span class="cloze-slot" tabindex="0" role="button" data-slot="1" id="u5-slot-1">...</span>
        sind kurz und schwarz. Meine
        <span class="cloze-slot" tabindex="0" role="button" data-slot="2" id="u5-slot-2">...</span>
        sind braun. Ich
        <span class="cloze-slot" tabindex="0" role="button" data-slot="3" id="u5-slot-3">...</span>
        eine Brille.
      </div>
      <button type="button" class="btn btn-primary" id="btn-check-u5" style="margin-top:12px;">Prüfen</button>
      <div id="fb-u5" aria-live="polite"></div>
    </div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('tragen')">← Das Verb «tragen»</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('schreiben')">Schreiben →</button>
    </div>
  `;
  main.appendChild(sec);

  /* --- ÜBUNG 1 MANTIĞI --- */
  let selLeft = null;
  let selRight = null;
  let matchedCount = 0;
  const fbU1 = sec.querySelector("#fb-u1");

  const tryMatchU1 = () => {
    if (!selLeft || !selRight) return;
    const lVal = selLeft.dataset.val;
    const rVal = selRight.dataset.val;
    if (lVal === rVal) {
      selLeft.classList.remove("selected");
      selRight.classList.remove("selected");
      selLeft.classList.add("matched");
      selRight.classList.add("matched");
      selLeft.disabled = true;
      selRight.disabled = true;
      matchedCount++;
      fbU1.innerHTML = `<div class="feedback success">✓ Richtig! (${matchedCount}/6)</div>`;
      if (matchedCount === 6) markCompleted("ub1");
    } else {
      const a = selLeft;
      const b = selRight;
      a.classList.remove("selected");
      b.classList.remove("selected");
      a.classList.add("wrong-flash");
      b.classList.add("wrong-flash");
      setTimeout(() => { a.classList.remove("wrong-flash"); b.classList.remove("wrong-flash"); }, 600);
      fbU1.innerHTML = `<div class="feedback error">✕ Falsch! Schau dir das Bild noch einmal genau an.</div>`;
    }
    selLeft = null;
    selRight = null;
  };

  ub.ub1Images.forEach((imgObj) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-item";
    btn.dataset.val = imgObj.id;
    btn.innerHTML = getSvgIcon(imgObj.svg);
    btn.onclick = () => {
      sec.querySelectorAll("#u1-left .match-item").forEach((x) => x.classList.remove("selected"));
      selLeft = btn;
      btn.classList.add("selected");
      tryMatchU1();
    };
    sec.querySelector("#u1-left").appendChild(btn);
  });

  ub.ub1Words.forEach((w) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-item";
    btn.dataset.val = w;
    btn.textContent = w;
    btn.onclick = () => {
      sec.querySelectorAll("#u1-right .match-item").forEach((x) => x.classList.remove("selected"));
      selRight = btn;
      btn.classList.add("selected");
      tryMatchU1();
    };
    sec.querySelector("#u1-right").appendChild(btn);
  });

  /* --- ÜBUNG 2 MANTIĞI --- */
  const u2Solved = new Set();
  const u2Wrap = sec.querySelector("#u2-wrap");
  ub.ub2Items.forEach((item) => {
    const box = document.createElement("div");
    box.style.cssText = "background:#fff; padding:12px; border-radius:9px; border:1px solid var(--border); margin-bottom:10px;";
    box.innerHTML = `
      <p style="margin:0 0 8px; font-weight:700;">${item.sentence}</p>
      <div class="controls-row" id="opts-${item.id}"></div>
      <div id="fb-${item.id}" aria-live="polite"></div>
    `;
    const ow = box.querySelector(`#opts-${item.id}`);
    const fb = box.querySelector(`#fb-${item.id}`);
    item.options.forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-secondary btn-sm";
      b.textContent = opt;
      b.onclick = () => {
        if (opt === item.answer) {
          u2Solved.add(item.id);
          ow.querySelectorAll("button").forEach((x) => (x.disabled = true));
          b.classList.add("cell-correct");
          fb.innerHTML = `<div class="feedback success">✓ Richtig!</div>`;
          if (u2Solved.size === ub.ub2Items.length) markCompleted("ub2");
        } else {
          fb.innerHTML = `<div class="feedback error">✕ Falsch! ${state.supportMode ? item.hint : ""}</div>`;
        }
      };
      ow.appendChild(b);
    });
    u2Wrap.appendChild(box);
  });

  /* --- ÜBUNG 3 MANTIĞI --- */
  const u3Solved = new Set();
  const u3Wrap = sec.querySelector("#u3-wrap");
  ub.ub3Items.forEach((item) => {
    const box = document.createElement("div");
    box.style.cssText = "background:#fff; padding:12px; border-radius:9px; border:1px solid var(--border); margin-bottom:10px;";
    box.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:8px;">
        <div class="svg-box" style="width:68px; height:68px;">${getSvgIcon(item.svg)}</div>
        <strong>${item.sentence}</strong>
      </div>
      <div class="controls-row" id="opts-${item.id}"></div>
      <div id="fb-${item.id}" aria-live="polite"></div>
    `;
    const ow = box.querySelector(`#opts-${item.id}`);
    const fb = box.querySelector(`#fb-${item.id}`);
    item.options.forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-secondary btn-sm";
      b.textContent = opt;
      b.onclick = () => {
        if (opt === item.answer) {
          u3Solved.add(item.id);
          ow.querySelectorAll("button").forEach((x) => (x.disabled = true));
          b.classList.add("cell-correct");
          fb.innerHTML = `<div class="feedback success">✓ Richtig!</div>`;
          if (u3Solved.size === ub.ub3Items.length) markCompleted("ub3");
        } else {
          fb.innerHTML = `<div class="feedback error">✕ Falsch! ${state.supportMode ? item.hint : ""}</div>`;
        }
      };
      ow.appendChild(b);
    });
    u3Wrap.appendChild(box);
  });

  /* --- ÜBUNG 4 MANTIĞI --- */
  sec.querySelector("#btn-check-u4").onclick = () => {
    let errors = 0;
    ub.ub4Blanks.forEach((b) => {
      const el = sec.querySelector(`#${b.id}`);
      el.classList.remove("cell-correct", "cell-wrong");
      if (el.value === b.answer) {
        el.classList.add("cell-correct");
      } else {
        el.classList.add("cell-wrong");
        errors++;
      }
    });
    const fb = sec.querySelector("#fb-u4");
    if (errors === 0) {
      markCompleted("ub4");
      fb.innerHTML = `<div class="feedback success">✓ Richtig! Super gemacht!</div>`;
    } else {
      fb.innerHTML = `<div class="feedback error">✕ Falsch! Schau dir das Bild von Defne genau an (Figur, Haare, Augen).</div>`;
    }
  };

  /* --- ÜBUNG 5 MANTIĞI (Kelime Havuzu + 4 Boşluk) --- */
  const slots = [null, null, null, null];
  let activeSlot = 0;
  const bankEl = sec.querySelector("#u5-bank");

  const updateSlotUI = () => {
    for (let i = 0; i < 4; i++) {
      const sEl = sec.querySelector(`#u5-slot-${i}`);
      sEl.textContent = slots[i] || "...";
      sEl.classList.toggle("active-slot", i === activeSlot);
    }
    bankEl.querySelectorAll("button").forEach((b) => {
      b.disabled = slots.includes(b.dataset.word);
    });
  };

  ub.ub5Bank.forEach((word) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bank-chip";
    btn.dataset.word = word;
    btn.textContent = word;
    btn.onclick = () => {
      slots[activeSlot] = word;
      sec.querySelector(`#u5-slot-${activeSlot}`).classList.remove("cell-correct", "cell-wrong");
      const nextEmpty = slots.findIndex((v) => v === null);
      if (nextEmpty !== -1) activeSlot = nextEmpty;
      updateSlotUI();
    };
    bankEl.appendChild(btn);
  });

  for (let i = 0; i < 4; i++) {
    const sEl = sec.querySelector(`#u5-slot-${i}`);
    const handleSlotClick = () => {
      activeSlot = i;
      if (slots[i] !== null) {
        slots[i] = null;
        sEl.classList.remove("cell-correct", "cell-wrong");
      }
      updateSlotUI();
    };
    sEl.onclick = handleSlotClick;
    sEl.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handleSlotClick(); } };
  }

  sec.querySelector("#btn-check-u5").onclick = () => {
    let errors = 0;
    for (let i = 0; i < 4; i++) {
      const sEl = sec.querySelector(`#u5-slot-${i}`);
      sEl.classList.remove("cell-correct", "cell-wrong");
      if (slots[i] === ub.ub5Answers[i]) {
        sEl.classList.add("cell-correct");
      } else {
        sEl.classList.add("cell-wrong");
        errors++;
      }
    }
    const fb = sec.querySelector("#fb-u5");
    if (errors === 0) {
      markCompleted("ub5");
      fb.innerHTML = `<div class="feedback success">✓ Richtig! Alle Lücken sind korrekt!</div>`;
    } else {
      fb.innerHTML = `<div class="feedback error">✕ Falsch! Überprüfe die rot markierten Lücken.</div>`;
    }
  };
}

/* 5. SCHREIBEN (TRANSFER + ÖĞRENCİ-ÖĞRETMEN SORU-CEVAP ALANI) */
function renderSchreiben(main) {
  const sc = SCHUELER_DATA.schreiben;
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Schreiben</h2>
        <p class="card-subtitle"><strong>${sc.instruction}</strong></p>
      </div>
    </div>

    <div class="grid-2">
      <div class="card" style="background:var(--surface-alt);">
        <div class="feedback hint" style="margin-top:0;">
          <strong>${sc.beispiel}</strong>
        </div>

        <label for="sc-author"><strong>Name / Klasse:</strong></label>
        <input type="text" id="sc-author" class="form-control" style="margin-bottom:10px;" placeholder="Name, Klasse" />

        <div class="support-only" style="background:#fff; padding:10px; border-radius:8px; border:1px solid var(--border); font-size:0.88rem; margin-bottom:10px;">
          <strong>Redemittel:</strong><br>
          • Das ist ...<br>
          • Sie / Er ist groß / klein / schlank / vollschlank.<br>
          • Ihre / Seine Haare sind lang / kurz / halblang / glatt / lockig und braun / blond / schwarz.<br>
          • Ihre / Seine Augen sind blau / grün / braun.<br>
          • Sie / Er trägt ein Kopftuch / eine Brille.
        </div>

        <label for="sc-text"><strong>Text:</strong></label>
        <textarea id="sc-text" rows="6" class="form-control" placeholder="Das ist ..."></textarea>

        <div style="margin-top:12px;">
          <label for="sc-media"><strong>Audio / Video / Bild:</strong></label>
          <input type="file" id="sc-media" class="form-control" accept="audio/*,video/*,image/*" />
          <div id="sc-media-preview" style="margin-top:8px;"></div>
        </div>

        <div class="controls-row" style="margin-top:14px;">
          <button type="button" class="btn btn-primary" id="btn-sc-check">Öz Denetim Yap</button>
          <button type="button" class="btn btn-secondary" id="btn-sc-copy">Metni Kopyala</button>
          <button type="button" class="btn btn-accent" id="btn-sc-download">Çalışmayı İndir</button>
        </div>
        <div id="sc-fb" aria-live="polite"></div>
      </div>

      <div class="card" style="background:var(--surface-alt);">
        <h3 style="margin-top:0;">Öğrenci – Öğretmen Soru-Cevap Alanı</h3>
        <p class="card-subtitle">Konuyla ilgili sorunuzu yazıp öğretmeninize iletmek üzere kopyalayabilir veya panoya ekleyebilirsiniz.</p>
        <textarea id="qa-input" rows="3" class="form-control" placeholder="Öğretmeninize sormak istediğiniz soruyu yazın..."></textarea>
        <div class="controls-row" style="margin-top:8px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-qa-add">Soruyu Panoya Ekle</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-qa-copy">Soruyu Kopyala</button>
        </div>
        <div id="qa-board" style="margin-top:12px;"></div>
      </div>
    </div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('uebungen')">← Übungen (1–5)</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('zusammenfassung')">Zusammenfassung →</button>
    </div>
  `;
  main.appendChild(sec);

  // Yerel medya önizleme
  sec.querySelector("#sc-media").onchange = (e) => {
    const file = e.target.files[0];
    const prev = sec.querySelector("#sc-media-preview");
    prev.innerHTML = "";
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (file.type.startsWith("audio/")) prev.innerHTML = `<audio controls src="${url}" style="width:100%;"></audio>`;
    else if (file.type.startsWith("video/")) prev.innerHTML = `<video controls src="${url}" style="width:100%; max-height:220px; border-radius:8px;"></video>`;
    else if (file.type.startsWith("image/")) prev.innerHTML = `<img src="${url}" alt="Vorschau" style="max-width:100%; max-height:200px; border-radius:8px;" />`;
  };

  // Öz Denetim Yap
  sec.querySelector("#btn-sc-check").onclick = () => {
    const txt = sec.querySelector("#sc-text").value.trim();
    const fb = sec.querySelector("#sc-fb");
    const sentences = txt.split(/[.!?]+/).filter((s) => s.trim().length > 2);
    if (sentences.length >= 4 && /(haare|augen|figur|ist|trägt)/i.test(txt)) {
      markCompleted("schreiben");
      fb.innerHTML = `<div class="feedback success">✓ Super! Dein Text ist bereit.</div>`;
    } else {
      fb.innerHTML = `<div class="feedback error">✕ Schreib mindestens 4 Sätze (Figur, Haare, Augen).</div>`;
    }
  };

  const getExportText = () => {
    const author = sec.querySelector("#sc-author").value.trim() || "Schüler/in";
    const body = sec.querySelector("#sc-text").value.trim();
    return `Mit Deutsch A1.1 (S. 37) — Personen beschreiben\n${author}\n----------------------------------------\n${body}`;
  };

  sec.querySelector("#btn-sc-copy").onclick = () => {
    const fb = sec.querySelector("#sc-fb");
    navigator.clipboard.writeText(getExportText()).then(() => {
      fb.innerHTML = `<div class="feedback success">✓ Kopyalandı!</div>`;
    }).catch(() => {});
  };

  sec.querySelector("#btn-sc-download").onclick = () => {
    const blob = new Blob([getExportText()], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Personen_beschreiben_S37.txt";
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
      author: sec.querySelector("#sc-author").value.trim() || "Öğrenci Sorusu",
      question: q,
      teacherReply: "Öğretmen Yanıtı Bekleniyor — Soruyu kopyalayıp öğretmeninize iletebilirsiniz."
    });
    sec.querySelector("#qa-input").value = "";
    renderQA();
  };

  sec.querySelector("#btn-qa-copy").onclick = () => {
    const q = sec.querySelector("#qa-input").value.trim();
    if (q) navigator.clipboard.writeText(q);
  };
}

/* 6. ZUSAMMENFASSUNG */
function renderZusammenfassung(main) {
  const z = SCHUELER_DATA.zusammenfassung;
  const sec = document.createElement("section");
  sec.className = "card";
  sec.innerHTML = `
    <div class="card-header">
      <div>
        <h2 class="card-title">Zusammenfassung</h2>
      </div>
    </div>

    <div style="max-width:460px; margin:0 auto 18px;">${getHeroIllustration()}</div>

    <div class="grid-2">
      <div class="card" style="background:var(--surface-alt); margin-bottom:0;">
        <h3 style="margin-top:0; color:var(--primary);">Neue Wörter über:</h3>
        <ul style="padding-left:18px; margin-bottom:0; font-size:1.05rem; font-weight:600;">
          <li><span class="art-die-pl">die</span> Haare</li>
          <li><span class="art-die-pl">die</span> Augen</li>
          <li><span class="art-das">das</span> Kopftuch</li>
          <li><span class="art-die-sg">die</span> Figur</li>
        </ul>
      </div>

      <div class="card" style="background:var(--surface-alt); margin-bottom:0;">
        <h3 style="margin-top:0; color:var(--primary);">Das Verb «tragen»</h3>
        <ul style="padding-left:18px; margin-bottom:0; font-size:1.05rem; font-weight:600;">
          <li>ich trage</li>
          <li>du tr<span class="sig-umlaut">ä</span>gst</li>
          <li>er / sie / es tr<span class="sig-umlaut">ä</span>gt</li>
        </ul>
      </div>
    </div>

    <div class="card" style="margin-top:18px; background:#fffdf7; border-color:#f59e0b;">
      <h3 style="margin-top:0;">Kendi Kendini Değerlendirme</h3>
      <div id="check-list-wrap"></div>
    </div>

    <div class="feedback success">
      <strong>Super gearbeitet! Tschüss, bis bald!</strong> — Tüm aşamaları tamamladınız. Üst menüden istediğiniz aşamaya geri dönüp tekrar yapabilirsiniz.
    </div>

    <div class="step-nav-footer">
      <button type="button" class="btn btn-secondary" onclick="switchTab('schreiben')">← Schreiben</button>
      <button type="button" class="btn btn-primary" onclick="switchTab('beginn')">Beginn</button>
    </div>
  `;
  main.appendChild(sec);

  const wrap = sec.querySelector("#check-list-wrap");
  z.checklist.forEach((text, idx) => {
    const id = `chk-${idx}`;
    const label = document.createElement("label");
    label.style.cssText = "display:flex; align-items:center; gap:8px; margin-bottom:8px; cursor:pointer;";
    label.innerHTML = `<input type="checkbox" ${state.checklistDone.has(id) ? "checked" : ""} /> <span>${text}</span>`;
    label.querySelector("input").onchange = (e) => {
      if (e.target.checked) {
        state.checklistDone.add(id);
        markCompleted("summary");
      } else {
        state.checklistDone.delete(id);
      }
    };
    wrap.appendChild(label);
  });
}

/* --- MOD ANAHTARI & BAŞLATMA --- */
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