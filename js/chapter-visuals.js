/* ==========================================================================
   Class 10 Chapters — Interactive Visualizers (All 14 Textbook Chapters)
   ========================================================================== */
(function () {
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { [a, b] = [b, a % b]; }
    return a || 1;
  }

  function primeFactorise(n) {
    const factors = [];
    let d = 2;
    let cur = Math.max(2, Math.floor(n));
    while (d * d <= cur) {
      while (cur % d === 0) {
        factors.push(d);
        cur = Math.floor(cur / d);
      }
      d += 1;
    }
    if (cur > 1) factors.push(cur);
    return factors;
  }

  function renderVisualizer(vizType, host) {
    if (!host) return;
    switch (vizType) {
      case 'prime-tree': return vizPrimeTree(host);
      case 'parabola': return vizParabola(host);
      case 'linear-pair': return vizLinearPair(host);
      case 'quadratic-solver': return vizQuadratic(host);
      case 'ap-builder': return vizAP(host);
      case 'bpt-triangle': return vizBPT(host);
      case 'coord-grid': return vizCoord(host);
      case 'trig-triangle': return vizTrig(host);
      case 'heights-tower': return vizHeights(host);
      case 'circle-tangent': return vizCircleTangent(host);
      case 'sector-pizza': return vizSector(host);
      case 'solids-combo': return vizSolids(host);
      case 'stats-bars': return vizStats(host);
      case 'prob-sim': return vizProb(host);
      default:
        host.innerHTML = '<p>Interactive explorer ready!</p>';
    }
  }

  /* Ch 1: Prime Factor Tree & HCF/LCM Lab */
  function vizPrimeTree(host) {
    host.innerHTML = `
      <div class="lab-controls">
        <div class="control-group">
          <label for="ch1-a">Number a (2–500):</label>
          <input id="ch1-a" class="clay-input" type="number" min="2" max="500" value="96">
        </div>
        <div class="control-group">
          <label for="ch1-b">Number b (2–500):</label>
          <input id="ch1-b" class="clay-input" type="number" min="2" max="500" value="404">
        </div>
      </div>
      <div id="ch1-out"></div>
    `;
    const update = () => {
      const a = Math.max(2, Math.min(500, Number(host.querySelector('#ch1-a').value) || 12));
      const b = Math.max(2, Math.min(500, Number(host.querySelector('#ch1-b').value) || 18));
      const fa = primeFactorise(a);
      const fb = primeFactorise(b);
      const hcf = gcd(a, b);
      const lcm = (a * b) / hcf;
      host.querySelector('#ch1-out').innerHTML = `
        <div class="example-box">
          <div><strong>${a}</strong> = ${fa.join(' × ')}</div>
          <div><strong>${b}</strong> = ${fb.join(' × ')}</div>
        </div>
        <div class="hindi-box">
          <strong>HCF(${a}, ${b}) = ${hcf}</strong> | <strong>LCM(${a}, ${b}) = ${lcm}</strong><br>
          Check: HCF × LCM = ${hcf * lcm} and a × b = ${a * b} (Match!)
        </div>
      `;
    };
    host.querySelector('#ch1-a').addEventListener('input', update);
    host.querySelector('#ch1-b').addEventListener('input', update);
    update();
  }

  /* Ch 2: Parabola Zeroes Explorer */
  function vizParabola(host) {
    host.innerHTML = `
      <div class="lab-controls">
        <div class="control-group">
          <label for="ch2-a">a: <span id="ch2-a-v">1</span></label>
          <input id="ch2-a" class="clay-range" type="range" min="-2" max="2" step="1" value="1">
        </div>
        <div class="control-group">
          <label for="ch2-b">b: <span id="ch2-b-v">-3</span></label>
          <input id="ch2-b" class="clay-range" type="range" min="-6" max="6" step="1" value="-3">
        </div>
        <div class="control-group">
          <label for="ch2-c">c: <span id="ch2-c-v">-4</span></label>
          <input id="ch2-c" class="clay-range" type="range" min="-6" max="6" step="1" value="-4">
        </div>
      </div>
      <div id="ch2-out"></div>
    `;
    const update = () => {
      let a = Number(host.querySelector('#ch2-a').value);
      if (a === 0) a = 1;
      const b = Number(host.querySelector('#ch2-b').value);
      const c = Number(host.querySelector('#ch2-c').value);
      host.querySelector('#ch2-a-v').textContent = a;
      host.querySelector('#ch2-b-v').textContent = b;
      host.querySelector('#ch2-c-v').textContent = c;

      const disc = b * b - 4 * a * c;
      const pts = [];
      for (let x = -5; x <= 5; x += 0.25) {
        const y = a * x * x + b * x + c;
        const sx = 140 + x * 24;
        const sy = 100 - y * 8;
        pts.push(`${sx.toFixed(1)},${Math.max(-20, Math.min(220, sy)).toFixed(1)}`);
      }
      let zeroText = '0 real zeroes (does not cross x-axis)';
      if (disc > 0) {
        const r1 = ((-b + Math.sqrt(disc)) / (2 * a)).toFixed(2);
        const r2 = ((-b - Math.sqrt(disc)) / (2 * a)).toFixed(2);
        zeroText = `2 distinct zeroes: x = ${r1} and x = ${r2}`;
      } else if (disc === 0) {
        zeroText = `1 repeated zero: x = ${(-b / (2 * a)).toFixed(2)}`;
      }
      host.querySelector('#ch2-out').innerHTML = `
        <svg viewBox="0 0 280 200" style="width:100%;max-width:340px;background:#fff;border-radius:14px;border:2px solid #93C5FD;margin:0 auto;">
          <line x1="0" y1="100" x2="280" y2="100" stroke="#64748B" stroke-width="2"/>
          <line x1="140" y1="0" x2="140" y2="200" stroke="#64748B" stroke-width="2"/>
          <polyline fill="none" stroke="#2563EB" stroke-width="3" points="${pts.join(' ')}"/>
        </svg>
        <p style="margin-top:8px;font-weight:800;">p(x) = ${a}x² + (${b})x + (${c}) → ${zeroText}</p>
      `;
    };
    ['#ch2-a', '#ch2-b', '#ch2-c'].forEach(id => host.querySelector(id).addEventListener('input', update));
    update();
  }

  /* Ch 3: Linear Pair Comparator */
  function vizLinearPair(host) {
    host.innerHTML = `
      <div class="grid-2" style="gap:10px;margin-bottom:10px;">
        <div class="clay-card" style="padding:10px;">
          <strong>Line 1: a₁x + b₁y = c₁</strong>
          <div style="display:flex;gap:6px;margin-top:6px;">
            <input id="l1a" class="clay-input" type="number" value="1" aria-label="a1" style="width:70px">
            <input id="l1b" class="clay-input" type="number" value="1" aria-label="b1" style="width:70px">
            <input id="l1c" class="clay-input" type="number" value="5" aria-label="c1" style="width:70px">
          </div>
        </div>
        <div class="clay-card" style="padding:10px;">
          <strong>Line 2: a₂x + b₂y = c₂</strong>
          <div style="display:flex;gap:6px;margin-top:6px;">
            <input id="l2a" class="clay-input" type="number" value="2" aria-label="a2" style="width:70px">
            <input id="l2b" class="clay-input" type="number" value="-3" aria-label="b2" style="width:70px">
            <input id="l2c" class="clay-input" type="number" value="4" aria-label="c2" style="width:70px">
          </div>
        </div>
      </div>
      <div id="ch3-out"></div>
    `;
    const update = () => {
      const a1 = Number(host.querySelector('#l1a').value) || 0;
      const b1 = Number(host.querySelector('#l1b').value) || 0;
      const c1 = Number(host.querySelector('#l1c').value) || 0;
      const a2 = Number(host.querySelector('#l2a').value) || 1;
      const b2 = Number(host.querySelector('#l2b').value) || 1;
      const c2 = Number(host.querySelector('#l2c').value) || 1;

      const det = a1 * b2 - a2 * b1;
      let status = '';
      if (Math.abs(det) > 1e-9) {
        const x = ((c1 * b2 - c2 * b1) / det).toFixed(2);
        const y = ((a1 * c2 - a2 * c1) / det).toFixed(2);
        status = `Intersecting Lines (a₁/a₂ ≠ b₁/b₂) → Unique Solution: x = ${x}, y = ${y}`;
      } else if (Math.abs(a1 * c2 - a2 * c1) < 1e-9 && Math.abs(b1 * c2 - b2 * c1) < 1e-9) {
        status = 'Coincident Lines (a₁/a₂ = b₁/b₂ = c₁/c₂) → Infinitely Many Solutions!';
      } else {
        status = 'Parallel Lines (a₁/a₂ = b₁/b₂ ≠ c₁/c₂) → No Solution (Inconsistent)!';
      }
      host.querySelector('#ch3-out').innerHTML = `<div class="hindi-box"><strong>Result:</strong> ${status}</div>`;
    };
    ['#l1a', '#l1b', '#l1c', '#l2a', '#l2b', '#l2c'].forEach(id => host.querySelector(id).addEventListener('input', update));
    update();
  }

  /* Ch 4: Quadratic Discriminant & Roots */
  function vizQuadratic(host) {
    host.innerHTML = `
      <div class="lab-controls">
        <div class="control-group"><label for="q-a">a:</label><input id="q-a" class="clay-input" type="number" value="2" style="width:90px"></div>
        <div class="control-group"><label for="q-b">b:</label><input id="q-b" class="clay-input" type="number" value="-5" style="width:90px"></div>
        <div class="control-group"><label for="q-c">c:</label><input id="q-c" class="clay-input" type="number" value="3" style="width:90px"></div>
      </div>
      <div id="ch4-out"></div>
    `;
    const update = () => {
      const a = Number(host.querySelector('#q-a').value) || 1;
      const b = Number(host.querySelector('#q-b').value) || 0;
      const c = Number(host.querySelector('#q-c').value) || 0;
      const D = b * b - 4 * a * c;
      let msg = '';
      if (D > 0) {
        const r1 = ((-b + Math.sqrt(D)) / (2 * a)).toFixed(3);
        const r2 = ((-b - Math.sqrt(D)) / (2 * a)).toFixed(3);
        msg = `D = ${D} > 0 → Two Distinct Real Roots: x = ${r1} and x = ${r2}`;
      } else if (D === 0) {
        const r = (-b / (2 * a)).toFixed(3);
        msg = `D = 0 → Two Equal Real Roots: x = ${r}`;
      } else {
        msg = `D = ${D} < 0 → No Real Roots`;
      }
      host.querySelector('#ch4-out').innerHTML = `
        <div class="example-box"><strong>Equation:</strong> ${a}x² + (${b})x + (${c}) = 0</div>
        <div class="hindi-box"><strong>Discriminant D = b² − 4ac = ${D}</strong><br>${msg}</div>
      `;
    };
    ['#q-a', '#q-b', '#q-c'].forEach(id => host.querySelector(id).addEventListener('input', update));
    update();
  }

  /* Ch 5: AP Bar-Steps Builder */
  function vizAP(host) {
    host.innerHTML = `
      <div class="lab-controls">
        <div class="control-group"><label for="ap-a">First term a: <span id="ap-a-v">2</span></label><input id="ap-a" class="clay-range" type="range" min="-5" max="15" value="2"></div>
        <div class="control-group"><label for="ap-d">Common diff d: <span id="ap-d-v">3</span></label><input id="ap-d" class="clay-range" type="range" min="-4" max="8" value="3"></div>
        <div class="control-group"><label for="ap-n">Terms n: <span id="ap-n-v">6</span></label><input id="ap-n" class="clay-range" type="range" min="2" max="10" value="6"></div>
      </div>
      <div id="ch5-out"></div>
    `;
    const update = () => {
      const a = Number(host.querySelector('#ap-a').value);
      const d = Number(host.querySelector('#ap-d').value);
      const n = Number(host.querySelector('#ap-n').value);
      host.querySelector('#ap-a-v').textContent = a;
      host.querySelector('#ap-d-v').textContent = d;
      host.querySelector('#ap-n-v').textContent = n;
      const terms = Array.from({ length: n }, (_, i) => a + i * d);
      const an = a + (n - 1) * d;
      const sn = (n / 2) * (2 * a + (n - 1) * d);
      host.querySelector('#ch5-out').innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          ${terms.map((t, i) => `<span class="pill-tag pill-blue">a${i + 1} = ${t}</span>`).join('')}
        </div>
        <div class="hindi-box">
          <strong>a${n} = ${a} + (${n}−1)×(${d}) = ${an}</strong> | <strong>Sum S${n} = ${sn}</strong>
        </div>
      `;
    };
    ['#ap-a', '#ap-d', '#ap-n'].forEach(id => host.querySelector(id).addEventListener('input', update));
    update();
  }

  /* Ch 6: Thales / BPT Triangle Explorer */
  function vizBPT(host) {
    host.innerHTML = `
      <div class="control-group" style="margin-bottom:10px;">
        <label for="bpt-k">Slide Parallel Line DE (Ratio AD/AB = <span id="bpt-kv">50%</span>):</label>
        <input id="bpt-k" class="clay-range" type="range" min="20" max="85" value="50">
      </div>
      <div id="ch6-out"></div>
    `;
    const update = () => {
      const k = Number(host.querySelector('#bpt-k').value) / 100;
      host.querySelector('#bpt-kv').textContent = Math.round(k * 100) + '%';
      const ax = 130, ay = 18, bx = 35, by = 170, cx = 235, cy = 170;
      const dx = ax + (bx - ax) * k, dy = ay + (by - ay) * k;
      const ex = ax + (cx - ax) * k, ey = ay + (cy - ay) * k;
      const ratio = (k / (1 - k)).toFixed(2);
      host.querySelector('#ch6-out').innerHTML = `
        <svg viewBox="0 0 270 190" style="width:100%;max-width:320px;background:#fff;border-radius:14px;border:2px solid #FCD34D;margin:0 auto;">
          <polygon points="${ax},${ay} ${bx},${by} ${cx},${cy}" fill="#DBEAFE" stroke="#2563EB" stroke-width="3"/>
          <line x1="${dx}" y1="${dy}" x2="${ex}" y2="${ey}" stroke="#DB2777" stroke-width="3"/>
          <text x="${ax - 4}" y="${ay - 4}" font-weight="bold" font-size="13">A</text>
          <text x="${bx - 14}" y="${by + 12}" font-weight="bold" font-size="13">B</text>
          <text x="${cx + 4}" y="${cy + 12}" font-weight="bold" font-size="13">C</text>
          <text x="${dx - 15}" y="${dy + 4}" font-weight="bold" font-size="13" fill="#DB2777">D</text>
          <text x="${ex + 5}" y="${ey + 4}" font-weight="bold" font-size="13" fill="#DB2777">E</text>
        </svg>
        <p style="margin-top:8px;font-weight:800;">DE ∥ BC → AD / DB = AE / EC = <strong>${ratio}</strong> (Always Equal!)</p>
      `;
    };
    host.querySelector('#bpt-k').addEventListener('input', update);
    update();
  }

  /* Ch 7: Coordinate Distance & Section Point */
  function vizCoord(host) {
    host.innerHTML = `
      <div class="lab-controls">
        <div class="control-group"><label for="c-x1">x₁:</label><input id="c-x1" class="clay-input" type="number" min="0" max="8" value="1" style="width:72px"></div>
        <div class="control-group"><label for="c-y1">y₁:</label><input id="c-y1" class="clay-input" type="number" min="0" max="8" value="2" style="width:72px"></div>
        <div class="control-group"><label for="c-x2">x₂:</label><input id="c-x2" class="clay-input" type="number" min="0" max="8" value="5" style="width:72px"></div>
        <div class="control-group"><label for="c-y2">y₂:</label><input id="c-y2" class="clay-input" type="number" min="0" max="8" value="5" style="width:72px"></div>
      </div>
      <div id="ch7-out"></div>
    `;
    const update = () => {
      const x1 = Number(host.querySelector('#c-x1').value) || 0;
      const y1 = Number(host.querySelector('#c-y1').value) || 0;
      const x2 = Number(host.querySelector('#c-x2').value) || 0;
      const y2 = Number(host.querySelector('#c-y2').value) || 0;
      const dist = Math.hypot(x2 - x1, y2 - y1).toFixed(2);
      const mx = ((x1 + x2) / 2).toFixed(1);
      const my = ((y1 + y2) / 2).toFixed(1);
      const sx1 = 25 + x1 * 24, sy1 = 195 - y1 * 20;
      const sx2 = 25 + x2 * 24, sy2 = 195 - y2 * 20;
      const smx = 25 + ((x1 + x2) / 2) * 24, smy = 195 - ((y1 + y2) / 2) * 20;
      host.querySelector('#ch7-out').innerHTML = `
        <svg viewBox="0 0 250 215" style="width:100%;max-width:300px;background:#fff;border-radius:14px;border:2px solid #F9A8D4;margin:0 auto;">
          <line x1="25" y1="15" x2="25" y2="195" stroke="#94A3B8" stroke-width="2"/>
          <line x1="25" y1="195" x2="235" y2="195" stroke="#94A3B8" stroke-width="2"/>
          <line x1="${sx1}" y1="${sy1}" x2="${sx2}" y2="${sy1}" stroke="#CBD5E1" stroke-dasharray="4" stroke-width="2"/>
          <line x1="${sx2}" y1="${sy1}" x2="${sx2}" y2="${sy2}" stroke="#CBD5E1" stroke-dasharray="4" stroke-width="2"/>
          <line x1="${sx1}" y1="${sy1}" x2="${sx2}" y2="${sy2}" stroke="#2563EB" stroke-width="3"/>
          <circle cx="${sx1}" cy="${sy1}" r="5" fill="#DB2777"/>
          <circle cx="${sx2}" cy="${sy2}" r="5" fill="#DB2777"/>
          <circle cx="${smx}" cy="${smy}" r="5" fill="#15803D"/>
        </svg>
        <div class="hindi-box">Distance PQ = <strong>${dist}</strong> | Mid-point M = <strong>(${mx}, ${my})</strong></div>
      `;
    };
    ['#c-x1', '#c-y1', '#c-x2', '#c-y2'].forEach(id => host.querySelector(id).addEventListener('input', update));
    update();
  }

  /* Ch 8: Trig Right Triangle Explorer */
  function vizTrig(host) {
    host.innerHTML = `
      <div class="control-group" style="margin-bottom:10px;">
        <label for="trig-deg">Angle θ: <span id="trig-deg-v">30°</span></label>
        <input id="trig-deg" class="clay-range" type="range" min="15" max="75" value="30">
      </div>
      <div id="ch8-out"></div>
    `;
    const update = () => {
      const deg = Number(host.querySelector('#trig-deg').value);
      host.querySelector('#trig-deg-v').textContent = deg + '°';
      const rad = (deg * Math.PI) / 180;
      const sinV = Math.sin(rad).toFixed(3);
      const cosV = Math.cos(rad).toFixed(3);
      const tanV = Math.tan(rad).toFixed(3);
      const base = 150;
      const opp = Math.min(130, Math.round(base * Math.tan(rad)));
      const bx = 40, by = 165, cx = bx + base, ay = by - opp;
      host.querySelector('#ch8-out').innerHTML = `
        <svg viewBox="0 0 240 185" style="width:100%;max-width:290px;background:#fff;border-radius:14px;border:2px solid #86EFAC;margin:0 auto;">
          <polygon points="${bx},${by} ${cx},${by} ${cx},${ay}" fill="#DCFCE7" stroke="#15803D" stroke-width="3"/>
          <text x="${bx + 12}" y="${by - 8}" font-weight="bold" font-size="13">${deg}°</text>
          <text x="${cx + 4}" y="${(by + ay) / 2}" font-weight="bold" font-size="12" fill="#DB2777">Opp</text>
          <text x="${(bx + cx) / 2 - 12}" y="${by + 15}" font-weight="bold" font-size="12" fill="#2563EB">Adj</text>
        </svg>
        <div class="hindi-box">
          sin(${deg}°) = <strong>${sinV}</strong> | cos(${deg}°) = <strong>${cosV}</strong> | tan(${deg}°) = <strong>${tanV}</strong><br>
          Identity check: sin²θ + cos²θ = <strong>${(Math.sin(rad) ** 2 + Math.cos(rad) ** 2).toFixed(2)}</strong>
        </div>
      `;
    };
    host.querySelector('#trig-deg').addEventListener('input', update);
    update();
  }

  /* Ch 9: Heights & Distances Tower Simulator */
  function vizHeights(host) {
    host.innerHTML = `
      <div class="lab-controls">
        <div class="control-group"><label for="h-dist">Distance from tower (m): <span id="h-dist-v">15</span></label><input id="h-dist" class="clay-range" type="range" min="5" max="50" value="15"></div>
        <div class="control-group"><label for="h-ang">Angle of Elevation: <span id="h-ang-v">60°</span></label><input id="h-ang" class="clay-range" type="range" min="15" max="75" step="15" value="60"></div>
      </div>
      <div id="ch9-out"></div>
    `;
    const update = () => {
      const d = Number(host.querySelector('#h-dist').value);
      const ang = Number(host.querySelector('#h-ang').value);
      host.querySelector('#h-dist-v').textContent = d;
      host.querySelector('#h-ang-v').textContent = ang + '°';
      const height = (d * Math.tan((ang * Math.PI) / 180)).toFixed(2);
      host.querySelector('#ch9-out').innerHTML = `
        <div class="hindi-box">
          Tower Height = Distance × tan(${ang}°) = ${d} × tan(${ang}°) = <strong>${height} m</strong>!
        </div>
      `;
    };
    host.querySelector('#h-dist').addEventListener('input', update);
    host.querySelector('#h-ang').addEventListener('input', update);
    update();
  }

  /* Ch 10: Circle & Equal Tangents */
  function vizCircleTangent(host) {
    host.innerHTML = `
      <div class="control-group" style="margin-bottom:10px;">
        <label for="tan-dist">External Point P Distance OP (Radius r = 5 cm): <span id="tan-dist-v">13 cm</span></label>
        <input id="tan-dist" class="clay-range" type="range" min="6" max="20" value="13">
      </div>
      <div id="ch10-out"></div>
    `;
    const update = () => {
      const r = 5;
      const op = Number(host.querySelector('#tan-dist').value);
      host.querySelector('#tan-dist-v').textContent = op + ' cm';
      const pq = Math.sqrt(op * op - r * r).toFixed(2);
      host.querySelector('#ch10-out').innerHTML = `
        <svg viewBox="0 0 280 150" style="width:100%;max-width:320px;background:#fff;border-radius:14px;border:2px solid #FCD34D;margin:0 auto;">
          <circle cx="80" cy="75" r="42" fill="#FEF3C7" stroke="#2563EB" stroke-width="3"/>
          <circle cx="80" cy="75" r="4" fill="#0F172A"/>
          <line x1="80" y1="75" x2="100" y2="38" stroke="#15803D" stroke-width="2.5"/>
          <line x1="80" y1="75" x2="100" y2="112" stroke="#15803D" stroke-width="2.5"/>
          <line x1="100" y1="38" x2="230" y2="75" stroke="#DB2777" stroke-width="3"/>
          <line x1="100" y1="112" x2="230" y2="75" stroke="#DB2777" stroke-width="3"/>
          <circle cx="230" cy="75" r="5" fill="#DB2777"/>
          <text x="68" y="80" font-weight="bold" font-size="12">O</text>
          <text x="98" y="30" font-weight="bold" font-size="12">Q</text>
          <text x="98" y="128" font-weight="bold" font-size="12">R</text>
          <text x="237" y="79" font-weight="bold" font-size="12">P</text>
        </svg>
        <div class="hindi-box">Tangent Length PQ = PR = √(${op}² − 5²) = <strong>${pq} cm</strong> (Always equal!)</div>
      `;
    };
    host.querySelector('#tan-dist').addEventListener('input', update);
    update();
  }

  /* Ch 11: Pizza Sector Slicer */
  function vizSector(host) {
    host.innerHTML = `
      <div class="lab-controls">
        <div class="control-group"><label for="sec-r">Radius r (cm): <span id="sec-rv">7</span></label><input id="sec-r" class="clay-range" type="range" min="3" max="21" value="7"></div>
        <div class="control-group"><label for="sec-a">Sector Angle θ: <span id="sec-av">60°</span></label><input id="sec-a" class="clay-range" type="range" min="15" max="330" step="15" value="60"></div>
      </div>
      <div id="ch11-out"></div>
    `;
    const update = () => {
      const r = Number(host.querySelector('#sec-r').value);
      const deg = Number(host.querySelector('#sec-a').value);
      host.querySelector('#sec-rv').textContent = r;
      host.querySelector('#sec-av').textContent = deg + '°';
      const area = ((deg / 360) * Math.PI * r * r).toFixed(2);
      const arc = ((deg / 360) * 2 * Math.PI * r).toFixed(2);
      const rad = (deg * Math.PI) / 180;
      const x = 80 + 55 * Math.cos(rad);
      const y = 80 + 55 * Math.sin(rad);
      const largeArc = deg > 180 ? 1 : 0;
      host.querySelector('#ch11-out').innerHTML = `
        <svg viewBox="0 0 160 160" style="width:140px;height:140px;margin:0 auto;">
          <circle cx="80" cy="80" r="55" fill="#EFF6FF" stroke="#93C5FD" stroke-width="3"/>
          <path d="M 80 80 L 135 80 A 55 55 0 ${largeArc} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
        </svg>
        <div class="hindi-box">Sector Area = <strong>${area} cm²</strong> | Arc Length = <strong>${arc} cm</strong></div>
      `;
    };
    host.querySelector('#sec-r').addEventListener('input', update);
    host.querySelector('#sec-a').addEventListener('input', update);
    update();
  }

  /* Ch 12: Solids Combination Calculator */
  function vizSolids(host) {
    host.innerHTML = `
      <div class="lab-controls">
        <div class="control-group"><label for="sol-r">Radius r (cm):</label><input id="sol-r" class="clay-input" type="number" min="1" max="20" value="3.5" step="0.5" style="width:100px"></div>
        <div class="control-group"><label for="sol-h">Cone Height h (cm):</label><input id="sol-h" class="clay-input" type="number" min="1" max="30" value="4" step="0.5" style="width:100px"></div>
      </div>
      <div id="ch12-out"></div>
    `;
    const update = () => {
      const r = Math.max(0.5, Number(host.querySelector('#sol-r').value) || 3.5);
      const h = Math.max(0.5, Number(host.querySelector('#sol-h').value) || 4);
      const l = Math.sqrt(r * r + h * h);
      const tsaToy = (2 * Math.PI * r * r + Math.PI * r * l).toFixed(2);
      const volToy = ((2 / 3) * Math.PI * r * r * r + (1 / 3) * Math.PI * r * r * h).toFixed(2);
      host.querySelector('#ch12-out').innerHTML = `
        <div class="hindi-box">
          <strong>Lattu Toy (Cone + Hemisphere):</strong><br>
          Slant height l = ${l.toFixed(2)} cm<br>
          Total Surface Area (2πr² + πrl) = <strong>${tsaToy} cm²</strong><br>
          Total Volume ((2/3)πr³ + (1/3)πr²h) = <strong>${volToy} cm³</strong>
        </div>
      `;
    };
    host.querySelector('#sol-r').addEventListener('input', update);
    host.querySelector('#sol-h').addEventListener('input', update);
    update();
  }

  /* Ch 13: Statistics Explorer */
  function vizStats(host) {
    host.innerHTML = `
      <div class="control-group" style="margin-bottom:10px;">
        <label for="st-nums">Enter numbers (comma separated):</label>
        <input id="st-nums" class="clay-input" type="text" value="10, 20, 20, 30, 40, 50, 20">
      </div>
      <div id="ch13-out"></div>
    `;
    const update = () => {
      const nums = host.querySelector('#st-nums').value
        .split(',')
        .map(s => parseFloat(s.trim()))
        .filter(n => Number.isFinite(n));
      if (!nums.length) return;
      const mean = (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2);
      const sorted = [...nums].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      const median = sorted.length % 2 ? sorted[mid] : ((sorted[mid - 1] + sorted[mid]) / 2);
      const freq = {};
      nums.forEach(n => { freq[n] = (freq[n] || 0) + 1; });
      const mode = Object.keys(freq).sort((a, b) => freq[b] - freq[a])[0];
      host.querySelector('#ch13-out').innerHTML = `
        <div class="hindi-box">
          Mean = <strong>${mean}</strong> | Median = <strong>${median}</strong> | Mode = <strong>${mode}</strong>
        </div>
      `;
    };
    host.querySelector('#st-nums').addEventListener('input', update);
    update();
  }

  /* Ch 14: Probability Simulator */
  function vizProb(host) {
    let trials = 0;
    let sixes = 0;
    let heads = 0;
    host.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <button type="button" id="roll-die-btn" class="btn btn-primary btn-sm">Roll Fair Die (1–6)</button>
        <button type="button" id="toss-coin-btn" class="btn btn-secondary btn-sm">Toss Coin (H/T)</button>
        <button type="button" id="reset-prob-btn" class="btn btn-soft btn-sm">Reset</button>
      </div>
      <div id="ch14-out" class="hindi-box">Click Roll Die or Toss Coin to compare experimental vs theoretical probability!</div>
    `;
    const out = host.querySelector('#ch14-out');
    host.querySelector('#roll-die-btn').addEventListener('click', () => {
      const face = Math.floor(Math.random() * 6) + 1;
      trials += 1;
      if (face === 6) sixes += 1;
      out.innerHTML = `Rolled <strong>${face}</strong>! Trials: ${trials}, Sixes: ${sixes} (Experimental P(6) = ${(sixes / trials).toFixed(2)}, Theoretical = 1/6 ≈ 0.17)`;
    });
    host.querySelector('#toss-coin-btn').addEventListener('click', () => {
      const side = Math.random() < 0.5 ? 'Heads (H)' : 'Tails (T)';
      trials += 1;
      if (side.startsWith('H')) heads += 1;
      out.innerHTML = `Got <strong>${side}</strong>! Trials: ${trials}, Heads: ${heads} (Experimental P(H) = ${(heads / trials).toFixed(2)}, Theoretical = 0.50)`;
    });
    host.querySelector('#reset-prob-btn').addEventListener('click', () => {
      trials = 0; sixes = 0; heads = 0;
      out.textContent = 'Reset! Click Roll Die or Toss Coin to start.';
    });
  }

  window.ChapterVisuals = { render: renderVisualizer };
})();
