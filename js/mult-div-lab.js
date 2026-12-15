/* ==========================================================================
   How Multiplication & Division Work — Interactive Visual Lab
   ========================================================================== */
(function () {
  const state = {
    mode: 'multiply', // 'multiply' | 'divide'
    mulA: 4,
    mulB: 3,
    mulView: 'groups', // 'groups' | 'numberline' | 'array'
    swapped: false,
    divTotal: 14,
    divDivisor: 4,
    divView: 'sharing', // 'sharing' | 'subtraction'
    animTimer: null
  };

  function clearAnim() {
    if (state.animTimer) {
      clearInterval(state.animTimer);
      state.animTimer = null;
    }
  }

  function render() {
    const host = document.getElementById('mult-div-stage');
    if (!host) return;

    if (state.mode === 'multiply') {
      renderMultiply(host);
    } else {
      renderDivide(host);
    }
  }

  function renderMultiply(host) {
    const A = state.swapped ? state.mulB : state.mulA;
    const B = state.swapped ? state.mulA : state.mulB;
    const prod = A * B;
    const addChain = Array.from({ length: A }, () => B).join(' + ');

    host.innerHTML = `
      <div class="lab-controls">
        <div class="control-group">
          <label for="mul-a">Groups (A): <span id="mul-a-val">${state.mulA}</span></label>
          <input id="mul-a" class="clay-range" type="range" min="1" max="12" value="${state.mulA}">
        </div>
        <div class="control-group">
          <label for="mul-b">Items per Group (B): <span id="mul-b-val">${state.mulB}</span></label>
          <input id="mul-b" class="clay-range" type="range" min="1" max="12" value="${state.mulB}">
        </div>
        <button type="button" id="mul-swap-btn" class="btn btn-soft btn-sm">
          Flip Order (${A}×${B} ↔ ${B}×${A})
        </button>
        <button type="button" id="mul-animate-btn" class="btn btn-accent btn-sm">
          Animate &amp; Explain in Hindi
        </button>
      </div>

      <div class="equation-banner" aria-live="polite">
        ${A} × ${B} = ${addChain} = <span style="color:var(--color-primary)">${prod}</span>
      </div>

      <div class="hindi-box" lang="hi">
        <strong>आसान समझ:</strong> <strong>${A} × ${B}</strong> का मतलब है <strong>${A} टोकरियाँ</strong>, और हर टोकरी में <strong>${B} गेंदें</strong>। सबको एक साथ गिनने पर कुल <strong>${prod}</strong> गेंदें बनती हैं!
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0;">
        <button type="button" class="btn btn-sm ${state.mulView === 'groups' ? 'btn-primary' : 'btn-soft'}" data-mul-view="groups">1. Baskets / Groups</button>
        <button type="button" class="btn btn-sm ${state.mulView === 'numberline' ? 'btn-primary' : 'btn-soft'}" data-mul-view="numberline">2. Runner Jumps (Number Line)</button>
        <button type="button" class="btn btn-sm ${state.mulView === 'array' ? 'btn-primary' : 'btn-soft'}" data-mul-view="array">3. Array Grid (${A} rows × ${B} cols)</button>
      </div>

      <div id="mul-visual-area"></div>
    `;

    host.querySelector('#mul-a')?.addEventListener('input', (e) => {
      clearAnim();
      state.mulA = Number(e.target.value);
      render();
    });
    host.querySelector('#mul-b')?.addEventListener('input', (e) => {
      clearAnim();
      state.mulB = Number(e.target.value);
      render();
    });
    host.querySelector('#mul-swap-btn')?.addEventListener('click', () => {
      clearAnim();
      state.swapped = !state.swapped;
      render();
      window.GanitVoice?.speak(
        `देखो! ${A} गुणा ${B} और ${B} गुणा ${A} दोनों का उत्तर ${prod} ही आता है! क्रम बदलने से गुणा का उत्तर नहीं बदलता।`,
        `Look! Both ${A} times ${B} and ${B} times ${A} equal ${prod}! Order does not change the product.`
      );
    });

    host.querySelectorAll('[data-mul-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        clearAnim();
        state.mulView = btn.dataset.mulView;
        render();
      });
    });

    const visArea = host.querySelector('#mul-visual-area');
    drawMultiplyVisual(visArea, A, B, prod);

    host.querySelector('#mul-animate-btn')?.addEventListener('click', () => {
      animateMultiply(visArea, A, B, prod);
    });
  }

  function drawMultiplyVisual(visArea, A, B, prod) {
    if (!visArea) return;
    const colors = ['', 'amber', 'pink', 'green'];

    if (state.mulView === 'groups') {
      visArea.innerHTML = `
        <div class="baskets-grid">
          ${Array.from({ length: A }, (_, i) => `
            <div class="basket-box" data-step-idx="${i}">
              <div style="font-weight:800;font-size:0.86rem;">Basket ${i + 1} (${B})</div>
              <div class="dots-wrap">
                ${Array.from({ length: B }, () => `<span class="dot-token ${colors[i % colors.length]}"></span>`).join('')}
              </div>
              <div style="margin-top:6px;font-size:0.82rem;color:var(--color-muted-fg);font-weight:700;">Total so far: ${(i + 1) * B}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (state.mulView === 'numberline') {
      const stepsHtml = Array.from({ length: A + 1 }, (_, i) => {
        const val = i * B;
        return `
          <div style="display:flex;flex-direction:column;align-items:center;min-width:56px;">
            <span style="font-family:var(--font-heading);font-weight:700;font-size:1rem;color:${i === A ? 'var(--color-accent)' : 'var(--color-fg)'}">${val}</span>
            <span style="width:4px;height:14px;background:var(--color-primary);border-radius:4px;"></span>
            ${i > 0 ? `<span style="font-size:0.75rem;font-weight:800;color:var(--color-success)">+${B}</span>` : '<span style="font-size:0.75rem;">Start</span>'}
          </div>
        `;
      }).join('');

      visArea.innerHTML = `
        <div class="number-line-stage">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <img id="runner-jump-img" src="assets/animations/run-cycle.svg" alt="Running figure jumping on number line" style="width:64px;height:64px;transition:transform 400ms ease-out;">
            <div>
              <strong>${A} equal jumps of +${B}</strong>
              <div style="font-size:0.88rem;color:var(--color-muted-fg);">Watch our runner hop ${A} times, adding ${B} each hop to land on ${prod}!</div>
            </div>
          </div>
          <div style="display:flex;align-items:flex-start;gap:8px;border-top:4px solid var(--color-primary);padding-top:6px;">
            ${stepsHtml}
          </div>
        </div>
      `;
    } else {
      visArea.innerHTML = `
        <div style="text-align:center;">
          <div class="array-grid" style="grid-template-columns:repeat(${B}, 22px);">
            ${Array.from({ length: prod }, (_, idx) => {
              const r = Math.floor(idx / B);
              return `<span class="dot-token ${colors[r % colors.length]}" title="Row ${r + 1}"></span>`;
            }).join('')}
          </div>
          <p style="margin-top:8px;font-weight:700;color:var(--color-muted-fg);">
            ${A} rows × ${B} columns = ${prod} tiles! Area of a rectangle works the exact same way: Length × Breadth!
          </p>
        </div>
      `;
    }
  }

  function animateMultiply(visArea, A, B, prod) {
    clearAnim();
    window.GanitVoice?.speak(
      `चलो ${A} गुणा ${B} देखते हैं! हम ${B} को ${A} बार जोड़ेंगे, और उत्तर आएगा ${prod}।`,
      `Let us watch ${A} times ${B}! We repeat ${B} for ${A} times, giving ${prod}.`,
      { mood: 'Singing' }
    );

    if (state.mulView === 'groups') {
      const boxes = visArea.querySelectorAll('.basket-box');
      let idx = 0;
      state.animTimer = setInterval(() => {
        boxes.forEach(b => b.classList.remove('active-step'));
        if (idx < boxes.length) {
          boxes[idx].classList.add('active-step');
          idx += 1;
        } else {
          clearAnim();
        }
      }, 550);
    } else if (state.mulView === 'numberline') {
      const runner = visArea.querySelector('#runner-jump-img');
      if (!runner) return;
      let hop = 0;
      state.animTimer = setInterval(() => {
        if (hop <= A) {
          const px = Math.min(hop * 42, 360);
          runner.style.transform = `translateX(${px}px)`;
          hop += 1;
        } else {
          runner.style.transform = 'translateX(0px)';
          clearAnim();
        }
      }, 450);
    }
  }

  function renderDivide(host) {
    const D = state.divTotal;
    const d = state.divDivisor;
    const q = Math.floor(D / d);
    const r = D % d;

    host.innerHTML = `
      <div class="lab-controls">
        <div class="control-group">
          <label for="div-total">Total Items / Dividend: <span id="div-total-val">${D}</span></label>
          <input id="div-total" class="clay-range" type="range" min="1" max="60" value="${D}">
        </div>
        <div class="control-group">
          <label for="div-divisor">Friends / Divisor: <span id="div-divisor-val">${d}</span></label>
          <input id="div-divisor" class="clay-range" type="range" min="1" max="12" value="${d}">
        </div>
        <button type="button" id="div-animate-btn" class="btn btn-accent btn-sm">
          Share &amp; Explain in Hindi
        </button>
      </div>

      <div class="equation-banner" aria-live="polite">
        ${D} ÷ ${d} = <span style="color:var(--color-primary)">${q}</span> each
        ${r > 0 ? `+ <span style="color:var(--color-accent)">${r} Remainder</span>` : '+ 0 Remainder (Exact!)'}
      </div>

      <div class="example-box">
        <strong>Class 10 Link (Euclid’s Division Check):</strong>
        Dividend = (Divisor × Quotient) + Remainder →
        <strong>${D} = (${d} × ${q}) + ${r}</strong>
      </div>

      <div class="hindi-box" lang="hi">
        <strong>आसान समझ:</strong> <strong>${D} लड्डुओं</strong> को <strong>${d} दोस्तों</strong> में बराबर बाँटने पर हर दोस्त को <strong>${q} लड्डू</strong> (भागफल) मिलेंगे, और <strong>${r}</strong> बच जाएँगे (शेषफल)!
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0;">
        <button type="button" class="btn btn-sm ${state.divView === 'sharing' ? 'btn-primary' : 'btn-soft'}" data-div-view="sharing">1. Fair Sharing Bowls</button>
        <button type="button" class="btn btn-sm ${state.divView === 'subtraction' ? 'btn-primary' : 'btn-soft'}" data-div-view="subtraction">2. Repeated Subtraction Steps</button>
      </div>

      <div id="div-visual-area"></div>
    `;

    host.querySelector('#div-total')?.addEventListener('input', (e) => {
      clearAnim();
      state.divTotal = Number(e.target.value);
      render();
    });
    host.querySelector('#div-divisor')?.addEventListener('input', (e) => {
      clearAnim();
      state.divDivisor = Number(e.target.value);
      render();
    });
    host.querySelectorAll('[data-div-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        clearAnim();
        state.divView = btn.dataset.divView;
        render();
      });
    });

    const visArea = host.querySelector('#div-visual-area');
    drawDivideVisual(visArea, D, d, q, r);

    host.querySelector('#div-animate-btn')?.addEventListener('click', () => {
      animateDivide(visArea, D, d, q, r);
    });
  }

  function drawDivideVisual(visArea, D, d, q, r) {
    if (!visArea) return;
    if (state.divView === 'sharing') {
      visArea.innerHTML = `
        <div class="baskets-grid">
          ${Array.from({ length: d }, (_, i) => `
            <div class="basket-box" data-bowl-idx="${i}">
              <div style="font-weight:800;font-size:0.86rem;">Friend ${i + 1}</div>
              <div class="dots-wrap">
                ${Array.from({ length: q }, () => '<span class="dot-token green"></span>').join('')}
              </div>
              <div style="margin-top:6px;font-size:0.82rem;font-weight:700;">Gets ${q}</div>
            </div>
          `).join('')}
        </div>
        ${r > 0 ? `
          <div class="clay-card tint-pink" style="margin-top:12px;padding:12px;">
            <strong>Leftover Remainder (${r}):</strong>
            <span class="dots-wrap" style="justify-content:flex-start;display:inline-flex;margin-left:8px;">
              ${Array.from({ length: r }, () => '<span class="dot-token pink"></span>').join('')}
            </span>
            <span style="margin-left:8px;font-size:0.9rem;">Cannot be shared equally among ${d} friends without breaking them!</span>
          </div>
        ` : ''}
      `;
    } else {
      const steps = [];
      let rem = D;
      for (let i = 1; i <= q; i++) {
        steps.push(`Step ${i}: ${rem} − ${d} = ${rem - d}`);
        rem -= d;
      }
      visArea.innerHTML = `
        <div class="clay-card" style="padding:14px;">
          <strong>Subtracting ${d} repeatedly until less than ${d} remains:</strong>
          <ul style="margin:10px 0 0;padding-left:20px;display:grid;gap:4px;">
            ${steps.map(s => `<li>${s}</li>`).join('')}
          </ul>
          <p style="margin-top:10px;font-weight:800;color:var(--color-primary);">
            We subtracted ${d} exactly ${q} times (Quotient = ${q}), with ${r} left over (Remainder = ${r}).
          </p>
        </div>
      `;
    }
  }

  function animateDivide(visArea, D, d, q, r) {
    clearAnim();
    window.GanitVoice?.speak(
      `${D} को ${d} बराबर हिस्सों में बाँटने पर हर हिस्से में ${q} आता है, और शेषफल ${r} बचता है! जाँच करें: ${d} गुणा ${q} जमा ${r} बराबर ${D}।`,
      `Sharing ${D} equally into ${d} groups gives ${q} in each group, with remainder ${r}. Check: ${d} times ${q} plus ${r} equals ${D}.`,
      { mood: 'Singing' }
    );

    const bowls = visArea.querySelectorAll('.basket-box');
    if (!bowls.length) return;
    let idx = 0;
    state.animTimer = setInterval(() => {
      bowls.forEach(b => b.classList.remove('active-step'));
      if (idx < bowls.length) {
        bowls[idx].classList.add('active-step');
        idx += 1;
      } else {
        clearAnim();
      }
    }, 450);
  }

  function init() {
    const mulTab = document.getElementById('tab-multiply');
    const divTab = document.getElementById('tab-divide');
    mulTab?.addEventListener('click', () => {
      clearAnim();
      state.mode = 'multiply';
      mulTab.setAttribute('aria-selected', 'true');
      divTab?.setAttribute('aria-selected', 'false');
      render();
    });
    divTab?.addEventListener('click', () => {
      clearAnim();
      state.mode = 'divide';
      divTab.setAttribute('aria-selected', 'true');
      mulTab?.setAttribute('aria-selected', 'false');
      render();
    });
    render();
  }

  window.MultDivLab = { init };
})();
