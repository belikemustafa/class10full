/**
 * 2 to 12 Multiplication Tables Trainer + Interactive Speed Quiz
 * Romanized Hinglish chant pronunciation for Hindi Voice Tutor (zero Devanagari letters)
 */
(function () {
  let selectedTable = 2;
  let quizTarget = null;
  let streak = 0;

  const HI_NUM = {
    1: 'ek', 2: 'do', 3: 'teen', 4: 'chaar', 5: 'paanch',
    6: 'chhah', 7: 'saat', 8: 'aath', 9: 'nau', 10: 'das',
    11: 'gyarah', 12: 'barah'
  };

  const HI_MULT = {
    1: 'ekam', 2: 'dooni', 3: 'tiya', 4: 'chauk', 5: 'panje',
    6: 'chakke', 7: 'satte', 8: 'atthe', 9: 'nava', 10: 'dahai',
    11: 'gyarah ja', 12: 'barah ja'
  };

  function makeQuiz() {
    const a = selectedTable;
    const b = Math.floor(Math.random() * 12) + 1;
    const ans = a * b;
    const distractors = new Set([ans]);
    while (distractors.size < 4) {
      const delta = (Math.floor(Math.random() * 5) - 2) * (Math.random() > 0.5 ? a : 1);
      const cand = Math.max(2, ans + (delta === 0 ? 3 : delta));
      distractors.add(cand);
    }
    const opts = Array.from(distractors).sort(() => Math.random() - 0.5);
    quizTarget = { a, b, ans, opts, answered: false, picked: null };
  }

  function render() {
    const stage = document.getElementById('tables-stage');
    if (!stage) return;
    if (!quizTarget || quizTarget.a !== selectedTable) {
      makeQuiz();
    }

    const pillsHtml = Array.from({ length: 11 }, (_, idx) => {
      const n = idx + 2;
      return `<button type="button" class="table-pill" aria-pressed="${n === selectedTable}" data-tnum="${n}">${n}</button>`;
    }).join('');

    const rowsHtml = Array.from({ length: 12 }, (_, idx) => {
      const m = idx + 1;
      const prod = selectedTable * m;
      const chantHint = `${HI_NUM[selectedTable]} ${HI_MULT[m]} ${prod}`;
      return `
        <button type="button" class="table-row-btn" data-mult="${m}">
          <span><strong>${selectedTable} × ${m}</strong> = <span style="color:var(--color-primary);font-size:1.12rem;">${prod}</span></span>
          <span style="font-size:0.82rem;color:var(--color-muted-fg);font-weight:700;">"${chantHint}" · Repeat: ${selectedTable} × ${m}</span>
        </button>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="table-pills" role="group" aria-label="Select multiplication table from 2 to 12">
        ${pillsHtml}
      </div>

      <div class="grid-2" style="align-items:start;">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;">Table of ${selectedTable}</h3>
            <button type="button" class="btn btn-accent btn-sm" id="chant-table-btn">Chant Table of ${selectedTable} (Hindi Voice)</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;">
            ${rowsHtml}
          </div>
        </div>

        <div class="clay-card tint-peach" style="box-shadow:var(--clay-shadow-sm);">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;">Quick Table Quiz</h3>
            <span class="pill-tag pill-amber">Streak: ${streak}</span>
          </div>
          <p style="font-size:1.35rem;font-family:var(--font-heading);font-weight:800;margin:14px 0;">
            What is <span style="color:var(--color-primary);">${quizTarget.a} × ${quizTarget.b}</span> ?
          </p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            ${quizTarget.opts.map((opt) => {
              let cls = 'quiz-opt';
              if (quizTarget.answered) {
                if (opt === quizTarget.ans) cls += ' is-correct';
                else if (opt === quizTarget.picked) cls += ' is-wrong';
              }
              return `<button type="button" class="${cls}" style="justify-content:center;font-size:1.15rem;" data-qopt="${opt}" ${quizTarget.answered ? 'disabled' : ''}>${opt}</button>`;
            }).join('')}
          </div>
          <div id="table-quiz-feedback" style="margin-top:12px;font-weight:800;">
            ${quizTarget.answered
              ? (quizTarget.picked === quizTarget.ans
                ? `Shabash! ${quizTarget.a} × ${quizTarget.b} = ${quizTarget.ans}!`
                : `Almost! Count ${quizTarget.b} times ${quizTarget.a} = ${quizTarget.ans}.`)
              : 'Tap the right answer to earn stars!'}
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="next-table-q" style="margin-top:12px;">Next Question -></button>
        </div>
      </div>
    `;

    stage.querySelectorAll('[data-tnum]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTable = Number(btn.dataset.tnum);
        makeQuiz();
        render();
      });
    });

    stage.querySelectorAll('[data-mult]').forEach((rowBtn) => {
      rowBtn.addEventListener('click', () => {
        const m = Number(rowBtn.dataset.mult);
        const prod = selectedTable * m;
        window.GanitVoice?.speak(
          `${HI_NUM[selectedTable]} ${HI_MULT[m]} ${prod}!`,
          `${selectedTable} times ${m} equals ${prod}.`,
          { mood: 'Singing' }
        );
      });
    });

    stage.querySelector('#chant-table-btn').addEventListener('click', () => {
      const hiLines = Array.from({ length: 12 }, (_, idx) => {
        const m = idx + 1;
        return `${HI_NUM[selectedTable]} ${HI_MULT[m]} ${selectedTable * m}`;
      }).join(', ');
      const enLines = Array.from({ length: 12 }, (_, idx) => {
        const m = idx + 1;
        return `${selectedTable} times ${m} is ${selectedTable * m}`;
      }).join(', ');
      window.GanitVoice?.speak(hiLines, enLines, { mood: 'Singing' });
    });

    stage.querySelectorAll('[data-qopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.qopt);
        quizTarget.picked = picked;
        quizTarget.answered = true;
        if (picked === quizTarget.ans) {
          streak += 1;
          window.GanitApp?.addStar(1);
          window.GanitVoice?.speak(
            `Wah! Bilkul sahi jawab! ${quizTarget.a} guna ${quizTarget.b} barabar ${quizTarget.ans}.`,
            `Awesome! ${quizTarget.a} times ${quizTarget.b} equals ${quizTarget.ans}.`,
            { mood: 'Laughing' }
          );
          if (streak % 5 === 0) {
            window.GanitApp?.celebrate(`5-in-a-Row Table Streak! You mastered Table of ${selectedTable}!`);
          }
        } else {
          streak = 0;
          window.GanitVoice?.speak(
            `Koi baat nahi! ${quizTarget.a} guna ${quizTarget.b} barabar ${quizTarget.ans} hota hai.`,
            `Good try! ${quizTarget.a} times ${quizTarget.b} equals ${quizTarget.ans}.`,
            { mood: 'Hopeful' }
          );
        }
        render();
      });
    });

    stage.querySelector('#next-table-q').addEventListener('click', () => {
      makeQuiz();
      render();
    });
  }

  function init() {
    render();
  }

  window.TablesTrainer = { init, render };
})();
