/* ==========================================================================
   Multiplication Tables 2 to 12 — Interactive Chanting & Quiz Trainer
   ========================================================================== */
(function () {
  const HI_NUM = {
    1: 'एक', 2: 'दो', 3: 'तीन', 4: 'चार', 5: 'पाँच', 6: 'छह',
    7: 'सात', 8: 'आठ', 9: 'नौ', 10: 'दस', 11: 'ग्यारह', 12: 'बारह',
    14: 'चौदह', 15: 'पंद्रह', 16: 'सोलह', 18: 'अठारह', 20: 'बीस',
    21: 'इक्कीस', 22: 'बाईस', 24: 'चौबीस', 25: 'पच्चीस', 27: 'सत्ताईस',
    28: 'अट्ठाईस', 30: 'तीस', 32: 'बत्तीस', 33: 'तैंतीस', 35: 'पैंतीस',
    36: 'छत्तीस', 40: 'चालीस', 42: 'बयालीस', 44: 'चवालीस', 45: 'पैंतालीस',
    48: 'अड़तालीस', 49: 'उनचास', 50: 'पचास', 54: 'चौवन', 55: 'पचपन',
    56: 'छप्पन', 60: 'साठ', 63: 'तिरसठ', 64: 'चौंसठ', 66: 'छियासठ',
    70: 'सत्तर', 72: 'बहत्तर', 77: 'सतहत्तर', 80: 'अस्सी', 81: 'इक्यासी',
    84: 'चौरासी', 88: 'अट्ठासी', 90: 'नब्बे', 96: 'छियानवे', 99: 'निन्यानवे',
    100: 'सौ', 108: 'एक सौ आठ', 110: 'एक सौ दस', 120: 'एक सौ बीस',
    121: 'एक सौ इक्कीस', 132: 'एक सौ बत्तीस', 144: 'एक सौ चवालीस'
  };

  const HI_MULT = {
    1: 'एकम', 2: 'दूनी', 3: 'तिया', 4: 'चौक', 5: 'पंजे', 6: 'छक्के',
    7: 'सत्ते', 8: 'अट्ठे', 9: 'नवा', 10: 'दहाई', 11: 'ग्यारह जा', 12: 'बारह जा'
  };

  const state = {
    currentTable: 2,
    maxMult: 10, // 10 or 12
    showFullGrid: false,
    chantTimer: null,
    quizScope: 'current', // 'current' | 'mix'
    quizActive: false,
    quizQuestions: [],
    quizIndex: 0,
    quizScore: 0,
    quizStreak: 0
  };

  function toHindiFact(n, i) {
    const prod = n * i;
    const base = HI_NUM[n] || String(n);
    const mult = HI_MULT[i] || `${i} जा`;
    const ans = HI_NUM[prod] || String(prod);
    return `${base} ${mult} ${ans}`;
  }

  function stopChant() {
    if (state.chantTimer) {
      clearInterval(state.chantTimer);
      state.chantTimer = null;
    }
    document.querySelectorAll('.table-row-card.chant-active').forEach(el => el.classList.remove('chant-active'));
    window.GanitVoice?.stop();
  }

  function startChant() {
    stopChant();
    const n = state.currentTable;
    const rows = Array.from(document.querySelectorAll('.table-row-card'));
    const fullHi = Array.from({ length: state.maxMult }, (_, idx) => toHindiFact(n, idx + 1)).join('। ');
    const fullEn = Array.from({ length: state.maxMult }, (_, idx) => `${n} times ${idx + 1} is ${n * (idx + 1)}`).join('. ');

    window.GanitVoice?.speak(fullHi, fullEn, { mood: 'Singing' });

    let rIdx = 0;
    if (rows[0]) rows[0].classList.add('chant-active');
    state.chantTimer = setInterval(() => {
      rows.forEach(r => r.classList.remove('chant-active'));
      rIdx += 1;
      if (rIdx < rows.length) {
        rows[rIdx].classList.add('chant-active');
      } else {
        clearInterval(state.chantTimer);
        state.chantTimer = null;
      }
    }, 1500);
  }

  function render() {
    const host = document.getElementById('tables-stage');
    if (!host) return;

    const n = state.currentTable;
    const numButtons = Array.from({ length: 11 }, (_, idx) => {
      const val = idx + 2;
      return `<button type="button" class="table-num-btn ${val === n && !state.showFullGrid ? 'active' : ''}" data-table-num="${val}">${val}</button>`;
    }).join('');

    const rowsHtml = Array.from({ length: state.maxMult }, (_, idx) => {
      const i = idx + 1;
      const prod = n * i;
      const dotCount = Math.min(prod, 24);
      return `
        <button type="button" class="table-row-card" data-row-i="${i}">
          <div>
            <div style="font-family:var(--font-heading);font-size:1.18rem;font-weight:700;">
              ${n} × ${i} = <span style="color:var(--color-primary)">${prod}</span>
            </div>
            <div lang="hi" style="font-size:0.84rem;color:var(--color-muted-fg);font-weight:700;">
              ${toHindiFact(n, i)}
            </div>
          </div>
          <div style="display:flex;gap:3px;flex-wrap:wrap;max-width:110px;justify-content:flex-end;" aria-hidden="true">
            ${Array.from({ length: Math.min(n, 6) }, () => '<span class="dot-token amber" style="width:10px;height:10px;"></span>').join('')}
            <span style="font-size:0.75rem;font-weight:800;color:var(--color-muted-fg);">×${i}</span>
          </div>
        </button>
      `;
    }).join('');

    const fullGridHtml = state.showFullGrid ? renderFullMatrix() : '';

    host.innerHTML = `
      <div class="table-num-bar" role="group" aria-label="Choose multiplication table 2 to 12">
        ${numButtons}
        <button type="button" id="toggle-full-grid" class="btn btn-sm ${state.showFullGrid ? 'btn-accent' : 'btn-soft'}">
          ${state.showFullGrid ? 'Back to Single Table' : 'Full 2–12 Grid'}
        </button>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:14px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <button type="button" id="chant-table-btn" class="btn btn-secondary btn-sm">
            हिंदी में पहाड़ा सुनाओ (Chant Table of ${n})
          </button>
          <button type="button" id="stop-chant-btn" class="btn btn-soft btn-sm">Stop Voice</button>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" id="limit-10-btn" class="btn btn-sm ${state.maxMult === 10 ? 'btn-primary' : 'btn-soft'}">Up to ×10</button>
          <button type="button" id="limit-12-btn" class="btn btn-sm ${state.maxMult === 12 ? 'btn-primary' : 'btn-soft'}">Up to ×12</button>
        </div>
      </div>

      ${state.showFullGrid ? fullGridHtml : `<div class="table-rows-list">${rowsHtml}</div>`}

      <div class="clay-card tint-amber" style="margin-top:20px;">
        <div class="section-head" style="margin-bottom:10px;">
          <h3 style="margin:0;">Tables Speed Quiz (2 to 12 Practice)</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="quiz-current-btn" class="btn btn-primary btn-sm">Quiz Table of ${n}</button>
            <button type="button" id="quiz-mix-btn" class="btn btn-accent btn-sm">Mix 2 to 12 Quiz</button>
          </div>
        </div>
        <div id="tables-quiz-area">
          <p style="margin:0;color:var(--color-muted-fg);font-weight:700;">
            Click any quiz button to test 10 multiplication questions and earn Star Points!
          </p>
        </div>
      </div>
    `;

    host.querySelectorAll('[data-table-num]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopChant();
        state.showFullGrid = false;
        state.currentTable = Number(btn.dataset.tableNum);
        render();
      });
    });

    host.querySelector('#toggle-full-grid')?.addEventListener('click', () => {
      stopChant();
      state.showFullGrid = !state.showFullGrid;
      render();
    });

    host.querySelector('#limit-10-btn')?.addEventListener('click', () => {
      stopChant();
      state.maxMult = 10;
      render();
    });

    host.querySelector('#limit-12-btn')?.addEventListener('click', () => {
      stopChant();
      state.maxMult = 12;
      render();
    });

    host.querySelector('#chant-table-btn')?.addEventListener('click', startChant);
    host.querySelector('#stop-chant-btn')?.addEventListener('click', stopChant);

    host.querySelectorAll('[data-row-i]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.rowI);
        window.GanitVoice?.speak(toHindiFact(n, i), `${n} times ${i} equals ${n * i}`, { mood: 'Singing' });
      });
    });

    host.querySelector('#quiz-current-btn')?.addEventListener('click', () => startQuiz('current'));
    host.querySelector('#quiz-mix-btn')?.addEventListener('click', () => startQuiz('mix'));

    if (state.quizActive) {
      renderQuizQuestion();
    }
  }

  function renderFullMatrix() {
    const cols = Array.from({ length: 11 }, (_, i) => i + 2);
    const rows = Array.from({ length: state.maxMult }, (_, i) => i + 1);
    return `
      <div class="full-tables-wrap clay-card" style="padding:12px;">
        <table class="full-tables-grid">
          <caption>Complete Multiplication Tables from 2 to 12</caption>
          <thead>
            <tr>
              <th scope="col">×</th>
              ${cols.map(c => `<th scope="col">${c}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <th scope="row">${r}</th>
                ${cols.map(c => `<td>${c * r}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function startQuiz(scope) {
    stopChant();
    state.quizScope = scope;
    state.quizActive = true;
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizStreak = 0;
    state.quizQuestions = [];

    for (let i = 0; i < 10; i++) {
      const a = scope === 'current' ? state.currentTable : Math.floor(Math.random() * 11) + 2;
      const b = Math.floor(Math.random() * state.maxMult) + 1;
      const correct = a * b;
      const opts = new Set([correct]);
      while (opts.size < 4) {
        const delta = (Math.floor(Math.random() * 7) - 3) || 2;
        const candidate = Math.max(2, correct + delta * (Math.random() > 0.5 ? 1 : a));
        opts.add(candidate);
      }
      state.quizQuestions.push({
        a,
        b,
        correct,
        options: Array.from(opts).sort(() => Math.random() - 0.5)
      });
    }
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const area = document.getElementById('tables-quiz-area');
    if (!area) return;

    if (state.quizIndex >= state.quizQuestions.length) {
      state.quizActive = false;
      const starsEarned = Math.max(1, Math.round(state.quizScore / 2));
      window.GanitApp?.addStars(starsEarned, `Tables Quiz: ${state.quizScore} / 10 correct!`);
      area.innerHTML = `
        <div class="clay-card tint-green" style="padding:16px;text-align:center;">
          <h3>Quiz Complete! Score: ${state.quizScore} / 10</h3>
          <p style="font-weight:700;">You earned +${starsEarned} Star Points!</p>
          <button type="button" id="quiz-retry-btn" class="btn btn-primary btn-sm">Play Again</button>
        </div>
      `;
      area.querySelector('#quiz-retry-btn')?.addEventListener('click', () => startQuiz(state.quizScope));
      return;
    }

    const q = state.quizQuestions[state.quizIndex];
    area.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:800;">
        <span>Question ${state.quizIndex + 1} of 10</span>
        <span>Score: ${state.quizScore} | Streak: ${state.quizStreak}</span>
      </div>
      <div style="font-family:var(--font-heading);font-size:1.6rem;font-weight:700;margin-bottom:12px;">
        ${q.a} × ${q.b} = ?
      </div>
      <div class="grid-2" style="gap:10px;">
        ${q.options.map(opt => `<button type="button" class="quiz-option" data-quiz-ans="${opt}">${opt}</button>`).join('')}
      </div>
      <div id="tables-quiz-fb" style="margin-top:8px;font-weight:800;" aria-live="polite"></div>
    `;

    area.querySelectorAll('[data-quiz-ans]').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.quizAns);
        const fb = area.querySelector('#tables-quiz-fb');
        area.querySelectorAll('[data-quiz-ans]').forEach(b => (b.disabled = true));

        if (chosen === q.correct) {
          btn.classList.add('correct');
          state.quizScore += 1;
          state.quizStreak += 1;
          window.GanitVoice?.setMood('Laughing');
          window.GanitVoice?.speak(`शाबाश! ${toHindiFact(q.a, q.b)} बिल्कुल सही!`, `Great job! ${q.a} times ${q.b} is ${q.correct}!`, { mood: 'Laughing' });
          if (fb) fb.textContent = `Correct! ${q.a} × ${q.b} = ${q.correct}`;
        } else {
          btn.classList.add('wrong');
          state.quizStreak = 0;
          area.querySelectorAll('[data-quiz-ans]').forEach(b => {
            if (Number(b.dataset.quizAns) === q.correct) b.classList.add('correct');
          });
          window.GanitVoice?.setMood('Shocked');
          window.GanitVoice?.speak(`कोई बात नहीं! सही उत्तर है ${toHindiFact(q.a, q.b)}।`, `Nice try! The right answer is ${q.correct}.`, { mood: 'Shocked' });
          if (fb) fb.textContent = `Oops! ${q.a} × ${q.b} = ${q.correct}`;
        }

        setTimeout(() => {
          state.quizIndex += 1;
          renderQuizQuestion();
        }, 1200);
      });
    });
  }

  function init() {
    render();
  }

  window.TablesTrainer = { init, stopChant };
})();
