/**
 * Maths Buddy — Step-by-Step Animated SVG Concept Theater Engine
 * Renders distinct, step-reactive animated SVGs (viewBox="0 0 520 260")
 * for EVERY single concept (42 concepts x 4 steps = 168 visual frames) across Class 10 Chapters 1-14.
 */
(function () {
  function svgWrap(body, bg = '#F8FAFF') {
    return `<svg viewBox="0 0 520 260" width="100%" height="100%" role="img" aria-label="Animated concept illustration" style="display:block;border-radius:16px;background:${bg};font-family:'Nunito','Baloo 2',sans-serif;">
      <defs>
        <marker id="arrBlue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#4F46E5"/></marker>
        <marker id="arrOrange" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F97316"/></marker>
        <marker id="arrGreen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#10B981"/></marker>
      </defs>
      ${body}
    </svg>`;
  }

  function pill(x, y, w, h, text, fill = '#EEF2FF', stroke = '#4F46E5', textCol = '#1E1B4B', cls = 'svg-pop', fs = 14) {
    return `<g class="${cls}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
      <text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${textCol}">${text}</text>
    </g>`;
  }

  function node(cx, cy, r, label, fill = '#4F46E5', textCol = '#FFFFFF', cls = 'svg-pop', fs = 15) {
    return `<g class="${cls}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#FFFFFF" stroke-width="2.5"/>
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${textCol}">${label}</text>
    </g>`;
  }

  function axes(ox = 260, oy = 145) {
    return `
      <line x1="40" y1="${oy}" x2="480" y2="${oy}" stroke="#94A3B8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <line x1="${ox}" y1="245" x2="${ox}" y2="20" stroke="#94A3B8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="486" y="${oy + 5}" font-size="13" font-weight="800" fill="#475569">X</text>
      <text x="${ox + 8}" y="26" font-size="13" font-weight="800" fill="#475569">Y</text>
    `;
  }

  const RENDERERS = {
    /* ==================== CHAPTER 1: REAL NUMBERS ==================== */
    ch1_factor_tree(s) {
      let b = pill(16, 12, 230, 28, 'Prime Factor Tree of 140', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-slide', 13);
      b += node(260, 48, 24, '140', '#1E293B', '#FFF', 'svg-pop', 15);
      if (s === 0) {
        b += pill(60, 110, 400, 46, 'Primes = 2, 3, 5, 7, 11 ... (Indivisible LEGO Blocks!)', '#FEF3C7', '#D97706', '#78350F', 'svg-pop', 14);
        b += pill(90, 178, 340, 42, 'Every Composite Number = Unique Product of Primes', '#DCFCE7', '#16A34A', '#14532D', 'svg-slide', 13);
      }
      if (s >= 1) {
        b += `<line x1="245" y1="68" x2="180" y2="102" stroke="#64748B" stroke-width="2.5" class="svg-draw"/>
              <line x1="275" y1="68" x2="340" y2="102" stroke="#64748B" stroke-width="2.5" class="svg-draw"/>`;
        b += node(175, 112, 21, '2', '#10B981', '#FFF', 'svg-pop');
        b += node(345, 112, 22, '70', '#F59E0B', '#FFF', 'svg-pop');
        b += `<line x1="330" y1="130" x2="275" y2="164" stroke="#64748B" stroke-width="2.5" class="svg-draw"/>
              <line x1="360" y1="130" x2="410" y2="164" stroke="#64748B" stroke-width="2.5" class="svg-draw"/>`;
        b += node(270, 174, 21, '2', '#10B981', '#FFF', 'svg-pop');
        b += node(415, 174, 22, '35', '#F59E0B', '#FFF', 'svg-pop');
        b += `<line x1="402" y1="192" x2="365" y2="222" stroke="#64748B" stroke-width="2.5" class="svg-draw"/>
              <line x1="428" y1="192" x2="465" y2="222" stroke="#64748B" stroke-width="2.5" class="svg-draw"/>`;
        b += node(360, 232, 19, '5', '#10B981', '#FFF', 'svg-pop');
        b += node(468, 232, 19, '7', '#10B981', '#FFF', 'svg-pop');
      }
      if (s >= 2) {
        b += pill(22, 154, 200, 38, '140 = 2^2 × 5 × 7', '#EEF2FF', '#4F46E5', '#312E81', 'svg-pulse', 15);
      }
      if (s >= 3) {
        b += pill(22, 206, 260, 38, 'No 5 in 6^n => Never ends in 0!', '#FEE2E2', '#DC2626', '#7F1D1D', 'svg-pop', 13);
      }
      return svgWrap(b, '#F0F9FF');
    },

    ch1_hcf_lcm(s) {
      let b = pill(35, 22, 200, 44, '6 = 2^1 × 3^1', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-pop', 16);
      b += pill(285, 22, 200, 44, '20 = 2^2 × 5^1', '#FCE7F3', '#DB2777', '#831843', 'svg-pop', 16);
      if (s >= 1) {
        b += pill(35, 92, 210, 56, 'HCF: Common Smallest -> 2^1 = 2', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 13);
      }
      if (s >= 2) {
        b += pill(265, 92, 220, 56, 'LCM: All Highest -> 2^2×3×5 = 60', '#FEF3C7', '#D97706', '#78350F', 'svg-pulse', 13);
      }
      if (s >= 3) {
        b += pill(60, 178, 400, 54, 'HCF(2) × LCM(60) = 120   ==   6 × 20 = 120!', '#EEF2FF', '#4F46E5', '#312E81', 'svg-pop', 15);
      }
      return svgWrap(b, '#F8FAFC');
    },

    ch1_irrational(s) {
      let b = pill(110, 16, 300, 34, 'Contradiction Proof for sqrt(2)', '#EDE9FE', '#7C3AED', '#4C1D95', 'svg-slide', 14);
      const boxes = [
        ['1. Prime Rule', 'p | a^2  =>  p | a', '#DBEAFE', '#2563EB'],
        ['2. Assume Opposite', 'sqrt(2) = a/b (coprime)', '#FEF3C7', '#D97706'],
        ['3. Square & Trap 2', '2 | a  AND  2 | b!', '#FFEDD5', '#EA580C'],
        ['4. CONTRADICTION!', 'sqrt(2) is IRRATIONAL!', '#FEE2E2', '#DC2626']
      ];
      boxes.forEach((bx, idx) => {
        if (idx <= s) {
          const x = idx % 2 === 0 ? 32 : 272;
          const y = idx < 2 ? 70 : 162;
          b += `<g class="${idx === s ? 'svg-pulse' : 'svg-pop'}">
            <rect x="${x}" y="${y}" width="216" height="72" rx="14" fill="${bx[2]}" stroke="${bx[3]}" stroke-width="2.5"/>
            <text x="${x + 108}" y="${y + 28}" text-anchor="middle" font-size="13" font-weight="800" fill="${bx[3]}">${bx[0]}</text>
            <text x="${x + 108}" y="${y + 52}" text-anchor="middle" font-size="14" font-weight="800" fill="#1E293B">${bx[1]}</text>
          </g>`;
        }
      });
      return svgWrap(b, '#FAF5FF');
    },

    /* ==================== CHAPTER 2: POLYNOMIALS ==================== */
    ch2_geometrical_zeroes(s) {
      let b = axes(260, 175);
      if (s === 0) {
        b += `<line x1="120" y1="225" x2="380" y2="55" stroke="#4F46E5" stroke-width="3.5" class="svg-draw"/>`;
        b += node(196, 175, 9, '', '#EF4444', '#FFF', 'svg-pulse');
        b += pill(18, 16, 260, 32, 'Line cuts X-axis once => 1 Zero', '#EEF2FF', '#4F46E5', '#312E81', 'svg-pop', 13);
      } else if (s === 1) {
        b += `<path d="M 140 50 Q 260 295 380 50" fill="none" stroke="#EC4899" stroke-width="4" class="svg-draw"/>`;
        b += node(192, 175, 9, '', '#10B981', '#FFF', 'svg-pulse');
        b += node(328, 175, 9, '', '#10B981', '#FFF', 'svg-pulse');
        b += pill(18, 16, 290, 32, 'Parabola cuts X-axis twice => 2 Zeroes', '#FCE7F3', '#DB2777', '#831843', 'svg-pop', 13);
      } else if (s === 2) {
        b += `<path d="M 75 55 Q 150 295 225 55" fill="none" stroke="#10B981" stroke-width="3" class="svg-draw"/>`;
        b += `<path d="M 215 65 Q 290 285 365 65" fill="none" stroke="#F59E0B" stroke-width="3" class="svg-draw"/>`;
        b += `<path d="M 355 45 Q 425 215 490 45" fill="none" stroke="#EF4444" stroke-width="3" class="svg-draw"/>`;
        b += pill(45, 16, 125, 28, '2 Cuts (2)', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 12);
        b += pill(198, 16, 130, 28, '1 Touch (1)', '#FEF3C7', '#D97706', '#78350F', 'svg-pop', 12);
        b += pill(355, 16, 135, 28, 'Floating (0)', '#FEE2E2', '#DC2626', '#7F1D1D', 'svg-pop', 12);
      } else {
        b += `<path d="M 80 65 Q 165 235 245 65" fill="none" stroke="#10B981" stroke-width="4" class="svg-draw"/>`;
        b += `<path d="M 285 210 Q 370 40 455 210" fill="none" stroke="#F97316" stroke-width="4" class="svg-draw"/>`;
        b += pill(72, 18, 175, 32, 'a > 0: Opens UP', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 13);
        b += pill(282, 18, 185, 32, 'a < 0: Opens DOWN', '#FFEDD5', '#EA580C', '#9A3412', 'svg-pop', 13);
      }
      return svgWrap(b, '#FFF5F7');
    },

    ch2_coeff_relation(s) {
      let b = pill(100, 18, 320, 44, 'p(x) = a x^2  +  b x  +  c', '#EEF2FF', '#4F46E5', '#1E1B4B', 'svg-pop', 18);
      if (s >= 1) b += pill(34, 92, 212, 54, 'Sum: alpha + beta = -b / a', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 14);
      if (s >= 2) b += pill(274, 92, 212, 54, 'Product: alpha × beta = c / a', '#FEF3C7', '#D97706', '#78350F', 'svg-pulse', 14);
      if (s >= 3) {
        b += pill(45, 176, 430, 56, 'x^2 - 2x - 8  ->  Zeroes 4 & -2  |  Sum = 2, Prod = -8!', '#FCE7F3', '#DB2777', '#831843', 'svg-pop', 14);
      }
      return svgWrap(b, '#FDF2F8');
    },

    ch2_build_poly(s) {
      let b = pill(50, 20, 190, 44, 'Sum S = alpha + beta', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-pop', 14);
      b += pill(280, 20, 190, 44, 'Prod P = alpha × beta', '#FCE7F3', '#DB2777', '#831843', 'svg-pop', 14);
      if (s >= 1) {
        b += `<line x1="145" y1="66" x2="230" y2="106" stroke="#4F46E5" stroke-width="2.5" marker-end="url(#arrBlue)"/>
              <line x1="375" y1="66" x2="290" y2="106" stroke="#4F46E5" stroke-width="2.5" marker-end="url(#arrBlue)"/>`;
        b += pill(105, 108, 310, 48, 'p(x) = k [ x^2 - Sx + P ]', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 17);
      }
      if (s >= 2) {
        b += pill(45, 182, 430, 48, 'S = 1/4, P = -1  (Pick k = 4)  =>  4x^2 - x - 4', '#FEF3C7', '#D97706', '#78350F', 'svg-pop', 14);
      }
      return svgWrap(b, '#F0FDF4');
    },

    /* ==================== CHAPTER 3: LINEAR PAIRS ==================== */
    ch3_lines_cases(s) {
      let b = axes(260, 145);
      if (s === 0) {
        b += `<line x1="100" y1="220" x2="420" y2="55" stroke="#4F46E5" stroke-width="4" class="svg-draw"/>`;
        b += `<line x1="115" y1="55" x2="415" y2="220" stroke="#EC4899" stroke-width="4" class="svg-draw"/>`;
        b += node(262, 136, 10, '', '#10B981', '#FFF', 'svg-pulse');
        b += pill(18, 14, 290, 32, 'a1/a2 != b1/b2 -> 1 Unique Crossing!', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 13);
      } else if (s === 1) {
        b += `<line x1="100" y1="210" x2="410" y2="70" stroke="#4F46E5" stroke-width="4" class="svg-draw"/>`;
        b += `<line x1="100" y1="165" x2="410" y2="25" stroke="#F97316" stroke-width="4" class="svg-draw"/>`;
        b += pill(18, 14, 315, 32, 'a1/a2 = b1/b2 != c1/c2 -> Parallel (0 Sol)', '#FEE2E2', '#DC2626', '#7F1D1D', 'svg-pop', 13);
      } else if (s === 2) {
        b += `<line x1="100" y1="215" x2="420" y2="60" stroke="#4F46E5" stroke-width="9" opacity="0.45" class="svg-draw"/>`;
        b += `<line x1="100" y1="215" x2="420" y2="60" stroke="#10B981" stroke-width="3.5" stroke-dasharray="10 6" class="svg-draw"/>`;
        b += pill(18, 14, 325, 32, 'a1/a2 = b1/b2 = c1/c2 -> Coincident (Infinite)', '#EEF2FF', '#4F46E5', '#312E81', 'svg-pop', 13);
      } else {
        b = pill(40, 42, 440, 56, 'CONSISTENT = Intersecting (1) OR Coincident (Infinite)', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 14);
        b += pill(40, 140, 440, 56, 'INCONSISTENT = Parallel Lines (Zero Solutions!)', '#FEE2E2', '#DC2626', '#7F1D1D', 'svg-pulse', 15);
      }
      return svgWrap(b, '#F0FDF4');
    },

    ch3_substitution(s) {
      let b = pill(30, 18, 210, 40, 'Eq 1: x + y = 14', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-pop', 15);
      b += pill(280, 18, 210, 40, 'Eq 2: x - y = 4', '#FCE7F3', '#DB2777', '#831843', 'svg-pop', 15);
      if (s >= 0) b += pill(150, 74, 220, 38, 'Isolate: x = 4 + y', '#FEF3C7', '#D97706', '#78350F', 'svg-pulse', 15);
      if (s >= 1) b += pill(90, 128, 340, 40, 'Plug into Eq 1: (4 + y) + y = 14', '#EDE9FE', '#7C3AED', '#4C1D95', 'svg-pop', 15);
      if (s >= 2) b += pill(50, 186, 185, 44, '2y = 10  =>  y = 5', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 15);
      if (s >= 3) b += pill(265, 186, 215, 44, 'x = 4 + 5 = 9  (9, 5)!', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 15);
      return svgWrap(b, '#F8FAFC');
    },

    ch3_elimination(s) {
      let b = pill(50, 18, 200, 38, '2x + 3y = 11', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-pop', 15);
      b += pill(270, 18, 200, 38, 'x - 2y = 2  (× 2)', '#FFEDD5', '#EA580C', '#9A3412', 'svg-pop', 15);
      if (s >= 0) b += pill(95, 72, 330, 38, 'Match 2x:  2x + 3y = 11   &   2x - 4y = 4', '#EEF2FF', '#4F46E5', '#312E81', 'svg-slide', 14);
      if (s >= 1) b += pill(95, 126, 330, 42, 'Subtract -> 2x cancels!  7y = 7 => y = 1', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 14);
      if (s === 2) b += pill(135, 186, 250, 44, 'Put y = 1 => x = 4!  (4, 1)', '#FEF3C7', '#D97706', '#78350F', 'svg-pop', 16);
      if (s >= 3) b += pill(38, 186, 444, 44, 'Special: 0 = 0 (Infinite)  |  0 = 5 (No Solution!)', '#FCE7F3', '#DB2777', '#831843', 'svg-pop', 14);
      return svgWrap(b, '#FFFBEB');
    },

    /* ==================== CHAPTER 4: QUADRATIC EQUATIONS ==================== */
    ch4_standard_form(s) {
      let b = pill(85, 22, 350, 48, 'a x^2  +  b x  +  c  =  0   (a != 0)', '#FEF3C7', '#D97706', '#78350F', 'svg-pop', 17);
      if (s === 0) {
        b += pill(45, 108, 190, 52, 'Highest Power = 2', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 15);
        b += pill(275, 108, 200, 52, 'a Cannot Be 0!', '#FEE2E2', '#DC2626', '#7F1D1D', 'svg-pulse', 15);
      } else if (s === 1) {
        b += pill(60, 102, 400, 44, '(x + 1)^2 = 2(x - 3)  =>  x^2 + 7 = 0', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-slide', 15);
        b += pill(115, 168, 290, 42, 'x^2 Survives => YES, Quadratic!', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 15);
      } else if (s === 2) {
        b += `<rect x="135" y="96" width="250" height="100" rx="12" fill="#DBEAFE" stroke="#2563EB" stroke-width="3" class="svg-pop"/>
              <text x="260" y="150" text-anchor="middle" font-size="16" font-weight="800" fill="#1E3A8A">Hall Area = 300 m^2</text>
              <text x="260" y="90" text-anchor="middle" font-size="14" font-weight="800" fill="#4F46E5">Length = 2x + 1</text>
              <text x="95" y="150" text-anchor="middle" font-size="14" font-weight="800" fill="#EA580C">Width = x</text>`;
        b += pill(120, 210, 280, 34, '2x^2 + x - 300 = 0', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 14);
      } else {
        b += pill(60, 110, 400, 56, 'Roots of Equation  ===  Zeroes of Polynomial!', '#EDE9FE', '#7C3AED', '#4C1D95', 'svg-pulse', 15);
      }
      return svgWrap(b, '#FFFBEB');
    },

    ch4_factorisation(s) {
      let b = pill(110, 16, 300, 40, '2x^2  -  5x  +  3  =  0', '#FEF3C7', '#D97706', '#78350F', 'svg-pop', 17);
      if (s >= 0) b += pill(55, 72, 410, 38, 'Find p, q:   p × q = 2×3 = 6   AND   p + q = -5', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-slide', 14);
      if (s >= 1) b += pill(85, 124, 350, 38, 'Split -5x  =>  2x^2 - 2x - 3x + 3 = 0', '#FCE7F3', '#DB2777', '#831843', 'svg-pulse', 15);
      if (s >= 2) b += pill(85, 174, 350, 36, 'Group -> 2x(x-1) - 3(x-1) = (2x-3)(x-1) = 0', '#EDE9FE', '#7C3AED', '#4C1D95', 'svg-pop', 13);
      if (s >= 3) b += pill(135, 220, 250, 32, 'Roots:  x = 3/2   or   x = 1!', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 14);
      return svgWrap(b, '#FFFBEB');
    },

    ch4_discriminant(s) {
      let b = pill(145, 16, 230, 44, 'D  =  b^2  -  4ac', '#EEF2FF', '#4F46E5', '#1E1B4B', 'svg-pulse', 18);
      if (s >= 1) {
        b += pill(18, 84, 152, 58, 'D > 0: 2 Distinct', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 13);
        b += pill(184, 84, 152, 58, 'D = 0: 2 Equal', '#FEF3C7', '#D97706', '#78350F', 'svg-pop', 13);
        b += pill(350, 84, 152, 58, 'D < 0: No Real', '#FEE2E2', '#DC2626', '#7F1D1D', 'svg-pop', 13);
      }
      if (s >= 2) {
        b += pill(75, 162, 370, 44, 'x  =  ( -b  ±  sqrt(b^2 - 4ac) ) / (2a)', '#EDE9FE', '#7C3AED', '#4C1D95', 'svg-pulse', 15);
      }
      if (s >= 3) {
        b += pill(85, 216, 350, 34, 'x^2+4x-5=0 -> D=36 -> x = 1, -5!', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 13);
      }
      return svgWrap(b, '#F8FAFF');
    },

    /* ==================== CHAPTER 5: ARITHMETIC PROGRESSIONS ==================== */
    ch5_ap_stairs(s) {
      let b = '';
      const vals = s === 1 ? [100, 70, 40, 10] : s === 3 ? [3, 1, -1, -3] : [2, 5, 8, 11];
      const stepLbl = s === 1 ? 'd = -30' : s === 3 ? 'd = -2' : 'd = +3';
      vals.forEach((v, i) => {
        const h = s === 1 || s === 3 ? 120 - i * 24 : 44 + i * 28;
        const x = 60 + i * 105;
        const y = 215 - h;
        b += `<rect x="${x}" y="${y}" width="80" height="${h}" rx="10" fill="${i === 0 ? '#4F46E5' : '#14B8A6'}" class="svg-pop"/>
              <text x="${x + 40}" y="${y + 26}" text-anchor="middle" font-size="16" font-weight="800" fill="#FFF">${v}</text>
              <text x="${x + 40}" y="236" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">a${i + 1}</text>`;
        if (i < 3) {
          b += `<path d="M ${x + 55} ${y - 6} Q ${x + 92} ${y - 34} ${x + 125} ${y - 14}" fill="none" stroke="#F97316" stroke-width="2.5" marker-end="url(#arrOrange)" class="svg-draw"/>
                <text x="${x + 92}" y="${y - 26}" text-anchor="middle" font-size="11" font-weight="800" fill="#EA580C">${stepLbl}</text>`;
        }
      });
      b += pill(120, 14, 280, 32, s === 2 ? 'Check: a2 - a1 == a3 - a2!' : `Constant Step AP (${stepLbl})`, '#FEF3C7', '#D97706', '#78350F', 'svg-slide', 13);
      return svgWrap(b, '#F0FDFA');
    },

    ch5_nth_term(s) {
      let b = pill(95, 16, 330, 44, 'an  =  a  +  (n - 1) × d', '#EEF2FF', '#4F46E5', '#1E1B4B', 'svg-pulse', 18);
      for (let i = 0; i < 5; i++) {
        const cx = 75 + i * 92;
        b += node(cx, 125, 22, `a${i + 1}`, i === 4 ? '#F97316' : '#14B8A6', '#FFF', 'svg-pop', 13);
        if (i < 4) {
          b += `<path d="M ${cx + 18} 105 Q ${cx + 46} 76 ${cx + 74} 105" fill="none" stroke="#4F46E5" stroke-width="2.5" marker-end="url(#arrBlue)" class="svg-draw"/>
                <text x="${cx + 46}" y="84" text-anchor="middle" font-size="11" font-weight="800" fill="#4F46E5">+d</text>`;
        }
      }
      const msg = [
        '5th step needs only (5 - 1) = 4 jumps of d!',
        '2, 7, 12... -> a10 = 2 + 9(5) = 47!',
        'Which term is 78 in 3, 8, 13...? Solve -> n = 16!',
        'Position n MUST be a positive whole number!'
      ][s] || '';
      b += pill(45, 184, 430, 48, msg, '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 14);
      return svgWrap(b, '#F0FDFA');
    },

    ch5_sum_sn(s) {
      let b = pill(95, 14, 330, 34, 'Gauss Rainbow Pairing Trick!', '#FEF3C7', '#D97706', '#78350F', 'svg-slide', 14);
      const nums = ['1', '2', '3', '...', '98', '99', '100'];
      nums.forEach((n, i) => {
        b += node(55 + i * 68, 125, 20, n, n === '...' ? '#94A3B8' : '#4F46E5', '#FFF', 'svg-pop', 12);
      });
      b += `<path d="M 55 103 Q 260 32 463 103" fill="none" stroke="#EC4899" stroke-width="3" class="svg-draw"/>`;
      b += `<path d="M 123 103 Q 260 56 395 103" fill="none" stroke="#10B981" stroke-width="3" class="svg-draw"/>`;
      b += `<text x="260" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#DB2777">1 + 100 = 101 | 2 + 99 = 101 (50 pairs!)</text>`;
      const f = [
        'Sn = (n / 2)(a + l)',
        'Sn = (n / 2) [ 2a + (n - 1)d ]',
        '1 + 2 + ... + n = n(n + 1) / 2   (n=100 -> 5050!)',
        'Bonus:  an = Sn - S(n - 1)'
      ][s] || '';
      b += pill(45, 184, 430, 48, f, '#EEF2FF', '#4F46E5', '#1E1B4B', 'svg-pulse', 15);
      return svgWrap(b, '#FAF5FF');
    },

    /* ==================== CHAPTER 6: TRIANGLES ==================== */
    ch6_similarity(s) {
      let b = `<polygon points="90,210 175,70 230,210" fill="#DBEAFE" stroke="#2563EB" stroke-width="3.5" class="svg-pop"/>`;
      if (s === 0) {
        b += `<polygon points="290,210 375,70 430,210" fill="#DBEAFE" stroke="#2563EB" stroke-width="3.5" class="svg-pop"/>`;
        b += pill(105, 16, 310, 34, 'CONGRUENT: Same Shape + Same Size', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-pulse', 14);
      } else {
        b += `<polygon points="325,210 382,116 420,210" fill="#FCE7F3" stroke="#DB2777" stroke-width="3.5" class="svg-pop"/>`;
        b += pill(80, 16, 360, 34, s === 3 ? 'Square vs Rhombus: Needs Angles AND Sides!' : 'SIMILAR: Same Angles, Zoomed Sides (k)', '#FCE7F3', '#DB2777', '#831843', 'svg-pulse', 13);
      }
      b += pill(55, 222, 410, 28, 'Corresponding Angles Equal  |  Sides in Equal Ratio', '#DCFCE7', '#16A34A', '#14532D', 'svg-slide', 12);
      return svgWrap(b, '#F5F3FF');
    },

    ch6_bpt(s) {
      let b = `<polygon points="260,34 115,215 405,215" fill="#EEF2FF" stroke="#4F46E5" stroke-width="3.5"/>`;
      b += `<text x="260" y="25" text-anchor="middle" font-size="15" font-weight="800" fill="#1E1B4B">A</text>
            <text x="102" y="224" font-size="15" font-weight="800" fill="#1E1B4B">B</text>
            <text x="412" y="224" font-size="15" font-weight="800" fill="#1E1B4B">C</text>`;
      b += `<line x1="188" y1="124" x2="332" y2="124" stroke="#F97316" stroke-width="4" class="svg-draw"/>
            <text x="170" y="128" font-size="14" font-weight="800" fill="#EA580C">D</text>
            <text x="342" y="128" font-size="14" font-weight="800" fill="#EA580C">E</text>`;
      if (s === 1) {
        b += `<line x1="188" y1="124" x2="405" y2="215" stroke="#10B981" stroke-width="2" stroke-dasharray="6 4"/>
              <line x1="332" y1="124" x2="115" y2="215" stroke="#10B981" stroke-width="2" stroke-dasharray="6 4"/>`;
      }
      const txt = [
        'Draw DE || BC across Triangle ABC',
        'Area(△BDE) = Area(△CDE) between parallels!',
        'BPT:  AD / DB  =  AE / EC',
        'Converse:  AD/DB = AE/EC  =>  DE || BC!'
      ][s] || '';
      b += pill(75, 224, 370, 30, txt, '#FEF3C7', '#D97706', '#78350F', 'svg-pulse', 13);
      return svgWrap(b, '#F5F3FF');
    },

    ch6_criteria(s) {
      const items = [
        ['AA / AAA Rule', '2 matching angles => Similar!', '#DBEAFE', '#2563EB'],
        ['SSS Rule', 'All 3 side ratios match!', '#DCFCE7', '#16A34A'],
        ['SAS Rule', '2 side ratios + INCLUDED angle!', '#FEF3C7', '#D97706'],
        ['Vertex Order!', '△ABC ~ △DEF locks A<->D, B<->E, C<->F', '#FCE7F3', '#DB2777']
      ];
      let b = '';
      items.forEach((it, i) => {
        const x = i % 2 === 0 ? 28 : 268;
        const y = i < 2 ? 32 : 144;
        const active = i === s;
        b += `<g class="${active ? 'svg-pulse' : 'svg-pop'}" opacity="${i <= s ? 1 : 0.35}">
          <rect x="${x}" y="${y}" width="224" height="88" rx="16" fill="${it[2]}" stroke="${it[3]}" stroke-width="${active ? 3.5 : 2}"/>
          <text x="${x + 112}" y="${y + 34}" text-anchor="middle" font-size="16" font-weight="800" fill="${it[3]}">${it[0]}</text>
          <text x="${x + 112}" y="${y + 62}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1E293B">${it[1]}</text>
        </g>`;
      });
      return svgWrap(b, '#FAF5FF');
    },

    /* ==================== CHAPTER 7: COORDINATE GEOMETRY ==================== */
    ch7_distance(s) {
      let b = axes(80, 215);
      b += `<line x1="150" y1="175" x2="370" y2="175" stroke="#10B981" stroke-width="3" stroke-dasharray="6 4" class="svg-draw"/>
            <line x1="370" y1="175" x2="370" y2="75" stroke="#F97316" stroke-width="3" stroke-dasharray="6 4" class="svg-draw"/>
            <line x1="150" y1="175" x2="370" y2="75" stroke="#4F46E5" stroke-width="4" class="svg-draw"/>`;
      b += node(150, 175, 9, '', '#2563EB', '#FFF', 'svg-pop');
      b += node(370, 75, 9, '', '#DB2777', '#FFF', 'svg-pop');
      b += `<text x="125" y="196" font-size="12" font-weight="800" fill="#1E3A8A">A(x1, y1)</text>
            <text x="378" y="72" font-size="12" font-weight="800" fill="#831843">B(x2, y2)</text>
            <text x="260" y="194" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">x2 - x1</text>
            <text x="408" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#EA580C">y2 - y1</text>`;
      const lbl = [
        'Horizontal & Vertical legs form a Right Triangle!',
        'd = sqrt( (x2 - x1)^2 + (y2 - y1)^2 )',
        'From Origin (0, 0):  d = sqrt(x^2 + y^2)',
        'Collinear Check:  AB + BC = AC'
      ][s] || '';
      b += pill(95, 16, 360, 34, lbl, '#EEF2FF', '#4F46E5', '#1E1B4B', 'svg-pulse', 13);
      return svgWrap(b, '#ECFEFF');
    },

    ch7_section(s) {
      let b = `<line x1="70" y1="130" x2="450" y2="130" stroke="#4F46E5" stroke-width="5" stroke-linecap="round"/>`;
      b += node(70, 130, 14, 'A', '#2563EB', '#FFF', 'svg-pop', 13);
      b += node(450, 130, 14, 'B', '#DB2777', '#FFF', 'svg-pop', 13);
      b += node(215, 130, 16, 'P', '#F97316', '#FFF', 'svg-pulse', 14);
      b += `<text x="70" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#1E3A8A">(x1, y1)</text>
            <text x="450" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#831843">(x2, y2)</text>
            <text x="142" y="114" text-anchor="middle" font-size="14" font-weight="800" fill="#10B981">m1</text>
            <text x="332" y="114" text-anchor="middle" font-size="14" font-weight="800" fill="#7C3AED">m2</text>`;
      if (s >= 1) {
        b += `<path d="M 142 96 Q 290 36 445 110" fill="none" stroke="#10B981" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#arrGreen)"/>
              <path d="M 332 96 Q 200 50 78 110" fill="none" stroke="#7C3AED" stroke-width="2.5" stroke-dasharray="6 4"/>`;
      }
      const txt = [
        'Point P splits AB internally in ratio m1 : m2',
        'Criss-Cross! Multiply m1 with B(x2,y2) & m2 with A(x1,y1)',
        'x = (m1*x2 + m2*x1)/(m1+m2),  y = (m1*y2 + m2*y1)/(m1+m2)',
        'Unknown ratio? Use k : 1!  On X-axis -> y = 0'
      ][s] || '';
      b += pill(25, 192, 470, 42, txt, '#FEF3C7', '#D97706', '#78350F', 'svg-pop', 12.5);
      return svgWrap(b, '#ECFEFF');
    },

    ch7_midpoint(s) {
      let b = `<line x1="80" y1="115" x2="440" y2="115" stroke="#0EA5E9" stroke-width="5"/>`;
      b += node(80, 115, 16, 'A', '#2563EB', '#FFF', 'svg-pop');
      b += node(440, 115, 16, 'B', '#DB2777', '#FFF', 'svg-pop');
      b += node(260, 115, 18, 'M', '#10B981', '#FFF', 'svg-pulse');
      b += `<text x="170" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#15803D">1 part</text>
            <text x="350" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#15803D">1 part</text>
            <text x="80" y="150" text-anchor="middle" font-size="12" font-weight="800" fill="#1E3A8A">(2, 3)</text>
            <text x="440" y="150" text-anchor="middle" font-size="12" font-weight="800" fill="#831843">(6, 7)</text>
            <text x="260" y="150" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">(4, 5)</text>`;
      const txt = [
        'Halfway means ratio 1 : 1 (m1 = 1, m2 = 1)',
        'M = ( (x1 + x2)/2 , (y1 + y2)/2 )',
        'Average (2, 3) & (6, 7)  =>  M = (4, 5)!',
        'Parallelogram Secret: Mid(AC) == Mid(BD)!'
      ][s] || '';
      b += pill(55, 185, 410, 44, txt, '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 14);
      return svgWrap(b, '#F0F9FF');
    },

    /* ==================== CHAPTER 8: TRIGONOMETRY ==================== */
    ch8_ratios(s) {
      let b = `<polygon points="85,205 285,205 285,60" fill="#EDE9FE" stroke="#7C3AED" stroke-width="3.5"/>
               <rect x="265" y="185" width="20" height="20" fill="none" stroke="#7C3AED" stroke-width="2.5"/>
               <path d="M 122 205 A 37 37 0 0 0 114 183" fill="none" stroke="#F97316" stroke-width="3"/>
               <text x="132" y="196" font-size="14" font-weight="800" fill="#EA580C">A</text>
               <text x="172" y="122" font-size="14" font-weight="800" fill="#4F46E5">Hypotenuse (H)</text>
               <text x="336" y="140" font-size="14" font-weight="800" fill="#DB2777">Opposite (O)</text>
               <text x="185" y="228" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">Adjacent (A)</text>`;
      if (s === 0) b += pill(315, 20, 185, 46, 'Label O, A, H from Angle A', '#FEF3C7', '#D97706', '#78350F', 'svg-pulse', 12.5);
      if (s === 1) {
        b += pill(315, 22, 185, 36, 'sin A = O / H  (SOH)', '#FCE7F3', '#DB2777', '#831843', 'svg-pop', 13);
        b += pill(315, 68, 185, 36, 'cos A = A / H  (CAH)', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 13);
        b += pill(315, 114, 185, 36, 'tan A = O / A  (TOA)', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-pop', 13);
      }
      if (s === 2) {
        b += pill(315, 26, 185, 38, 'cosec A = 1 / sin A', '#FCE7F3', '#DB2777', '#831843', 'svg-pulse', 13);
        b += pill(315, 76, 185, 38, 'sec A = 1 / cos A', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 13);
        b += pill(315, 126, 185, 38, 'cot A = 1 / tan A', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-pulse', 13);
      }
      if (s === 3) b += pill(295, 30, 210, 56, '3-4-5 or 30-40-50 -> Same sin A = 3/5!', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 12.5);
      return svgWrap(b, '#FAF5FF');
    },

    ch8_angles_table(s) {
      const angs = ['0°', '30°', '45°', '60°', '90°'];
      const row0 = ['sqrt(0/4)', 'sqrt(1/4)', 'sqrt(2/4)', 'sqrt(3/4)', 'sqrt(4/4)'];
      const sinV = ['0', '1/2', '1/sqrt(2)', 'sqrt(3)/2', '1'];
      const cosV = ['1', 'sqrt(3)/2', '1/sqrt(2)', '1/2', '0'];
      const tanV = ['0', '1/sqrt(3)', '1', 'sqrt(3)', 'N.D.'];
      let b = '';
      angs.forEach((a, i) => {
        b += pill(85 + i * 82, 16, 74, 30, a, '#1E293B', '#1E293B', '#FFF', 'svg-pop', 13);
      });
      const drawRow = (y, label, vals, fill, stroke, col) => {
        let r = pill(12, y, 66, 36, label, fill, stroke, col, 'svg-slide', 13);
        vals.forEach((v, i) => {
          r += pill(85 + i * 82, y, 74, 36, v, '#FFF', stroke, '#1E293B', 'svg-pop', 11.5);
        });
        return r;
      };
      if (s === 0) b += drawRow(85, 'Trick', row0, '#FEF3C7', '#D97706', '#78350F');
      if (s >= 1) b += drawRow(62, 'sin', sinV, '#FCE7F3', '#DB2777', '#831843');
      if (s >= 2) b += drawRow(112, 'cos', cosV, '#DCFCE7', '#16A34A', '#14532D');
      if (s >= 3) b += drawRow(162, 'tan', tanV, '#DBEAFE', '#2563EB', '#1E3A8A');
      b += pill(60, 214, 400, 32, s === 0 ? 'Write 0,1,2,3,4 -> Divide by 4 -> Square Root!' : 'Reverse sin for cos | Divide sin/cos for tan!', '#EEF2FF', '#4F46E5', '#312E81', 'svg-pulse', 13);
      return svgWrap(b, '#F8FAFF');
    },

    ch8_identities(s) {
      let b = pill(115, 14, 290, 32, 'Born Straight from O^2 + A^2 = H^2', '#FEF3C7', '#D97706', '#78350F', 'svg-slide', 13);
      b += pill(55, 60, 410, 42, '1.  sin^2 A  +  cos^2 A  =  1', '#DCFCE7', '#16A34A', '#14532D', s === 0 ? 'svg-pulse' : 'svg-pop', 16);
      if (s >= 1) b += pill(55, 114, 410, 42, '2.  1  +  tan^2 A  =  sec^2 A', '#DBEAFE', '#2563EB', '#1E3A8A', s === 1 ? 'svg-pulse' : 'svg-pop', 16);
      if (s >= 2) b += pill(55, 168, 410, 42, '3.  1  +  cot^2 A  =  cosec^2 A', '#FCE7F3', '#DB2777', '#831843', s === 2 ? 'svg-pulse' : 'svg-pop', 16);
      if (s >= 3) b += pill(65, 220, 390, 30, 'Stuck on LHS=RHS? Rewrite everything in sin & cos!', '#EDE9FE', '#7C3AED', '#4C1D95', 'svg-pulse', 13);
      return svgWrap(b, '#FAF5FF');
    },

    /* ==================== CHAPTER 9: APPLICATIONS OF TRIG ==================== */
    ch9_elevation(s) {
      let b = `<line x1="40" y1="215" x2="480" y2="215" stroke="#64748B" stroke-width="3"/>
               <rect x="360" y="55" width="46" height="160" rx="6" fill="#CBD5E1" stroke="#334155" stroke-width="2.5"/>
               <circle cx="115" cy="182" r="10" fill="#F97316"/>
               <line x1="115" y1="192" x2="115" y2="215" stroke="#334155" stroke-width="4"/>`;
      b += `<line x1="115" y1="182" x2="360" y2="182" stroke="#10B981" stroke-width="2.5" stroke-dasharray="7 5"/>
            <line x1="115" y1="182" x2="360" y2="55" stroke="#4F46E5" stroke-width="3.5" class="svg-draw"/>
            <path d="M 170 182 A 55 55 0 0 0 162 157" fill="none" stroke="#EA580C" stroke-width="3.5"/>
            <text x="190" y="172" font-size="13" font-weight="800" fill="#EA580C">Elevation</text>
            <text x="220" y="102" font-size="12" font-weight="800" fill="#4F46E5" transform="rotate(-27 220 102)">Line of Sight</text>`;
      const lbl = [
        'Horizontal Eye Level vs Line of Sight',
        'Looking UP = Angle of Elevation',
        'tan(theta) = Height / Ground Distance',
        'Remember: Add Observer Eye Height (1.5 m) at the end!'
      ][s] || '';
      b += pill(22, 14, 330, 34, lbl, '#FFEDD5', '#EA580C', '#9A3412', 'svg-pulse', 12.5);
      return svgWrap(b, '#FFF7ED');
    },

    ch9_depression(s) {
      let b = `<line x1="40" y1="220" x2="480" y2="220" stroke="#64748B" stroke-width="3"/>
               <rect x="75" y="65" width="52" height="155" rx="6" fill="#CBD5E1" stroke="#334155" stroke-width="2.5"/>
               <line x1="127" y1="68" x2="430" y2="68" stroke="#10B981" stroke-width="2.5" stroke-dasharray="7 5"/>
               <line x1="127" y1="68" x2="405" y2="220" stroke="#4F46E5" stroke-width="3.5" class="svg-draw"/>
               <polygon points="390,220 430,220 422,205 398,205" fill="#EF4444"/>
               <path d="M 190 68 A 62 62 0 0 1 182 98" fill="none" stroke="#EA580C" stroke-width="3.5"/>
               <text x="200" y="92" font-size="13" font-weight="800" fill="#EA580C">Depression = 45°</text>`;
      if (s >= 2) {
        b += `<path d="M 345 220 A 60 60 0 0 1 352 192" fill="none" stroke="#16A34A" stroke-width="3.5" class="svg-pulse"/>
              <text x="260" y="210" font-size="13" font-weight="800" fill="#15803D">Equal Z-Angle = 45°!</text>`;
      }
      b += pill(150, 14, 345, 34, s === 1 ? 'Measure from TOP HORIZONTAL, never wall!' : 'Top Depression == Bottom Elevation (Z-Rule)', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 12.5);
      return svgWrap(b, '#F0F9FF');
    },

    ch9_two_angles(s) {
      let b = `<line x1="35" y1="215" x2="485" y2="215" stroke="#64748B" stroke-width="3"/>
               <rect x="385" y="45" width="42" height="170" rx="6" fill="#94A3B8" stroke="#1E293B" stroke-width="2.5"/>
               <line x1="90" y1="215" x2="385" y2="45" stroke="#4F46E5" stroke-width="3" class="svg-draw"/>
               <line x1="255" y1="215" x2="385" y2="45" stroke="#EC4899" stroke-width="3.5" class="svg-draw"/>
               <text x="128" y="206" font-size="13" font-weight="800" fill="#4F46E5">30° (Far)</text>
               <text x="280" y="206" font-size="13" font-weight="800" fill="#DB2777">60° (Near)</text>
               <text x="172" y="236" text-anchor="middle" font-size="13" font-weight="800" fill="#EA580C">Walk d</text>
               <text x="320" y="236" text-anchor="middle" font-size="13" font-weight="800" fill="#15803D">Near x</text>
               <text x="444" y="135" font-size="15" font-weight="800" fill="#1E293B">h</text>`;
      b += pill(25, 14, 340, 34, s >= 2 ? 'h = x*sqrt(3)  &  h = (x+d)/sqrt(3)  =>  d = 2x!' : 'Closer to Tower => Steeper Angle (30° -> 60°)', '#FCE7F3', '#DB2777', '#831843', 'svg-pulse', 12.5);
      return svgWrap(b, '#FFF5F7');
    },

    /* ==================== CHAPTER 10: CIRCLES ==================== */
    ch10_secant_tangent(s) {
      let b = `<circle cx="245" cy="135" r="76" fill="#DBEAFE" stroke="#2563EB" stroke-width="3.5"/>
               <circle cx="245" cy="135" r="4" fill="#1E3A8A"/>`;
      if (s === 0) {
        b += `<line x1="375" y1="30" x2="375" y2="235" stroke="#64748B" stroke-width="3.5" class="svg-draw"/>`;
        b += pill(20, 14, 240, 32, '0 Touches: Non-Intersecting', '#F1F5F9', '#64748B', '#334155', 'svg-pop', 13);
      } else if (s === 1) {
        b += `<line x1="150" y1="40" x2="365" y2="225" stroke="#F97316" stroke-width="3.5" class="svg-draw"/>`;
        b += node(191, 76, 7, '', '#EA580C', '#FFF', 'svg-pulse');
        b += node(301, 171, 7, '', '#EA580C', '#FFF', 'svg-pulse');
        b += pill(20, 14, 210, 32, '2 Touches: SECANT', '#FFEDD5', '#EA580C', '#9A3412', 'svg-pulse', 13);
      } else {
        b += `<line x1="321" y1="25" x2="321" y2="242" stroke="#10B981" stroke-width="4" class="svg-draw"/>`;
        b += node(321, 135, 8, '', '#EF4444', '#FFF', 'svg-pulse');
        b += pill(18, 14, 275, 32, s === 3 ? 'Inside: 0 | On: 1 | Outside: 2 Tangents' : 'EXACTLY 1 Point: TANGENT!', '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 13);
      }
      return svgWrap(b, '#F0F9FF');
    },

    ch10_perp_radius(s) {
      let b = `<circle cx="195" cy="118" r="72" fill="#EEF2FF" stroke="#4F46E5" stroke-width="3.5"/>
               <line x1="75" y1="190" x2="435" y2="190" stroke="#10B981" stroke-width="4"/>
               <line x1="195" y1="118" x2="195" y2="190" stroke="#F97316" stroke-width="3.5" class="svg-draw"/>
               <rect x="195" y="172" width="18" height="18" fill="none" stroke="#EF4444" stroke-width="2.5"/>`;
      if (s >= 0) {
        b += `<line x1="195" y1="118" x2="385" y2="190" stroke="#EC4899" stroke-width="3" stroke-dasharray="6 4" class="svg-draw"/>`;
        b += node(195, 118, 6, '', '#1E1B4B');
        b += node(195, 190, 7, '', '#EF4444', '#FFF', 'svg-pulse');
        b += node(385, 190, 7, '', '#DB2777', '#FFF', 'svg-pop');
        b += `<text x="176" y="114" font-size="14" font-weight="800" fill="#1E1B4B">O</text>
              <text x="190" y="212" font-size="14" font-weight="800" fill="#EF4444">P (90°)</text>
              <text x="382" y="212" font-size="14" font-weight="800" fill="#DB2777">Q</text>
              <text x="165" y="158" font-size="13" font-weight="800" fill="#EA580C">r=5</text>
              <text x="295" y="142" font-size="13" font-weight="800" fill="#DB2777">OQ=13</text>
              <text x="290" y="212" font-size="13" font-weight="800" fill="#15803D">PQ=12</text>`;
      }
      b += pill(265, 16, 238, 36, s >= 2 ? 'r^2 + PQ^2 = OQ^2 (5-12-13!)' : 'Theorem 10.1: Radius OP ⊥ Tangent', '#FEF3C7', '#D97706', '#78350F', 'svg-pulse', 12.5);
      return svgWrap(b, '#F8FAFF');
    },

    ch10_equal_tangents(s) {
      let b = `<circle cx="170" cy="130" r="68" fill="#FCE7F3" stroke="#DB2777" stroke-width="3.5"/>
               <line x1="170" y1="130" x2="205" y2="71" stroke="#4F46E5" stroke-width="3"/>
               <line x1="170" y1="130" x2="205" y2="189" stroke="#4F46E5" stroke-width="3"/>
               <line x1="205" y1="71" x2="425" y2="130" stroke="#10B981" stroke-width="4" class="svg-draw"/>
               <line x1="205" y1="189" x2="425" y2="130" stroke="#10B981" stroke-width="4" class="svg-draw"/>`;
      if (s >= 1) b += `<line x1="170" y1="130" x2="425" y2="130" stroke="#F97316" stroke-width="2.5" stroke-dasharray="6 4"/>`;
      b += node(170, 130, 6, '', '#1E1B4B');
      b += node(205, 71, 6, '', '#4F46E5');
      b += node(205, 189, 6, '', '#4F46E5');
      b += node(425, 130, 8, '', '#EA580C', '#FFF', 'svg-pulse');
      b += `<text x="150" y="135" font-size="14" font-weight="800">O</text>
            <text x="200" y="58" font-size="14" font-weight="800" fill="#4F46E5">A (90°)</text>
            <text x="200" y="212" font-size="14" font-weight="800" fill="#4F46E5">B (90°)</text>
            <text x="438" y="135" font-size="15" font-weight="800" fill="#EA580C">P</text>`;
      const txt = [
        'Draw two tangents PA & PB from external point P',
        'RHS Congruence: △OAP ≅ △OBP!',
        'Theorem 10.2:  PA  =  PB   (Always Equal!)',
        'Kite Rule:  angle AOB + angle APB = 180°'
      ][s] || '';
      b += pill(230, 14, 275, 36, txt, '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 12.5);
      return svgWrap(b, '#FDF2F8');
    },

    /* ==================== CHAPTER 11: AREAS RELATED TO CIRCLES ==================== */
    ch11_sector(s) {
      let b = `<circle cx="170" cy="135" r="82" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>
               <path d="M 170 135 L 252 135 A 82 82 0 0 0 211 64 Z" fill="#F97316" opacity="0.82" stroke="#9A3412" stroke-width="3" class="svg-pop"/>
               <text x="195" y="122" font-size="13" font-weight="800" fill="#FFF">60°</text>
               <text x="210" y="153" font-size="13" font-weight="800" fill="#78350F">r</text>`;
      const cards = [
        'Full Circle = 360°  ->  Slice = theta / 360',
        'Sector Area = (theta / 360) × pi × r^2',
        'Arc Crust = (theta / 360) × 2 × pi × r',
        'Quadrant (90°) = (1/4) × pi × r^2'
      ];
      b += pill(272, 62, 232, 48, cards[s], '#EEF2FF', '#4F46E5', '#1E1B4B', 'svg-pulse', 12.5);
      b += pill(272, 132, 232, 42, '60° Pizza Slice = 1/6 of Circle!', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 13);
      return svgWrap(b, '#FFFBEB');
    },

    ch11_clock_major(s) {
      let b = `<circle cx="165" cy="135" r="82" fill="#DBEAFE" stroke="#2563EB" stroke-width="3.5"/>
               <path d="M 165 135 L 165 53 A 82 82 0 0 1 206 64 Z" fill="#10B981" opacity="0.85" class="svg-pop"/>
               <line x1="165" y1="135" x2="165" y2="58" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
               <line x1="165" y1="135" x2="203" y2="68" stroke="#EF4444" stroke-width="4" stroke-linecap="round" class="svg-draw"/>
               <text x="165" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="#1E3A8A">12</text>
               <text x="257" y="140" font-size="13" font-weight="800" fill="#1E3A8A">3</text>`;
      const txt = [
        '1 Minute = 360°/60 = 6° (5 min = 30°!)',
        'Major Sector = pi*r^2 - Minor Sector',
        'n Equal Wedges => theta = 360° / n',
        'Bonus Shortcut: Area = (1/2) × Arc l × r'
      ][s] || '';
      b += pill(268, 76, 238, 52, txt, '#FEF3C7', '#D97706', '#78350F', 'svg-pulse', 12.5);
      b += pill(268, 146, 238, 40, 'Blue = Major (330°) | Green = Minor', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 12);
      return svgWrap(b, '#F0F9FF');
    },

    ch11_segment(s) {
      let b = `<circle cx="160" cy="135" r="80" fill="#F1F5F9" stroke="#64748B" stroke-width="2.5"/>
               <path d="M 160 135 L 240 135 A 80 80 0 0 0 160 55 Z" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>`;
      b += `<path d="M 240 135 A 80 80 0 0 0 160 55 Z" fill="#EC4899" opacity="0.82" class="svg-pulse"/>`;
      b += `<line x1="160" y1="55" x2="240" y2="135" stroke="#831843" stroke-width="3"/>`;
      b += `<text x="184" y="114" font-size="12" font-weight="800" fill="#1E3A8A">△OAB</text>
            <text x="220" y="80" font-size="12" font-weight="800" fill="#FFF">Seg</text>`;
      const msg = [
        'Pink Crescent = Minor Segment (Chord + Arc)',
        'Segment = Sector OAB  MINUS  Triangle OAB!',
        '90° △ = (1/2)r^2  |  60° △ = (sqrt(3)/4)r^2',
        'Major Segment = Full Circle - Minor Segment'
      ][s] || '';
      b += pill(258, 84, 248, 54, msg, '#FCE7F3', '#DB2777', '#831843', 'svg-pulse', 12.5);
      return svgWrap(b, '#FDF2F8');
    },

    /* ==================== CHAPTER 12: SURFACE AREAS & VOLUMES ==================== */
    ch12_tsa_combo(s) {
      let b = `<rect x="130" y="95" width="150" height="80" fill="#DBEAFE" stroke="#2563EB" stroke-width="3"/>
               <path d="M 130 95 A 40 40 0 0 0 130 175" fill="#FDE68A" stroke="#D97706" stroke-width="3" class="svg-pop"/>
               <path d="M 280 95 A 40 40 0 0 1 280 175" fill="#FDE68A" stroke="#D97706" stroke-width="3" class="svg-pop"/>
               <line x1="130" y1="95" x2="130" y2="175" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="5 5"/>
               <line x1="280" y1="95" x2="280" y2="175" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="5 5"/>
               <text x="205" y="140" text-anchor="middle" font-size="13" font-weight="800" fill="#1E3A8A">Cylinder CSA</text>
               <text x="205" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Red dashed faces are HIDDEN inside!</text>`;
      const lbl = [
        'Paint Rule: Count ONLY Exposed Outer Faces!',
        'Capsule SA = 2*pi*r*h + 2 × (2*pi*r^2)',
        'Carved Bowl in Cube = Cube TSA - pi*r^2 + 2*pi*r^2',
        'Remember: Cylinder h = Total Length - 2r!'
      ][s] || '';
      b += pill(45, 18, 430, 40, lbl, '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 13.5);
      return svgWrap(b, '#F0FDFA');
    },

    ch12_vol_combo(s) {
      let b = `<polygon points="120,125 220,125 170,225" fill="#FDE68A" stroke="#D97706" stroke-width="3" class="svg-pop"/>
               <path d="M 120 125 A 50 50 0 0 1 220 125 Z" fill="#F472B6" stroke="#DB2777" stroke-width="3" class="svg-pop"/>
               <text x="170" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#FFF">Hemisphere</text>
               <text x="170" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#78350F">Cone</text>`;
      const txt = [
        'Volume ALWAYS Adds: Vol(Cone) + Vol(Hemi)!',
        'Carved Holes / Raised Bump? SUBTRACT inner vol!',
        '3 Cones fill 1 Cylinder => Cone = (1/3)*pi*r^2*h',
        'Sphere = (4/3)*pi*r^3  |  Hemi = (2/3)*pi*r^3'
      ][s] || '';
      b += pill(245, 86, 258, 56, txt, '#EEF2FF', '#4F46E5', '#1E1B4B', 'svg-pulse', 12.5);
      return svgWrap(b, '#FFF5F7');
    },

    ch12_solids_kit(s) {
      const cards = [
        ['Cone Slant Height l', 'l = sqrt(r^2 + h^2) | CSA = pi*r*l', '#FEF3C7', '#D97706'],
        ['Cylinder', 'CSA = 2*pi*r*h | Vol = pi*r^2*h', '#DBEAFE', '#2563EB'],
        ['Sphere & Hemi', '4*pi*r^2 | Hemi CSA 2*pi*r^2, TSA 3*pi*r^2', '#FCE7F3', '#DB2777'],
        ['Pro Shortcut', 'Factor pi*r FIRST before putting 22/7!', '#DCFCE7', '#16A34A']
      ];
      let b = '';
      cards.forEach((c, i) => {
        const y = 16 + i * 60;
        b += `<g class="${i === s ? 'svg-pulse' : 'svg-pop'}" opacity="${i <= s ? 1 : 0.4}">
          <rect x="28" y="${y}" width="464" height="48" rx="14" fill="${c[2]}" stroke="${c[3]}" stroke-width="${i === s ? 3 : 2}"/>
          <text x="46" y="${y + 30}" font-size="14" font-weight="800" fill="${c[3]}">${c[0]}:</text>
          <text x="215" y="${y + 30}" font-size="13.5" font-weight="800" fill="#1E293B">${c[1]}</text>
        </g>`;
      });
      return svgWrap(b, '#F8FAFC');
    },

    /* ==================== CHAPTER 13: STATISTICS ==================== */
    ch13_mean(s) {
      let b = pill(55, 16, 410, 36, 'Class Mark xi = (Lower + Upper) / 2   (e.g. 10-20 -> 15)', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-pop', 13);
      if (s >= 1) b += pill(55, 72, 410, 44, '1. Direct:  Mean = sum(fi × xi) / sum(fi)', '#DCFCE7', '#16A34A', '#14532D', s === 1 ? 'svg-pulse' : 'svg-pop', 14);
      if (s >= 2) b += pill(55, 130, 410, 44, '2. Assumed Mean:  a + sum(fi × di) / sum(fi)', '#FEF3C7', '#D97706', '#78350F', s === 2 ? 'svg-pulse' : 'svg-pop', 14);
      if (s >= 3) b += pill(55, 188, 410, 46, '3. Step-Deviation:  a + h × [sum(fi × ui) / sum(fi)]', '#FCE7F3', '#DB2777', '#831843', 'svg-pulse', 14);
      return svgWrap(b, '#FDF2F8');
    },

    ch13_mode(s) {
      const bars = [
        { x: 75, h: 65, lbl: '10-20', tag: '', col: '#CBD5E1' },
        { x: 155, h: 95, lbl: '20-30', tag: 'f0', col: '#60A5FA' },
        { x: 235, h: 155, lbl: '30-40', tag: 'f1 (Peak!)', col: '#EC4899' },
        { x: 315, h: 110, lbl: '40-50', tag: 'f2', col: '#60A5FA' },
        { x: 395, h: 55, lbl: '50-60', tag: '', col: '#CBD5E1' }
      ];
      let b = `<line x1="50" y1="215" x2="475" y2="215" stroke="#475569" stroke-width="2.5"/>`;
      bars.forEach((bar, i) => {
        const y = 215 - bar.h;
        b += `<rect x="${bar.x}" y="${y}" width="60" height="${bar.h}" rx="8" fill="${bar.col}" class="${i === 2 ? 'svg-pulse' : 'svg-pop'}"/>
              <text x="${bar.x + 30}" y="234" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${bar.lbl}</text>`;
        if (bar.tag) b += `<text x="${bar.x + 30}" y="${y - 8}" text-anchor="middle" font-size="12" font-weight="800" fill="${i === 2 ? '#DB2777' : '#2563EB'}">${bar.tag}</text>`;
      });
      b += pill(35, 12, 450, 34, s >= 2 ? 'Mode = l + [(f1 - f0)/(2*f1 - f0 - f2)] × h' : 'Tallest Bar = Modal Class (f0 -> f1 -> f2)!', '#FEF3C7', '#D97706', '#78350F', 'svg-slide', 13);
      return svgWrap(b, '#FFF5F7');
    },

    ch13_median(s) {
      let b = pill(40, 14, 440, 34, 'Median Splits Data Cleanly at 50% (n / 2)!', '#EEF2FF', '#4F46E5', '#312E81', 'svg-slide', 13.5);
      const steps = [
        'Step 1: Build running Cumulative Frequency (cf) column',
        'Step 2: First cf > n/2 is Median Class (Use cf ABOVE it!)',
        'Step 3: Median = l + [ ((n/2) - cf) / f ] × h',
        'Empirical Bridge:  3 × Median  =  Mode  +  2 × Mean!'
      ];
      steps.forEach((st, i) => {
        if (i <= s) {
          b += pill(35, 62 + i * 48, 450, 38, st, i === 3 ? '#DCFCE7' : '#FFF', i === s ? '#DB2777' : '#94A3B8', '#1E293B', i === s ? 'svg-pulse' : 'svg-pop', 13);
        }
      });
      return svgWrap(b, '#FDF2F8');
    },

    /* ==================== CHAPTER 14: PROBABILITY ==================== */
    ch14_formula(s) {
      let b = `<line x1="65" y1="150" x2="455" y2="150" stroke="#CBD5E1" stroke-width="10" stroke-linecap="round"/>
               <line x1="65" y1="150" x2="260" y2="150" stroke="#10B981" stroke-width="10" stroke-linecap="round" class="svg-draw"/>`;
      b += node(65, 150, 18, '0', '#EF4444', '#FFF', 'svg-pop', 15);
      b += node(260, 150, 18, '0.5', '#F59E0B', '#FFF', 'svg-pulse', 13);
      b += node(455, 150, 18, '1', '#10B981', '#FFF', 'svg-pop', 15);
      b += `<text x="65" y="186" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Impossible</text>
            <text x="260" y="186" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">50-50 Chance</text>
            <text x="455" y="186" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">Sure Event</text>`;
      const top = [
        'Fair Coin {H, T} & Fair Die {1, 2, 3, 4, 5, 6}',
        'P(E) = Favourable Outcomes / Total Outcomes',
        'Roll 7 on Die = 0 | Roll < 7 on Die = 1',
        'IRONCLAD RULE:  0 <= P(E) <= 1  ALWAYS!'
      ][s] || '';
      b += pill(45, 28, 430, 48, top, '#DCFCE7', '#16A34A', '#14532D', 'svg-pulse', 15);
      return svgWrap(b, '#ECFDF5');
    },

    ch14_complement(s) {
      let b = `<rect x="60" y="88" width="400" height="58" rx="16" fill="#E2E8F0" stroke="#64748B" stroke-width="2.5"/>
               <rect x="60" y="88" width="150" height="58" rx="16" fill="#EF4444" class="svg-pop"/>
               <rect x="210" y="88" width="250" height="58" rx="16" fill="#3B82F6" class="svg-pop"/>
               <text x="135" y="123" text-anchor="middle" font-size="15" font-weight="800" fill="#FFF">P(E) = 3/8</text>
               <text x="335" y="123" text-anchor="middle" font-size="15" font-weight="800" fill="#FFF">P(not E) = 5/8</text>`;
      const txt = [
        'P(E)  +  P(not E)  =  1  (Whole Bar!)',
        'P(not E) = 1 - P(E)   (e.g. 1 - 0.05 = 0.95)',
        'All Elementary Probabilities Sum to 1!',
        'Fast Trick: P(At least one) = 1 - P(None)!'
      ][s] || '';
      b += pill(55, 18, 410, 44, txt, '#FEF3C7', '#D97706', '#78350F', 'svg-pulse', 14.5);
      b += pill(125, 178, 270, 40, '3/8 + 5/8 = 8/8 = 1 (100%!)', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 14);
      return svgWrap(b, '#F0FDF4');
    },

    ch14_cards_dice(s) {
      let b = '';
      if (s === 0) {
        b += pill(35, 36, 210, 74, '2 Coins -> 4: HH,HT,TH,TT', '#DBEAFE', '#2563EB', '#1E3A8A', 'svg-pop', 13);
        b += pill(275, 36, 210, 74, '2 Dice -> 6×6 = 36 Pairs!', '#FEF3C7', '#D97706', '#78350F', 'svg-pulse', 13);
        b += pill(85, 148, 350, 48, 'Doublet (1,1)..(6,6) = 6 / 36 = 1 / 6', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 15);
      } else {
        b += pill(145, 14, 230, 34, 'Standard Deck = 52 Cards', '#1E293B', '#1E293B', '#FFF', 'svg-pop', 14);
        b += pill(30, 66, 220, 56, '26 RED: 13 Hearts + 13 Diamonds', '#FEE2E2', '#DC2626', '#7F1D1D', 'svg-pop', 12.5);
        b += pill(270, 66, 220, 56, '26 BLACK: 13 Spades + 13 Clubs', '#E2E8F0', '#334155', '#0F172A', 'svg-pop', 12.5);
        if (s >= 2) b += pill(45, 142, 430, 42, '12 Face Cards ONLY (K, Q, J) — 4 Aces are NOT Face Cards!', '#FEF3C7', '#D97706', '#78350F', 'svg-pulse', 13);
        if (s >= 3) b += pill(45, 200, 430, 40, 'Red King: 2/52 = 1/26  |  Ace: 4/52 = 1/13  |  Spade: 1/4', '#DCFCE7', '#16A34A', '#14532D', 'svg-pop', 13);
      }
      return svgWrap(b, '#ECFDF5');
    }
  };

  function render(animId, stepIdx, container) {
    const fn = RENDERERS[animId];
    const safeStep = Math.max(0, Math.min(3, Number(stepIdx) || 0));
    const markup = fn
      ? fn(safeStep)
      : svgWrap(pill(80, 105, 360, 50, `Animated Lesson Visual (${animId})`, '#EEF2FF', '#4F46E5', '#1E1B4B'));
    if (container) {
      container.innerHTML = markup;
    }
    return markup;
  }

  window.ConceptAnimator = { render, hasRenderer: (id) => Boolean(RENDERERS[id]) };
})();
