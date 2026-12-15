/**
 * Smart Kid & Class 10 Calculator
 * Safe recursive-descent math parser (no raw eval / Function on arbitrary input).
 * 100% English UI & speech by default + Optional Urdu voice translation.
 */
(function () {
  const historyList = [];
  let expr = '';
  let lastResult = '0';

  function tokenize(input) {
    const cleaned = String(input)
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, 'pi')
      .replace(/√/g, 'sqrt')
      .replace(/\s+/g, '');

    const tokens = [];
    let i = 0;
    while (i < cleaned.length) {
      const ch = cleaned[i];
      if ((ch >= '0' && ch <= '9') || ch === '.') {
        let numStr = '';
        let dotCount = 0;
        while (i < cleaned.length && ((cleaned[i] >= '0' && cleaned[i] <= '9') || cleaned[i] === '.')) {
          if (cleaned[i] === '.') dotCount += 1;
          if (dotCount > 1) throw new Error('Invalid decimal number');
          numStr += cleaned[i];
          i += 1;
        }
        tokens.push({ type: 'num', val: parseFloat(numStr) });
      } else if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        let word = '';
        while (i < cleaned.length && ((cleaned[i] >= 'a' && cleaned[i] <= 'z') || (cleaned[i] >= 'A' && cleaned[i] <= 'Z'))) {
          word += cleaned[i].toLowerCase();
          i += 1;
        }
        tokens.push({ type: 'id', val: word });
      } else if ('+-*/^%()'.includes(ch)) {
        tokens.push({ type: 'op', val: ch });
        i += 1;
      } else {
        throw new Error(`Unsupported symbol: ${ch}`);
      }
    }
    return tokens;
  }

  function evaluateMath(input) {
    if (!input || !String(input).trim()) return 0;
    const tokens = tokenize(input);
    let pos = 0;

    function peek() {
      return tokens[pos];
    }
    function consume() {
      return tokens[pos++];
    }

    function parseExpression() {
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
          if (right === 0) throw new Error('Cannot divide by zero');
          left /= right;
        } else {
          if (right === 0) throw new Error('Cannot mod by zero');
          left %= right;
        }
      }
      return left;
    }

    function parsePower() {
      let base = parseUnary();
      if (peek() && peek().type === 'op' && peek().val === '^') {
        consume();
        const exp = parsePower();
        base = Math.pow(base, exp);
      }
      return base;
    }

    function parseUnary() {
      if (peek() && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = consume().val;
        const val = parseUnary();
        return op === '-' ? -val : val;
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) throw new Error('Incomplete math expression');

      if (tok.type === 'num') {
        consume();
        return tok.val;
      }

      if (tok.type === 'id') {
        consume();
        if (tok.val === 'pi') return Math.PI;
        if (tok.val === 'e') return Math.E;

        if (!peek() || peek().type !== 'op' || peek().val !== '(') {
          throw new Error(`Use parentheses after ${tok.val}()`);
        }
        consume();
        const arg = parseExpression();
        if (!peek() || peek().type !== 'op' || peek().val !== ')') {
          throw new Error('Missing closing parenthesis )');
        }
        consume();

        const degToRad = (d) => (d * Math.PI) / 180;
        switch (tok.val) {
          case 'sqrt':
            if (arg < 0) throw new Error('Cannot take real square root of negative number');
            return Math.sqrt(arg);
          case 'abs': return Math.abs(arg);
          case 'sin': return Math.sin(degToRad(arg));
          case 'cos': return Math.cos(degToRad(arg));
          case 'tan': return Math.tan(degToRad(arg));
          case 'log': return Math.log10(arg);
          default: throw new Error(`Unknown function: ${tok.val}`);
        }
      }

      if (tok.type === 'op' && tok.val === '(') {
        consume();
        const val = parseExpression();
        if (!peek() || peek().type !== 'op' || peek().val !== ')') {
          throw new Error('Missing closing parenthesis )');
        }
        consume();
        return val;
      }

      throw new Error('Syntax error');
    }

    const result = parseExpression();
    if (pos < tokens.length) throw new Error('Unexpected trailing input');
    if (!Number.isFinite(result)) throw new Error('Result out of range');
    return Math.round(result * 1e10) / 1e10;
  }

  function speakResult(ex, res, forceUrdu = false) {
    const cleanEx = String(ex || '0');
    const enExpr = cleanEx
      .replace(/\*/g, ' times ')
      .replace(/\//g, ' divided by ')
      .replace(/\+/g, ' plus ')
      .replace(/-/g, ' minus ')
      .replace(/\^2/g, ' squared ')
      .replace(/sqrt/g, ' square root of ');
    const romanUrExpr = cleanEx
      .replace(/\*/g, ' zarb ')
      .replace(/\//g, ' taqseem ')
      .replace(/\+/g, ' jama ')
      .replace(/-/g, ' tafreeq ')
      .replace(/\^2/g, ' ka murabba ')
      .replace(/sqrt/g, ' jazar ');
    const urObj = {
      ur: `${romanUrExpr} برابر ${res} ہے`,
      roman: `${romanUrExpr} barabar ${res} hai`
    };
    const enLine = `${enExpr} equals ${res}.`;
    if (forceUrdu) {
      window.MathsVoice?.speakUrduNow(enLine, urObj, { mood: 'Singing' });
    } else {
      window.MathsVoice?.speak(enLine, urObj, { mood: 'Singing' });
    }
  }

  function render() {
    const stage = document.getElementById('calculator-stage');
    if (!stage) return;

    const buttons = [
      { label: 'C', act: 'clear', cls: 'op' },
      { label: 'DEL', act: 'del', cls: 'op' },
      { label: '(', val: '(', cls: 'op' },
      { label: ')', val: ')', cls: 'op' },
      { label: 'sqrt', val: 'sqrt(', cls: 'fn' },

      { label: 'sin', val: 'sin(', cls: 'fn' },
      { label: 'cos', val: 'cos(', cls: 'fn' },
      { label: 'tan', val: 'tan(', cls: 'fn' },
      { label: 'x^2', val: '^2', cls: 'fn' },
      { label: '÷', val: '/', cls: 'op' },

      { label: '7', val: '7' },
      { label: '8', val: '8' },
      { label: '9', val: '9' },
      { label: '^', val: '^', cls: 'op' },
      { label: '×', val: '*', cls: 'op' },

      { label: '4', val: '4' },
      { label: '5', val: '5' },
      { label: '6', val: '6' },
      { label: 'π', val: 'pi', cls: 'fn' },
      { label: '-', val: '-', cls: 'op' },

      { label: '1', val: '1' },
      { label: '2', val: '2' },
      { label: '3', val: '3' },
      { label: '%', val: '%', cls: 'op' },
      { label: '+', val: '+', cls: 'op' },

      { label: '0', val: '0' },
      { label: '.', val: '.' },
      { label: '00', val: '00' },
      { label: 'Speak Answer', act: 'speak', cls: 'fn' },
      { label: '=', act: 'eq', cls: 'eq' }
    ];

    stage.innerHTML = `
      <div class="calc-layout">
        <div class="calc-shell">
          <div class="calc-screen">
            <div class="calc-expr">${expr || 'Tap buttons or type (e.g. 25 * 4 or sin(30))'}</div>
            <div class="calc-res">${lastResult}</div>
          </div>
          <div class="calc-keys">
            ${buttons.map((b) => `
              <button type="button" class="calc-key ${b.cls || ''}" data-val="${b.val || ''}" data-act="${b.act || ''}">
                ${b.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="clay-card tint-mint">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="assets/animations/loader-cat.svg" alt="Helper cat beside calculator" style="width:64px;height:64px;flex-shrink:0;">
            <div>
              <h3 style="margin:0;">Talking Calculator</h3>
              <p style="margin:4px 0 0;font-size:0.9rem;color:#475569;">Supports Class 10 formulas like <code>sin(30)</code>, <code>sqrt(144)</code>, and <code>pi * 7^2</code>!</p>
            </div>
          </div>

          <div style="margin-top:14px;">
            <strong style="font-size:0.86rem;color:var(--color-primary);">Try Quick Examples:</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
              <button type="button" class="chip-btn" data-preset="12*8">12 × 8</button>
              <button type="button" class="chip-btn" data-preset="144/12">144 ÷ 12</button>
              <button type="button" class="chip-btn" data-preset="sqrt(625)">sqrt(625)</button>
              <button type="button" class="chip-btn" data-preset="sin(30)+cos(60)">sin(30)+cos(60)</button>
              <button type="button" class="chip-btn" data-preset="pi*7^2">Area pi×7^2</button>
            </div>
          </div>

          <div style="margin-top:12px;">
            <button type="button" class="btn btn-soft btn-sm" id="calc-urdu-btn">Speak Answer in Urdu</button>
          </div>

          <h4 style="margin:16px 0 8px;">Calculation History (Click to Reuse)</h4>
          <div style="display:flex;flex-direction:column;gap:6px;max-height:220px;overflow:auto;">
            ${historyList.length === 0
              ? '<div style="color:var(--color-muted-fg);font-size:0.88rem;">No calculations yet. Solve something!</div>'
              : historyList.map((h) => `
                  <button type="button" class="table-row-btn" data-reuse="${h.ex}">
                    <span>${h.ex}</span>
                    <strong style="color:var(--color-primary);">= ${h.res}</strong>
                  </button>
                `).join('')}
          </div>
        </div>
      </div>
    `;

    function computeNow(shouldSpeak, forceUrdu = false) {
      try {
        const res = evaluateMath(expr);
        lastResult = String(res);
        if (expr.trim()) {
          historyList.unshift({ ex: expr, res: lastResult });
          if (historyList.length > 10) historyList.pop();
        }
        if (shouldSpeak) speakResult(expr || '0', lastResult, forceUrdu);
      } catch (err) {
        lastResult = err.message || 'Error';
      }
      render();
    }

    stage.querySelectorAll('.calc-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.act;
        const val = btn.dataset.val;
        if (act === 'clear') {
          expr = '';
          lastResult = '0';
          render();
        } else if (act === 'del') {
          expr = expr.slice(0, -1);
          render();
        } else if (act === 'eq') {
          computeNow(false);
        } else if (act === 'speak') {
          computeNow(true, false);
        } else if (val) {
          expr += val;
          render();
        }
      });
    });

    stage.querySelector('#calc-urdu-btn')?.addEventListener('click', () => {
      computeNow(true, true);
    });

    stage.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        expr = btn.dataset.preset;
        computeNow(true, false);
      });
    });

    stage.querySelectorAll('[data-reuse]').forEach((btn) => {
      btn.addEventListener('click', () => {
        expr = btn.dataset.reuse;
        render();
      });
    });
  }

  function init() {
    render();
    document.addEventListener('keydown', (e) => {
      const calcPanel = document.getElementById('panel-calculator');
      if (!calcPanel || calcPanel.hidden) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

      if ((e.key >= '0' && e.key <= '9') || '+-*/().%^'.includes(e.key)) {
        expr += e.key;
        render();
      } else if (e.key === 'Backspace') {
        expr = expr.slice(0, -1);
        render();
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        try {
          const res = evaluateMath(expr);
          lastResult = String(res);
          historyList.unshift({ ex: expr, res: lastResult });
          if (historyList.length > 10) historyList.pop();
        } catch (err) {
          lastResult = err.message || 'Error';
        }
        render();
      } else if (e.key === 'Escape') {
        expr = '';
        lastResult = '0';
        render();
      }
    });
  }

  window.SmartCalculator = { init, evaluateMath };
})();
