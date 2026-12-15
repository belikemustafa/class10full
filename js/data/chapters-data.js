/* ==========================================================================
   Class 10 Mathematics — All 14 Textbook Chapters (Part I & Part II)
   Directly aligned with Karnataka / NCERT Class X Mathematics 2026-27
   ========================================================================== */
window.CHAPTERS_DATA = [
  {
    id: 1,
    part: 'Part I',
    title: 'Real Numbers',
    hindiTitle: 'वास्तविक संख्याएँ',
    tagline: 'Prime Factor Trees, HCF × LCM = a × b & Irrational Proofs',
    color: 'tint-blue',
    summaryEn: 'Every composite number can be broken down into prime factors in one unique way (Fundamental Theorem of Arithmetic, proved by Gauss). We use prime factor trees to find HCF (smallest powers of common primes) and LCM (greatest powers of all primes), and prove √2, √3, √5 are irrational by contradiction!',
    summaryHi: 'अंकगणित की आधारभूत प्रमेय कहती है कि हर भाज्य संख्या को अभाज्य गुणनखंडों के गुणनफल के रूप में अद्वितीय तरीके से लिखा जा सकता है। इससे हम म.स.प. (HCF) और ल.स.प. (LCM) आसानी से निकालते हैं, और √2, √3, √5 को अपरिमेय सिद्ध करते हैं।',
    formulas: [
      'Fundamental Theorem of Arithmetic: Every composite number = unique product of prime powers',
      'HCF(a, b) = Product of smallest powers of each common prime factor',
      'LCM(a, b) = Product of greatest powers of each prime factor',
      'For any 2 positive integers: HCF(a, b) × LCM(a, b) = a × b',
      'Theorem 1.2: If prime p divides a², then p divides a'
    ],
    examples: [
      {
        title: 'Textbook Example 2 & 3: HCF and LCM of 96 and 404',
        steps: [
          'Prime factorise: 96 = 2⁵ × 3 and 404 = 2² × 101',
          'HCF(96, 404) = smallest power of common prime 2 = 2² = 4',
          'LCM(96, 404) = (96 × 404) / HCF = (96 × 404) / 4 = 9696'
        ]
      },
      {
        title: 'Textbook Example 1: Can 4ⁿ end with digit 0?',
        steps: [
          'A number ending in 0 must be divisible by 5 (contain prime 5).',
          '4ⁿ = (2²)ⁿ = 2²ⁿ has ONLY prime factor 2.',
          'By uniqueness of Fundamental Theorem of Arithmetic, 5 never appears, so 4ⁿ never ends with 0!'
        ]
      }
    ],
    vizType: 'prime-tree',
    quiz: [
      {
        q: 'Given HCF(306, 657) = 9, find LCM(306, 657). (Ex 1.1 Q4)',
        options: ['22338', '21338', '22388', '19800'],
        a: 0,
        why: 'LCM = (306 × 657) / 9 = 34 × 657 = 22338.'
      },
      {
        q: 'What is the HCF of 6, 72 and 120? (Example 4)',
        options: ['2', '3', '6', '12'],
        a: 2,
        why: '6 = 2×3, 72 = 2³×3², 120 = 2³×3×5. Smallest common powers: 2¹ × 3¹ = 6.'
      },
      {
        q: 'Why is 7 × 11 × 13 + 13 a composite number?',
        options: ['It is even', '13 is a common factor: 13 × (77 + 1)', 'It ends in 0', 'It is prime'],
        a: 1,
        why: 'Taking 13 common gives 13 × 78, so it has factors other than 1 and itself!'
      }
    ]
  },
  {
    id: 2,
    part: 'Part I',
    title: 'Polynomials',
    hindiTitle: 'बहुपद',
    tagline: 'Parabolas, Graph Zeroes & α + β = −b/a',
    color: 'tint-amber',
    summaryEn: 'A polynomial’s degree tells us the maximum zeroes it can have! Geometrically, the zeroes of p(x) are simply the x-coordinates where y = p(x) touches or crosses the x-axis. For quadratic ax² + bx + c, the graph is a U-shaped parabola and α + β = −b/a, αβ = c/a.',
    summaryHi: 'किसी बहुपद के शून्यक (Zeroes) वे बिंदु हैं जहाँ उसका ग्राफ़ x-अक्ष को काटता है! द्विघात बहुपद ax² + bx + c का ग्राफ़ एक परवलय (Parabola) होता है, जिसके अधिकतम 2 शून्यक होते हैं: α + β = −b/a और αβ = c/a।',
    formulas: [
      'Linear ax + b (degree 1): at most 1 zero, x = −b/a',
      'Quadratic ax² + bx + c (degree 2): parabola, at most 2 zeroes α, β',
      'Sum of zeroes: α + β = −b / a = −(Coeff. of x) / (Coeff. of x²)',
      'Product of zeroes: αβ = c / a = (Constant term) / (Coeff. of x²)',
      'Polynomial from sum S & product P: k[x² − Sx + P]'
    ],
    examples: [
      {
        title: 'Textbook Example 2: Zeroes of x² + 7x + 10',
        steps: [
          'Split middle term: x² + 7x + 10 = (x + 2)(x + 5)',
          'Zeroes are α = −2 and β = −5',
          'Check: α + β = −7 = −7/1 (−b/a), and αβ = 10 = 10/1 (c/a)!'
        ]
      },
      {
        title: 'Textbook Example 4: Quadratic with Sum = −3, Product = 2',
        steps: [
          'Use x² − (α+β)x + αβ',
          'Substitute α+β = −3 and αβ = 2',
          'We get x² − (−3)x + 2 = x² + 3x + 2!'
        ]
      }
    ],
    vizType: 'parabola',
    quiz: [
      {
        q: 'If a polynomial graph crosses the x-axis at 3 points, how many zeroes does it have?',
        options: ['1', '2', '3', '0'],
        a: 2,
        why: 'Each x-axis intersection gives one real zero, so 3 intersections = 3 zeroes.'
      },
      {
        q: 'Find the zeroes of t² − 15. (Ex 2.2 Q1(v))',
        options: ['15, −15', '√15, −√15', '3, 5', '0, 15'],
        a: 1,
        why: 't² − 15 = (t − √15)(t + √15), so zeroes are √15 and −√15.'
      },
      {
        q: 'What is the sum of zeroes of 2x² − 8x + 6?',
        options: ['−4', '3', '4', '8'],
        a: 2,
        why: 'Sum = −b/a = −(−8)/2 = 4.'
      }
    ]
  },
  {
    id: 3,
    part: 'Part I',
    title: 'Pair of Linear Equations',
    hindiTitle: 'दो चर वाले रैखिक समीकरण युग्म',
    tagline: 'Two Lines Meet, Coincide or Stay Parallel + Substitution & Elimination',
    color: 'tint-pink',
    summaryEn: 'Two linear equations a₁x+b₁y+c₁=0 and a₂x+b₂y+c₂=0 draw two straight lines! Compare ratios a₁/a₂, b₁/b₂, c₁/c₂ to predict if they intersect (1 solution), coincide (infinite), or stay parallel (no solution). Solve algebraically using Substitution or Elimination.',
    summaryHi: 'दो चर वाले दो रैखिक समीकरण दो सीधी रेखाएँ बनाते हैं! अनुपात a₁/a₂, b₁/b₂ और c₁/c₂ की तुलना करके तुरंत जानें कि रेखाएँ एक बिंदु पर मिलेंगी, संपाती होंगी या समानांतर रहेंगी। इन्हें प्रतिस्थापन और विलोपन विधि से हल करते हैं।',
    formulas: [
      'a₁/a₂ ≠ b₁/b₂ → Intersecting lines → Exactly 1 unique solution (Consistent)',
      'a₁/a₂ = b₁/b₂ = c₁/c₂ → Coincident lines → Infinitely many solutions (Dependent)',
      'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → Parallel lines → No solution (Inconsistent)',
      'Methods: Graphical, Substitution Method, Elimination Method'
    ],
    examples: [
      {
        title: 'Textbook Section 3.1: Akhila at the Fair',
        steps: [
          'Hoopla games y = (1/2)x → x − 2y = 0',
          'Total spent ₹20 → 3x + 4y = 20',
          'Substitute x = 2y into second: 3(2y) + 4y = 20 → 10y = 20 → y = 2, x = 4!'
        ]
      },
      {
        title: 'Textbook Ex 3.3 Q1(i): Solve x + y = 5 and 2x − 3y = 4',
        steps: [
          'Multiply first equation by 3: 3x + 3y = 15',
          'Add to 2x − 3y = 4: 5x = 19 → x = 19/5',
          'Substitute back: y = 5 − 19/5 = 6/5.'
        ]
      }
    ],
    vizType: 'linear-pair',
    quiz: [
      {
        q: 'Compare ratios for 2x − 3y = 8 and 4x − 6y = 9. How many solutions?',
        options: ['Unique solution', 'No solution (Parallel)', 'Infinite solutions', 'Two solutions'],
        a: 1,
        why: 'a₁/a₂ = 2/4 = 1/2, b₁/b₂ = −3/−6 = 1/2, c₁/c₂ = 8/9. Since a₁/a₂ = b₁/b₂ ≠ c₁/c₂, lines are parallel (No solution)!'
      },
      {
        q: 'Solve x + y = 14 and x − y = 4. (Ex 3.2 Q1)',
        options: ['x=9, y=5', 'x=10, y=4', 'x=8, y=6', 'x=7, y=7'],
        a: 0,
        why: 'Adding both gives 2x = 18 → x = 9, so y = 14 − 9 = 5.'
      },
      {
        q: '10 students took a quiz; girls are 4 more than boys. How many girls & boys?',
        options: ['6 girls, 4 boys', '7 girls, 3 boys', '8 girls, 2 boys', '5 girls, 5 boys'],
        a: 1,
        why: 'x + y = 10 and x − y = 4 → Girls = 7, Boys = 3.'
      }
    ]
  },
  {
    id: 4,
    part: 'Part I',
    title: 'Quadratic Equations',
    hindiTitle: 'द्विघात समीकरण',
    tagline: 'Factorisation, Sridharacharya Formula & Discriminant b² − 4ac',
    color: 'tint-green',
    summaryEn: 'When a quadratic polynomial equals zero, we get ax² + bx + c = 0 (a ≠ 0). Indian mathematician Sridharacharya gave us the famous Quadratic Formula! The Discriminant D = b² − 4ac tells us immediately whether the equation has 2 distinct roots, 2 equal roots, or no real roots.',
    summaryHi: 'ax² + bx + c = 0 द्विघात समीकरण का मानक रूप है। महान भारतीय गणितज्ञ श्रीधराचार्य ने इसका सूत्र दिया! विविक्तकर D = b² − 4ac बताता है कि मूल वास्तविक और भिन्न हैं (D > 0), बराबर हैं (D = 0), या वास्तविक नहीं हैं (D < 0)।',
    formulas: [
      'Standard Form: ax² + bx + c = 0 (a ≠ 0)',
      'Quadratic Formula: x = [−b ± √(b² − 4ac)] / (2a)',
      'Discriminant D = b² − 4ac',
      'D > 0 → Two distinct real roots | D = 0 → Two equal real roots | D < 0 → No real roots'
    ],
    examples: [
      {
        title: 'Textbook Example 3: Solve 2x² − 5x + 3 = 0 by Factorisation',
        steps: [
          'Split −5x into −2x − 3x (since −2 × −3 = 6 = 2 × 3)',
          '2x² − 2x − 3x + 3 = 2x(x − 1) − 3(x − 1) = (2x − 3)(x − 1) = 0',
          'So x = 3/2 or x = 1!'
        ]
      },
      {
        title: 'Textbook Example 7: Nature of roots of 2x² − 4x + 3 = 0',
        steps: [
          'a = 2, b = −4, c = 3',
          'D = b² − 4ac = (−4)² − 4(2)(3) = 16 − 24 = −8',
          'Since D < 0, there are NO real roots.'
        ]
      }
    ],
    vizType: 'quadratic-solver',
    quiz: [
      {
        q: 'If b² − 4ac = 0, what is the nature of the roots?',
        options: ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'Infinite roots'],
        a: 1,
        why: 'When D = 0, ±√0 = 0, so both roots equal −b / (2a).'
      },
      {
        q: 'Find the roots of x² − 3x − 10 = 0. (Ex 4.2 Q1)',
        options: ['−2, 5', '2, −5', '1, −10', '3, 10'],
        a: 0,
        why: '(x − 5)(x + 2) = 0 → x = 5 or x = −2.'
      },
      {
        q: 'For what positive k does 2x² + kx + 3 = 0 have equal roots? (Ex 4.3 Q2)',
        options: ['k = 6', 'k = 2√6', 'k = 4', 'k = √6'],
        a: 1,
        why: 'D = k² − 4(2)(3) = 0 → k² = 24 → k = ±2√6.'
      }
    ]
  },
  {
    id: 5,
    part: 'Part I',
    title: 'Arithmetic Progressions',
    hindiTitle: 'समांतर श्रेढ़ियाँ (AP)',
    tagline: 'Number Patterns, nth Term aₙ & Gauss’s Sum Trick Sₙ',
    color: 'tint-blue',
    summaryEn: 'An Arithmetic Progression (AP) is a number pattern where you add the exact same fixed step d (common difference) every time! Young Gauss amazed his teacher at age 10 by summing 1 to 100 in seconds by pairing 1+100, 2+99... giving Sₙ = (n/2)[2a + (n−1)d].',
    summaryHi: 'समांतर श्रेढ़ी (AP) संख्याओं की वह सूची है जिसमें हर अगला पद पिछली संख्या में एक निश्चित अंतर d जोड़कर मिलता है! गॉस के तरीके से हम किसी भी AP के n पदों का योग Sₙ = (n/2)[2a + (n−1)d] पलक झपकते निकाल सकते हैं।',
    formulas: [
      'General AP: a, a + d, a + 2d, a + 3d, ...',
      'Common difference: d = aₖ₊₁ − aₖ',
      'nth term: aₙ = a + (n − 1)d',
      'Sum of first n terms: Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)',
      'Sum of first n positive integers: n(n + 1)/2'
    ],
    examples: [
      {
        title: 'Textbook Example 3: Find 10th term of 2, 7, 12, ...',
        steps: [
          'First term a = 2, common difference d = 7 − 2 = 5, n = 10',
          'a₁₀ = a + (10 − 1)d = 2 + 9 × 5',
          'a₁₀ = 2 + 45 = 47!'
        ]
      },
      {
        title: 'Textbook Gauss Story: Sum 1 + 2 + ... + 100',
        steps: [
          'Pair forward and backward: (1+100) + (2+99) + ... = 101 repeated 100 times for 2S',
          'S = (100 × 101) / 2 = 5050!'
        ]
      }
    ],
    vizType: 'ap-builder',
    quiz: [
      {
        q: 'What is the 30th term of the AP: 10, 7, 4, ...? (Ex 5.2 Q2)',
        options: ['97', '77', '−77', '−87'],
        a: 2,
        why: 'a = 10, d = −3. a₃₀ = 10 + 29(−3) = 10 − 87 = −77.'
      },
      {
        q: 'In AP: 3, 8, 13, 18, ..., which term is 78? (Ex 5.2 Q4)',
        options: ['14th', '15th', '16th', '17th'],
        a: 2,
        why: '78 = 3 + (n − 1)5 → 75 = 5(n − 1) → n − 1 = 15 → n = 16.'
      },
      {
        q: 'Sum of first 10 terms of AP: 2, 7, 12, ... (Ex 5.3 Q1)',
        options: ['245', '250', '235', '220'],
        a: 0,
        why: 'S₁₀ = (10/2)[2(2) + 9(5)] = 5[4 + 45] = 5 × 49 = 245.'
      }
    ]
  },
  {
    id: 6,
    part: 'Part I',
    title: 'Triangles',
    hindiTitle: 'त्रिभुज',
    tagline: 'Similar Shapes, Thales (BPT) Theorem & AA / SSS / SAS Criteria',
    color: 'tint-amber',
    summaryEn: 'Similar figures have the same shape (equal angles) and proportional sides—like small and big photos of the Taj Mahal! Thales’ Basic Proportionality Theorem (BPT) proves that a line parallel to one side of a triangle splits the other two sides in the exact same ratio: AD/DB = AE/EC.',
    summaryHi: 'समरूप आकृतियों का आकार एक जैसा होता है (कोण बराबर और भुजाएँ समान अनुपात में), भले ही साइज छोटा-बड़ा हो! थेल्स प्रमेय (BPT) कहती है कि त्रिभुज की एक भुजा के समानांतर खींची गई रेखा बाकी दोनों भुजाओं को बराबर अनुपात AD/DB = AE/EC में बाँटती है।',
    formulas: [
      'Similarity conditions: Corresponding angles equal & sides proportional',
      'Theorem 6.1 (BPT / Thales): If DE ∥ BC, then AD/DB = AE/EC',
      'Theorem 6.2 (Converse): If AD/DB = AE/EC, then DE ∥ BC',
      'Similarity Criteria: AAA (or AA), SSS, and SAS'
    ],
    examples: [
      {
        title: 'Textbook Ex 6.2 Q1(i): DE ∥ BC with AD=1.5, DB=3, AE=1. Find EC.',
        steps: [
          'By BPT (Theorem 6.1): AD / DB = AE / EC',
          '1.5 / 3 = 1 / EC → 1/2 = 1 / EC',
          'Cross-multiply → EC = 2 cm!'
        ]
      },
      {
        title: 'Textbook Ex 6.3 Q15: Pole & Tower Shadow',
        steps: [
          'A 6 m pole casts a 4 m shadow; at the same time a tower casts a 28 m shadow.',
          'By AA similarity: Height / 6 = 28 / 4 = 7',
          'Height of tower = 6 × 7 = 42 m!'
        ]
      }
    ],
    vizType: 'bpt-triangle',
    quiz: [
      {
        q: 'In ΔABC, DE ∥ BC. If AD = 1.5 cm, DB = 3 cm and AE = 1 cm, find EC.',
        options: ['1.5 cm', '2 cm', '3 cm', '4 cm'],
        a: 1,
        why: 'AD/DB = AE/EC → 1.5/3 = 1/EC → EC = 2 cm.'
      },
      {
        q: 'All circles and all squares are always:',
        options: ['Congruent', 'Similar', 'Equal in area', 'Right-angled'],
        a: 1,
        why: 'They always have the exact same shape regardless of size, so they are always similar!'
      },
      {
        q: 'If two angles of one triangle equal two angles of another, they are similar by:',
        options: ['SSS', 'SAS', 'AA criterion', 'RHS'],
        a: 2,
        why: 'AA (Angle–Angle) similarity guarantees the third angle is also equal.'
      }
    ]
  },
  {
    id: 7,
    part: 'Part I',
    title: 'Coordinate Geometry',
    hindiTitle: 'निर्देशांक ज्यामिति',
    tagline: 'Distance Formula, Mid-Point & Section Formula on the Grid',
    color: 'tint-pink',
    summaryEn: 'Using a graph grid (x, y), we turn geometry into simple algebra! Using Pythagoras on the horizontal gap (x₂ − x₁) and vertical gap (y₂ − y₁) gives the Distance Formula. The Section Formula finds any point dividing a line in ratio m₁ : m₂.',
    summaryHi: 'ग्राफ़ (x, y) की मदद से हम दो बिंदुओं के बीच की दूरी बिना स्केल के निकाल सकते हैं! क्षैतिज अंतर (x₂−x₁) और ऊर्ध्वाधर अंतर (y₂−y₁) पर पाइथागोरस लगाकर दूरी सूत्र बनता है। विभाजन सूत्र रेखा को m₁ : m₂ अनुपात में बाँटने वाला बिंदु बताता है।',
    formulas: [
      'Distance PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]',
      'Distance from Origin O(0, 0) to P(x, y) = √(x² + y²)',
      'Section Formula (m₁ : m₂): ( (m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂) )',
      'Mid-point Formula (1 : 1): ( (x₁ + x₂)/2, (y₁ + y₂)/2 )'
    ],
    examples: [
      {
        title: 'Textbook Ex 7.1 Q1(i): Distance between (2, 3) and (4, 1)',
        steps: [
          'd = √[(4 − 2)² + (1 − 3)²]',
          'd = √[2² + (−2)²] = √(4 + 4) = √8 = 2√2 units!'
        ]
      },
      {
        title: 'Textbook Example 6: Point dividing (4, −3) & (8, 5) in ratio 3 : 1',
        steps: [
          'x = [3(8) + 1(4)] / (3 + 1) = 28 / 4 = 7',
          'y = [3(5) + 1(−3)] / (3 + 1) = 12 / 4 = 3',
          'Required point is (7, 3)!'
        ]
      }
    ],
    vizType: 'coord-grid',
    quiz: [
      {
        q: 'Find the distance between Origin (0, 0) and (36, 15). (Ex 7.1 Q2)',
        options: ['39', '41', '51', '35'],
        a: 0,
        why: '√(36² + 15²) = √(1296 + 225) = √1521 = 39!'
      },
      {
        q: 'Find the mid-point of (2, 4) and (6, 8).',
        options: ['(4, 6)', '(3, 5)', '(8, 12)', '(4, 4)'],
        a: 0,
        why: '((2+6)/2, (4+8)/2) = (4, 6).'
      },
      {
        q: 'Point dividing (−1, 7) and (4, −3) in ratio 2 : 3 is: (Ex 7.2 Q1)',
        options: ['(1, 3)', '(2, 2)', '(1, 4)', '(3, 1)'],
        a: 0,
        why: 'x = (2×4 + 3×(−1))/5 = 5/5 = 1; y = (2×(−3) + 3×7)/5 = 15/5 = 3.'
      }
    ]
  },
  {
    id: 8,
    part: 'Part II',
    title: 'Introduction to Trigonometry',
    hindiTitle: 'त्रिकोणमिति का परिचय',
    tagline: 'sin, cos, tan, 0°–90° Values & 3 Golden Identities',
    color: 'tint-green',
    summaryEn: 'Trigonometry connects the angles and side ratios of a right-angled triangle! Aryabhata introduced "ardha-jya" (sine) in A.D. 500. Notice that ratios like sin A = Opposite / Hypotenuse stay identical even if you zoom the triangle bigger or smaller, as long as angle A stays the same!',
    summaryHi: 'त्रिकोणमिति समकोण त्रिभुज के कोणों और भुजाओं के अनुपात का विज्ञान है! भारत के महान गणितज्ञ आर्यभट्ट ने "अर्ध-ज्या" (sine) की शुरुआत की। यदि कोण A न बदले तो त्रिभुज छोटा हो या बड़ा, sin A और cos A का मान हमेशा समान रहता है।',
    formulas: [
      'sin A = Opposite / Hypotenuse | cos A = Adjacent / Hypotenuse | tan A = Opposite / Adjacent',
      'cosec A = 1/sin A | sec A = 1/cos A | cot A = 1/tan A = cos A / sin A',
      'sin²A + cos²A = 1',
      '1 + tan²A = sec²A  (0° ≤ A < 90°)',
      '1 + cot²A = cosec²A (0° < A ≤ 90°)'
    ],
    examples: [
      {
        title: 'Textbook Example 1: Given tan A = 4/3, find sin A & cos A',
        steps: [
          'Opposite BC = 4k, Adjacent AB = 3k',
          'By Pythagoras: Hypotenuse AC = √((4k)² + (3k)²) = 5k',
          'So sin A = 4/5 and cos A = 3/5!'
        ]
      },
      {
        title: 'Textbook Table 8.1 Quick Check: sin 60° cos 30° + sin 30° cos 60°',
        steps: [
          '= (√3/2)(√3/2) + (1/2)(1/2)',
          '= 3/4 + 1/4 = 1!'
        ]
      }
    ],
    vizType: 'trig-triangle',
    quiz: [
      {
        q: 'What is 9 sec²A − 9 tan²A? (Ex 8.3 Q3(i))',
        options: ['1', '9', '8', '0'],
        a: 1,
        why: '9(sec²A − tan²A) = 9(1) = 9!'
      },
      {
        q: 'What is the value of sin 30° + cos 60°?',
        options: ['0', '1/2', '1', '√3'],
        a: 2,
        why: 'sin 30° = 1/2 and cos 60° = 1/2, so 1/2 + 1/2 = 1!'
      },
      {
        q: 'Can sin θ equal 4/3 for an acute angle θ?',
        options: ['Yes, always', 'No, hypotenuse is the longest side so sin θ ≤ 1', 'Only at 45°', 'Only at 90°'],
        a: 1,
        why: 'Opposite side cannot exceed Hypotenuse, so sin θ can never be > 1.'
      }
    ]
  },
  {
    id: 9,
    part: 'Part II',
    title: 'Applications of Trigonometry',
    hindiTitle: 'त्रिकोणमिति के कुछ अनुप्रयोग',
    tagline: 'Heights & Distances, Angle of Elevation & Depression',
    color: 'tint-blue',
    summaryEn: 'How do engineers measure the height of Qutub Minar or width of a river without climbing a tape measure? By looking UP (Angle of Elevation) or looking DOWN (Angle of Depression) and forming a right triangle with tan θ = Height / Distance!',
    summaryHi: 'बिना ऊँची मीनार पर चढ़े उसकी ऊँचाई कैसे मापें? जब हम ऊपर देखते हैं तो उन्नयन कोण (Angle of Elevation) बनता है और नीचे देखने पर अवनमन कोण (Angle of Depression)। फिर tan θ की मदद से ऊँचाई और दूरी तुरंत निकल आती है!',
    formulas: [
      'Line of Sight: Straight line from observer’s eye to object',
      'Angle of Elevation: Looking UP above the horizontal level',
      'Angle of Depression: Looking DOWN below the horizontal level',
      'tan θ = Height / Horizontal Distance'
    ],
    examples: [
      {
        title: 'Textbook Example 1: Tower height at 15 m distance with 60° elevation',
        steps: [
          'tan 60° = Tower Height / 15',
          '√3 = Height / 15 → Height = 15√3 m (≈ 25.98 m)!'
        ]
      },
      {
        title: 'Textbook Ex 9.1 Q1: 20 m rope at 30° angle from pole top',
        steps: [
          'sin 30° = Pole Height / Rope Length = h / 20',
          '1/2 = h / 20 → Pole Height = 10 m!'
        ]
      }
    ],
    vizType: 'heights-tower',
    quiz: [
      {
        q: 'From 30 m away from a tower, angle of elevation is 30°. Find tower height. (Ex 9.1 Q4)',
        options: ['30√3 m', '10√3 m', '15 m', '30 m'],
        a: 1,
        why: 'tan 30° = h / 30 → 1/√3 = h/30 → h = 30/√3 = 10√3 m.'
      },
      {
        q: 'When you lower your head to look down at a boat from a bridge, the angle is called:',
        options: ['Angle of Elevation', 'Angle of Depression', 'Right Angle', 'Reflex Angle'],
        a: 1,
        why: 'Looking below the horizontal line forms an Angle of Depression.'
      },
      {
        q: 'If a kite is 60 m high and string makes 60° with ground, string length is: (Ex 9.1 Q5)',
        options: ['40√3 m', '60√3 m', '30 m', '120 m'],
        a: 0,
        why: 'sin 60° = 60 / L → √3/2 = 60 / L → L = 120/√3 = 40√3 m.'
      }
    ]
  },
  {
    id: 10,
    part: 'Part II',
    title: 'Circles',
    hindiTitle: 'वृत्त',
    tagline: 'Secant, Tangent, Theorem 10.1 (90° Radius) & Equal Tangents',
    color: 'tint-amber',
    summaryEn: 'A line touching a circle at exactly one point is a Tangent (like a bicycle wheel touching the road!), while a line cutting at two points is a Secant. Two big theorems: (10.1) Tangent is always perpendicular (90°) to the radius at contact; (10.2) Two tangents from an outside point have equal length!',
    summaryHi: 'जो रेखा वृत्त को केवल एक बिंदु पर छुए वह स्पर्श रेखा (Tangent) है, जैसे साइकिल का पहिया ज़मीन को छूता है! प्रमेय 10.1: स्पर्श बिंदु पर त्रिज्या स्पर्श रेखा के लंबवत (90°) होती है। प्रमेय 10.2: बाहरी बिंदु से खींची गई दोनों स्पर्श रेखाओं की लंबाई बराबर होती है।',
    formulas: [
      '0 tangents from a point inside circle | 1 tangent at a point on circle | 2 tangents from outside point',
      'Theorem 10.1: Radius OP ⊥ Tangent XY at point of contact P',
      'Theorem 10.2: Tangents from external point P are equal: PQ = PR',
      'Max parallel tangents to a circle = 2'
    ],
    examples: [
      {
        title: 'Textbook Ex 10.1 Q3: Radius = 5 cm, Centre-to-Q = 12 cm. Find Tangent PQ.',
        steps: [
          'By Theorem 10.1, ∠OPQ = 90° so ΔOPQ is right-angled at P.',
          'PQ² = OQ² − OP² = 12² − 5² = 144 − 25 = 119',
          'PQ = √119 cm!'
        ]
      },
      {
        title: 'Textbook Ex 10.2 Q1: Tangent = 24 cm, Distance from centre = 25 cm',
        steps: [
          'Radius r = √(25² − 24²) = √(625 − 576) = √49 = 7 cm!'
        ]
      }
    ],
    vizType: 'circle-tangent',
    quiz: [
      {
        q: 'How many parallel tangents can a circle have at the most? (Ex 10.1 Q2)',
        options: ['1', '2', '4', 'Infinitely many'],
        a: 1,
        why: 'Only 2 parallel tangents (at opposite ends of a diameter) can exist for a given direction.'
      },
      {
        q: 'In Fig 10.11, TP and TQ are tangents and ∠POQ = 110°. Find ∠PTQ. (Ex 10.2 Q2)',
        options: ['60°', '70°', '80°', '90°'],
        a: 1,
        why: '∠PTQ + ∠POQ = 180° (supplementary!), so ∠PTQ = 180° − 110° = 70°.'
      },
      {
        q: 'Length of tangent from point A at 5 cm from centre is 4 cm. Find radius. (Ex 10.2 Q6)',
        options: ['2 cm', '3 cm', '4 cm', '5 cm'],
        a: 1,
        why: 'r = √(5² − 4²) = √9 = 3 cm.'
      }
    ]
  },
  {
    id: 11,
    part: 'Part II',
    title: 'Areas Related to Circles',
    hindiTitle: 'वृत्तों से संबंधित क्षेत्रफल',
    tagline: 'Pizza Sectors, Arc Lengths & Segments of a Circle',
    color: 'tint-pink',
    summaryEn: 'Think of a Sector as a pizza slice bounded by two radii and an arc! Since a full circle is 360°, a slice of angle θ simply takes the fraction θ/360 of the full area πr² or circumference 2πr. Subtract the triangle area to get a Segment!',
    summaryHi: 'त्रिज्यखंड (Sector) बिल्कुल एक पिज़्ज़ा के टुकड़े जैसा है! पूरा वृत्त 360° का होता है, इसलिए θ कोण वाले टुकड़े का क्षेत्रफल (θ/360) × πr² और चाप की लंबाई (θ/360) × 2πr होती है। त्रिज्यखंड में से त्रिभुज घटाने पर वृत्तखंड (Segment) मिलता है।',
    formulas: [
      'Length of an arc of angle θ = (θ / 360) × 2πr',
      'Area of Sector of angle θ = (θ / 360) × πr²',
      'Area of Major Sector = πr² − Area of Minor Sector',
      'Area of Segment = Area of Sector − Area of ΔOAB'
    ],
    examples: [
      {
        title: 'Textbook Ex 11.1 Q1: Sector area with r = 6 cm, θ = 60°',
        steps: [
          'Area = (60 / 360) × (22/7) × 6 × 6',
          '= (1/6) × (22/7) × 36 = 132/7 cm²!'
        ]
      },
      {
        title: 'Textbook Ex 11.1 Q3: Clock minute hand 14 cm sweeps 5 minutes',
        steps: [
          'In 60 min it sweeps 360°, so in 5 min angle θ = 30°.',
          'Area = (30/360) × (22/7) × 14 × 14 = 154/3 cm²!'
        ]
      }
    ],
    vizType: 'sector-pizza',
    quiz: [
      {
        q: 'Area of a sector of angle p° and radius R is: (Ex 11.1 Q14)',
        options: ['(p/180)×2πR', '(p/180)×πR²', '(p/360)×2πR', '(p/720)×2πR²'],
        a: 3,
        why: '(p/720) × 2πR² simplifies to (p/360) × πR²!'
      },
      {
        q: 'Find the area of a quadrant (90°) of a circle whose circumference is 22 cm. (Ex 11.1 Q2)',
        options: ['77/8 cm²', '77/4 cm²', '154/7 cm²', '22/7 cm²'],
        a: 0,
        why: '2πr = 22 → r = 7/2 cm. Quadrant area = (1/4)(22/7)(7/2)(7/2) = 77/8 cm².'
      },
      {
        q: 'What is the angle swept by a clock’s minute hand in 10 minutes?',
        options: ['30°', '45°', '60°', '90°'],
        a: 2,
        why: '6° per minute × 10 minutes = 60°.'
      }
    ]
  },
  {
    id: 12,
    part: 'Part II',
    title: 'Surface Areas and Volumes',
    hindiTitle: 'पृष्ठीय क्षेत्रफल और आयतन',
    tagline: 'Combining Cylinders, Cones, Hemispheres & Cubes',
    color: 'tint-green',
    summaryEn: 'Real-world objects like a lattu (top), medicine capsule, ice-cream cone, or tent are made by joining basic 3D solids! For Surface Area, add ONLY the visible outer curved surfaces (hide the glued flat faces). For Volume, simply add the volumes of the combined parts!',
    summaryHi: 'असली दुनिया की चीज़ें जैसे लट्टू, दवाई का कैप्सूल, तंबू या आइसक्रीम कोन दो ठोस आकृतियों को जोड़कर बनती हैं! पृष्ठीय क्षेत्रफल में केवल बाहर से दिखने वाले हिस्से जोड़ते हैं, जबकि आयतन में दोनों हिस्सों का आयतन जोड़ दिया जाता है।',
    formulas: [
      'Cylinder: CSA = 2πrh, TSA = 2πr(r + h), Vol = πr²h',
      'Cone: l = √(r² + h²), CSA = πrl, Vol = (1/3)πr²h',
      'Sphere: SA = 4πr², Vol = (4/3)πr³ | Hemisphere: CSA = 2πr², Vol = (2/3)πr³',
      'Toy (Cone + Hemisphere): TSA = πrl + 2πr²'
    ],
    examples: [
      {
        title: 'Textbook Example 1: Rasheed’s Lattu (Cone + Hemisphere, h=5cm, d=3.5cm)',
        steps: [
          'Radius r = 3.5/2 = 1.75 cm. Cone height h = 5 − 1.75 = 3.25 cm.',
          'Slant height l = √(1.75² + 3.25²) ≈ 3.7 cm.',
          'Paint Area = CSA(hemisphere) + CSA(cone) = 2πr² + πrl = 39.6 cm²!'
        ]
      },
      {
        title: 'Textbook Ex 12.1 Q1: Two 64 cm³ cubes joined end to end',
        steps: [
          'Edge a = ∛64 = 4 cm. Joined cuboid has l = 8, b = 4, h = 4 cm.',
          'Surface Area = 2(lb + bh + hl) = 2(32 + 16 + 32) = 160 cm²!'
        ]
      }
    ],
    vizType: 'solids-combo',
    quiz: [
      {
        q: 'Two cubes each of volume 64 cm³ are joined end to end. Surface area of cuboid is: (Ex 12.1 Q1)',
        options: ['128 cm²', '160 cm²', '192 cm²', '96 cm²'],
        a: 1,
        why: 'Each side = 4 cm. Cuboid is 8×4×4 → TSA = 2(32+16+32) = 160 cm².'
      },
      {
        q: 'Cone & hemisphere both have radius 1 cm, cone height = 1 cm. Volume in terms of π is: (Ex 12.2 Q1)',
        options: ['π cm³', '2π cm³', '(2/3)π cm³', '3π cm³'],
        a: 0,
        why: 'Vol = (1/3)π(1)²(1) + (2/3)π(1)³ = (1/3 + 2/3)π = π cm³!'
      },
      {
        q: 'Medicine capsule (cylinder + 2 hemispheres): length 14 mm, diameter 5 mm. Surface area? (Ex 12.1 Q6)',
        options: ['220 mm²', '180 mm²', '250 mm²', '154 mm²'],
        a: 0,
        why: 'r = 2.5 mm, cylinder h = 14 − 5 = 9 mm. SA = 2πr(h + 2r) = 2×(22/7)×2.5×14 = 220 mm².'
      }
    ]
  },
  {
    id: 13,
    part: 'Part II',
    title: 'Statistics',
    hindiTitle: 'सांख्यिकी',
    tagline: 'Mean, Mode & Median of Grouped Data + 3 Median = Mode + 2 Mean',
    color: 'tint-blue',
    summaryEn: 'Statistics helps us summarise huge data using three central values: Mean (average: Direct, Assumed Mean, or Step-Deviation), Mode (most frequent modal class), and Median (middle value using cumulative frequency cf). Remember the magic empirical link: 3 Median = Mode + 2 Mean!',
    summaryHi: 'सांख्यिकी बड़े डेटा को तीन आसान संख्याओं से समझाती है: माध्य (औसत), बहुलक (जो सबसे ज़्यादा बार आए), और माध्यक (बीच का मान)। एक अद्भुत सूत्र हमेशा याद रखें: 3 माध्यक = बहुलक + 2 माध्य!',
    formulas: [
      'Direct Mean x̄ = Σfᵢxᵢ / Σfᵢ (where xᵢ = class mark)',
      'Assumed Mean: x̄ = a + (Σfᵢdᵢ / Σfᵢ) | Step-deviation: x̄ = a + h(Σfᵢuᵢ / Σfᵢ)',
      'Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h',
      'Median = l + [(n/2 − cf) / f] × h',
      'Empirical Relation: 3 Median = Mode + 2 Mean'
    ],
    examples: [
      {
        title: 'Textbook Example 5: Mode of family sizes (Modal class 3–5, f₁=8, f₀=7, f₂=2, h=2)',
        steps: [
          'l = 3, h = 2, f₁ = 8, f₀ = 7, f₂ = 2',
          'Mode = 3 + [(8 − 7) / (2×8 − 7 − 2)] × 2 = 3 + (1/7)×2 = 3.286!'
        ]
      },
      {
        title: 'Textbook Section 13.4: Empirical Relationship',
        steps: [
          'If Mean = 137.05 and Mode = 135.76, then 3 Median ≈ 135.76 + 2(137.05) = 409.86 → Median ≈ 136.6!'
        ]
      }
    ],
    vizType: 'stats-bars',
    quiz: [
      {
        q: 'Which empirical formula connects Mean, Median and Mode?',
        options: ['3 Mean = Mode + 2 Median', '3 Median = Mode + 2 Mean', 'Mode = Mean + Median', '2 Median = Mode + Mean'],
        a: 1,
        why: 'Textbook Remark 13.4: 3 Median = Mode + 2 Mean.'
      },
      {
        q: 'In grouped data, the mid-point of a class interval (Upper + Lower)/2 is called:',
        options: ['Frequency', 'Class mark', 'Cumulative frequency', 'Modal class'],
        a: 1,
        why: 'Class mark xᵢ = (Upper limit + Lower limit) / 2.'
      },
      {
        q: 'If Mean = 20 and Mode = 26, what is Median using 3 Median = Mode + 2 Mean?',
        options: ['21', '22', '23', '24'],
        a: 1,
        why: '3 Median = 26 + 2(20) = 66 → Median = 22!'
      }
    ]
  },
  {
    id: 14,
    part: 'Part II',
    title: 'Probability',
    hindiTitle: 'प्रायिकता',
    tagline: 'Coins, Dice, Cards & 0 ≤ P(E) ≤ 1',
    color: 'tint-amber',
    summaryEn: 'Probability measures how likely an event is to happen! Theoretical Probability P(E) = (Favourable outcomes) / (Total equally likely outcomes). An impossible event has probability 0, a sure event has 1, and P(E) + P(not E) = 1 always!',
    summaryHi: 'प्रायिकता बताती है कि किसी घटना के होने की कितनी संभावना है! P(E) = (अनुकूल परिणाम) / (कुल संभव परिणाम)। असंभव घटना की प्रायिकता 0, निश्चित घटना की 1 होती है, और P(E) + P(E नहीं) = 1 हमेशा सच होता है।',
    formulas: [
      'P(E) = Number of outcomes favourable to E / Total possible outcomes',
      '0 ≤ P(E) ≤ 1',
      'P(Impossible Event) = 0 | P(Sure Event) = 1',
      'Complementary Event: P(Ē) = 1 − P(E)'
    ],
    examples: [
      {
        title: 'Textbook Example 13: Two dice thrown — sum = 8',
        steps: [
          'Total outcomes = 6 × 6 = 36',
          'Pairs with sum 8: (2,6), (3,5), (4,4), (5,3), (6,2) → 5 outcomes',
          'P(sum = 8) = 5 / 36!'
        ]
      },
      {
        title: 'Textbook Ex 14.1 Q5: If P(E) = 0.05, find P(not E)',
        steps: [
          'P(not E) = 1 − P(E) = 1 − 0.05 = 0.95!'
        ]
      }
    ],
    vizType: 'prob-sim',
    quiz: [
      {
        q: 'Which of the following CANNOT be the probability of an event? (Ex 14.1 Q4)',
        options: ['2/3', '−1.5', '15%', '0.7'],
        a: 1,
        why: 'Probability can never be negative or greater than 1 (0 ≤ P(E) ≤ 1).'
      },
      {
        q: 'A bag has 3 red and 5 black balls. Probability of drawing a red ball is: (Ex 14.1 Q8)',
        options: ['3/5', '5/8', '3/8', '1/3'],
        a: 2,
        why: 'Total balls = 3 + 5 = 8. Favourable red = 3 → P(red) = 3/8.'
      },
      {
        q: 'A die is thrown once. Probability of getting a prime number is: (Ex 14.1 Q13)',
        options: ['1/6', '1/3', '1/2', '2/3'],
        a: 2,
        why: 'Primes on a die are {2, 3, 5} → 3 out of 6 = 1/2.'
      }
    ]
  }
];
