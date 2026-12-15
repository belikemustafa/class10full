/**
 * How Multiplication & Division Work — Visual Interactive Lab
 * 100% English UI + Optional Urdu Voice Translation
 */
(function () {
  let activeMode = 'multiply';
  let multA = 4;
  let multB = 3;
  let multStyle = 'grid';

  let divTotal = 14;
  let divGroups = 4;
  let divStep = 0;

  function render() {
    const stage = document.getElementById('mult-div-stage');
    if (!stage) return;

    if (activeMode === 'multiply') {
      renderMultiply(stage);
    } else {
      renderDivide(stage);
    }
  }

  function renderMultiply(stage) {
    const product = multA * multB;
    const repeatedSum = Array(multA).fill(multB).join(' + ');

    let visualHtml = '';
    if (multStyle === 'grid') {
      visualHtml = `
        <div class="array-grid" style="grid-template-columns: repeat(${multB}, 36px);" aria-label="${multA} rows of ${multB} oranges">
          ${Array.from({ length: product }, (_, i) => `
            <div class="array-dot" title="Tile ${i + 1}">${Math.floor(i / multB) + 1}×${(i % multB) + 1}</div>
          `).join('')}
        </div>
        <p style="font-weight:800;margin:8px 0 0;color:#475569;">${multA} rows × ${multB} columns = ${product} total tiles!</p>
      `;
    } else if (multStyle === 'groups') {
      visualHtml = `
        <div class="groups-wrap">
          ${Array.from({ length: multA }, (_, g) => `
            <div class="group-box">
              <div style="font-size:0.75rem;font-weight:800;color:var(--color-primary);width:100%;margin-bottom:2px;">Bag ${g + 1}</div>
              ${Array.from({ length: multB }, () => '<span class="group-item" aria-hidden="true"></span>').join('')}
            </div>
          `).join('')}
        </div>
        <p style="font-weight:800;margin:8px 0 0;color:#475569;">${multA} equal bags with ${multB} marbles each = ${product} marbles!</p>
      `;
    } else {
      const maxVal = Math.max(product, 12);
      const runnerPct = Math.min(96, (product / maxVal) * 90 + 3);
      const ticks = Array.from({ length: maxVal + 1 }, (_, n) => {
        const isJump = n > 0 && n % multB === 0 && n <= product;
        return `
          <div style="flex:1;text-align:center;position:relative;">
            <div style="height:${isJump ? '18px' : '10px'};width:3px;margin:0 auto;background:${isJump ? 'var(--color-secondary)' : '#94A3B8'};border-radius:2px;"></div>
            <span style="font-size:0.75rem;font-weight:${isJump ? '800' : '600'};color:${isJump ? 'var(--color-secondary)' : '#64748B'};">${n}</span>
          </div>
        `;
      }).join('');

      visualHtml = `
        <div style="width:100%;padding:10px 6px;">
          <div style="position:relative;height:66px;background:rgba(255,255,255,0.85);border-radius:14px;border:2px solid #E2E8F0;padding:8px;">
            <img src="assets/animations/run-cycle.svg" alt="Runner hopping along the number line" style="position:absolute;top:4px;left:${runnerPct}%;transform:translateX(-50%);width:50px;height:50px;transition:left 0.45s cubic-bezier(0.34,1.56,0.64,1);">
            <div style="position:absolute;bottom:8px;left:16px;right:16px;height:4px;background:linear-gradient(90deg,var(--color-primary),var(--color-secondary));border-radius:4px;"></div>
          </div>
          <div style="display:flex;margin-top:6px;">${ticks}</div>
          <p style="font-weight:800;margin:8px 0 0;color:#475569;">
            Start at 0, make ${multA} giant jumps of size ${multB} -> land right on <strong>${product}</strong>!
          </p>
        </div>
      `;
    }

    stage.innerHTML = `
      <div class="grid-2" style="align-items:start;">
        <div>
          <h3 style="margin-top:0;">Multiplication = Fast Repeated Addition!</h3>
          <p><strong>${multA} × ${multB}</strong> simply means adding <strong>${multB}</strong> together <strong>${multA} times</strong>:</p>
          <div class="formula-box">${multA} × ${multB} = ${repeatedSum} = <span style="color:var(--color-primary);font-size:1.3rem;">${product}</span></div>

          <div class="slider-row" style="margin-top:14px;">
            <label for="mult-a">Number of Groups (Rows): <strong id="mult-a-val">${multA}</strong></label>
            <input id="mult-a" type="range" min="1" max="10" value="${multA}">
          </div>
          <div class="slider-row">
            <label for="mult-b">Items per Group (Columns): <strong id="mult-b-val">${multB}</strong></label>
            <input id="mult-b" type="range" min="1" max="10" value="${multB}">
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
            <button type="button" class="btn btn-sm ${multStyle === 'grid' ? 'btn-primary' : 'btn-soft'}" data-mstyle="grid">Grid Array</button>
            <button type="button" class="btn btn-sm ${multStyle === 'groups' ? 'btn-primary' : 'btn-soft'}" data-mstyle="groups">Equal Bags</button>
            <button type="button" class="btn btn-sm ${multStyle === 'line' ? 'btn-primary' : 'btn-soft'}" data-mstyle="line">Number-Line Jumps</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;">
            <button type="button" class="btn btn-accent" id="mult-speak-btn">Listen Aloud</button>
            <button type="button" class="btn btn-soft btn-sm" id="mult-urdu-btn">Urdu Voice</button>
            <button type="button" class="btn btn-secondary btn-sm" id="mult-swap-btn">Swap (${multB} × ${multA})</button>
          </div>
        </div>

        <div class="lab-stage" aria-live="polite">
          ${visualHtml}
        </div>
      </div>

      <div class="tip-box" style="margin-top:14px;">
        <strong>Order Magic (Commutative Law):</strong> Whether you build ${multA} rows of ${multB} OR ${multB} rows of ${multA}, the total answer is ALWAYS <strong>${product}</strong>! Try clicking Swap above!
      </div>
    `;

    const multEn = `Multiplication means adding equal groups. ${multA} times ${multB} means ${multA} groups of ${multB}, making ${product}.`;
    const multUr = {
      ur: `ضرب کا مطلب ہے برابر گروہوں کو جمع کرنا۔ ${multA} ضرب ${multB} یعنی ${multB} کو ${multA} بار جمع کریں تو کل ${product} حاصل ہوتا ہے۔`,
      roman: `Zarb ka matlab hai barabar groups ko jama karna. ${multA} zarb ${multB} yani ${multB} ko ${multA} baar jama karein toh kul ${product} milta hai.`
    };

    stage.querySelector('#mult-a').addEventListener('input', (e) => {
      multA = Number(e.target.value);
      render();
    });
    stage.querySelector('#mult-b').addEventListener('input', (e) => {
      multB = Number(e.target.value);
      render();
    });
    stage.querySelectorAll('[data-mstyle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        multStyle = btn.dataset.mstyle;
        render();
      });
    });
    stage.querySelector('#mult-swap-btn').addEventListener('click', () => {
      const tmp = multA;
      multA = multB;
      multB = tmp;
      render();
      window.MathsVoice?.speak(
        `Order magic! ${multA} times ${multB} equals ${multA * multB}, the exact same as ${multB} times ${multA}!`,
        {
          ur: `ترتیب کا جادو! ${multA} ضرب ${multB} بھی ${multA * multB} ہے اور ${multB} ضرب ${multA} بھی ${multA * multB} ہے۔`,
          roman: `Tarteeb ka jadoo! ${multA} zarb ${multB} bhi ${multA * multB} hai aur ${multB} zarb ${multA} bhi ${multA * multB} hai.`
        },
        { mood: 'Hopeful' }
      );
    });
    stage.querySelector('#mult-speak-btn').addEventListener('click', () => {
      window.MathsVoice?.speak(multEn, multUr, { mood: 'Laughing' });
    });
    stage.querySelector('#mult-urdu-btn').addEventListener('click', () => {
      window.MathsVoice?.speakUrduNow(multEn, multUr, { mood: 'Laughing' });
    });
  }

  function renderDivide(stage) {
    const quotient = Math.floor(divTotal / divGroups);
    const remainder = divTotal % divGroups;
    const shownPerBowl = Math.min(quotient, divStep);
    const distributedCount = shownPerBowl * divGroups;
    const stillWaiting = divTotal - distributedCount;

    const subSteps = [];
    let remSim = divTotal;
    let count = 0;
    while (remSim >= divGroups) {
      const next = remSim - divGroups;
      count += 1;
      subSteps.push(`Step ${count}: ${remSim} - ${divGroups} = ${next}`);
      remSim = next;
    }

    stage.innerHTML = `
      <div class="grid-2" style="align-items:start;">
        <div>
          <h3 style="margin-top:0;">Division = Fair Sharing &amp; Repeated Subtraction!</h3>
          <p>Share <strong>${divTotal}</strong> cookies fairly among <strong>${divGroups}</strong> friends. Everyone MUST get the exact same amount!</p>
          <div class="formula-box">
            ${divTotal} ÷ ${divGroups} -> Quotient (Each gets) = <span style="color:var(--color-primary);">${quotient}</span> | Remainder (Leftover) = <span style="color:var(--color-secondary);">${remainder}</span>
          </div>

          <div class="slider-row" style="margin-top:14px;">
            <label for="div-total">Total Cookies (Dividend): <strong>${divTotal}</strong></label>
            <input id="div-total" type="range" min="4" max="24" value="${divTotal}">
          </div>
          <div class="slider-row">
            <label for="div-groups">Number of Friends (Divisor): <strong>${divGroups}</strong></label>
            <input id="div-groups" type="range" min="2" max="6" value="${divGroups}">
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
            <button type="button" class="btn btn-primary btn-sm" id="div-step-btn">Deal 1 Round to All Friends</button>
            <button type="button" class="btn btn-secondary btn-sm" id="div-all-btn">Share All at Once</button>
            <button type="button" class="btn btn-soft btn-sm" id="div-reset-btn">Reset Bowls</button>
            <button type="button" class="btn btn-accent btn-sm" id="div-speak-btn">Listen Aloud</button>
            <button type="button" class="btn btn-soft btn-sm" id="div-urdu-btn">Urdu Voice</button>
          </div>

          <div style="margin-top:12px;background:#fff;border-radius:14px;padding:10px 12px;border:2px solid #E2E8F0;">
            <strong style="font-size:0.86rem;color:var(--color-primary);">Repeated Subtraction (How many times can we subtract ${divGroups}?):</strong>
            <div style="font-family:monospace;font-size:0.86rem;margin-top:4px;color:#334155;">
              ${subSteps.length ? subSteps.join(' | ') : 'Cannot subtract even once! Quotient = 0'}
            </div>
            <div style="font-size:0.82rem;font-weight:800;color:var(--color-green);margin-top:4px;">
              Euclid's Check: (${divGroups} × ${quotient}) + ${remainder} = ${divGroups * quotient + remainder} (Matches Total!)
            </div>
          </div>
        </div>

        <div class="lab-stage" style="flex-direction:column;align-items:stretch;">
          <div style="display:flex;align-items:center;justify-content:space-between;background:#fff;padding:10px 14px;border-radius:14px;border:2px dashed #CBD5E1;margin-bottom:10px;">
            <div>
              <strong>Cookies still on plate:</strong> <span style="color:var(--color-secondary);font-weight:800;font-size:1.1rem;">${stillWaiting}</span>
              ${divStep >= quotient && remainder > 0 ? `<div style="font-size:0.78rem;color:#B45309;font-weight:700;">These ${remainder} cannot be shared equally without cutting, so Remainder = ${remainder}!</div>` : ''}
            </div>
            <img src="assets/animations/run-cycle.svg" alt="Helper handing out cookies" style="width:44px;height:44px;">
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
            ${Array.from({ length: divGroups }, (_, b) => `
              <div class="group-box" style="min-width:105px;flex-direction:column;align-items:center;">
                <div style="font-size:0.78rem;font-weight:800;color:#475569;">Friend ${b + 1} (${shownPerBowl})</div>
                <div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;">
                  ${Array.from({ length: shownPerBowl }, () => '<span class="group-item" style="background:linear-gradient(145deg,#FCD34D,#F59E0B);"></span>').join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    const divEn = `Division means fair sharing! ${divTotal} divided by ${divGroups} gives ${quotient} to each friend, with a remainder of ${remainder}.`;
    const divUr = {
      ur: `تقسیم کا مطلب ہے برابر برابر بانٹنا! ${divTotal} بسکٹ ${divGroups} دوستوں میں بانٹیں تو ہر دوست کو ${quotient} ملیں گے اور باقی ${remainder} بچے گا۔`,
      roman: `Taqseem ka matlab hai barabar baantna! ${divTotal} cookies ${divGroups} doston mein baantein toh har dost ko ${quotient} milenge aur baqi ${remainder} bachega.`
    };

    stage.querySelector('#div-total').addEventListener('input', (e) => {
      divTotal = Number(e.target.value);
      divStep = 0;
      render();
    });
    stage.querySelector('#div-groups').addEventListener('input', (e) => {
      divGroups = Number(e.target.value);
      divStep = 0;
      render();
    });
    stage.querySelector('#div-step-btn').addEventListener('click', () => {
      if (divStep < quotient) {
        divStep += 1;
        render();
      }
    });
    stage.querySelector('#div-all-btn').addEventListener('click', () => {
      divStep = quotient;
      render();
    });
    stage.querySelector('#div-reset-btn').addEventListener('click', () => {
      divStep = 0;
      render();
    });
    stage.querySelector('#div-speak-btn').addEventListener('click', () => {
      window.MathsVoice?.speak(divEn, divUr, { mood: 'Singing' });
    });
    stage.querySelector('#div-urdu-btn').addEventListener('click', () => {
      window.MathsVoice?.speakUrduNow(divEn, divUr, { mood: 'Singing' });
    });
  }

  function init() {
    const tabMult = document.getElementById('tab-multiply');
    const tabDiv = document.getElementById('tab-divide');
    if (!tabMult || !tabDiv) return;

    function selectMode(mode) {
      activeMode = mode;
      tabMult.setAttribute('aria-selected', String(mode === 'multiply'));
      tabDiv.setAttribute('aria-selected', String(mode === 'divide'));
      render();
    }

    tabMult.addEventListener('click', () => selectMode('multiply'));
    tabDiv.addEventListener('click', () => selectMode('divide'));

    render();
  }

  window.MultDivLab = { init, render };
})();
