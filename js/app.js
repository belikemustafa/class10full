/* ==========================================================================
   Ganit Mitra — Main Application Controller & SPA Views
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'ganit_mitra_progress_v1';

  const state = {
    activeView: 'home', // 'home' | 'basics' | 'multdiv' | 'tables' | 'chapters' | 'calculator'
    activeChapterId: 1,
    chapterFilter: 'all',
    stars: 0,
    completedChapters: [],
    laughingCatLoaded: false
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.stars === 'number') state.stars = parsed.stars;
      if (Array.isArray(parsed.completedChapters)) state.completedChapters = parsed.completedChapters;
    } catch (_e) {
      // Ignore storage errors
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        stars: state.stars,
        completedChapters: state.completedChapters
      }));
    } catch (_e) {
      // Ignore storage errors
    }
    const badge = document.getElementById('star-count');
    if (badge) badge.textContent = String(state.stars);
  }

  function showToast(msg) {
    const existing = document.getElementById('ganit-toast');
    if (existing) existing.remove();
    const div = document.createElement('div');
    div.id = 'ganit-toast';
    div.className = 'toast-msg';
    div.setAttribute('role', 'status');
    div.textContent = msg;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3500);
  }

  function openCelebration(titleText, bodyText) {
    const dlg = document.getElementById('celebration-dialog');
    if (!dlg) return;
    const img = dlg.querySelector('#celebration-cat-img');
    if (img && !img.getAttribute('src')) {
      img.setAttribute('src', img.dataset.src);
    }
    const t = dlg.querySelector('#celebration-title');
    const b = dlg.querySelector('#celebration-msg');
    if (t) t.textContent = titleText || 'Shabash! Great Job!';
    if (b) b.textContent = bodyText || 'You solved it! Keep collecting stars!';
    window.GanitVoice?.setMood('Laughing');
    if (typeof dlg.showModal === 'function') {
      dlg.showModal();
    }
  }

  function addStars(count, reason) {
    state.stars += count;
    saveProgress();
    openCelebration('Star Reward Earned!', `${reason} (+${count} Stars)`);
  }

  function switchView(viewName, updateHash = true) {
    const valid = ['home', 'basics', 'multdiv', 'tables', 'chapters', 'calculator'];
    if (!valid.includes(viewName)) viewName = 'home';
    state.activeView = viewName;

    document.querySelectorAll('.nav-tab[data-view]').forEach(tab => {
      const selected = tab.dataset.view === viewName;
      tab.setAttribute('aria-selected', String(selected));
      tab.toggleAttribute('focusgroupstart', selected);
      if (selected) {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });

    document.querySelectorAll('.view-panel').forEach(panel => {
      panel.hidden = panel.id !== `panel-${viewName}`;
    });

    if (updateHash) {
      history.replaceState(null, '', `#${viewName}`);
    }

    const titles = {
      home: 'Home | Ganit Mitra Class 10 Maths Fun',
      basics: 'Basic Maths | Ganit Mitra',
      multdiv: 'Multiply & Divide Lab | Ganit Mitra',
      tables: 'Tables 2 to 12 | Ganit Mitra',
      chapters: 'Class 10 Chapters | Ganit Mitra',
      calculator: 'Smart Calculator | Ganit Mitra'
    };
    document.title = titles[viewName] || titles.home;
  }

  /* Render All 8 Basic Maths Cards + Micro-demos */
  function renderBasics() {
    const host = document.getElementById('basics-grid');
    if (!host || !window.BASICS_DATA) return;

    host.innerHTML = window.BASICS_DATA.map((item, idx) => `
      <article class="clay-card interactive ${item.tint}">
        <div class="basic-card-head">
          <div>
            <span class="pill-tag pill-blue">${item.badge}</span>
            <h3 style="margin-top:8px;">${item.title}</h3>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-speak-basic="${idx}">
            हिंदी में सुनो
          </button>
        </div>
        <p>${item.en}</p>
        <div class="hindi-box" lang="hi"><strong>हिंदी में:</strong> ${item.hi}</div>
        <div class="example-box"><strong>Example:</strong> ${item.example}</div>
        <div class="micro-demo" id="basic-demo-${item.id}"></div>
        <div style="margin-top:12px;">
          <p style="font-weight:800;margin-bottom:6px;">Quick Check: ${item.quiz.question}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;" data-basic-quiz="${idx}">
            ${item.quiz.options.map((opt, oIdx) => `
              <button type="button" class="btn btn-soft btn-sm" data-b-opt="${oIdx}">${opt}</button>
            `).join('')}
          </div>
          <div class="basic-quiz-fb" id="basic-fb-${idx}" style="margin-top:6px;font-weight:800;" aria-live="polite"></div>
        </div>
      </article>
    `).join('');

    host.querySelectorAll('[data-speak-basic]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = window.BASICS_DATA[Number(btn.dataset.speakBasic)];
        window.GanitVoice?.speak(`${item.title}। ${item.hi}`, `${item.title}. ${item.en}`, { mood: 'Singing' });
      });
    });

    host.querySelectorAll('[data-basic-quiz]').forEach(group => {
      const idx = Number(group.dataset.basicQuiz);
      const item = window.BASICS_DATA[idx];
      const fb = host.querySelector(`#basic-fb-${idx}`);
      group.querySelectorAll('[data-b-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = Number(btn.dataset.bOpt);
          if (chosen === item.quiz.answer) {
            btn.className = 'btn btn-success btn-sm';
            fb.textContent = `Correct! ${item.quiz.explain}`;
            state.stars += 1;
            saveProgress();
            window.GanitVoice?.speak(`बहुत बढ़िया! सही उत्तर!`, `Correct! ${item.quiz.explain}`, { mood: 'Laughing' });
          } else {
            btn.className = 'btn btn-accent btn-sm';
            fb.textContent = `Try again! Hint: ${item.quiz.explain}`;
            window.GanitVoice?.setMood('Shocked');
          }
        });
      });
    });

    renderBasicMicroDemos();
  }

  function renderBasicMicroDemos() {
    // 1. Number classify
    const d1 = document.getElementById('basic-demo-number-family');
    if (d1) {
      d1.innerHTML = `
        <label for="demo-num-inp" style="font-weight:800;font-size:0.86rem;">Test any number:</label>
        <div style="display:flex;gap:8px;align-items:center;margin-top:6px;">
          <input id="demo-num-inp" class="clay-input" type="number" value="7" style="width:90px;">
          <span id="demo-num-res" style="font-weight:800;font-size:0.9rem;"></span>
        </div>
      `;
      const upd = () => {
        const v = Number(d1.querySelector('#demo-num-inp').value);
        const tags = ['Integer'];
        if (v >= 0) tags.push('Whole');
        if (v >= 1) tags.push('Natural');
        if (v > 1 && Number.isInteger(v)) {
          let prime = true;
          for (let k = 2; k * k <= v; k++) if (v % k === 0) prime = false;
          tags.push(prime ? 'Prime' : 'Composite');
        }
        d1.querySelector('#demo-num-res').textContent = tags.join(' • ');
      };
      d1.querySelector('#demo-num-inp').addEventListener('input', upd);
      upd();
    }

    // 2. BODMAS stepper
    const d2 = document.getElementById('basic-demo-bodmas');
    if (d2) {
      d2.innerHTML = `
        <div style="font-weight:800;font-size:0.88rem;">Live Stepper: 2 + (6 ÷ 2) × 3</div>
        <button type="button" id="bodmas-step-btn" class="btn btn-primary btn-sm" style="margin-top:6px;">Reveal Next Step</button>
        <div id="bodmas-step-txt" style="margin-top:6px;font-weight:700;">Step 0: 2 + (6 ÷ 2) × 3</div>
      `;
      let step = 0;
      const steps = [
        'Step 0: 2 + (6 ÷ 2) × 3',
        'Step 1 (Brackets): 2 + 3 × 3',
        'Step 2 (Multiply): 2 + 9',
        'Step 3 (Add): 11!'
      ];
      d2.querySelector('#bodmas-step-btn').addEventListener('click', () => {
        step = (step + 1) % steps.length;
        d2.querySelector('#bodmas-step-txt').textContent = steps[step];
      });
    }

    // 3. Fraction slider
    const d3 = document.getElementById('basic-demo-fractions-decimals');
    if (d3) {
      d3.innerHTML = `
        <label for="frac-num" style="font-weight:800;font-size:0.88rem;">Slices out of 8: <span id="frac-lbl">3/8 = 0.375</span></label>
        <input id="frac-num" class="clay-range" type="range" min="1" max="8" value="3" style="width:100%;">
      `;
      d3.querySelector('#frac-num').addEventListener('input', (e) => {
        const v = Number(e.target.value);
        d3.querySelector('#frac-lbl').textContent = `${v}/8 = ${(v / 8).toFixed(3)} (${((v / 8) * 100).toFixed(1)}%)`;
      });
    }

    // 4. Percent slider
    const d4 = document.getElementById('basic-demo-ratios-percent');
    if (d4) {
      d4.innerHTML = `
        <label for="pct-rng" style="font-weight:800;font-size:0.88rem;">Marks out of 50: <span id="pct-lbl">40/50 = 80%</span></label>
        <input id="pct-rng" class="clay-range" type="range" min="0" max="50" value="40" style="width:100%;">
      `;
      d4.querySelector('#pct-rng').addEventListener('input', (e) => {
        const v = Number(e.target.value);
        d4.querySelector('#pct-lbl').textContent = `${v}/50 = ${Math.round((v / 50) * 100)}%`;
      });
    }

    // 5. Square tiles
    const d5 = document.getElementById('basic-demo-squares-roots');
    if (d5) {
      d5.innerHTML = `
        <label for="sq-rng" style="font-weight:800;font-size:0.88rem;">Side n: <span id="sq-lbl">4² = 16 | √16 = 4</span></label>
        <input id="sq-rng" class="clay-range" type="range" min="1" max="12" value="4" style="width:100%;">
      `;
      d5.querySelector('#sq-rng').addEventListener('input', (e) => {
        const v = Number(e.target.value);
        d5.querySelector('#sq-lbl').textContent = `${v}² = ${v * v} | √${v * v} = ${v}`;
      });
    }

    // 6. Balance scale
    const d6 = document.getElementById('basic-demo-algebra-starter');
    if (d6) {
      d6.innerHTML = `
        <div style="font-weight:800;font-size:0.88rem;">Solve: x + 5 = 12</div>
        <button type="button" id="bal-btn" class="btn btn-primary btn-sm" style="margin-top:6px;">Subtract 5 from both sides</button>
        <div id="bal-txt" style="margin-top:6px;font-weight:700;">x + 5 = 12</div>
      `;
      d6.querySelector('#bal-btn').addEventListener('click', () => {
        d6.querySelector('#bal-txt').textContent = 'x + 5 − 5 = 12 − 5  →  x = 7!';
      });
    }

    // 7. Angle slider
    const d7 = document.getElementById('basic-demo-basic-geometry');
    if (d7) {
      d7.innerHTML = `
        <label for="geo-ang" style="font-weight:800;font-size:0.88rem;">Angle 1 (Angle 2 = 60°): <span id="geo-lbl">50° + 60° + 70° = 180°</span></label>
        <input id="geo-ang" class="clay-range" type="range" min="10" max="110" value="50" style="width:100%;">
      `;
      d7.querySelector('#geo-ang').addEventListener('input', (e) => {
        const a1 = Number(e.target.value);
        const a3 = 180 - a1 - 60;
        d7.querySelector('#geo-lbl').textContent = `${a1}° + 60° + ${a3}° = 180°`;
      });
    }

    // 8. Number line jumper
    const d8 = document.getElementById('basic-demo-integers-line');
    if (d8) {
      d8.innerHTML = `
        <label for="int-rng" style="font-weight:800;font-size:0.88rem;">Elevator Floor: <span id="int-lbl">0 (Ground)</span></label>
        <input id="int-rng" class="clay-range" type="range" min="-5" max="5" value="0" style="width:100%;">
      `;
      d8.querySelector('#int-rng').addEventListener('input', (e) => {
        const v = Number(e.target.value);
        d8.querySelector('#int-lbl').textContent = v === 0 ? '0 (Ground)' : v > 0 ? `+${v} (Above)` : `${v} (Below)`;
      });
    }
  }

  /* Render Class 10 Chapters Hub & Detail */
  function renderChapters() {
    const grid = document.getElementById('chapters-cards-grid');
    const detail = document.getElementById('chapter-detail-view');
    if (!grid || !detail || !window.CHAPTERS_DATA) return;

    const filtered = window.CHAPTERS_DATA.filter(ch => {
      if (state.chapterFilter === 'part1') return ch.part === 'Part I';
      if (state.chapterFilter === 'part2') return ch.part === 'Part II';
      return true;
    });

    grid.innerHTML = filtered.map(ch => {
      const done = state.completedChapters.includes(ch.id);
      const active = ch.id === state.activeChapterId;
      return `
        <button type="button" class="clay-card interactive chapter-card ${ch.color}" data-open-ch="${ch.id}" style="${active ? 'border-color:var(--color-primary);' : ''}">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
              <span class="pill-tag ${ch.part === 'Part I' ? 'pill-blue' : 'pill-amber'}">${ch.part} • Ch ${ch.id}</span>
              ${done ? '<span class="pill-tag pill-green">Completed</span>' : ''}
            </div>
            <h3 style="margin-bottom:4px;">${ch.title}</h3>
            <div lang="hi" style="font-weight:800;color:var(--color-primary);font-size:0.92rem;margin-bottom:6px;">${ch.hindiTitle}</div>
            <p style="font-size:0.88rem;color:var(--color-muted-fg);margin:0;">${ch.tagline}</p>
          </div>
          <span style="font-weight:800;color:var(--color-accent);font-size:0.88rem;">Open Interactive Lesson →</span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeChapterId = Number(btn.dataset.openCh);
        renderChapters();
        detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    const ch = window.CHAPTERS_DATA.find(c => c.id === state.activeChapterId) || window.CHAPTERS_DATA[0];
    renderChapterDetail(ch, detail);
  }

  function renderChapterDetail(ch, detail) {
    detail.innerHTML = `
      <div class="clay-card ${ch.color}" style="margin-top:20px;">
        <div class="section-head">
          <div>
            <span class="pill-tag pill-blue">${ch.part} • Chapter ${ch.id}</span>
            <h2 style="margin-top:8px;">${ch.title} <span lang="hi" style="color:var(--color-primary);">(${ch.hindiTitle})</span></h2>
          </div>
          <button type="button" id="ch-speak-btn" class="btn btn-secondary">
            हिंदी में पाठ समझाओ (Listen in Hindi)
          </button>
        </div>

        <div class="chapter-detail-layout">
          <div style="display:grid;gap:14px;">
            <div>
              <h3 style="margin-bottom:6px;">Easy Concept Explanation</h3>
              <p>${ch.summaryEn}</p>
              <div class="hindi-box" lang="hi"><strong>हिंदी में समझें:</strong> ${ch.summaryHi}</div>
            </div>

            <div class="visualizer-box">
              <h3 style="margin-bottom:10px;">Interactive Textbook Visualizer</h3>
              <div id="chapter-visualizer-host"></div>
            </div>

            <div>
              <h3 style="margin-bottom:8px;">Worked Textbook Examples</h3>
              ${ch.examples.map(ex => `
                <details class="clay-card" style="padding:12px;margin-bottom:8px;">
                  <summary style="font-weight:800;cursor:pointer;">${ex.title}</summary>
                  <ol style="margin:8px 0 0;padding-left:20px;display:grid;gap:4px;">
                    ${ex.steps.map(s => `<li>${s}</li>`).join('')}
                  </ol>
                </details>
              `).join('')}
            </div>
          </div>

          <div style="display:grid;gap:14px;">
            <div class="clay-card">
              <h3 style="margin-bottom:10px;">Key Formulas &amp; Rules</h3>
              <ul class="formula-list">
                ${ch.formulas.map(f => `<li class="formula-item">${f}</li>`).join('')}
              </ul>
            </div>

            <div class="clay-card tint-pink">
              <h3 style="margin-bottom:10px;">Chapter ${ch.id} Quick Quiz (3 Questions)</h3>
              <div id="ch-quiz-host"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    detail.querySelector('#ch-speak-btn')?.addEventListener('click', () => {
      window.GanitVoice?.speak(
        `अध्याय ${ch.id}, ${ch.hindiTitle}। ${ch.summaryHi}`,
        `Chapter ${ch.id}, ${ch.title}. ${ch.summaryEn}`,
        { mood: 'Singing' }
      );
    });

    window.ChapterVisuals?.render(ch.vizType, detail.querySelector('#chapter-visualizer-host'));
    renderChapterQuiz(ch, detail.querySelector('#ch-quiz-host'));
  }

  function renderChapterQuiz(ch, host) {
    if (!host) return;
    let answeredCount = 0;
    let score = 0;

    host.innerHTML = ch.quiz.map((item, qIdx) => `
      <div style="margin-bottom:14px;padding-bottom:10px;border-bottom:2px solid var(--color-border);" data-chq="${qIdx}">
        <p style="font-weight:800;margin-bottom:8px;">Q${qIdx + 1}. ${item.q}</p>
        ${item.options.map((opt, oIdx) => `
          <button type="button" class="quiz-option" data-qidx="${qIdx}" data-oidx="${oIdx}">${opt}</button>
        `).join('')}
        <div class="chq-fb" id="chq-fb-${qIdx}" style="font-weight:800;font-size:0.9rem;" aria-live="polite"></div>
      </div>
    `).join('');

    host.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.qidx);
        const oIdx = Number(btn.dataset.oidx);
        const item = ch.quiz[qIdx];
        const block = host.querySelector(`[data-chq="${qIdx}"]`);
        const fb = host.querySelector(`#chq-fb-${qIdx}`);

        block.querySelectorAll('.quiz-option').forEach(b => (b.disabled = true));
        answeredCount += 1;

        if (oIdx === item.a) {
          btn.classList.add('correct');
          score += 1;
          fb.textContent = `Correct! ${item.why}`;
          window.GanitVoice?.setMood('Laughing');
        } else {
          btn.classList.add('wrong');
          block.querySelectorAll('.quiz-option')[item.a]?.classList.add('correct');
          fb.textContent = `Answer: ${item.options[item.a]}. ${item.why}`;
          window.GanitVoice?.setMood('Shocked');
        }

        if (answeredCount === ch.quiz.length) {
          if (!state.completedChapters.includes(ch.id)) {
            state.completedChapters.push(ch.id);
          }
          addStars(score + 1, `Chapter ${ch.id} (${ch.title}): ${score}/${ch.quiz.length} correct!`);
          renderChapters();
        }
      });
    });
  }

  function initNavigation() {
    document.querySelectorAll('[data-view]').forEach(el => {
      el.addEventListener('click', () => {
        const view = el.dataset.view;
        switchView(view);
      });
    });

    document.querySelectorAll('[data-jump-ch]').forEach(el => {
      el.addEventListener('click', () => {
        state.activeChapterId = Number(el.dataset.jumpCh);
        switchView('chapters');
        renderChapters();
      });
    });

    document.getElementById('science-soon-btn')?.addEventListener('click', () => {
      showToast('Science Part 1 & Part 2 PDFs detected! Tell me when you want the Science site!');
      window.GanitVoice?.speak(
        'विज्ञान की दोनों किताबें तैयार हैं! जब आप कहेंगे, हम विज्ञान की वेबसाइट भी बना देंगे!',
        'Both Class 10 Science textbooks are ready! Say the word and we will build the Science website too!'
      );
    });

    document.querySelectorAll('[data-ch-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.chapterFilter = btn.dataset.chFilter;
        document.querySelectorAll('[data-ch-filter]').forEach(b => {
          b.className = b === btn ? 'btn btn-primary btn-sm' : 'btn btn-soft btn-sm';
        });
        renderChapters();
      });
    });

    // Dialog close buttons & Buddy Showcase
    document.getElementById('celebration-close')?.addEventListener('click', () => {
      document.getElementById('celebration-dialog')?.close();
      window.GanitVoice?.setMood('Hopeful');
    });

    document.getElementById('open-buddies-btn')?.addEventListener('click', () => {
      const dlg = document.getElementById('buddies-dialog');
      const catImg = dlg?.querySelector('#showcase-laugh-cat');
      if (catImg && !catImg.getAttribute('src')) {
        catImg.setAttribute('src', catImg.dataset.src);
      }
      dlg?.showModal();
    });

    document.getElementById('buddies-close')?.addEventListener('click', () => {
      document.getElementById('buddies-dialog')?.close();
    });

    document.getElementById('hero-speak-welcome')?.addEventListener('click', () => {
      window.GanitVoice?.speak(
        'नमस्ते दोस्तों! गणित मित्र में आपका स्वागत है! यहाँ हम एनीमेशन, दो से बारह तक पहाड़े, गुणा-भाग लैब और कक्षा दसवीं के सभी चौदह अध्याय खेल-खेल में सीखेंगे!',
        'Welcome to Ganit Mitra! Here we learn basic maths, tables 2 to 12, multiplication and division, and all 14 Class 10 chapters with fun animations!'
      );
    });

    // Hash routing
    const initialHash = (window.location.hash || '').replace('#', '');
    if (initialHash) {
      switchView(initialHash, false);
    } else {
      switchView('home', false);
    }
  }

  function boot() {
    loadProgress();
    saveProgress();
    window.GanitVoice?.init();
    renderBasics();
    window.MultDivLab?.init();
    window.TablesTrainer?.init();
    window.SmartCalculator?.init();
    renderChapters();
    initNavigation();
  }

  window.GanitApp = {
    addStars,
    openCelebration,
    switchView
  };

  document.addEventListener('DOMContentLoaded', boot);
})();
