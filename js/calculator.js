/* ==========================================================================
   Smart Kid & Class 10 Calculator (Safe Math Parser + Hindi Voice Output)
   ========================================================================== */
(function () {
  const state = {
    expr: '',
    result: '0',
    speakAuto: true,
    history: []
  };

  /* Safe tokenizer + recursive descent math evaluator (no raw eval!) */
  function evaluateMath(rawExpr) {
    const cleaned = String(rawExpr || '')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, `(${Math.PI})`)
      .replace(/\s+/g, '');

    if (!cleaned) return 0;

    // Tokenize numbers, identifiers, operators, parens
    const tokens = [];
    let i = 0;
    while (i < cleaned.length) {
      const ch = cleaned[i];
      if (/[0-9.]/.test(ch)) {
        let numStr = '';
        while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
          numStr += cleaned[i++];
        }
        if ((numStr.match(/\./g) || []).length > 1) throw new Error('Invalid number');
        tokens.push({ type: 'num', val: parseFloat(numStr) });
      } else if (/[a-zA-Z]/.test(ch)) {
        let fn = '';
        while (i < cleaned.length && /[a-zA-Z]/.test(cleaned[i])) {
          fn += cleaned[i++];
        }
        tokens.push({ type: 'fn', val: fn.toLowerCase() });
      } else if ('+-*/^()%'.includes(ch)) {
        tokens.push({ type: 'op', val: ch });
        i++;
      } else if (ch === '√') {
        tokens.push({ type: 'fn', val: 'sqrt' });
        i++;
      } else {
        throw new Error('Unknown symbol');
      }
    }

    let pos = 0;
    function peek() { return tokens[pos]; }
    function consume() { return tokens[pos++]; }

    function parseExpr() {
      let left = parseTerm();
      while (peek() && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = consume().val;
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parsePower();
      while (peek() && peek().type === 'op' && (peek().val === '*' || peek().val === '/' || peek().val === '%')) {
        const op = consume().val;
        const right = parsePower();
        if (op === '*') left *= right;
        else if (op === '/') {
          if (right === 0) throw new Error('Cannot divide by 0');
          left /= right;
        } else {
          left = left % right;
        }
      }
      return left;
    }

    function parsePower() {
      let left = parseUnary();
      if (peek() && peek().type === 'op' && peek().val === '^') {
        consume();
        const right = parsePower();
        left = Math.pow(left, right);
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === 'op' && peek().val === '-') {
        consume();
        return -parseUnary();
      }
      if (peek() && peek().type === 'op' && peek().val === '+') {
        consume();
        return parseUnary();
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) throw new Error('Incomplete expression');
      if (tok.type === 'num') {
        consume();
        return tok.val;
      }
      if (tok.type === 'fn') {
        consume();
        let arg;
        if (peek() && peek().type === 'op' && peek().val === '(') {
          consume();
          arg = parseExpr();
          if (!peek() || peek().val !== ')') throw new Error('Missing )');
          consume();
        } else {
          arg = parseUnary();
        }
        const rad = (arg * Math.PI) / 180;
        switch (tok.val) {
          case 'sqrt':
            if (arg < 0) throw new Error('Negative sqrt');
            return Math.sqrt(arg);
          case 'sin': return Math.sin(rad);
          case 'cos': return Math.cos(rad);
          case 'tan':
            if (Math.abs(Math.cos(rad)) < 1e-12) throw new Error('Undefined (∞)');
            return Math.tan(rad);
          default:
            throw new Error('Unknown function');
        }
      }
      if (tok.type === 'op' && tok.val === '(') {
        consume();
        const val = parseExpr();
        if (!peek() || peek().val !== ')') throw new Error('Missing )');
        consume();
        return val;
      }
      throw new Error('Syntax error');
    }

    const val = parseExpr();
    if (pos < tokens.length) throw new Error('Unexpected input');
    return Math.round(val * 1e9) / 1e9;
  }

  function formatNumber(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) return 'Error';
    return String(n);
  }

  function updateDisplay() {
    const exprEl = document.getElementById('calc-expr-text');
    const resEl = document.getElementById('calc-res-text');
    const histEl = document.getElementById('calc-history-list');

    if (exprEl) exprEl.textContent = state.expr || '0';
    if (resEl) resEl.textContent = state.result;
    if (histEl) {
      histEl.innerHTML = state.history.length
        ? state.history.map(item => `
            <li class="formula-item" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>${item.expr} = <strong>${item.res}</strong></span>
              <button type="button" class="btn btn-soft btn-sm" data-speak-hist="${item.expr} equals ${item.res}">Speak</button>
            </li>
          `).join('')
        : '<li style="color:var(--color-muted-fg);font-weight:700;">No calculations yet! Try 12 × 8, √144, or sin(30).</li>';

      histEl.querySelectorAll('[data-speak-hist]').forEach(btn => {
        btn.addEventListener('click', () => {
          const txt = btn.dataset.speakHist;
          window.GanitVoice?.speak(txt.replace('equals', 'बराबर').replace(/×/g, 'गुणा').replace(/÷/g, 'भाग'), txt);
        });
      });
    }
  }

  function handleKey(action) {
    if (action === 'C') {
      state.expr = '';
      state.result = '0';
    } else if (action === 'BACK') {
      state.expr = state.expr.slice(0, -1);
    } else if (action === '=') {
      if (!state.expr) return;
      try {
        const val = evaluateMath(state.expr);
        const formatted = formatNumber(val);
        state.result = formatted;
        state.history.unshift({ expr: state.expr, res: formatted });
        if (state.history.length > 8) state.history.pop();
        if (state.speakAuto) {
          speakResult(state.expr, formatted);
        }
      } catch (err) {
        state.result = err.message || 'Error';
        window.GanitVoice?.setMood('Shocked');
      }
    } else if (action === 'sq') {
      state.expr += '^2';
    } else if (action === 'cube') {
      state.expr += '^3';
    } else if (action === 'neg') {
      if (state.expr.startsWith('-')) state.expr = state.expr.slice(1);
      else state.expr = '-' + state.expr;
    } else {
      state.expr += action;
    }
    updateDisplay();
  }

  function speakResult(expr, res) {
    const hiExpr = expr
      .replace(/×/g, ' गुणा ')
      .replace(/÷/g, ' भाग ')
      .replace(/\+/g, ' जमा ')
      .replace(/−/g, ' घटा ')
      .replace(/√/g, ' वर्गमूल ');
    window.GanitVoice?.speak(
      `${hiExpr} का उत्तर है ${res}`,
      `${expr} equals ${res}`,
      { mood: 'Singing' }
    );
  }

  function init() {
    const host = document.getElementById('calculator-stage');
    if (!host) return;

    host.innerHTML = `
      <div class="calc-layout">
        <div class="calc-body">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <span class="pill-tag pill-blue">Degrees Mode (sin/cos/tan)</span>
            <img src="assets/animations/loader-cat.svg" alt="Calculator buddy cat" style="width:46px;height:36px;object-fit:contain;">
          </div>

          <div class="calc-display" aria-live="polite">
            <div id="calc-expr-text" class="calc-expr">0</div>
            <div id="calc-res-text" class="calc-res">0</div>
          </div>

          <div class="calc-keys-sci">
            <button type="button" class="calc-key sci" data-k="√(">√</button>
            <button type="button" class="calc-key sci" data-k="sq">x²</button>
            <button type="button" class="calc-key sci" data-k="cube">x³</button>
            <button type="button" class="calc-key sci" data-k="π">π</button>
            <button type="button" class="calc-key sci" data-k="(">(</button>
            <button type="button" class="calc-key sci" data-k="sin(">sin</button>
            <button type="button" class="calc-key sci" data-k="cos(">cos</button>
            <button type="button" class="calc-key sci" data-k="tan(">tan</button>
            <button type="button" class="calc-key sci" data-k="^">xʸ</button>
            <button type="button" class="calc-key sci" data-k=")">)</button>
          </div>

          <div class="calc-keys-main">
            <button type="button" class="calc-key clear" data-k="C">C</button>
            <button type="button" class="calc-key op" data-k="BACK">⌫</button>
            <button type="button" class="calc-key op" data-k="neg">±</button>
            <button type="button" class="calc-key op" data-k="÷">÷</button>

            <button type="button" class="calc-key" data-k="7">7</button>
            <button type="button" class="calc-key" data-k="8">8</button>
            <button type="button" class="calc-key" data-k="9">9</button>
            <button type="button" class="calc-key op" data-k="×">×</button>

            <button type="button" class="calc-key" data-k="4">4</button>
            <button type="button" class="calc-key" data-k="5">5</button>
            <button type="button" class="calc-key" data-k="6">6</button>
            <button type="button" class="calc-key op" data-k="−">−</button>

            <button type="button" class="calc-key" data-k="1">1</button>
            <button type="button" class="calc-key" data-k="2">2</button>
            <button type="button" class="calc-key" data-k="3">3</button>
            <button type="button" class="calc-key op" data-k="+">+</button>

            <button type="button" class="calc-key" data-k="0">0</button>
            <button type="button" class="calc-key" data-k=".">.</button>
            <button type="button" class="calc-key op" data-k="%">%</button>
            <button type="button" class="calc-key eq" data-k="=">=</button>
          </div>
        </div>

        <div style="display:grid;gap:16px;">
          <div class="clay-card tint-amber">
            <h3 style="margin-bottom:8px;">बोलने वाला कैलकुलेटर (Voice Calculator)</h3>
            <p style="font-size:0.95rem;color:var(--color-muted-fg);">
              Supports standard arithmetic AND Class 10 functions like <code>√(144)</code>, <code>sin(30)</code>, <code>π × 7^2</code>!
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              <button type="button" id="calc-speak-now" class="btn btn-secondary btn-sm">बोलकर बताओ (Speak Answer)</button>
              <label style="display:inline-flex;align-items:center;gap:6px;font-weight:700;cursor:pointer;">
                <input type="checkbox" id="calc-auto-speak" checked>
                Auto-speak on "="
              </label>
            </div>
          </div>

          <div class="clay-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <h3 style="margin:0;">Calculation History</h3>
              <button type="button" id="calc-clear-hist" class="btn btn-soft btn-sm">Clear History</button>
            </div>
            <ul id="calc-history-list" class="formula-list"></ul>
          </div>
        </div>
      </div>
    `;

    host.querySelectorAll('[data-k]').forEach(btn => {
      btn.addEventListener('click', () => handleKey(btn.dataset.k));
    });

    host.querySelector('#calc-auto-speak')?.addEventListener('change', (e) => {
      state.speakAuto = e.target.checked;
    });

    host.querySelector('#calc-speak-now')?.addEventListener('click', () => {
      speakResult(state.expr || state.result, state.result);
    });

    host.querySelector('#calc-clear-hist')?.addEventListener('click', () => {
      state.history = [];
      updateDisplay();
    });

    document.addEventListener('keydown', (e) => {
      const calcPanel = document.getElementById('panel-calculator');
      if (!calcPanel || calcPanel.hidden) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

      if (/^[0-9.()+\-*/^%]$/.test(e.key)) {
        const mapped = e.key === '*' ? '×' : e.key === '/' ? '÷' : e.key === '-' ? '−' : e.key;
        handleKey(mapped);
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleKey('=');
      } else if (e.key === 'Backspace') {
        handleKey('BACK');
      } else if (e.key === 'Escape') {
        handleKey('C');
      }
    });

    updateDisplay();
  }

  window.SmartCalculator = { init, evaluateMath };
})();
