/**
 * 2 to 12 Multiplication Tables Trainer + Interactive Speed Quiz
 * 100% English UI + Optional On-Demand Urdu Voice Translation
 */
(function () {
  let selectedTable = 2;
  let quizTarget = null;
  let streak = 0;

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
      return `
        <button type="button" class="table-row-btn" data-mult="${m}">
          <span><strong>${selectedTable} × ${m}</strong> = <span style="color:var(--color-primary);font-size:1.12rem;">${prod}</span></span>
          <span style="font-size:0.82rem;color:var(--color-muted-fg);font-weight:700;">${selectedTable} times ${m} is ${prod}</span>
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
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-accent btn-sm" id="chant-table-btn">Chant Table of ${selectedTable}</button>
              <button type="button" class="btn btn-soft btn-sm" id="chant-table-urdu-btn">Urdu Voice</button>
            </div>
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
                ? `Awesome! ${quizTarget.a} × ${quizTarget.b} = ${quizTarget.ans}!`
                : `Almost! ${quizTarget.a} × ${quizTarget.b} = ${quizTarget.ans}.`)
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
        window.MathsVoice?.speak(
          `${selectedTable} times ${m} equals ${prod}.`,
          {
            ur: `${selectedTable} ضرب ${m} برابر ${prod}۔`,
            roman: `${selectedTable} zarb ${m} barabar ${prod}.`
          },
          { mood: 'Singing' }
        );
      });
    });

    function buildTableSpeech() {
      const enLines = Array.from({ length: 12 }, (_, idx) => {
        const m = idx + 1;
        return `${selectedTable} times ${m} is ${selectedTable * m}`;
      }).join('. ');
      const urLines = Array.from({ length: 12 }, (_, idx) => {
        const m = idx + 1;
        return `${selectedTable} ضرب ${m} برابر ${selectedTable * m}`;
      }).join('۔ ');
      const romanLines = Array.from({ length: 12 }, (_, idx) => {
        const m = idx + 1;
        return `${selectedTable} zarb ${m} barabar ${selectedTable * m}`;
      }).join('. ');
      return { enLines, urObj: { ur: urLines, roman: romanLines } };
    }

    stage.querySelector('#chant-table-btn').addEventListener('click', () => {
      const { enLines, urObj } = buildTableSpeech();
      window.MathsVoice?.speak(enLines, urObj, { mood: 'Singing' });
    });

    stage.querySelector('#chant-table-urdu-btn').addEventListener('click', () => {
      const { enLines, urObj } = buildTableSpeech();
      window.MathsVoice?.speakUrduNow(enLines, urObj, { mood: 'Singing' });
    });

    stage.querySelectorAll('[data-qopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.qopt);
        quizTarget.picked = picked;
        quizTarget.answered = true;
        if (picked === quizTarget.ans) {
          streak += 1;
          window.MathsApp?.addStar(1);
          window.MathsVoice?.speak(
            `Awesome! ${quizTarget.a} times ${quizTarget.b} equals ${quizTarget.ans}.`,
            {
              ur: `بہت خوب! بالکل درست جواب! ${quizTarget.a} ضرب ${quizTarget.b} برابر ${quizTarget.ans}۔`,
              roman: `Bahut khoob! Bilkul durust jawab! ${quizTarget.a} zarb ${quizTarget.b} barabar ${quizTarget.ans}.`
            },
            { mood: 'Laughing' }
          );
          if (streak % 5 === 0) {
            window.MathsApp?.celebrate(`5-in-a-Row Table Streak! You mastered Table of ${selectedTable}!`);
          }
        } else {
          streak = 0;
          window.MathsVoice?.speak(
            `Good try! ${quizTarget.a} times ${quizTarget.b} equals ${quizTarget.ans}.`,
            {
              ur: `کوئی بات نہیں! ${quizTarget.a} ضرب ${quizTarget.b} برابر ${quizTarget.ans} ہوتا ہے۔`,
              roman: `Koi baat nahi! ${quizTarget.a} zarb ${quizTarget.b} barabar ${quizTarget.ans} hota hai.`
            },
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
