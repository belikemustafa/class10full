/**
 * Class 10 Mathematics (Part I & Part II) — Complete Chapter Concept Lessons,
 * Formulas, Textbook Examples, Interactive Playground Hooks, and Quizzes.
 * ZERO Devanagari letters anywhere — crisp English UI text + warm Romanized Hinglish voice scripts.
 */
window.CHAPTERS_DATA = [
  {
    id: 1,
    part: 'Part I',
    title: 'Real Numbers',
    tagline: 'Prime Factor Trees, HCF, LCM & Irrational Proofs',
    color: 'tint-blue',
    summaryEn: 'Every composite number has one unique prime-factor fingerprint! Master prime trees, HCF/LCM shortcuts, and why sqrt(2) is irrational.',
    summaryHi: 'Har composite number ka ek unique prime-factor DNA hota hai! Aao prime tree, HCF, LCM aur irrational numbers ko step by step samjhein.',
    vizType: 'prime-tree',
    concepts: [
      {
        id: '1.1',
        sec: 'Section 1.2',
        title: 'Fundamental Theorem of Arithmetic',
        animId: 'ch1_factor_tree',
        realLife: 'Just like LEGO bricks build any toy house, prime numbers (2, 3, 5, 7, 11...) build every composite number uniquely!',
        steps: [
          {
            heading: 'What are Prime Building Blocks?',
            text: 'Numbers like 2, 3, 5, 7, 11 cannot be divided evenly except by 1 and themselves. Composite numbers like 12 or 140 are built by multiplying primes.',
            formula: 'Composite Number = Product of Primes',
            voiceHi: 'Jaise LEGO blocks se bada khilona banta hai, waise hi prime numbers 2, 3, 5, 7 ko guna karke har composite number banta hai.',
            voiceEn: 'Prime numbers like 2, 3, 5, 7 are the indivisible LEGO blocks of maths. Multiplying them builds every composite number.'
          },
          {
            heading: 'Split Using a Factor Tree',
            text: 'Take 140. Split by the smallest prime 2: 140 = 2 × 70. Split 70 = 2 × 35. Then split 35 = 5 × 7. Stop when every leaf is prime!',
            formula: '140 -> 2 × 70 -> 2 × 2 × 35 -> 2 × 2 × 5 × 7',
            voiceHi: 'Chalo 140 ko todein! Sabse chhote prime 2 se divide karo: 140 bana 2 guna 70. Fir 70 bana 2 guna 35, aur 35 bana 5 guna 7.',
            voiceEn: 'Split 140 by the smallest prime 2: 140 gives 2 times 70, then 2 times 35, then 5 times 7. Stop when every leaf is prime.'
          },
          {
            heading: 'Write in Exponential Power Form',
            text: 'Group identical primes using exponents. Here 2 appears twice, 5 once, and 7 once.',
            formula: '140 = 2^2 × 5^1 × 7^1',
            voiceHi: 'Ab ek jaise primes ko power mein likho. 2 do baar aaya hai toh 2 square, guna 5, guna 7!',
            voiceEn: 'Group matching primes with powers. Two appears twice, so we write 2 squared times 5 times 7.'
          },
          {
            heading: 'Uniqueness Guarantee',
            text: 'The Fundamental Theorem states this prime factorisation is unique (except order)! Notice: for 6^n to end with 0, it needs both 2 and 5 as prime factors — since 6 = 2 × 3 lacks 5, 6^n NEVER ends in zero.',
            formula: 'Unique apart from order | Ending in 0 needs (2 × 5)',
            voiceHi: 'Yeh factorization duniya mein ek hi hota hai! Yaad rakho, zero par khatam hone ke liye 2 aur 5 dono factor chahiye.',
            voiceEn: 'This prime recipe is unique up to order! Also, ending in digit 0 always requires both 2 and 5 as prime factors.'
          }
        ]
      },
      {
        id: '1.2',
        sec: 'Section 1.2',
        title: 'HCF & LCM via Prime Powers',
        animId: 'ch1_hcf_lcm',
        realLife: 'Use HCF to cut ribbons into longest equal pieces; use LCM to find when two school bells ring together again!',
        steps: [
          {
            heading: 'Factorise Both Numbers First',
            text: 'Suppose we take 6 and 20. Write each as prime powers: 6 = 2^1 × 3^1 and 20 = 2^2 × 5^1.',
            formula: '6 = 2^1 × 3^1   |   20 = 2^2 × 5^1',
            voiceHi: 'Maano humein 6 aur 20 ka HCF aur LCM nikalna hai. Pehle dono ke prime factors power ke saath likh lo.',
            voiceEn: 'First write both numbers as prime powers: 6 equals 2 to the 1 times 3 to the 1, and 20 equals 2 squared times 5.'
          },
          {
            heading: 'HCF = Smallest Power of Common Primes',
            text: 'Only prime 2 is common to BOTH 6 and 20. Take the SMALLEST power of 2, which is 2^1 = 2.',
            formula: 'HCF(6, 20) = 2^1 = 2',
            voiceHi: 'HCF mein sirf COMMON prime dekhte hain aur sabse CHHOTI power lete hain. Dono mein 2 common hai, chhoti power 2 hai!',
            voiceEn: 'For HCF, pick only COMMON primes and take their SMALLEST power. Only 2 is common, so HCF is 2.'
          },
          {
            heading: 'LCM = Greatest Power of Every Prime',
            text: 'Include EVERY prime appearing in either number (2, 3, and 5) and take the HIGHEST power of each: 2^2 × 3^1 × 5^1 = 60.',
            formula: 'LCM(6, 20) = 2^2 × 3 × 5 = 60',
            voiceHi: 'LCM mein SAARE primes lete hain aur har prime ki sabse BADI power lete hain: 2 square guna 3 guna 5 barabar 60!',
            voiceEn: 'For LCM, include EVERY prime involved and pick its HIGHEST power: 2 squared times 3 times 5 equals 60.'
          },
          {
            heading: 'The Golden Two-Number Product Rule',
            text: 'For ANY two positive integers a and b, HCF(a, b) × LCM(a, b) = a × b. Check: 2 × 60 = 120, and 6 × 20 = 120! (Careful: this identity holds for 2 numbers, not 3 numbers.)',
            formula: 'HCF(a, b) × LCM(a, b) = a × b',
            voiceHi: 'Do numbers ke liye golden formula: HCF guna LCM hamesha a guna b ke barabar hota hai! 2 guna 60 bhi 120 aur 6 guna 20 bhi 120.',
            voiceEn: 'Golden check for any two integers: HCF times LCM always equals a times b! Here 2 times 60 matches 6 times 20.'
          }
        ]
      },
      {
        id: '1.3',
        sec: 'Section 1.3',
        title: 'Proving Irrationality (sqrt(2), sqrt(3))',
        animId: 'ch1_irrational',
        realLife: 'Diagonal of a 1×1 square has length sqrt(2) — it goes on forever without repeating, like 1.41421356...',
        steps: [
          {
            heading: 'Key Lemma: Prime p Dividing a^2',
            text: 'If a prime p divides a^2, then p MUST divide a too! Example: 3 divides 12^2 (144), so 3 divides 12.',
            formula: 'If prime p | a^2  =>  p | a',
            voiceHi: 'Ek secret rule samjho: agar koi prime p, a square ko divide karta hai, toh woh p pakka a ko bhi divide karega!',
            voiceEn: 'Key theorem: if a prime p divides a squared, then p must divide a itself.'
          },
          {
            heading: 'Proof by Contradiction: Assume Rational',
            text: 'Assume the opposite: suppose sqrt(2) = a / b where a and b are coprime integers (HCF(a, b) = 1, b != 0).',
            formula: 'Assume sqrt(2) = a / b,  HCF(a, b) = 1',
            voiceHi: 'Proof by contradiction! Pehle ulta maan lo ki sqrt 2 rational hai, yani a by b ke barabar jahan a aur b coprime hain.',
            voiceEn: 'Start by assuming the opposite: suppose sqrt(2) = a / b in lowest terms where a and b share no common factor.'
          },
          {
            heading: 'Square Both Sides & Trap Factor 2',
            text: 'Squaring gives 2b^2 = a^2, so 2 divides a^2 => 2 divides a! Write a = 2c. Put it back: 2b^2 = 4c^2 => b^2 = 2c^2, so 2 divides b too!',
            formula: '2 | a  AND  2 | b   =>   HCF >= 2',
            voiceHi: 'Square karne par 2 a square ko kaat-ta hai, matlab a even hai. Fir a = 2c rakhne par 2 b ko bhi kaat-ta hai!',
            voiceEn: 'Squaring reveals 2 divides a. Substituting a = 2c then reveals 2 divides b as well!'
          },
          {
            heading: 'Contradiction! So sqrt(2) is Irrational',
            text: 'Wait! Both a and b have factor 2, which contradicts our assumption that a and b were coprime! Also: Rational + Irrational (like 5 - sqrt(3)) is always Irrational.',
            formula: 'Contradiction -> sqrt(2) is Irrational',
            voiceHi: 'Arre! Humne kaha tha a aur b mein kuch common nahi, par dono 2 se divide ho gaye! Matlab galat maana tha — sqrt 2 pakka irrational hai!',
            voiceEn: 'Contradiction! Both a and b share factor 2, proving our rational assumption impossible. Therefore sqrt(2) is irrational!'
          }
        ]
      }
    ],
    formulas: [
      'Fundamental Theorem: Every composite number factors uniquely as a product of primes (ignoring order).',
      'HCF(a, b) = Product of smallest powers of common prime factors.',
      'LCM(a, b) = Product of greatest powers of all prime factors involved.',
      'HCF(a, b) × LCM(a, b) = a × b  (for any two positive integers).',
      'Theorem 1.2: If prime p divides a^2, then p divides a.'
    ],
    examples: [
      { title: 'Find HCF & LCM of 96 and 404', steps: ['96 = 2^5 × 3', '404 = 2^2 × 101', 'HCF = 2^2 = 4', 'LCM = (96 × 404) / 4 = 9696'] },
      { title: 'Check whether 6^n can end with digit 0', steps: ['Prime factors of 6 are 2 × 3', 'A number ending in 0 needs factor 5', '5 is missing in 6^n = 2^n × 3^n', 'So 6^n never ends with 0!'] }
    ],
    quiz: [
      { q: 'If HCF(306, 657) = 9, what is LCM(306, 657)?', options: ['22338', '21338', '3060', '9855'], a: '22338', why: 'LCM = (306 × 657) / 9 = 34 × 657 = 22338.' },
      { q: 'Can 4^n end with the digit 0 for any natural number n?', options: ['Yes, for n = 5', 'No, never', 'Only for even n', 'Only for odd n'], a: 'No, never', why: '4^n = 2^(2n) only has prime factor 2 — it has no factor 5!' },
      { q: 'What is 5 - sqrt(3)?', options: ['Rational', 'Integer', 'Irrational', 'Prime'], a: 'Irrational', why: 'Difference of a rational and an irrational number is always irrational.' }
    ]
  },

  {
    id: 2,
    part: 'Part I',
    title: 'Polynomials',
    tagline: 'Zeroes on the X-Axis, Parabolas & Coefficient Magic',
    color: 'tint-pink',
    summaryEn: 'Count zeroes just by looking at how many times a graph touches or cuts the X-axis, and link alpha and beta directly to a, b, c!',
    summaryHi: 'Graph dekh kar batao kitne zeroes hain! Jahan graph X-axis ko kaate, wahi zeroes hain — bina solve kiye alpha aur beta ka rishta seekho.',
    vizType: 'parabola',
    concepts: [
      {
        id: '2.1',
        sec: 'Section 2.2',
        title: 'Geometrical Meaning of Zeroes',
        animId: 'ch2_geometrical_zeroes',
        realLife: 'Kick a football upward! Its curved path (parabola) hits the ground at height y = 0 — those ground hits are its zeroes.',
        steps: [
          {
            heading: 'What is a Zero of p(x)?',
            text: 'A real number k is a zero of polynomial p(x) if putting x = k makes the height p(k) equal to zero (right on the X-axis!).',
            formula: 'p(k) = 0   <=>   Graph meets X-axis at (k, 0)',
            voiceHi: 'Zero woh x ki value hai jahan polynomial p(x) ka answer zero ho jaye — yani graph seedha X-axis ko chhooye!',
            voiceEn: 'A zero of p(x) is an x-value where height y = p(x) becomes zero, meaning the graph touches or crosses the X-axis.'
          },
          {
            heading: 'Linear vs Quadratic Shape',
            text: 'Degree 1 (ax + b) is a straight line hitting the X-axis at most 1 time. Degree 2 (ax^2 + bx + c) forms a U-shaped Parabola hitting the X-axis up to 2 times!',
            formula: 'Degree n => At most n zeroes',
            voiceHi: 'Degree 1 wali equation straight line hoti hai (1 zero). Degree 2 wali equation U-shape parabola hoti hai — woh upar ya neeche khulti hai!',
            voiceEn: 'Degree 1 draws a straight line with at most 1 zero. Degree 2 draws a U-shaped parabola with at most 2 zeroes.'
          },
          {
            heading: 'Three Cases for a Parabola',
            text: 'Case 1: Cuts X-axis at 2 distinct points (2 zeroes). Case 2: Touches X-axis at exactly 1 vertex point (1 zero). Case 3: Floats completely above or below X-axis (0 zeroes!).',
            formula: '2 cuts -> 2 zeroes | 1 touch -> 1 zero | No touch -> 0 zeroes',
            voiceHi: 'Teen cases dekho! Parabola X-axis ko do baar kaate toh 2 zeroes, bas ek baar chhooye toh 1 zero, aur hawa mein rahe toh 0 zeroes!',
            voiceEn: 'Count the X-axis meetings: 2 cuts give 2 zeroes, 1 tangent touch gives 1 zero, and floating free means 0 real zeroes.'
          },
          {
            heading: 'Direction Clue: Coefficient a',
            text: 'If a > 0, the parabola smiles upward like a cup! If a < 0, it frowns downward like an umbrella.',
            formula: 'a > 0: Opens Up (Cup)   |   a < 0: Opens Down (Umbrella)',
            voiceHi: 'Shortcut: agar x square ke aage wala number a positive ho toh parabola smile ki tarah upar khulta hai, negative ho toh neeche!',
            voiceEn: 'Quick clue: if leading coefficient a is positive, the parabola opens upward; if a is negative, it opens downward.'
          }
        ]
      },
      {
        id: '2.2',
        sec: 'Section 2.3',
        title: 'Zeroes & Coefficients Relation',
        animId: 'ch2_coeff_relation',
        realLife: 'Like checking a lock with two keys without opening the box — find Sum and Product of roots directly from a, b, c!',
        steps: [
          {
            heading: 'Meet Alpha and Beta',
            text: 'Suppose quadratic polynomial p(x) = ax^2 + bx + c has two zeroes called alpha and beta. Then (x - alpha) and (x - beta) are its factors!',
            formula: 'p(x) = a(x - alpha)(x - beta)',
            voiceHi: 'Maano ax square + bx + c ke do zeroes hain alpha aur beta. Chalo bina poora solve kiye inka sum aur product nikalte hain!',
            voiceEn: 'Suppose ax^2 + bx + c has zeroes alpha and beta. Comparing expanded factors reveals a neat shortcut!'
          },
          {
            heading: 'Sum of Zeroes = -b / a',
            text: 'Add both zeroes together: alpha + beta is ALWAYS equal to -(coefficient of x) / (coefficient of x^2).',
            formula: 'alpha + beta = -b / a',
            voiceHi: 'Pehla formula: dono zeroes ka jod, yani alpha plus beta barabar hota hai minus b divided by a!',
            voiceEn: 'First golden formula: the sum of zeroes, alpha plus beta, always equals minus b divided by a.'
          },
          {
            heading: 'Product of Zeroes = c / a',
            text: 'Multiply both zeroes together: alpha × beta is ALWAYS equal to (constant term) / (coefficient of x^2).',
            formula: 'alpha × beta = c / a',
            voiceHi: 'Doosra formula: dono zeroes ka guna, yani alpha guna beta barabar hota hai c divided by a!',
            voiceEn: 'Second golden formula: the product of zeroes, alpha times beta, always equals constant c divided by a.'
          },
          {
            heading: 'Verify with x^2 - 2x - 8',
            text: 'Factorising gives (x - 4)(x + 2), so zeroes are 4 and -2. Sum = 4 + (-2) = 2 = -(-2)/1! Product = 4 × (-2) = -8 = -8/1! Matches perfectly!',
            formula: '4 + (-2) = 2 = -b/a   |   4 × (-2) = -8 = c/a',
            voiceHi: 'Check karo x square minus 2x minus 8: zeroes aaye 4 aur minus 2. Jod hai 2, aur minus b by a bhi 2! Bilkul match hua!',
            voiceEn: 'Test x^2 - 2x - 8: zeroes are 4 and -2. Their sum is 2 (-b/a) and product is -8 (c/a) — an exact match!'
          }
        ]
      },
      {
        id: '2.3',
        sec: 'Section 2.3',
        title: 'Building a Polynomial from Zeroes',
        animId: 'ch2_build_poly',
        realLife: 'Reverse engineering! Given just the Sum S and Product P, reconstruct the exact quadratic formula in 2 seconds.',
        steps: [
          {
            heading: 'You Are Given Sum (S) & Product (P)',
            text: 'Sometimes a question does not give the polynomial — instead it gives you Sum S = alpha + beta and Product P = alpha × beta!',
            formula: 'Given:  S = alpha + beta,   P = alpha × beta',
            voiceHi: 'Kayi baar sawal ulta poochta hai: zeroes ka sum S aur product P dekar kehta hai quadratic polynomial banao!',
            voiceEn: 'Sometimes you are given the sum S and product P of zeroes and asked to build the original polynomial.'
          },
          {
            heading: 'Plug into the Master Builder Formula',
            text: 'Just drop S and P right into: p(x) = k [x^2 - (Sum)x + Product], where k is any non-zero constant.',
            formula: 'p(x) = k [x^2 - Sx + P]',
            voiceHi: 'Master recipe yaad rakho: k times bracket mein x square minus Sum times x plus Product!',
            voiceEn: 'Use the builder recipe: p(x) = k [x^2 - Sx + P], where k is any non-zero constant.'
          },
          {
            heading: 'Clear Fractions Using k',
            text: 'Example: If Sum = 1/4 and Product = -1, write k [x^2 - (1/4)x - 1]. Pick k = 4 to wipe out the denominator 4 cleanly!',
            formula: 'p(x) = 4 [x^2 - (1/4)x - 1] = 4x^2 - x - 4',
            voiceHi: 'Agar fraction aa jaye, jaise S = 1/4 aur P = -1, toh k ko 4 rakh do taaki denominator gaayab ho jaye: 4x square minus x minus 4!',
            voiceEn: 'If S = 1/4 and P = -1, choose k = 4 to cancel the fraction cleanly: 4x^2 - x - 4.'
          },
          {
            heading: 'Note on Cubic Polynomials',
            text: 'For degree 3 (ax^3 + bx^2 + cx + d): Sum = -b/a, Pairwise Sum = c/a, Product = -d/a.',
            formula: 'alpha + beta + gamma = -b/a  |  alpha*beta*gamma = -d/a',
            voiceHi: 'Bonus tip: cubic polynomial mein teen zeroes hote hain, unka sum minus b by a aur product minus d by a hota hai.',
            voiceEn: 'Good to know: cubic polynomials have up to 3 zeroes with alternating minus-plus-minus coefficient signs.'
          }
        ]
      }
    ],
    formulas: [
      'Graph crosses X-axis k times => k real zeroes.',
      'For p(x) = ax^2 + bx + c: Sum of zeroes (alpha + beta) = -b / a.',
      'Product of zeroes (alpha × beta) = c / a.',
      'Quadratic from zeroes: p(x) = k [x^2 - (alpha + beta)x + alpha*beta].'
    ],
    examples: [
      { title: 'Zeroes of x^2 + 7x + 10', steps: ['Factorise: (x + 2)(x + 5) = 0', 'Zeroes are -2 and -5', 'Sum = -7 = -7/1', 'Product = 10 = 10/1'] },
      { title: 'Build polynomial with Sum = -3, Product = 2', steps: ['Use x^2 - (Sum)x + Product', 'x^2 - (-3)x + 2', 'Result: x^2 + 3x + 2'] }
    ],
    quiz: [
      { q: 'If a parabola touches the X-axis at just 1 point, how many zeroes does it have?', options: ['0', '1', '2', '3'], a: '1', why: 'Touching at 1 point means one repeated real zero!' },
      { q: 'Sum of zeroes of 3x^2 - 9x + 5 is:', options: ['3', '-3', '5/3', '9'], a: '3', why: 'alpha + beta = -b/a = -(-9)/3 = 3.' },
      { q: 'Quadratic polynomial with Sum = 0 and Product = sqrt(5) is:', options: ['x^2 + sqrt(5)', 'x^2 - sqrt(5)', 'x^2 + 5x', 'sqrt(5)x^2 + 1'], a: 'x^2 + sqrt(5)', why: 'x^2 - (0)x + sqrt(5) = x^2 + sqrt(5).' }
    ]
  },

  {
    id: 3,
    part: 'Part I',
    title: 'Pair of Linear Equations',
    tagline: 'Two Straight Lines: Meet Once, Parallel or Overlap!',
    color: 'tint-green',
    summaryEn: 'Every linear equation draws a straight line! Compare coefficient ratios a1/a2, b1/b2, c1/c2 and solve with Substitution or Elimination.',
    summaryHi: 'Do linear equations matlab do seedhi lines! Ratio dekh kar batao woh kahan milengi, aur Substitution ya Elimination se x aur y nikalo.',
    vizType: 'linear-pair',
    concepts: [
      {
        id: '3.1',
        sec: 'Section 3.2',
        title: 'Three Graph Cases & Ratio Test',
        animId: 'ch3_lines_cases',
        realLife: 'Two roads on a map either cross at 1 junction, run parallel like train tracks forever, or lie on top of each other!',
        steps: [
          {
            heading: 'Case 1: Intersecting Lines (1 Unique Solution)',
            text: 'When slopes differ (a1/a2 != b1/b2), the two lines tilt differently and cross at EXACTLY one common point (x, y). Consistent!',
            formula: 'a1/a2 != b1/b2   =>   Intersecting (1 Solution)',
            voiceHi: 'Agar a1 by a2 aur b1 by b2 barabar NA hon, toh dono lines alag direction mein jaakar ek point par cut karengi — ek unique answer!',
            voiceEn: 'If a1/a2 does not equal b1/b2, the lines have different slopes and cross at exactly one unique point!'
          },
          {
            heading: 'Case 2: Parallel Lines (No Solution)',
            text: 'When a1/a2 = b1/b2 != c1/c2, both lines have identical slope but different intercepts. Like railway tracks, they NEVER meet! Inconsistent.',
            formula: 'a1/a2 = b1/b2 != c1/c2   =>   Parallel (0 Solutions)',
            voiceHi: 'Agar pehle do ratios barabar hon par c1 by c2 alag ho, toh yeh railway patri ki tarah parallel hain — kabhi nahi milengi!',
            voiceEn: 'If a1/a2 = b1/b2 != c1/c2, the lines run parallel forever with zero solutions (inconsistent).'
          },
          {
            heading: 'Case 3: Coincident Lines (Infinite Solutions)',
            text: 'When a1/a2 = b1/b2 = c1/c2, equation 2 is simply a scaled copy of equation 1 — both lines overlap completely everywhere!',
            formula: 'a1/a2 = b1/b2 = c1/c2   =>   Coincident (Infinite)',
            voiceHi: 'Agar teeno ratios barabar hon, toh doosri line pehli ki hi duplicate hai! Har point common hai — infinite answers!',
            voiceEn: 'When all three ratios match, both equations represent the exact same line overlapping everywhere — infinitely many solutions!'
          },
          {
            heading: 'Consistent vs Inconsistent Summary',
            text: 'At least 1 solution (Intersecting or Coincident) = Consistent. Zero solutions (Parallel) = Inconsistent.',
            formula: '1 or Infinite -> Consistent   |   0 -> Inconsistent',
            voiceHi: 'Yaad rakhna: solution mile toh Consistent, aur agar lines parallel hon (koi solution nahi) toh Inconsistent!',
            voiceEn: 'Quick rule: at least one intersection means consistent; parallel with no solution means inconsistent.'
          }
        ]
      },
      {
        id: '3.2',
        sec: 'Section 3.3',
        title: 'Substitution Method (Plug & Solve)',
        animId: 'ch3_substitution',
        realLife: 'Just like trading two 5-rupee coins for one 10-rupee note — replace one variable using its equivalent expression!',
        steps: [
          {
            heading: 'Step 1: Pick the Simplest Equation',
            text: 'Solve system: x + y = 14 and x - y = 4. Express one variable easily from equation (2): x = 4 + y.',
            formula: 'From x - y = 4   =>   x = 4 + y',
            voiceHi: 'Substitution ka matlab ek variable ki value nikal kar doosre mein rakhna! x minus y = 4 se x mila 4 + y.',
            voiceEn: 'Start with the easiest equation: from x - y = 4, express x alone as x = 4 + y.'
          },
          {
            heading: 'Step 2: Substitute into the OTHER Equation',
            text: 'Replace x with (4 + y) inside x + y = 14. Notice x vanishes, leaving ONLY y!',
            formula: '(4 + y) + y = 14   =>   4 + 2y = 14',
            voiceHi: 'Ab is x ki jagah (4 + y) pehli equation x + y = 14 mein daal do. Dekho x gaayab ho gaya!',
            voiceEn: 'Substitute (4 + y) in place of x inside the first equation. Now only variable y remains!'
          },
          {
            heading: 'Step 3: Solve for y',
            text: 'Subtract 4 from both sides: 2y = 10, so y = 5!',
            formula: '2y = 10   =>   y = 5',
            voiceHi: 'Seedha solve karo: 4 udhar jaakar ghata toh 2y = 10, matlab y barabar 5!',
            voiceEn: 'Solve the simple linear equation: 2y = 10 gives y = 5.'
          },
          {
            heading: 'Step 4: Back-Substitute for x & Check',
            text: 'Put y = 5 back into x = 4 + y: x = 4 + 5 = 9! Check: 9 + 5 = 14 and 9 - 5 = 4!',
            formula: 'x = 9,  y = 5   (Verified!)',
            voiceHi: 'Ab y = 5 wapas rakho: x = 4 + 5 = 9! Check kar lo: 9 + 5 = 14 aur 9 - 5 = 4. Perfect!',
            voiceEn: 'Plug y = 5 back into x = 4 + y to get x = 9. Both original equations check out!'
          }
        ]
      },
      {
        id: '3.3',
        sec: 'Section 3.3',
        title: 'Elimination Method (Cancel One Variable)',
        animId: 'ch3_elimination',
        realLife: 'Match weights on both sides of a balance scale, then subtract so one unknown cancels cleanly to zero!',
        steps: [
          {
            heading: 'Goal: Match Either x or y Coefficients',
            text: 'Consider 2x + 3y = 11 and x - 2y = 2. Multiply equation (2) by 2 so both equations have 2x!',
            formula: 'Eq 2 × 2  =>   2x - 4y = 4',
            voiceHi: 'Elimination mein hum kisi ek variable ka number same banate hain taaki woh cancel ho jaye! Doosri equation ko 2 se guna karo.',
            voiceEn: 'Multiply equation (2) by 2 so the x-coefficients match cleanly at 2x in both equations.'
          },
          {
            heading: 'Subtract (Same Sign) or Add (Opposite Sign)',
            text: 'Both have +2x, so SUBTRACT the equations: (2x + 3y) - (2x - 4y) = 11 - 4. Notice 2x - 2x = 0!',
            formula: '7y = 7   =>   y = 1',
            voiceHi: 'Dono mein plus 2x hai, toh ghata do! 2x aur 2x cancel ho gaye, aur 3y minus (-4y) bana 7y = 7, yani y = 1!',
            voiceEn: 'Subtracting cancels 2x cleanly and gives 3y - (-4y) = 7y = 7, so y = 1!'
          },
          {
            heading: 'Find the Second Variable',
            text: 'Plug y = 1 into x - 2(1) = 2 => x = 4! Always verify in BOTH equations.',
            formula: 'x = 4,  y = 1',
            voiceHi: 'Ab y = 1 ko equation mein rakho: x minus 2 = 2, matlab x = 4! Kitna fast hai!',
            voiceEn: 'Substitute y = 1 into x - 2y = 2 to immediately find x = 4.'
          },
          {
            heading: 'Pro Tip for Opposite-Sign Pairs',
            text: 'If you get a weird true statement like 0 = 0, lines are Coincident (infinite solutions). If you get an impossible false statement like 0 = 5, lines are Parallel (no solution)!',
            formula: '0 = 0 -> Infinite   |   0 = 5 -> No Solution',
            voiceHi: 'Trick: agar solve karte waqt 0 = 0 aa jaye toh infinite solutions, aur 0 = 5 jaisa galat aa jaye toh no solution!',
            voiceEn: 'Shortcut: ending at 0 = 0 means infinitely many solutions; ending at a false statement like 0 = 5 means parallel lines!'
          }
        ]
      }
    ],
    formulas: [
      'Intersecting (1 solution): a1/a2 != b1/b2 (Consistent)',
      'Parallel (No solution): a1/a2 = b1/b2 != c1/c2 (Inconsistent)',
      'Coincident (Infinite solutions): a1/a2 = b1/b2 = c1/c2 (Consistent)',
      'Substitution & Elimination solve pairs algebraically without needing graph paper.'
    ],
    examples: [
      { title: 'Compare 5x - 4y + 8 = 0 and 7x + 6y - 9 = 0', steps: ['a1/a2 = 5/7', 'b1/b2 = -4/6 = -2/3', '5/7 != -2/3', 'Lines intersect at exactly 1 point!'] },
      { title: 'Elimination on x + y = 5 and 2x - 3y = 4', steps: ['Multiply Eq1 by 3: 3x + 3y = 15', 'Add Eq2: 5x = 19 => x = 19/5', 'y = 5 - 19/5 = 6/5'] }
    ],
    quiz: [
      { q: 'If a1/a2 = b1/b2 != c1/c2, the pair of equations is:', options: ['Intersecting', 'Consistent', 'Inconsistent (Parallel)', 'Coincident'], a: 'Inconsistent (Parallel)', why: 'Parallel lines never cross, so there is zero solution!' },
      { q: 'Two numbers sum to 20 and differ by 4. The larger number is:', options: ['8', '10', '12', '16'], a: '12', why: 'Adding (x+y=20) + (x-y=4) gives 2x = 24 => x = 12!' },
      { q: 'Which pair is coincident with 2x + 3y = 5?', options: ['4x + 6y = 10', '4x + 6y = 8', '2x - 3y = 5', '3x + 2y = 5'], a: '4x + 6y = 10', why: 'Every coefficient in 4x + 6y = 10 is double of 2x + 3y = 5.' }
    ]
  },

  {
    id: 4,
    part: 'Part I',
    title: 'Quadratic Equations',
    tagline: 'Splitting Middle Terms, Quadratic Formula & Nature of Roots',
    color: 'tint-amber',
    summaryEn: 'Solve any degree-2 equation ax^2 + bx + c = 0! Learn middle-term factorisation, Shridharacharya Quadratic Formula, and Discriminant D.',
    summaryHi: 'Degree 2 equation ax square + bx + c = 0 ko chutkiyon mein solve karo! Middle term split aur Quadratic Formula ke saath Discriminant D samjho.',
    vizType: 'quadratic-solver',
    concepts: [
      {
        id: '4.1',
        sec: 'Section 4.2',
        title: 'Standard Form & Word Models',
        animId: 'ch4_standard_form',
        realLife: 'Finding dimensions of a prayer hall whose length is twice its breadth plus 1 creates a quadratic area equation!',
        steps: [
          {
            heading: 'Check the Highest Power = 2',
            text: 'Standard form is ax^2 + bx + c = 0, where a, b, c are real numbers and a MUST NOT be zero (otherwise x^2 disappears!).',
            formula: 'ax^2 + bx + c = 0   (a != 0)',
            voiceHi: 'Quadratic equation ka matlab highest power 2 honi chahiye, aur a zero nahi ho sakta!',
            voiceEn: 'Standard quadratic form is ax^2 + bx + c = 0, where highest power is 2 and a is non-zero.'
          },
          {
            heading: 'Test Disguised Equations by Simplifying',
            text: 'Don’t judge before simplifying! For (x + 1)^2 = 2(x - 3), expand to x^2 + 2x + 1 = 2x - 6 => x^2 + 7 = 0. Since x^2 survives, YES it is quadratic!',
            formula: 'x^2 + 7 = 0  =>  Quadratic (a=1, b=0, c=7)',
            voiceHi: 'Bina expand kiye faisla mat karna! Simplify karne par agar x square bach jaye toh quadratic hai, cancel ho jaye toh nahi!',
            voiceEn: 'Always simplify first! If the x^2 term survives after cancelling like terms, it is quadratic.'
          },
          {
            heading: 'Turn Area Stories into Equations',
            text: 'Hall area = 300 m^2, Length = 2x + 1, Breadth = x. Area = x(2x + 1) = 300 => 2x^2 + x - 300 = 0.',
            formula: 'x(2x + 1) = 300   =>   2x^2 + x - 300 = 0',
            voiceHi: 'Real world example: length 2x + 1 aur breadth x ka area 300 hai, toh equation bani 2x square + x - 300 = 0.',
            voiceEn: 'Modelling a rectangle of breadth x and length 2x + 1 with area 300 gives 2x^2 + x - 300 = 0.'
          },
          {
            heading: 'Roots vs Zeroes',
            text: 'A value alpha making a(alpha)^2 + b(alpha) + c = 0 is called a ROOT of the quadratic equation (just like a zero of a polynomial!).',
            formula: 'Roots of ax^2+bx+c=0  ==  Zeroes of ax^2+bx+c',
            voiceHi: 'Polynomial mein jise zero kehte the, equation mein wahi value ROOT kehlaati hai!',
            voiceEn: 'The zeroes of polynomial ax^2 + bx + c are the exact same numbers as the roots of ax^2 + bx + c = 0.'
          }
        ]
      },
      {
        id: '4.2',
        sec: 'Section 4.3',
        title: 'Factorisation (Split the Middle Term)',
        animId: 'ch4_factorisation',
        realLife: 'Break the middle clue b into two mystery numbers whose Sum = b and Product = a × c!',
        steps: [
          {
            heading: 'The Two-Clue Mystery Game',
            text: 'Take 2x^2 - 5x + 3 = 0. Here a = 2, b = -5, c = 3. Find two numbers p and q so that p × q = a × c = 6, AND p + q = b = -5!',
            formula: 'Target:  p × q = 6   AND   p + q = -5',
            voiceHi: 'Factorisation ek detective game hai! Do aise numbers socho jinka guna a × c yani 6 ho, aur jod beech wala -5 ho!',
            voiceEn: 'For 2x^2 - 5x + 3 = 0, find two numbers whose product is a*c = 6 and whose sum is b = -5.'
          },
          {
            heading: 'Split -5x into -2x - 3x',
            text: 'Since (-2) × (-3) = +6 and (-2) + (-3) = -5, rewrite -5x as -2x - 3x!',
            formula: '2x^2 - 2x - 3x + 3 = 0',
            voiceHi: 'Mil gaye! Minus 2 aur minus 3! Kyunki -2 guna -3 = +6 aur jod = -5. Beech wale -5x ko tod do!',
            voiceEn: 'The pair is -2 and -3! Rewrite -5x as -2x - 3x so we have four terms ready to pair.'
          },
          {
            heading: 'Pull Common Factors in Two Pairs',
            text: 'From (2x^2 - 2x) pull out 2x -> 2x(x - 1). From (-3x + 3) pull out -3 -> -3(x - 1). Both brackets MUST match!',
            formula: '2x(x - 1) - 3(x - 1) = 0   =>   (2x - 3)(x - 1) = 0',
            voiceHi: 'Ab do-do ke jode banao! Pehle pair se 2x common aur doosre se -3 common. Dono bracket (x - 1) ek jaise aane chahiye!',
            voiceEn: 'Factor by grouping: pull 2x from the first pair and -3 from the second so both share (x - 1)!'
          },
          {
            heading: 'Zero-Product Property Gives Roots',
            text: 'Either 2x - 3 = 0 (x = 3/2) OR x - 1 = 0 (x = 1). Both roots found!',
            formula: 'x = 3/2   or   x = 1',
            voiceHi: 'Jab do brackets ka guna zero ho, toh ek baar pehle ko zero rakho aur ek baar doosre ko: roots aa gaye 3/2 aur 1!',
            voiceEn: 'Set each factor to zero: 2x - 3 = 0 gives x = 3/2, and x - 1 = 0 gives x = 1.'
          }
        ]
      },
      {
        id: '4.3',
        sec: 'Section 4.4',
        title: 'Quadratic Formula & Discriminant (D)',
        animId: 'ch4_discriminant',
        realLife: 'One universal master key that unlocks EVERY quadratic equation — even irrational roots with square roots!',
        steps: [
          {
            heading: 'Meet the Discriminant D = b^2 - 4ac',
            text: 'Before solving, compute D = b^2 - 4ac! D decides immediately how many real solutions exist.',
            formula: 'D = b^2 - 4ac',
            voiceHi: 'Solve karne se pehle Discriminant D = b square minus 4ac nikalo. Yeh D hi batata hai ki roots kaise honge!',
            voiceEn: 'First calculate the discriminant D = b^2 - 4ac. It reveals the nature of roots immediately.'
          },
          {
            heading: 'Three Cases of Nature of Roots',
            text: 'If D > 0: 2 distinct real roots. If D = 0: 2 equal real roots (-b/2a each). If D < 0: NO real roots (square root of negative is not real!).',
            formula: 'D > 0: 2 Distinct | D = 0: 2 Equal | D < 0: No Real Roots',
            voiceHi: 'Teen signals: D positive toh 2 alag real roots; D zero toh 2 barabar roots; D negative toh koi real root nahi!',
            voiceEn: 'Three signals: D > 0 gives two distinct real roots, D = 0 gives two equal roots, D < 0 means no real roots.'
          },
          {
            heading: 'The Universal Quadratic Formula',
            text: 'Plug a, b, and D into Shridharacharya’s formula: x = (-b ± sqrt(b^2 - 4ac)) / (2a).',
            formula: 'x = (-b ± sqrt(D)) / (2a)',
            voiceHi: 'Aur yeh raha universal formula: x = minus b plus minus square root D, poore ke neeche 2a!',
            voiceEn: 'When D >= 0, plug into the Quadratic Formula: x equals (-b plus or minus sqrt(D)) divided by 2a.'
          },
          {
            heading: 'Solved Example: x^2 + 4x - 5 = 0',
            text: 'D = 4^2 - 4(1)(-5) = 16 + 20 = 36 > 0. So x = (-4 ± 6) / 2, giving x = 1 and x = -5!',
            formula: 'x = (-4 + 6)/2 = 1   or   (-4 - 6)/2 = -5',
            voiceHi: 'Check karo: D aaya 36, uska root 6! Toh x mila (-4 + 6)/2 = 1 aur (-4 - 6)/2 = -5!',
            voiceEn: 'Example: D = 36 so sqrt(D) = 6, yielding x = (-4 + 6)/2 = 1 and (-4 - 6)/2 = -5.'
          }
        ]
      }
    ],
    formulas: [
      'Standard Form: ax^2 + bx + c = 0  (a != 0).',
      'Discriminant: D = b^2 - 4ac.',
      'Quadratic Formula: x = (-b ± sqrt(b^2 - 4ac)) / (2a).',
      'D > 0 => 2 distinct real roots | D = 0 => 2 equal real roots | D < 0 => No real roots.'
    ],
    examples: [
      { title: 'Check roots of 2x^2 - 4x + 3 = 0', steps: ['a = 2, b = -4, c = 3', 'D = (-4)^2 - 4(2)(3) = 16 - 24 = -8', 'Since D < 0, no real roots exist!'] },
      { title: 'Find k for equal roots in 2x^2 + kx + 3 = 0', steps: ['Equal roots => D = 0', 'k^2 - 4(2)(3) = 0 => k^2 = 24', 'k = ±sqrt(24) = ±2*sqrt(6)'] }
    ],
    quiz: [
      { q: 'If b^2 - 4ac = 0 in a quadratic equation, the roots are:', options: ['No real roots', 'Two equal real roots', 'Zero and one', 'Infinite roots'], a: 'Two equal real roots', why: 'sqrt(0) = 0, so both roots equal -b / (2a)!' },
      { q: 'What are the roots of x^2 - 9x + 20 = 0?', options: ['4 and 5', '-4 and -5', '2 and 10', '4 and -5'], a: '4 and 5', why: '(-4) + (-5) = -9 and (-4)(-5) = 20 => (x-4)(x-5)=0.' },
      { q: 'For x^2 + x + 5 = 0, the discriminant D equals:', options: ['21', '-19', '19', '-20'], a: '-19', why: 'D = 1^2 - 4(1)(5) = 1 - 20 = -19 < 0.' }
    ]
  },

  {
    id: 5,
    part: 'Part I',
    title: 'Arithmetic Progressions',
    tagline: 'Constant-Step Staircases, nth Term & Gauss Sum Shortcut',
    color: 'tint-teal',
    summaryEn: 'Spot patterns that grow or shrink by a steady step d every time! Find the 100th term or add 100 terms in seconds.',
    summaryHi: 'Aisi series jahan har kadam par barabar number jude ya ghate — AP kehte hain! Seedhe 100wa term ya sabka sum nikalna seekho.',
    vizType: 'ap-builder',
    concepts: [
      {
        id: '5.1',
        sec: 'Section 5.2',
        title: 'First Term (a) & Common Difference (d)',
        animId: 'ch5_ap_stairs',
        realLife: 'Savings increasing by Rs 50 every week (100, 150, 200, 250...) climb a neat staircase with step size d = +50!',
        steps: [
          {
            heading: 'What Makes a List an AP?',
            text: 'An Arithmetic Progression (AP) is a list where each next term comes by adding the SAME fixed number d (called common difference).',
            formula: 'a,  a + d,  a + 2d,  a + 3d, ...',
            voiceHi: 'AP ek seedhi ki tarah hoti hai jahan har agla step pichhle mein ek hi fixed number d jod kar milta hai!',
            voiceEn: 'An AP adds the exact same fixed step d at every move: a, a + d, a + 2d, a + 3d.'
          },
          {
            heading: 'Can d Be Positive, Negative, or Zero?',
            text: 'YES! Step up: 2, 5, 8 (d = +3). Step down: 100, 70, 40 (d = -30). Flat floor: 5, 5, 5 (d = 0).',
            formula: 'd can be +, -, or 0!',
            voiceHi: 'd positive ho toh ginti badhti hai, negative ho toh ghat-ti hai, aur zero ho toh same rehti hai!',
            voiceEn: 'Common difference d can be positive (climbing), negative (stepping down), or zero (flat).'
          },
          {
            heading: 'How to Test Any List for AP',
            text: 'Check adjacent differences: d1 = a2 - a1 and d2 = a3 - a2. Always subtract RIGHT minus LEFT! Only if all differences match is it an AP.',
            formula: 'Check:  a2 - a1 == a3 - a2 == a4 - a3',
            voiceHi: 'AP check karne ke liye hamesha agle term mein se pichhla term ghatao: a2 minus a1 aur a3 minus a2 barabar hone chahiye!',
            voiceEn: 'Always test right minus left: if a2 - a1 equals a3 - a2 everywhere, it is a true AP!'
          },
          {
            heading: 'Example Check: 3, 1, -1, -3...',
            text: 'Here a = 3, and 1 - 3 = -2, (-1) - 1 = -2, (-3) - (-1) = -2. Constant step d = -2!',
            formula: 'a = 3,   d = -2',
            voiceHi: 'Dekho 3, 1, -1, -3 mein har baar 2 ghat raha hai, toh a = 3 aur d = -2!',
            voiceEn: 'In 3, 1, -1, -3, every difference is -2, so first term a = 3 and d = -2.'
          }
        ]
      },
      {
        id: '5.2',
        sec: 'Section 5.3',
        title: 'The nth Term Formula: an = a + (n - 1)d',
        animId: 'ch5_nth_term',
        realLife: 'Why write (n - 1) instead of n? To stand on the 10th stair from the 1st stair, you only take 9 jumps!',
        steps: [
          {
            heading: 'Count the Jumps, Not the Terms!',
            text: 'a1 takes 0 jumps of d. a2 takes 1 jump. a3 takes 2 jumps. So the nth term an takes exactly (n - 1) jumps of d from a!',
            formula: 'an = a + (n - 1)d',
            voiceHi: 'Formula mein (n - 1) kyun aata hai? Kyunki pehle step par khade hokar 10ve step par jaane ke liye sirf 9 jumps lagte hain!',
            voiceEn: 'Why (n - 1)? From term 1 to term n, you only make (n - 1) jumps of size d!'
          },
          {
            heading: 'Find the 10th Term of 2, 7, 12...',
            text: 'Here a = 2, d = 7 - 2 = 5, n = 10. Plug in: a10 = 2 + (10 - 1) × 5 = 2 + 45 = 47!',
            formula: 'a10 = 2 + 9(5) = 47',
            voiceHi: 'Jaise 2, 7, 12 ka 10wa term: a = 2, d = 5. Toh 2 + 9 guna 5 barabar 47!',
            voiceEn: 'For 2, 7, 12..., a10 = 2 + (10 - 1) × 5 = 2 + 45 = 47.'
          },
          {
            heading: 'Reverse Use: Find WHICH Term is 78',
            text: 'In 3, 8, 13, 18..., put an = 78: 78 = 3 + (n - 1)5 => 75 = (n - 1)5 => n - 1 = 15 => n = 16th term!',
            formula: 'an = 78  =>  n = 16',
            voiceHi: 'Agar pooche ki 78 kaun sa term hai, toh an = 78 rakh kar n nikal lo: answer aaya 16wa term!',
            voiceEn: 'To find which term equals 78, set 78 = 3 + (n - 1)5 and solve for n = 16.'
          },
          {
            heading: 'Can n Be Negative or a Fraction?',
            text: 'NEVER! Position n (1st, 2nd, 3rd...) must always be a positive whole number! If solving gives n = 54.6, that number does NOT belong to the AP.',
            formula: 'n must be a positive integer (1, 2, 3, ...)',
            voiceHi: 'Yaad rakhna: position n kabhi fraction ya negative nahi ho sakta! Fraction aaye toh woh number AP mein nahi hai.',
            voiceEn: 'Position n must always be a positive integer! A fractional n proves that number is not in the AP.'
          }
        ]
      },
      {
        id: '5.3',
        sec: 'Section 5.4',
        title: 'Sum of First n Terms (Gauss Rainbow Trick)',
        animId: 'ch5_sum_sn',
        realLife: 'Young Gauss added 1 to 100 in 5 seconds by pairing 1+100 = 101, 2+99 = 101, fifty times!',
        steps: [
          {
            heading: 'Pair Forward & Backward Sums',
            text: 'Write Sn forward (a + ... + l) and backward (l + ... + a). Every vertical pair sums to (a + l), making n pairs in total!',
            formula: '2 × Sn = n × (a + l)   =>   Sn = (n/2)(a + l)',
            voiceHi: 'Gauss ki trick dekho! Seedha aur ulta jodne par har joda (a + l) barabar aata hai, isliye sum hua n/2 times (a + l)!',
            voiceEn: 'Pairing the AP forward and backward gives n equal pairs of (a + l), so Sn = (n/2)(a + l)!'
          },
          {
            heading: 'Expand When Last Term l Is Not Given',
            text: 'Substitute last term l = an = a + (n - 1)d into the rainbow formula to get the master Sum formula!',
            formula: 'Sn = (n / 2) [2a + (n - 1)d]',
            voiceHi: 'Jab last term l na diya ho, toh master formula use karo: Sn = n/2 bracket mein 2a + (n - 1)d!',
            voiceEn: 'Replacing last term l with a + (n - 1)d gives the universal sum formula: Sn = (n/2)[2a + (n - 1)d].'
          },
          {
            heading: 'Sum of First n Natural Numbers',
            text: 'Special shortcut for 1 + 2 + 3 + ... + n: here a = 1, l = n, so Sn = n(n + 1) / 2!',
            formula: '1 + 2 + ... + n = n(n + 1) / 2',
            voiceHi: '1 se n tak ke numbers ka sum n(n+1)/2 hota hai. 1 se 100 tak ka sum seedha 5050!',
            voiceEn: 'Famous shortcut: 1 + 2 + ... + n = n(n + 1) / 2. For n = 100, that is 5050!'
          },
          {
            heading: 'Bonus Formula: Find an Directly from Sn',
            text: 'Need the 10th term when you only know Sum formulas? Subtract S9 from S10!',
            formula: 'an = Sn - S(n - 1)',
            voiceHi: 'Smart trick: agar S10 mein se S9 ghata doge toh seedha 10wa term a10 mil jayega!',
            voiceEn: 'Neat trick: subtracting S(n-1) from Sn isolates the exact nth term an!'
          }
        ]
      }
    ],
    formulas: [
      'nth Term: an = a + (n - 1)d.',
      'Sum (with d): Sn = (n / 2) [2a + (n - 1)d].',
      'Sum (with first & last term l): Sn = (n / 2)(a + l).',
      'Sum of first n positive integers: Sn = n(n + 1) / 2.',
      'Term from Sum: an = Sn - S(n - 1).'
    ],
    examples: [
      { title: '30th term of AP: 10, 7, 4, ...', steps: ['a = 10, d = 7 - 10 = -3', 'a30 = 10 + (30 - 1)(-3)', 'a30 = 10 - 87 = -77'] },
      { title: 'Sum of first 15 multiples of 8', steps: ['AP: 8, 16, 24, ... (a = 8, d = 8, n = 15)', 'S15 = (15/2)[2(8) + 14(8)] = (15/2)(128)', 'S15 = 15 × 64 = 960'] }
    ],
    quiz: [
      { q: 'Common difference of the AP 3, -2, -7, -12... is:', options: ['5', '-5', '1', '-1'], a: '-5', why: 'd = a2 - a1 = (-2) - 3 = -5.' },
      { q: 'If a = 7, d = 3, and n = 8, what is an?', options: ['24', '28', '31', '21'], a: '28', why: 'a8 = 7 + (8 - 1) × 3 = 7 + 21 = 28.' },
      { q: 'Sum of first 10 positive integers (1 + 2 + ... + 10) is:', options: ['45', '50', '55', '60'], a: '55', why: '10 × 11 / 2 = 55.' }
    ]
  },

  {
    id: 6,
    part: 'Part I',
    title: 'Triangles',
    tagline: 'Similarity vs Congruence, Thales BPT & AA/SSS/SAS Rules',
    color: 'tint-violet',
    summaryEn: 'Zoom shapes cleanly without changing their angles! Prove Thales Basic Proportionality Theorem (BPT) and master AA, SSS, SAS similarity.',
    summaryHi: 'Same shape matlab Similar Triangles! Thales ka BPT theorem aur AA, SSS, SAS rules asani se seekho.',
    vizType: 'bpt-triangle',
    concepts: [
      {
        id: '6.1',
        sec: 'Section 6.2',
        title: 'Similar vs Congruent Figures',
        animId: 'ch6_similarity',
        realLife: 'Passport photo and poster photo of the SAME person are Similar (same shape, zoomed size)! Two copies of the exact same photo size are Congruent.',
        steps: [
          {
            heading: 'Congruent = Clone (Same Shape + Same Size)',
            text: 'All circles of radius 5 cm are congruent. Congruent figures stack over each other with zero overhang.',
            formula: 'Congruent: Same Shape AND Same Size',
            voiceHi: 'Congruent matlab ekdum Xerox copy — shape bhi same aur size bhi same!',
            voiceEn: 'Congruent means exact clone: identical shape AND identical size.'
          },
          {
            heading: 'Similar = Zoomed Version (Same Shape)',
            text: 'All circles, all squares, and all equilateral triangles are ALWAYS similar! Size can be zoomed bigger or smaller.',
            formula: 'Similar: Same Shape (Size may scale by k)',
            voiceHi: 'Similar matlab sirf shape same ho, size chhota ya bada ho sakta hai — jaise chhoti aur badi photo!',
            voiceEn: 'Similar figures share the exact same shape even if one is zoomed larger or smaller than the other.'
          },
          {
            heading: 'Two Must-Have Rules for Polygons',
            text: 'Two polygons with the same number of sides are similar ONLY if: (1) corresponding angles are EQUAL, AND (2) corresponding sides are in the SAME RATIO!',
            formula: 'Angles Equal  AND  Sides Proportional',
            voiceHi: 'Do polygons tabhi similar honge jab dono conditions poori hon: angles barabar hon aur sides ka ratio same ho!',
            voiceEn: 'For general polygons like quadrilaterals, BOTH equal angles AND proportional sides must hold.'
          },
          {
            heading: 'Watch the Square vs Rhombus Trap',
            text: 'A square and a rhombus have proportional sides (1:1), yet are NOT similar because angles differ (90° vs tilted)!',
            formula: 'Triangles are special: satisfying ONE gives the other!',
            voiceHi: 'Triangle mein magic hai: angles same hue toh sides apne aap proportional ho jaati hain!',
            voiceEn: 'Unlike quadrilaterals, triangles are special — matching angles automatically force proportional sides!'
          }
        ]
      },
      {
        id: '6.2',
        sec: 'Section 6.3',
        title: 'Basic Proportionality Theorem (Thales BPT)',
        animId: 'ch6_bpt',
        realLife: 'Cut across a triangular pizza slice parallel to its crust — the left and right edges split in the exact same fraction!',
        steps: [
          {
            heading: 'Draw DE Parallel to Base BC',
            text: 'In triangle ABC, draw a line DE parallel to side BC, cutting AB at D and AC at E.',
            formula: 'Given:  DE || BC',
            voiceHi: 'Thales ka sabse famous theorem! Triangle ABC mein base BC ke parallel ek line DE khincho.',
            voiceEn: 'Draw line DE parallel to side BC inside triangle ABC, cutting AB at D and AC at E.'
          },
          {
            heading: 'Why BPT Holds (Area Proof Idea)',
            text: 'Triangles BDE and CDE share the SAME base DE and lie between the SAME parallels DE || BC, so Area(BDE) = Area(CDE)! Dividing Area(ADE) by both gives equal ratios!',
            formula: 'Area(BDE) = Area(CDE)   =>   AD / DB = AE / EC',
            voiceHi: 'Kyunki DE || BC, triangles BDE aur CDE ka area barabar hota hai! Isse dono sides ke tukde barabar ratio mein bat-te hain!',
            voiceEn: 'Triangles BDE and CDE share base DE between parallels, so their areas match — forcing AD/DB = AE/EC!'
          },
          {
            heading: 'Theorem 6.1 Statement (BPT)',
            text: 'A line drawn parallel to one side of a triangle divides the other two sides in the EXACT same ratio.',
            formula: 'DE || BC   =>   AD / DB = AE / EC   (and AD/AB = AE/AC)',
            voiceHi: 'Result yaad rakho: agar DE parallel hai BC ke, toh AD by DB barabar hoga AE by EC ke!',
            voiceEn: 'BPT states: if DE is parallel to BC, then AD / DB equals AE / EC (and AD / AB equals AE / AC).'
          },
          {
            heading: 'Theorem 6.2: Converse of BPT',
            text: 'Works in reverse too! If you measure AD/DB and find it equals AE/EC, then line DE MUST be parallel to BC!',
            formula: 'AD / DB = AE / EC   =>   DE || BC',
            voiceHi: 'Uska ulta bhi sach hai! Agar AD/DB aur AE/EC barabar milein, toh pakka DE aur BC parallel honge!',
            voiceEn: 'Converse of BPT: if AD/DB equals AE/EC, then line DE is guaranteed parallel to BC!'
          }
        ]
      },
      {
        id: '6.3',
        sec: 'Section 6.4',
        title: 'Triangle Similarity Criteria (AAA, AA, SSS, SAS)',
        animId: 'ch6_criteria',
        realLife: 'Measure the height of a tall tree just by comparing your shadow length with the tree’s shadow (AA similarity)!',
        steps: [
          {
            heading: 'AA / AAA Angle Shortcut',
            text: 'If TWO angles of one triangle equal TWO angles of another triangle, the third angle automatically matches (sum = 180°)! So AA alone proves Similarity!',
            formula: '2 Matching Angles (AA)  =>  Triangles Similar!',
            voiceHi: 'Pehla shortcut: AA Rule! Agar kisi do triangles ke sirf DO angles bhi barabar hon, toh dono pakka similar hain!',
            voiceEn: 'AA Shortcut: if just two angles match, angle-sum forces the third to match too — instant similarity!'
          },
          {
            heading: 'SSS Side-Ratio Shortcut',
            text: 'If ALL THREE pairs of sides are in the same ratio (say every side doubled: AB/DE = BC/EF = CA/FD = 1/2), the triangles are similar!',
            formula: 'AB/DE = BC/EF = CA/FD   =>   SSS Similarity',
            voiceHi: 'Doosra shortcut: SSS Rule! Agar teeno sides ka ratio ek hi aaye, jaise sabhi sides dugni hon, toh triangles similar hain!',
            voiceEn: 'SSS Rule: if all three pairs of corresponding sides share the exact same scale ratio, angles match automatically!'
          },
          {
            heading: 'SAS Included-Angle Shortcut',
            text: 'Careful! The equal angle MUST sit RIGHT BETWEEN the two proportional sides (Side-Angle-Side)!',
            formula: 'AB/DE = AC/DF  AND  angle A = angle D  =>  SAS Similarity',
            voiceHi: 'Teesra rule: SAS! Do proportional sides ke bilkul beech wala angle barabar hona chahiye!',
            voiceEn: 'SAS Rule: two pairs of sides share the same ratio AND the angle sandwiched between them is equal.'
          },
          {
            heading: 'Order of Vertices Matters!',
            text: 'Never shuffle vertex letters! Writing △ABC ~ △DEF locks A<->D, B<->E, C<->F, and AB/DE = BC/EF = AC/DF.',
            formula: 'Vertex Order Gives Exact Matching Sides',
            voiceHi: 'Sabse zaroori rule: similar likhte waqt letters ka order bilkul sahi rakhna — A ke samne D, B ke samne E!',
            voiceEn: 'Always write vertices in matching correspondence order so side ratios align without errors.'
          }
        ]
      }
    ],
    formulas: [
      'BPT (Thales): If DE || BC in △ABC, then AD / DB = AE / EC.',
      'Converse of BPT: If AD / DB = AE / EC, then DE || BC.',
      'Similarity Criteria: AAA (or AA), SSS (proportional sides), SAS (included angle).',
      'Matching order △ABC ~ △DEF => angle A=D, B=E, C=F and AB/DE = BC/EF = AC/DF.'
    ],
    examples: [
      { title: 'In △ABC with DE || BC, AD=1.5, DB=3, AE=1. Find EC.', steps: ['By BPT: AD / DB = AE / EC', '1.5 / 3 = 1 / EC => 1/2 = 1 / EC', 'EC = 2 cm'] },
      { title: 'Shadow pole problem (height 6m casts 4m shadow; tower casts 28m shadow)', steps: ['Sun rays make similar right triangles (AA)', 'h / 6 = 28 / 4 = 7', 'Tower height h = 42 m'] }
    ],
    quiz: [
      { q: 'All circles are always:', options: ['Congruent', 'Similar', 'Equal in radius', 'Triangles'], a: 'Similar', why: 'All circles have identical shape regardless of radius!' },
      { q: 'In △ABC, DE || BC with AD = 2 cm, DB = 4 cm, AE = 3 cm. What is EC?', options: ['3 cm', '6 cm', '9 cm', '4 cm'], a: '6 cm', why: '2 / 4 = 3 / EC => 1/2 = 3/EC => EC = 6 cm.' },
      { q: 'Which is NOT a valid triangle similarity test?', options: ['AA', 'SSS', 'SAS', 'SSA (non-included)'], a: 'SSA (non-included)', why: 'In SAS the angle must lie strictly between the two proportional sides!' }
    ]
  },

  {
    id: 7,
    part: 'Part I',
    title: 'Coordinate Geometry',
    tagline: 'Distance Formula, Section Point & Mid-Point Magic',
    color: 'tint-cyan',
    summaryEn: 'Locate any city on a GPS grid! Measure exact distance between two coordinates using Pythagoras and split segments cleanly in ratio m1 : m2.',
    summaryHi: 'GPS grid par kisi bhi do points ke beech ki doori (Distance Formula) aur beech ka point (Section aur Mid-Point Formula) nikalna seekho!',
    vizType: 'coord-grid',
    concepts: [
      {
        id: '7.1',
        sec: 'Section 7.2',
        title: 'Distance Formula (Pythagoras on a Grid)',
        animId: 'ch7_distance',
        realLife: 'Maps & video games measure distance between player A(x1, y1) and treasure B(x2, y2) with this exact formula!',
        steps: [
          {
            heading: 'Plot Two Points A(x1, y1) and B(x2, y2)',
            text: 'Walk sideways by horizontal difference (x2 - x1), then climb up by vertical difference (y2 - y1). Together they form a Right Triangle!',
            formula: 'Base = x2 - x1   |   Height = y2 - y1',
            voiceHi: 'Do points A aur B ke beech ek right triangle banao: neeche ki lambai (x2 - x1) aur khadi oonchai (y2 - y1)!',
            voiceEn: 'Between points A and B, horizontal step (x2 - x1) and vertical step (y2 - y1) form a right triangle.'
          },
          {
            heading: 'Apply Pythagoras Theorem!',
            text: 'Diagonal distance AB is the hypotenuse! Square the two legs, add them, and take the positive square root.',
            formula: 'AB = sqrt((x2 - x1)^2 + (y2 - y1)^2)',
            voiceHi: 'Bas Pythagoras laga do! AB barabar square root mein (x2 - x1) square plus (y2 - y1) square!',
            voiceEn: 'Pythagoras gives Distance AB = sqrt((x2 - x1)^2 + (y2 - y1)^2). Sign does not matter because squaring makes it positive!'
          },
          {
            heading: 'Special Origin Shortcut',
            text: 'Distance from Origin O(0, 0) to any point P(x, y) is super quick: sqrt(x^2 + y^2). For example, (3, 4) is distance 5!',
            formula: 'OP from (0, 0) = sqrt(x^2 + y^2)',
            voiceHi: 'Origin (0, 0) se doori aur bhi aasaan hai: sirf square root x square plus y square! Jaise (3, 4) ki doori 5!',
            voiceEn: 'Distance from origin (0, 0) to (x, y) simplifies directly to sqrt(x^2 + y^2).'
          },
          {
            heading: 'Checking Collinearity & Shapes',
            text: 'Three points A, B, C lie on ONE straight line (collinear) if two smaller distances add up to the longest distance: AB + BC = AC!',
            formula: 'Collinear if  AB + BC = AC',
            voiceHi: 'Teen points ek hi line par hain ya nahi? Agar do chhoti dooriyan jod kar sabse badi doori ke barabar aayein toh woh collinear hain!',
            voiceEn: 'Three points are collinear when the sum of the two shorter distances equals the longest distance.'
          }
        ]
      },
      {
        id: '7.2',
        sec: 'Section 7.3',
        title: 'Section Formula (Split in Ratio m1 : m2)',
        animId: 'ch7_section',
        realLife: 'Place a metro station 1/3rd of the way from Station A to Station B (ratio m1 : m2 = 1 : 2)!',
        steps: [
          {
            heading: 'Point P Splits AB in Ratio m1 : m2',
            text: 'Suppose point P(x, y) lies on segment AB so that AP : PB = m1 : m2. How do we find P’s coordinates?',
            formula: 'AP : PB = m1 : m2',
            voiceHi: 'Maan lo point P line AB ko m1 : m2 ke ratio mein baant-ta hai. Iske coordinates cross-multiply trick se milte hain!',
            voiceEn: 'Point P divides segment AB internally in ratio m1 : m2. Cross-multiplying gives its exact coordinates!'
          },
          {
            heading: 'The Cross-Multiply Trick!',
            text: 'Remember the X-shape criss-cross: multiply m1 with the FAR point (x2, y2), and multiply m2 with the FAR point (x1, y1)!',
            formula: 'm1 <-> B(x2, y2)   |   m2 <-> A(x1, y1)',
            voiceHi: 'Criss-cross yaad rakho! m1 ko door wale x2 se guna karo aur m2 ko x1 se, fir dono ko jod kar (m1 + m2) se divide karo!',
            voiceEn: 'Criss-cross rule: weight B by m1 and A by m2, add them up, and divide by m1 + m2!'
          },
          {
            heading: 'Write the Full Section Formula',
            text: 'Both x and y follow the exact same weighted-average pattern.',
            formula: 'P(x, y) = ((m1*x2 + m2*x1)/(m1+m2), (m1*y2 + m2*y1)/(m1+m2))',
            voiceHi: 'Formula bana: x = (m1 x2 + m2 x1) / (m1 + m2) aur y ke liye bhi same y2 aur y1 ke saath!',
            voiceEn: 'Section Formula: x = (m1*x2 + m2*x1)/(m1+m2), and y = (m1*y2 + m2*y1)/(m1+m2).'
          },
          {
            heading: 'Trick for X-axis / Y-axis Cuts',
            text: 'Any point on the X-axis has y = 0; any point on the Y-axis has x = 0! Put ratio k : 1 when you need to find the unknown ratio itself.',
            formula: 'Point on X-axis: (x, 0)   |   Use ratio k : 1',
            voiceHi: 'Pro trick: jab ratio khud nikalna ho toh ratio ko k : 1 maan lo! Calculation aadhi ho jaati hai!',
            voiceEn: 'When finding an unknown ratio, assume ratio k : 1 — solving for one variable k is super fast!'
          }
        ]
      },
      {
        id: '7.3',
        sec: 'Section 7.3',
        title: 'Mid-Point Formula (Halfway Special Case)',
        animId: 'ch7_midpoint',
        realLife: 'Finding the exact halfway meetup café between your home and your friend’s home!',
        steps: [
          {
            heading: 'Equal Split Means Ratio 1 : 1',
            text: 'At the exact middle, both halves are equal, so m1 = 1 and m2 = 1!',
            formula: 'Mid-Point => m1 = 1,  m2 = 1  (m1 + m2 = 2)',
            voiceHi: 'Bilkul beech ka point yani 1 : 1 ratio! Section formula mein m1 = 1 aur m2 = 1 rakh do!',
            voiceEn: 'For the exact midpoint, the ratio is 1 : 1, turning the Section Formula into a simple average!'
          },
          {
            heading: 'Just Average the X and Y Coordinates!',
            text: 'Add the two x-values and divide by 2; add the two y-values and divide by 2.',
            formula: 'Mid-Point M = ((x1 + x2)/2, (y1 + y2)/2)',
            voiceHi: 'Seedha average nikal do: (x1 + x2) divided by 2, aur (y1 + y2) divided by 2!',
            voiceEn: 'Mid-Point M is simply ((x1 + x2)/2, (y1 + y2)/2) — the average of both coordinates!'
          },
          {
            heading: 'Example: Halfway Between (2, 3) and (6, 7)',
            text: 'x = (2 + 6)/2 = 4, and y = (3 + 7)/2 = 5. Halfway meetup point is M(4, 5)!',
            formula: 'M = (4, 5)',
            voiceHi: '(2, 3) aur (6, 7) ka mid-point: 2+6 ka aadha 4, aur 3+7 ka aadha 5 — matlab (4, 5)!',
            voiceEn: 'Between (2, 3) and (6, 7): average x is 4, average y is 5 -> Mid-Point (4, 5)!'
          },
          {
            heading: 'Parallelogram Diagonals Secret!',
            text: 'In any parallelogram ABCD, diagonals AC and BD bisect each other — meaning Mid-Point of AC == Mid-Point of BD! Super handy for finding a missing 4th corner.',
            formula: 'Mid-Point(AC) = Mid-Point(BD)',
            voiceHi: 'Exam favorite trick: parallelogram ke dono diagonals ka mid-point SAME hota hai! Isse chautha corner chutkiyon mein milta hai.',
            voiceEn: 'Exam favorite: parallelogram diagonals share the exact same midpoint, letting you find any missing fourth vertex!'
          }
        ]
      }
    ],
    formulas: [
      'Distance AB = sqrt((x2 - x1)^2 + (y2 - y1)^2).',
      'Distance from Origin (0, 0) to (x, y) = sqrt(x^2 + y^2).',
      'Section Formula (m1 : m2): ((m1*x2 + m2*x1)/(m1+m2), (m1*y2 + m2*y1)/(m1+m2)).',
      'Mid-Point Formula (1 : 1): ((x1 + x2)/2, (y1 + y2)/2).'
    ],
    examples: [
      { title: 'Distance between (2, 3) and (4, 1)', steps: ['sqrt((4-2)^2 + (1-3)^2)', '= sqrt(2^2 + (-2)^2) = sqrt(4 + 4)', '= sqrt(8) = 2*sqrt(2)'] },
      { title: 'Mid-Point of (-5, 7) and (-1, 3)', steps: ['x = (-5 + (-1)) / 2 = -3', 'y = (7 + 3) / 2 = 5', 'Mid-Point = (-3, 5)'] }
    ],
    quiz: [
      { q: 'Distance of point P(6, 8) from the Origin (0, 0) is:', options: ['14', '10', '48', '2'], a: '10', why: 'sqrt(6^2 + 8^2) = sqrt(36 + 64) = sqrt(100) = 10.' },
      { q: 'Mid-point of A(-2, 4) and B(6, -2) is:', options: ['(2, 1)', '(4, 2)', '(-4, 3)', '(2, 2)'], a: '(2, 1)', why: '((-2+6)/2, (4-2)/2) = (4/2, 2/2) = (2, 1).' },
      { q: 'Every point lying on the Y-axis has:', options: ['y = 0', 'x = 0', 'x = y', 'x = 1'], a: 'x = 0', why: 'On the Y-axis, horizontal shift x is always 0: (0, y).' }
    ]
  },

  {
    id: 8,
    part: 'Part II',
    title: 'Introduction to Trigonometry',
    tagline: 'SOH CAH TOA, Standard Angles & 3 Golden Identities',
    color: 'tint-violet',
    summaryEn: 'Unlock the secret ratios of right-angled triangles! Master SOH-CAH-TOA, the 0°–90° finger/table trick, and sin^2 A + cos^2 A = 1.',
    summaryHi: 'Right triangle ke angles aur sides ka rishta seekho! SOH CAH TOA, 0 se 90 degree ki table trick aur teen golden identities samjho.',
    vizType: 'trig-triangle',
    concepts: [
      {
        id: '8.1',
        sec: 'Section 8.2',
        title: 'Trigonometric Ratios (SOH CAH TOA)',
        animId: 'ch8_ratios',
        realLife: 'Engineers measure bridge cables and ramp angles just by taking side ratios of right triangles!',
        steps: [
          {
            heading: 'Name the Three Sides Relative to Angle A',
            text: 'In a right triangle: side across from 90° is Hypotenuse (H). Side facing angle A is Opposite (O). Side touching angle A is Adjacent (A).',
            formula: 'H = Hypotenuse | O = Side Opposite A | A = Side Adjacent A',
            voiceHi: 'Right triangle mein angle A ke saamne wali side Opposite (O), saath lagi side Adjacent (A), aur sabse lambi tedhi side Hypotenuse (H) hoti hai!',
            voiceEn: 'Relative to angle A, label the three sides: Opposite (facing A), Adjacent (next to A), and Hypotenuse (longest).'
          },
          {
            heading: 'Meet Sin, Cos, and Tan (SOH CAH TOA)',
            text: 'sin A = Opposite / Hypotenuse (SOH), cos A = Adjacent / Hypotenuse (CAH), and tan A = Opposite / Adjacent = sin A / cos A (TOA)!',
            formula: 'sin A = O/H  |  cos A = A/H  |  tan A = O/A = sin/cos',
            voiceHi: 'Bas yeh mantra yaad rakho — SOH CAH TOA! Sin = O by H, Cos = A by H, aur Tan = O by A!',
            voiceEn: 'Remember SOH-CAH-TOA: Sine is Opp/Hyp, Cosine is Adj/Hyp, and Tangent is Opp/Adj!'
          },
          {
            heading: 'Meet Their Three Flip Twins (Reciprocals)',
            text: 'Flip sin upside down -> cosec A = H/O. Flip cos -> sec A = H/A. Flip tan -> cot A = A/O!',
            formula: 'cosec A = 1/sin A  |  sec A = 1/cos A  |  cot A = 1/tan A',
            voiceHi: 'Baaki teen bas ulta karne se milte hain! Sin ka ulta Cosec, Cos ka ulta Sec, aur Tan ka ulta Cot!',
            voiceEn: 'The other three ratios are simple flips: cosec flips sin, sec flips cos, and cot flips tan!'
          },
          {
            heading: 'Notice: Ratio Depends ONLY on Angle, Not Size',
            text: 'Whether your right triangle is 3-4-5 cm or 30-40-50 m, sin A stays 3/5 because enlarged triangles are SIMILAR!',
            formula: 'Zooming triangle changes size, NOT sin/cos/tan!',
            voiceHi: 'Triangle chhota ho ya bada, agar angle wahi hai toh sin, cos, tan ki value kabhi nahi badalti!',
            voiceEn: 'Scaling a right triangle larger or smaller leaves all trig ratios unchanged because the triangles stay similar!'
          }
        ]
      },
      {
        id: '8.2',
        sec: 'Section 8.3',
        title: 'Standard Angles Table (0°, 30°, 45°, 60°, 90°)',
        animId: 'ch8_angles_table',
        realLife: 'Don’t memorize 30 numbers! Generate the entire table in 10 seconds using the 0-1-2-3-4 root trick!',
        steps: [
          {
            heading: 'Step 1: Write 0, 1, 2, 3, 4 & Divide by 4',
            text: 'Above angles 0°, 30°, 45°, 60°, 90°, write 0, 1, 2, 3, 4, divide each by 4, and take square roots!',
            formula: 'sqrt(0/4),  sqrt(1/4),  sqrt(2/4),  sqrt(3/4),  sqrt(4/4)',
            voiceHi: 'Magic trick! 0, 1, 2, 3, 4 likho, sabko 4 se divide karo aur square root lagao — poori sin ki line taiyar!',
            voiceEn: 'Zero-to-Four trick: write 0, 1, 2, 3, 4 over 4 and take square roots — that creates the entire sin row!'
          },
          {
            heading: 'Step 2: Instant Sin Values',
            text: 'Simplifying gives sin = 0, 1/2, 1/sqrt(2), sqrt(3)/2, and 1!',
            formula: 'sin:  0,   1/2,   1/sqrt(2),   sqrt(3)/2,   1',
            voiceHi: 'Simplify hokar mila: sin 0 = 0, sin 30 = half, sin 45 = 1/sqrt(2), sin 60 = sqrt(3)/2, sin 90 = 1!',
            voiceEn: 'Simplified sin values from 0 to 90 degrees: 0, 1/2, 1/sqrt(2), sqrt(3)/2, 1.'
          },
          {
            heading: 'Step 3: Reverse the Row for Cos!',
            text: 'Write sin backwards from right to left to get cos: 1, sqrt(3)/2, 1/sqrt(2), 1/2, 0!',
            formula: 'cos:  1,   sqrt(3)/2,   1/sqrt(2),   1/2,   0',
            voiceHi: 'Ab cos chahiye? Sin ki line ko peeche se aage ulta likh do! Cos 0 = 1, cos 30 = sqrt(3)/2, cos 45 = 1/sqrt(2), cos 60 = half, cos 90 = 0!',
            voiceEn: 'For the cos row, simply reverse the sin row! Notice sin 45 and cos 45 are equal at 1/sqrt(2).'
          },
          {
            heading: 'Step 4: Divide Sin / Cos for Tan!',
            text: 'tan = sin / cos gives: tan 0 = 0, tan 30 = 1/sqrt(3), tan 45 = 1, tan 60 = sqrt(3), tan 90 = Not Defined (1/0)!',
            formula: 'tan:  0,   1/sqrt(3),   1,   sqrt(3),   Not Defined',
            voiceHi: 'Aur tan ke liye sin ko cos se divide karo! Tan 45 sabse easy hai: 1! Tan 90 defined nahi hota kyunki divide by zero!',
            voiceEn: 'Divide sin by cos to get tan: 0, 1/sqrt(3), 1, sqrt(3), and Not Defined at 90 degrees.'
          }
        ]
      },
      {
        id: '8.3',
        sec: 'Section 8.4',
        title: 'Three Fundamental Identities',
        animId: 'ch8_identities',
        realLife: 'Every single trig proof uses these 3 rules — born straight from Pythagoras a^2 + b^2 = c^2!',
        steps: [
          {
            heading: 'Identity 1: Pythagoras Divided by H^2',
            text: 'Start with O^2 + A^2 = H^2. Divide every term by H^2 -> (O/H)^2 + (A/H)^2 = 1, which IS sin^2 A + cos^2 A = 1!',
            formula: 'sin^2 A + cos^2 A = 1',
            voiceHi: 'Pehli aur sabse zaroori identity: sin square A plus cos square A hamesha 1 hota hai! Yeh Pythagoras se hi aati hai.',
            voiceEn: 'Dividing Pythagoras O^2 + A^2 = H^2 by H^2 directly proves Identity 1: sin^2 A + cos^2 A = 1!'
          },
          {
            heading: 'Identity 2: Divide Everything by cos^2 A',
            text: 'Divide Identity 1 by cos^2 A: (sin/cos)^2 + 1 = (1/cos)^2, giving 1 + tan^2 A = sec^2 A!',
            formula: '1 + tan^2 A = sec^2 A   (or sec^2 A - tan^2 A = 1)',
            voiceHi: 'Identity 1 ko cos square se divide karte hi doosri identity milti hai: 1 + tan square A = sec square A!',
            voiceEn: 'Dividing Identity 1 by cos^2 A unlocks Identity 2: 1 + tan^2 A = sec^2 A.'
          },
          {
            heading: 'Identity 3: Divide Everything by sin^2 A',
            text: 'Divide Identity 1 by sin^2 A: 1 + (cos/sin)^2 = (1/sin)^2, giving 1 + cot^2 A = cosec^2 A!',
            formula: '1 + cot^2 A = cosec^2 A   (or cosec^2 A - cot^2 A = 1)',
            voiceHi: 'Aur agar sin square se divide karo toh teesri identity banti hai: 1 + cot square A = cosec square A!',
            voiceEn: 'Dividing Identity 1 by sin^2 A unlocks Identity 3: 1 + cot^2 A = cosec^2 A.'
          },
          {
            heading: 'Golden Exam Proof Tip',
            text: 'Stuck on a trig proof LHS = RHS? Convert tan, cot, sec, cosec into SIN and COS — 90% of problems simplify automatically!',
            formula: 'Proof Trick: Turn everything into sin A & cos A!',
            voiceHi: 'Exam superpower: agar koi proof samajh na aaye toh sabko sin aur cos mein badal do — answer apne aap aa jayega!',
            voiceEn: 'Universal proof strategy: rewrite tan, cot, sec, and cosec in terms of sin and cos and simplify!'
          }
        ]
      }
    ],
    formulas: [
      'sin A = O/H | cos A = A/H | tan A = O/A (SOH CAH TOA).',
      'tan A = sin A / cos A | cot A = cos A / sin A.',
      'sin^2 A + cos^2 A = 1.',
      '1 + tan^2 A = sec^2 A  (0° <= A < 90°).',
      '1 + cot^2 A = cosec^2 A  (0° < A <= 90°).'
    ],
    examples: [
      { title: 'Given tan A = 4/3, find sin A and cos A', steps: ['O = 4k, A = 3k', 'H = sqrt(16k^2 + 9k^2) = 5k', 'sin A = 4/5, cos A = 3/5'] },
      { title: 'Evaluate 2 tan^2(45°) + cos^2(30°) - sin^2(60°)', steps: ['tan(45°)=1, cos(30°)=sqrt(3)/2, sin(60°)=sqrt(3)/2', '= 2(1)^2 + 3/4 - 3/4', '= 2'] }
    ],
    quiz: [
      { q: 'What is the value of sin(30°) + cos(60°)?', options: ['0', '1/2', '1', 'sqrt(3)'], a: '1', why: '1/2 + 1/2 = 1.' },
      { q: '9 sec^2 A - 9 tan^2 A equals:', options: ['1', '9', '8', '0'], a: '9', why: '9(sec^2 A - tan^2 A) = 9(1) = 9.' },
      { q: 'Which trig value is ALWAYS equal for angle 45°?', options: ['sin and tan', 'sin and cos', 'cos and sec', 'tan and sin'], a: 'sin and cos', why: 'sin(45°) = cos(45°) = 1 / sqrt(2).' }
    ]
  },

  {
    id: 9,
    part: 'Part II',
    title: 'Applications of Trigonometry',
    tagline: 'Line of Sight, Elevation, Depression & Towering Heights',
    color: 'tint-peach',
    summaryEn: 'Measure tall buildings, lighthouses, kites, and aeroplanes from the ground without a giant tape measure — just one angle and trigonometry!',
    summaryHi: 'Bina bade scale ke minar ya pahad ki oonchai kaise naapoge? Line of sight, Angle of Elevation aur Angle of Depression se seekho!',
    vizType: 'heights-tower',
    concepts: [
      {
        id: '9.1',
        sec: 'Section 9.1',
        title: 'Line of Sight & Angle of Elevation',
        animId: 'ch9_elevation',
        realLife: 'Looking up at the top of Qutub Minar or a flying kite creates a skyward Angle of Elevation!',
        steps: [
          {
            heading: 'Two Essential Lines',
            text: 'Imagine looking straight ahead — that is your Horizontal Level. When your eyes tilt to spot an object’s top, that beam is the Line of Sight!',
            formula: 'Horizontal Level (eye straight)  &  Line of Sight (eye -> object)',
            voiceHi: 'Seedha saamne dekhne wali line ko Horizontal Level kehte hain, aur aankh se object tak jaane wali ray ko Line of Sight!',
            voiceEn: 'Horizontal level goes straight from your eye; Line of Sight connects your eye straight to the object!'
          },
          {
            heading: 'Looking UP = Angle of Elevation',
            text: 'When the object is ABOVE horizontal eye level, the angle you lift your head upward is the Angle of Elevation.',
            formula: 'Object ABOVE eye  =>  Angle of Elevation',
            voiceHi: 'Jab kisi oonchi cheez — jaise tower ki choti — ko upar gardan utha kar dekhein, toh woh Angle of Elevation hai!',
            voiceEn: 'When you look UP above eye level, the angle between horizontal and line of sight is the Angle of Elevation.'
          },
          {
            heading: 'Pick the Right Trig Ratio (Usually Tan!)',
            text: 'You usually want Height (Opposite) and know Ground Distance (Adjacent). That pairs O and A — so tan(theta) = Height / Distance is your hero!',
            formula: 'tan(theta) = Height / Ground Distance',
            voiceHi: 'Height Opposite hoti hai aur ground distance Adjacent! Isliye height nikalne mein sabse zyada tan theta kaam aata hai!',
            voiceEn: 'Since Height is Opposite and Ground Distance is Adjacent, tan(theta) = Height / Distance solves most tower problems!'
          },
          {
            heading: 'Watch Out for Observer Height!',
            text: 'If a 1.5 m tall boy holds a clinometer, add his 1.5 m eye height to the triangle’s top part to get TOTAL building height!',
            formula: 'Total Height = Triangle Opposite + Observer Eye Height',
            voiceHi: 'Dhyaan rakhna! Agar ladke ki height 1.5 meter di hai, toh aakhir mein 1.5 meter jodna mat bhoolna!',
            voiceEn: 'Careful! If the observer’s eye height is given (like 1.5 m), add it at the end to get total tower height!'
          }
        ]
      },
      {
        id: '9.2',
        sec: 'Section 9.1',
        title: 'Angle of Depression & Z-Angle Secret',
        animId: 'ch9_depression',
        realLife: 'Standing on a lighthouse balcony looking down at two ships in the ocean uses Angle of Depression!',
        steps: [
          {
            heading: 'Looking DOWN = Angle of Depression',
            text: 'When you stand high on a building or cliff and look DOWN at a car or boat below, the downward tilt below the TOP horizontal is Angle of Depression.',
            formula: 'Object BELOW eye  =>  Angle BELOW TOP Horizontal',
            voiceHi: 'Jab chhat par khade hokar neeche gaadi ya boat dekhte hain, toh upar wali horizontal line se neeche jhukne wala angle Depression hota hai!',
            voiceEn: 'When looking DOWN from a cliff or roof, the Angle of Depression is always measured downward from the TOP horizontal.'
          },
          {
            heading: 'Common Mistake to NEVER Make',
            text: 'NEVER draw the angle of depression against the vertical tower wall! Always draw a horizontal dashed line outward from the observer’s eye first.',
            formula: 'ALWAYS measure from HORIZONTAL, never from vertical wall!',
            voiceHi: 'Ek galti kabhi mat karna: angle tower ki khadi deewar ke saath nahi, upar ki horizontal line ke saath banta hai!',
            voiceEn: 'Never measure against the vertical wall — always draw the horizontal ceiling line at the observer’s eye first!'
          },
          {
            heading: 'Use Z-Shape Alternate Interior Angles',
            text: 'Since top horizontal || flat ground, the Line of Sight makes a Z-shape! So Angle of Depression at top == Angle of Elevation from bottom!',
            formula: 'Top Angle of Depression  ==  Bottom Angle of Elevation (Z-rule)',
            voiceHi: 'Jaadu dekho! Top horizontal aur zameen parallel hain, toh Z banne se upar wala depression angle neeche elevation angle ke barabar ho jaata hai!',
            voiceEn: 'Because top horizontal and ground are parallel, Alternate Interior Z-angles make Top Depression equal Bottom Elevation!'
          },
          {
            heading: 'Solved Ship Distance Example',
            text: 'From a 75 m lighthouse, angle of depression to a ship is 45°. By Z-angle, elevation = 45°. tan(45°) = 1 => Distance = 75 m!',
            formula: '75 / d = tan(45°) = 1   =>   d = 75 m',
            voiceHi: '75 meter lighthouse se ship ka angle 45 degree hai. Tan 45 = 1 hota hai, matlab ship bhi 75 meter door hai!',
            voiceEn: 'From a 75 m cliff at 45° depression, Z-angle gives tan(45°) = 1, so ship distance is 75 m!'
          }
        ]
      },
      {
        id: '9.3',
        sec: 'Section 9.1',
        title: 'Two-Angle Walk & Double-Triangle Problems',
        animId: 'ch9_two_angles',
        realLife: 'Walk closer to a tower and watch the angle jump from 30° to 60° — two right triangles find BOTH height and distance!',
        steps: [
          {
            heading: 'Steeper Angle Means You Are Closer!',
            text: 'As you walk toward a tower, you must tilt your neck higher: 30° is far away, 45° is medium, 60° is close to the tower!',
            formula: 'Closer to tower  =>  Larger angle (30° -> 45° -> 60°)',
            voiceHi: 'Hamesha check karo: building ke jitne paas aaoge, angle utna bada hoga — 30 door aur 60 paas!',
            voiceEn: 'Sanity check: walking closer increases the angle! The steeper angle (60°) always sits closer to the tower base.'
          },
          {
            heading: 'Draw Two Overlapping Right Triangles',
            text: 'Both triangles share the SAME tower height h! Call the near base x and total far base (x + walk_distance).',
            formula: 'Near Triangle: h / x = tan(60°)   |   Far Triangle: h / (x + d) = tan(30°)',
            voiceHi: 'Dono right triangles mein tower ki oonchai h common hoti hai! Chhoti base ko x aur badi ko x + distance maan lo.',
            voiceEn: 'Both triangles share tower height h. Express h from each triangle using tan(60°) and tan(30°).'
          },
          {
            heading: 'Solve Using Exact tan Values (1/sqrt(3), 1, sqrt(3))',
            text: 'From near triangle, h = x*sqrt(3). Substitute into far triangle: x*sqrt(3) / (x + d) = 1 / sqrt(3) => 3x = x + d => d = 2x!',
            formula: '3x = x + d   =>   x = d / 2',
            voiceHi: 'Value daalte hi 3x = x + d banta hai, yani d = 2x! Bina lamba calculation ke distance mil gaya!',
            voiceEn: 'Cross-multiplying sqrt(3) × sqrt(3) gives 3x = x + d, immediately solving x = d / 2!'
          },
          {
            heading: 'Use sqrt(3) = 1.732 Only at the Very End',
            text: 'Keep sqrt(3) symbolic as long as possible so square roots cancel neatly; multiply 1.732 only if a decimal answer is requested.',
            formula: 'Keep exact sqrt(3) until final line!',
            voiceHi: 'Pro tip: 1.732 shuru mein mat daalna, aakhir tak root 3 rehne do — aksar woh beech mein hi cut jaata hai!',
            voiceEn: 'Keep sqrt(3) symbolic until the very last step — it often cancels out nicely!'
          }
        ]
      }
    ],
    formulas: [
      'Angle of Elevation: Looking UP above eye horizontal.',
      'Angle of Depression: Looking DOWN below top horizontal (= Elevation by alternate angles).',
      'Height / Base = tan(theta)   |   Height / Slant Rope = sin(theta)   |   Base / Slant = cos(theta).',
      'Key values: tan(30°)=1/sqrt(3), tan(45°)=1, tan(60°)=sqrt(3).'
    ],
    examples: [
      { title: '15m distance from tower, angle of elevation 60°. Find height.', steps: ['tan(60°) = h / 15', 'sqrt(3) = h / 15', 'h = 15 * sqrt(3) m (~25.98 m)'] },
      { title: '20m long tight rope tied from pole top at 30° to ground', steps: ['sin(30°) = Pole Height / 20', '1/2 = h / 20', 'Pole Height = 10 m'] }
    ],
    quiz: [
      { q: 'When sun elevation is 45°, ratio of shadow length to tower height is:', options: ['1 : sqrt(3)', '1 : 1', 'sqrt(3) : 1', '2 : 1'], a: '1 : 1', why: 'tan(45°) = Height / Shadow = 1 => Shadow = Height!' },
      { q: 'A 10 m ladder leans on a wall at 60° to the ground. Distance of ladder foot from wall is:', options: ['5 m', '5*sqrt(3) m', '10*sqrt(3) m', '20 m'], a: '5 m', why: 'cos(60°) = Base / 10 => 1/2 = Base / 10 => Base = 5 m.' },
      { q: 'Top Angle of Depression from a cliff equals Bottom Angle of Elevation due to:', options: ['Vertical Opposite Angles', 'Linear Pair', 'Alternate Interior Angles', 'Pythagoras'], a: 'Alternate Interior Angles', why: 'Top horizontal line and ground are parallel lines cut by the line of sight.' }
    ]
  },

  {
    id: 10,
    part: 'Part II',
    title: 'Circles',
    tagline: 'Secant vs Tangent, Radius ⊥ Tangent & Equal External Tangents',
    color: 'tint-blue',
    summaryEn: 'Why does a bicycle wheel touch the flat road at one point at 90 degrees? Prove Theorem 10.1 and Theorem 10.2 with crystal-clear visuals!',
    summaryHi: 'Cycle ka pahiya road ko sirf ek point par chhoota hai — use Tangent kehte hain! Radius 90° theorem aur bahar se do barabar tangents seekho.',
    vizType: 'circle-tangent',
    concepts: [
      {
        id: '10.1',
        sec: 'Section 10.2',
        title: 'Secant vs Tangent (0, 1, or 2 Touches)',
        animId: 'ch10_secant_tangent',
        realLife: 'A knife cutting right through a round chapati is a Secant (2 hits); a flat ruler just skimming the rim is a Tangent (1 touch)!',
        steps: [
          {
            heading: 'Case 1: Non-Intersecting Line (0 Points)',
            text: 'A line passing completely outside the circle has ZERO common points with it.',
            formula: '0 Common Points -> Non-Intersecting Line',
            voiceHi: 'Circle aur ek line ke beech teen rishte ho sakte hain. Pehla: line circle ke bahar se nikal jaye (0 points).',
            voiceEn: 'Case 1: A line completely outside shares zero common points with the circle.'
          },
          {
            heading: 'Case 2: Secant (2 Points)',
            text: 'A line slicing cleanly through the inside of a circle cuts it at TWO distinct points — called a Secant!',
            formula: '2 Common Points -> Secant',
            voiceHi: 'Doosra: agar line circle ko aar-paar do points par kaate, toh use Secant kehte hain!',
            voiceEn: 'Case 2: A line cutting straight through a circle intersects at two distinct points — called a Secant.'
          },
          {
            heading: 'Case 3: Tangent (EXACTLY 1 Point)',
            text: 'A line skimming the edge at ONE unique Point of Contact is a Tangent! Only ONE tangent can pass through a given point on the circle.',
            formula: '1 Point of Contact -> Tangent (Max 2 parallel tangents!)',
            voiceHi: 'Teesra aur sabse khaas: agar line circle ko sirf EK point par chhooye, toh use Tangent kehte hain!',
            voiceEn: 'Case 3: A line grazing the circle at ONE single point is a Tangent! You can have at most 2 parallel tangents.'
          },
          {
            heading: 'How Many Tangents From Where?',
            text: 'Point INSIDE circle: 0 tangents. Point ON circle: 1 tangent. Point OUTSIDE circle: exactly 2 tangents!',
            formula: 'Inside: 0  |  On circle: 1  |  Outside: 2 tangents',
            voiceHi: 'Yaad rakhna: circle ke andar wale point se 0 tangents, circle ke upar 1 tangent, aur bahar wale point se 2 tangents khinche ja sakte hain!',
            voiceEn: 'Count rule: 0 tangents from inside, 1 from on the rim, and 2 from any outside point!'
          }
        ]
      },
      {
        id: '10.2',
        sec: 'Section 10.2',
        title: 'Theorem 10.1: Tangent ⊥ Radius at Contact',
        animId: 'ch10_perp_radius',
        realLife: 'Whenever a problem shows a tangent touching a circle, your brain should immediately draw a 90° box at the contact point!',
        steps: [
          {
            heading: 'Take Any Other Point Q on the Tangent',
            text: 'Let tangent XY touch circle at P. Pick ANY other point Q on line XY. Since Q cannot lie inside the circle, Q lies OUTSIDE it!',
            formula: 'OQ > OP (radius) for every Q != P',
            voiceHi: 'Proof dekho! Tangent par P ke alawa koi bhi doosra point Q circle ke bahar hi hoga, yani OQ hamesha radius OP se bada hoga!',
            voiceEn: 'Every point Q != P on the tangent lies outside the circle, making OQ strictly longer than radius OP.'
          },
          {
            heading: 'Shortest Distance = Perpendicular!',
            text: 'Because OP is the SHORTEST distance from centre O to line XY, geometry proves OP MUST be perpendicular (90°) to XY!',
            formula: 'Theorem 10.1: OP ⊥ XY  (angle OPQ = 90°)',
            voiceHi: 'Geometry mein sabse chhoti doori hamesha 90 degree par hoti hai! Matlab radius OP tangent par 90° banata hai!',
            voiceEn: 'Since the shortest segment from a point to a line is perpendicular, radius OP is 90° to the tangent!'
          },
          {
            heading: 'Pythagoras Unlocks Right Triangle OPQ',
            text: 'Immediately angle OPQ = 90°, so Hypotenuse is OQ (from centre to external point)! Use Pythagoras: OQ^2 = OP^2 + PQ^2.',
            formula: 'r^2 + (Tangent)^2 = (Centre Distance)^2',
            voiceHi: 'Jaise hi 90° mila, Pythagoras tayyar! OQ hypotenuse ban gaya, toh radius square + tangent square = OQ square!',
            voiceEn: 'With 90° at P, OQ is the hypotenuse! Use r^2 + tangent^2 = distance_from_centre^2.'
          },
          {
            heading: 'Quick Check: r = 5 cm, OQ = 13 cm',
            text: 'Tangent PQ = sqrt(13^2 - 5^2) = sqrt(169 - 25) = sqrt(144) = 12 cm!',
            formula: '5-12-13 Right Triangle -> PQ = 12 cm',
            voiceHi: 'Jaise radius 5 aur doori 13 di ho, toh 13 square minus 5 square = 144, matlab tangent ki lambai 12 cm!',
            voiceEn: 'If radius is 5 cm and OQ is 13 cm, Pythagoras gives tangent length PQ = 12 cm.'
          }
        ]
      },
      {
        id: '10.3',
        sec: 'Section 10.3',
        title: 'Theorem 10.2: Equal External Tangents (PA = PB)',
        animId: 'ch10_equal_tangents',
        realLife: 'Wrap two equal elastic strings from your finger P to both sides of a bangle — both straight stretches have the exact same length!',
        steps: [
          {
            heading: 'Draw Two Tangents PA & PB from Outside P',
            text: 'Join centre O to A, B, and P. By Theorem 10.1, angle OAP = 90° and angle OBP = 90°!',
            formula: 'angle OAP = angle OBP = 90°',
            voiceHi: 'Bahar ke point P se do tangents PA aur PB khincho. Radius A aur B par 90° banate hain.',
            voiceEn: 'Draw tangents PA and PB from outside point P, and join radii OA and OB (both making 90° angles).'
          },
          {
            heading: 'Prove △OAP ≅ △OBP by RHS Congruence',
            text: 'Right angle: 90° = 90°. Hypotenuse: OP = OP (shared!). Side: OA = OB (radii!). Therefore by RHS, the two triangles are exact clones!',
            formula: '△OAP ≅ △OBP  (by RHS Congruence)',
            voiceHi: 'Dono triangles mein 90 degree, OP common hypotenuse, aur OA = OB radius barabar! Toh RHS se dono bilkul congruent hain!',
            voiceEn: 'By RHS congruence (90°, shared hypotenuse OP, equal radii OA = OB), triangles OAP and OBP are congruent!'
          },
          {
            heading: 'Theorem 10.2: PA = PB & Symmetric Angles',
            text: 'By CPCT: Tangent lengths PA = PB! Plus, line OP bisects BOTH angle APB and central angle AOB!',
            formula: 'PA = PB   |   angle APO = angle BPO   |   angle AOP = angle BOP',
            voiceHi: 'CPCT se prove ho gaya: dono tangents PA aur PB ki lambai hamesha barabar hoti hai!',
            voiceEn: 'Hence PA = PB! Also, line OP evenly splits both the tip angle APB and central angle AOB.'
          },
          {
            heading: 'Quad AOBP Angle Sum = 360° Shortcut',
            text: 'Since two corners are 90° + 90° = 180°, the remaining two angles MUST be supplementary: angle AOB + angle APB = 180°!',
            formula: 'angle AOB + angle APB = 180°',
            voiceHi: 'Super shortcut: tangent wala angle aur centre wala angle milkar hamesha 180° banate hain!',
            voiceEn: 'Handy shortcut: in kite OAPB, central angle AOB + tangent tip angle APB ALWAYS equals 180°!'
          }
        ]
      }
    ],
    formulas: [
      'A tangent touches a circle at ONE single point.',
      'Theorem 10.1: Tangent ⊥ Radius at the point of contact (90°).',
      'Theorem 10.2: Lengths of two tangents from an external point are equal (PA = PB).',
      'Supplementary Shortcut: angle AOB + angle APB = 180°.'
    ],
    examples: [
      { title: 'If tangents PA & PB incline at 80° to each other, find angle POA', steps: ['angle AOB + angle APB = 180° => AOB = 100°', 'OP bisects angle AOB', 'angle POA = 100° / 2 = 50°'] },
      { title: 'Quadrilateral ABCD circumscribes a circle', steps: ['Equal tangents at each corner: AP=AS, BP=BQ, CR=CQ, DR=DS', 'Add all 4: (AP+BP)+(CR+DR) = (AS+DS)+(BQ+CQ)', 'AB + CD = AD + BC!'] }
    ],
    quiz: [
      { q: 'How many tangents can a circle have in total?', options: ['1', '2', '4', 'Infinitely many'], a: 'Infinitely many', why: 'A circle has infinitely many points on its rim, and 1 tangent fits each point!' },
      { q: 'From point Q, tangent length is 24 cm and OQ = 25 cm. Radius is:', options: ['1 cm', '7 cm', '12 cm', '49 cm'], a: '7 cm', why: 'r = sqrt(25^2 - 24^2) = sqrt(625 - 576) = sqrt(49) = 7 cm.' },
      { q: 'If central angle AOB = 110°, angle APB between the two tangents is:', options: ['70°', '110°', '55°', '90°'], a: '70°', why: 'angle AOB + angle APB = 180° => 180° - 110° = 70°.' }
    ]
  },

  {
    id: 11,
    part: 'Part II',
    title: 'Areas Related to Circles',
    tagline: 'Pizza Sectors, Arc Lengths, Clock Hands & Circle Segments',
    color: 'tint-amber',
    summaryEn: 'Slice a circular pizza or sweep a clock hand! Compute arc length, sector area, major sector, and crescent segments with fraction theta / 360.',
    summaryHi: 'Pizza ke slice ko Sector kehte hain! Theta by 360 fraction se arc ki lambai, sector area aur segment area chutkiyon mein nikalo.',
    vizType: 'sector-pizza',
    concepts: [
      {
        id: '11.1',
        sec: 'Section 11.1',
        title: 'Area of a Sector & Arc Length (theta / 360)',
        animId: 'ch11_sector',
        realLife: 'One slice cut at angle 60° is 60/360 = 1/6th of the whole pizza — so both its crust and its cheese area are 1/6th!',
        steps: [
          {
            heading: 'A Whole Circle is 360 Degrees',
            text: 'Full circle Area = pi * r^2, and full edge Circumference = 2 * pi * r, covering 360° around the centre.',
            formula: 'Full Circle = 360°  |  Area = pi*r^2  |  Edge = 2*pi*r',
            voiceHi: 'Poora gol chakkar 360 degree ka hota hai! Ab agar usmein se theta degree ka pizza slice kaat lein, toh fraction hua theta / 360!',
            voiceEn: 'A full circle holds 360°. Any slice of central angle theta is simply the fraction (theta / 360) of the whole!'
          },
          {
            heading: 'Sector Area Formula (Pizza Slice)',
            text: 'Take fraction (theta / 360) of full circle area pi * r^2!',
            formula: 'Area of Sector = (theta / 360) × pi × r^2',
            voiceHi: 'Isliye sector ka area hoga (theta / 360) guna poora area pi r square!',
            voiceEn: 'Multiply the circle area by fraction (theta / 360): Sector Area = (theta / 360) × pi × r^2.'
          },
          {
            heading: 'Arc Length Formula (Pizza Crust)',
            text: 'Need only the curved rim length? Take the SAME fraction (theta / 360) of circumference 2 * pi * r!',
            formula: 'Length of Arc = (theta / 360) × 2 × pi × r',
            voiceHi: 'Aur agar sirf kinari yani Arc ki lambai chahiye, toh (theta / 360) guna 2 pi r kar do!',
            voiceEn: 'For curved rim length, multiply full circumference by the same fraction: Arc = (theta / 360) × 2 × pi × r.'
          },
          {
            heading: 'Special Quarter Circle (Quadrant, 90°)',
            text: 'When theta = 90°, 90/360 = 1/4, so Area of Quadrant = (1/4) × pi × r^2!',
            formula: 'Quadrant (90°) Area = (pi × r^2) / 4',
            voiceHi: 'Quadrant matlab circle ka chautha hissa (90°), yani seedha pi r square divided by 4!',
            voiceEn: 'A 90-degree quadrant is 1/4th of a circle, so its area is simply (pi × r^2) / 4.'
          }
        ]
      },
      {
        id: '11.2',
        sec: 'Section 11.1',
        title: 'Major Sector & Clock-Hand Sweep Speed',
        animId: 'ch11_clock_major',
        realLife: 'How much area does a 14 cm clock minute hand sweep in 5 minutes? Just convert minutes into degrees first!',
        steps: [
          {
            heading: 'Minute Hand Clock Rule: 6° Per Minute',
            text: 'A minute hand completes a full 360° circle in 60 minutes. So 1 minute = 360° / 60 = 6 degrees!',
            formula: '1 Minute Sweep = 6°   (So 5 mins = 30°)',
            voiceHi: 'Ghadi ki minute hand 60 minute mein 360 degree ghoomti hai, matlab har 1 minute mein 6 degree! Toh 5 minute mein 30°!',
            voiceEn: 'A clock minute hand sweeps 360° in 60 minutes -> 6° per minute! So in 5 minutes, theta = 30°.'
          },
          {
            heading: 'Major Sector = Circle - Minor Sector',
            text: 'Once you cut a minor slice of angle theta, the giant leftover pizza is the Major Sector with angle (360° - theta)!',
            formula: 'Major Sector Area = pi*r^2 - Minor Sector  (or (360-theta)/360 * pi*r^2)',
            voiceHi: 'Chhote slice ko chhod kar jo bada hissa bachta hai woh Major Sector hai — poore circle mein se minor ghatane par mil jaata hai!',
            voiceEn: 'Major Sector is everything remaining: subtract Minor Sector from full circle, or use angle (360° - theta).'
          },
          {
            heading: 'Brooch, Fan Blades & Wiper Problems',
            text: 'Equal sectors around a circle? Divide 360° by number of parts (e.g., 8 umbrella ribs -> 360/8 = 45° each; 10 brooch sectors -> 36° each)!',
            formula: 'n Equal Sectors  =>  theta = 360° / n',
            voiceHi: 'Chhatri ki 8 teeliyan ho ya brooch ke 10 hisse, bas 360 ko number of parts se divide karke theta nikal lo!',
            voiceEn: 'For equal wedges like umbrella ribs or fan sectors, divide 360° by total wedges n to get theta!'
          },
          {
            heading: 'Super Shortcut Linking Arc & Sector',
            text: 'If Arc length l and radius r are given (without angle!), Sector Area is simply 1/2 × l × r — just like a triangle!',
            formula: 'Sector Area = (1/2) × Arc Length l × Radius r',
            voiceHi: 'Mast shortcut: agar arc ki lambai l aur radius r pata ho, toh seedha half × l × r se sector area mil jaata hai!',
            voiceEn: 'Handy shortcut: Sector Area = (1/2) × l × r works like base-times-height for curved pizza slices!'
          }
        ]
      },
      {
        id: '11.3',
        sec: 'Section 11.1',
        title: 'Area of a Segment (Sector minus Triangle)',
        animId: 'ch11_segment',
        realLife: 'Chop straight along the chord across a pizza slice — the curved crust cap left behind is a Segment!',
        steps: [
          {
            heading: 'What is a Segment?',
            text: 'A chord AB slices a circle into two regions: a Minor Segment (the crescent cap) and a Major Segment (the rest of the circle).',
            formula: 'Minor Segment = Region between Chord AB and Minor Arc',
            voiceHi: 'Jab ek chord circle ko kaat-ti hai, toh chord aur arc ke beech ki chhoti cap ko Minor Segment kehte hain!',
            voiceEn: 'A Segment is the region trapped between a straight chord AB and the curved arc — NOT the whole pizza wedge!'
          },
          {
            heading: 'Visual Subtraction: Sector - △OAB',
            text: 'Look at the pizza slice OAB. It consists of △OAB + Minor Segment! Remove △OAB, and ONLY the Minor Segment stays!',
            formula: 'Area(Minor Segment) = Area(Sector OAB) - Area(△OAB)',
            voiceHi: 'Bahut aasaan: poore pizza slice Sector OAB mein se andar wala triangle OAB nikaal do — bacha hua hissa hi Segment hai!',
            voiceEn: 'To isolate the Minor Segment, simply take the full Sector OAB and subtract the inner Triangle OAB!'
          },
          {
            heading: 'How to Find Area(△OAB) Easily',
            text: 'Three easy cases: 90° right triangle => (1/2)*r^2. 60° equilateral triangle => (sqrt(3)/4)*r^2. General theta => (1/2)*r^2*sin(theta) or split into two right triangles!',
            formula: '90°: (1/2)r^2  |  60°: (sqrt(3)/4)r^2  |  General: (1/2)r^2*sin(theta)',
            voiceHi: 'Triangle ka area nikalna easy hai: 90° ho toh half r square, 60° ho toh equilateral formula root 3 by 4 r square!',
            voiceEn: 'Find Triangle OAB quickly: (1/2)r^2 for 90°, (sqrt(3)/4)r^2 for 60°, or drop a perpendicular for 120°!'
          },
          {
            heading: 'Major Segment by Subtracting from Circle',
            text: 'Never compute Major Segment from scratch — just take Full Circle Area minus Minor Segment Area!',
            formula: 'Major Segment = pi*r^2 - Area(Minor Segment)',
            voiceHi: 'Major segment chahiye? Poore circle ke area mein se minor segment ghata do — bas ho gaya!',
            voiceEn: 'Always get Major Segment by subtracting Minor Segment from the full circle area pi*r^2!'
          }
        ]
      }
    ],
    formulas: [
      'Arc Length: l = (theta / 360) × 2*pi*r.',
      'Sector Area = (theta / 360) × pi*r^2 = (1/2) × l × r.',
      'Minor Segment Area = Area(Minor Sector) - Area(△OAB).',
      'Major Sector / Segment = Full Circle Area - Minor Sector / Segment.'
    ],
    examples: [
      { title: 'Sector area for r = 6 cm, angle = 60° (pi = 22/7)', steps: ['Area = (60/360) × (22/7) × 6 × 6', '= (1/6) × (22/7) × 36 = 132 / 7 cm^2'] },
      { title: 'Minute hand of length 14 cm moves for 5 minutes', steps: ['5 min angle = 5 × 6° = 30°', 'Area = (30/360) × (22/7) × 14 × 14', '= (1/12) × 616 = 154 / 3 cm^2'] }
    ],
    quiz: [
      { q: 'What angle does a clock minute hand sweep in 10 minutes?', options: ['10°', '30°', '60°', '90°'], a: '60°', why: '1 minute = 6°, so 10 minutes = 10 × 6° = 60°.' },
      { q: 'Area of a quadrant (90° sector) of a circle with radius 7 cm (use pi=22/7) is:', options: ['38.5 cm^2', '154 cm^2', '77 cm^2', '19.25 cm^2'], a: '38.5 cm^2', why: '(1/4) × (22/7) × 7 × 7 = 154 / 4 = 38.5 cm^2.' },
      { q: 'Area of a Minor Segment equals:', options: ['Sector + Triangle', 'Sector - Triangle', 'Circle - Sector', 'Chord × Radius'], a: 'Sector - Triangle', why: 'Subtracting △OAB from Sector OAB leaves the curved Minor Segment.' }
    ]
  },

  {
    id: 12,
    part: 'Part II',
    title: 'Surface Areas & Volumes',
    tagline: 'Combining Cones, Cylinders & Hemispheres (Paint vs Fill!)',
    color: 'tint-teal',
    summaryEn: 'Glue real 3D solids together — like ice-cream cones, medicine capsules, and gulab jamuns! Know when hidden faces disappear (Surface Area) vs when spaces add (Volume).',
    summaryHi: 'Capsule, rocket ya ice-cream cone — jab 3D shapes judte hain toh Surface Area mein sirf bahar dikhne wali satah ginte hain, aur Volume seedha joda jaata hai!',
    vizType: 'solids-combo',
    concepts: [
      {
        id: '12.1',
        sec: 'Section 12.2',
        title: 'Surface Area of Combined Solids (Paint Rule!)',
        animId: 'ch12_tsa_combo',
        realLife: 'If you paint a wooden rocket (Cone glued on Cylinder) or medicine capsule (2 Hemispheres + Cylinder), you only paint the OUTSIDE!',
        steps: [
          {
            heading: 'Think: What Gets Wet If I Dip It in Paint?',
            text: 'When you glue a cone onto a cylinder, their flat circular bases glue together INSIDE! You cannot paint hidden glued joints.',
            formula: 'Exposed Surface ONLY! Never add glued inner faces!',
            voiceHi: 'Golden rule: Surface Area matlab jitni jagah par paint lag sake! Andar chipke hue flat circles par paint nahi lagta!',
            voiceEn: 'Think of painting! Hidden glued circular joints between two solids NEVER count toward Surface Area.'
          },
          {
            heading: 'Capsule Example: 2 Hemispheres + Cylinder',
            text: 'A capsule has 2 curved hemispherical caps + 1 curved cylinder pipe: Total SA = CSA(Cylinder) + 2 × CSA(Hemisphere)!',
            formula: 'Capsule SA = 2*pi*r*h + 2*(2*pi*r^2)',
            voiceHi: 'Medicine capsule mein dono taraf 2 hemisphere aur beech mein cylinder hota hai, toh bahar ka area = Cylinder CSA + dono Hemisphere CSA!',
            voiceEn: 'For a medicine capsule, add only the exposed curved surfaces: Cylinder CSA + two Hemisphere CSAs!'
          },
          {
            heading: 'Toy Lattu (Cone on Hemisphere) & Scooped Cavity',
            text: 'Top spinning toy = CSA(Cone) + CSA(Hemisphere). Surprised by a hemisphere hollowed OUT of a wooden cube? Its Surface Area INCREASES: Cube TSA - Circle Base + Hemisphere CSA!',
            formula: 'Hollowed Block SA = TSA(Cube) - pi*r^2 + 2*pi*r^2 = TSA + pi*r^2',
            voiceHi: 'Dhyaan do! Cube ke andar katori khodne par paint karne ki jagah BADH jaati hai: flat circle hata aur katori ka ghoomav 2 pi r square jud gaya!',
            voiceEn: 'When a hemisphere is carved out of a cube, remove the circular opening pi*r^2 but ADD the curved bowl inside (+ 2*pi*r^2)!'
          },
          {
            heading: 'Watch Cylinder Height vs Total Capsule Length',
            text: 'In capsule problems, cylinder height h = Total Length - 2r (because two hemisphere caps of thickness r each sit at both ends)!',
            formula: 'Cylinder h = Total Length - 2r',
            voiceHi: 'Common mistake alert: poore capsule ki lambai mein se dono taraf ki radius 2r ghatakar cylinder ki height nikalna!',
            voiceEn: 'Always subtract the two hemispherical cap radii (Total Length - 2r) to find the cylinder’s true height h!'
          }
        ]
      },
      {
        id: '12.2',
        sec: 'Section 12.3',
        title: 'Volume of Combined Solids (Fill Water Rule!)',
        animId: 'ch12_vol_combo',
        realLife: 'How much juice fits in a cylindrical glass with a raised hemispherical bump inside the bottom? Pour & subtract!',
        steps: [
          {
            heading: 'Volumes ALWAYS Add (No Hidden Faces!)',
            text: 'Unlike surface area, space inside NEVER hides! For ice cream (Cone + Hemisphere), Total Volume = Vol(Cone) + Vol(Hemisphere)!',
            formula: 'Combined Volume = Vol(Solid 1) + Vol(Solid 2)',
            voiceHi: 'Volume matlab andar kitni jagah ya paani bhara ja sakta hai! Ismein chipkne ka jhanjhat nahi — bas dono volumes ko jodo!',
            voiceEn: 'Unlike surface area, solid volumes always add directly: Volume(Total) = Volume(Part 1) + Volume(Part 2)!'
          },
          {
            heading: 'Glass Bump / Pen-Stand Depressions -> Subtract!',
            text: 'If a wooden pen stand has 4 conical holes carved out, or a glass has a raised bottom dome: Apparent Volume - Displaced Volume!',
            formula: 'Net Capacity = Outer Volume - Carved/Raised Inner Volume',
            voiceHi: 'Aur agar wood mein se gaddhe khode gaye hon ya glass mein neeche ubhar ho, toh outer volume mein se andar wala hissa ghata do!',
            voiceEn: 'When material is carved out or displaced (like conical pen holes), subtract the carved volume from the outer solid.'
          },
          {
            heading: 'Cone is 1/3rd of Same-Base Cylinder!',
            text: 'Imagine pouring water from a Cone into a Cylinder of the SAME radius r and height h — it takes EXACTLY 3 cones to fill 1 cylinder!',
            formula: 'Vol(Cone) = (1/3) × pi × r^2 × h',
            voiceHi: 'Ek cylinder ko bharne ke liye same size ke 3 cone lagte hain! Isliye Cone ka volume Cylinder ka one-third hota hai!',
            voiceEn: 'A cone holds exactly 1/3rd the volume of a cylinder with the same base radius and height!'
          },
          {
            heading: 'Sphere vs Hemisphere',
            text: 'Full Sphere Volume = (4/3)*pi*r^3. Cut cleanly in half -> Hemisphere Volume = (2/3)*pi*r^3!',
            formula: 'Sphere = (4/3)*pi*r^3   |   Hemisphere = (2/3)*pi*r^3',
            voiceHi: 'Poori ball (Sphere) ka volume 4/3 pi r cube aur aadhi ball (Hemisphere) ka 2/3 pi r cube hota hai!',
            voiceEn: 'A full sphere has volume (4/3)*pi*r^3; cutting it in half gives hemisphere volume (2/3)*pi*r^3.'
          }
        ]
      },
      {
        id: '12.3',
        sec: 'Section 12.1',
        title: 'All 4 Core 3D Solids Formula Kit',
        animId: 'ch12_solids_kit',
        realLife: 'Keep Cylinder, Cone, Sphere, and Hemisphere side by side — spot the slant height l trick so formulas never mix up!',
        steps: [
          {
            heading: 'Slant Height l of a Cone (Pythagoras!)',
            text: 'A cone has vertical height h, base radius r, and slanted side l! Never confuse h and l: l = sqrt(r^2 + h^2).',
            formula: 'l = sqrt(r^2 + h^2)   (Cone CSA = pi*r*l)',
            voiceHi: 'Cone mein do height hoti hain: seedhi h aur tedhi slant height l! Area mein hamesha tedhi l lagti hai, aur volume mein seedhi h!',
            voiceEn: 'Remember: Cone Curved Surface Area pi*r*l uses slant height l = sqrt(r^2 + h^2), while Volume uses vertical height h!'
          },
          {
            heading: 'Cylinder: Unrolled Label Sheet',
            text: 'Peel a soup can label flat: it opens into a rectangle of width 2*pi*r and height h! So CSA = 2*pi*r*h, TSA = 2*pi*r(r + h).',
            formula: 'Cylinder CSA = 2*pi*r*h  |  Vol = pi*r^2*h',
            voiceHi: 'Cylinder ka curved area ek rectangle sheet ki tarah hota hai: 2 pi r × h, aur volume pi r square h!',
            voiceEn: 'Unrolling a cylinder label forms a rectangle of size 2*pi*r by h, giving CSA = 2*pi*r*h.'
          },
          {
            heading: 'Sphere & Hemisphere Surface Areas',
            text: 'Sphere has only 1 curved shell: 4*pi*r^2. Cut in half: Curved bowl CSA = 2*pi*r^2, plus flat circular lid = 3*pi*r^2 TSA!',
            formula: 'Sphere = 4*pi*r^2  |  Hemisphere CSA = 2*pi*r^2  |  TSA = 3*pi*r^2',
            voiceHi: 'Ball ka area 4 pi r square. Aadhi katori ka ghoomav 2 pi r square, aur upar ka dhakkan milakar 3 pi r square!',
            voiceEn: 'Sphere SA is 4*pi*r^2; Hemisphere curved bowl is 2*pi*r^2, and adding its circular flat lid makes TSA = 3*pi*r^2.'
          },
          {
            heading: 'Factor Out Common pi*r Before Multiplying!',
            text: 'Before putting pi = 22/7, factor out pi*r or pi*r^2 from BOTH solids! That turns 5 multiplications into just 1 clean step!',
            formula: 'e.g. pi*r*l + 2*pi*r*h = pi*r(l + 2h)',
            voiceHi: 'Calculation shortcut: pehle common pi r bahar nikal lo, fir bilkul end mein pi = 22/7 rakho — aadhi mehnat bach jayegi!',
            voiceEn: 'Pro shortcut: factor out pi*r or pi*r^2 first before plugging in 22/7 to avoid messy decimal rounding!'
          }
        ]
      }
    ],
    formulas: [
      'Cylinder: CSA = 2*pi*r*h | TSA = 2*pi*r(r+h) | Vol = pi*r^2*h.',
      'Cone: l = sqrt(r^2+h^2) | CSA = pi*r*l | Vol = (1/3)*pi*r^2*h.',
      'Sphere: SA = 4*pi*r^2 | Vol = (4/3)*pi*r^3.',
      'Hemisphere: CSA = 2*pi*r^2 | TSA = 3*pi*r^2 | Vol = (2/3)*pi*r^3.'
    ],
    examples: [
      { title: 'Two cubes of volume 64 cm^3 joined end-to-end. Find SA of cuboid.', steps: ['Side a = cube_root(64) = 4 cm', 'New cuboid: l = 8, b = 4, h = 4 cm', 'TSA = 2(lb + bh + hl) = 2(32 + 16 + 32) = 160 cm^2'] },
      { title: 'Hemisphere surmounted by same-radius Cone (r=1cm, h=1cm). Volume?', steps: ['Vol = (2/3)*pi*r^3 + (1/3)*pi*r^2*h', '= (2/3)*pi + (1/3)*pi = pi cm^3'] }
    ],
    quiz: [
      { q: 'Curved surface area of a solid Hemisphere of radius r is:', options: ['4*pi*r^2', '3*pi*r^2', '2*pi*r^2', '(2/3)*pi*r^3'], a: '2*pi*r^2', why: 'Only the outer curved bowl counts for CSA = 2*pi*r^2 (TSA is 3*pi*r^2).' },
      { q: 'If cone radius r = 3 cm and height h = 4 cm, its slant height l is:', options: ['5 cm', '7 cm', '12 cm', '25 cm'], a: '5 cm', why: 'l = sqrt(3^2 + 4^2) = sqrt(9 + 16) = 5 cm.' },
      { q: 'When a solid is made of a Cone on top of a Cylinder, Total Volume is:', options: ['Vol(Cyl) - Vol(Cone)', 'Vol(Cyl) + Vol(Cone)', 'CSA(Cyl) + CSA(Cone)', 'Only Vol(Cyl)'], a: 'Vol(Cyl) + Vol(Cone)', why: 'Total occupied 3D space always equals the sum of both component volumes.' }
    ]
  },

  {
    id: 13,
    part: 'Part II',
    title: 'Statistics',
    tagline: 'Mean, Modal Class Histogram, Median Ogive & Empirical Rule',
    color: 'tint-pink',
    summaryEn: 'Turn messy score tables into one smart summary! Compute Grouped Mean, Mode, Median cleanly and connect all three with 3 Median = Mode + 2 Mean.',
    summaryHi: 'Marks aur data ki badi tables se Mean (average), Mode (sabse zyada baar) aur Median (beech ka score) nikalna ab bilkul easy hai!',
    vizType: 'stats-bars',
    concepts: [
      {
        id: '13.1',
        sec: 'Section 13.2',
        title: 'Mean of Grouped Data (3 Smart Methods)',
        animId: 'ch13_mean',
        realLife: 'Finding the average marks of 50 students grouped into intervals 10–20, 20–30, 30–40!',
        steps: [
          {
            heading: 'Step 1: Find Class Marks (xi = Mid-Point)',
            text: 'Because grouped tables give ranges (like 10–20), use the middle value of each interval: xi = (Lower + Upper) / 2!',
            formula: 'Class Mark xi = (Lower Limit + Upper Limit) / 2',
            voiceHi: 'Grouped table mein marks range mein hote hain, jaise 10 se 20. Isliye har range ka beech wala number xi nikalo: (10+20)/2 = 15!',
            voiceEn: 'Represent each class interval by its midpoint xi = (Lower + Upper) / 2.'
          },
          {
            heading: 'Method 1: Direct Method',
            text: 'Multiply each midpoint xi by its frequency fi, add them all, and divide by total students N = sum(fi).',
            formula: 'Mean = sum(fi × xi) / sum(fi)',
            voiceHi: 'Direct method mein fi ko xi se guna karke sabka total lo, aur total students N se divide kar do!',
            voiceEn: 'Direct Method: Mean = sum(fi × xi) / sum(fi). Best when numbers are small!'
          },
          {
            heading: 'Method 2: Assumed Mean (Shrink Large Numbers!)',
            text: 'Guess a middle class mark as Assumed Mean a, find differences di = xi - a, then add back mean of di!',
            formula: 'Mean = a + sum(fi × di) / sum(fi),   di = xi - a',
            voiceHi: 'Agar numbers bade hon toh beech ki kisi value ko a maan lo aur difference di = xi - a nikalo — guna bahut chhota ho jaata hai!',
            voiceEn: 'Assumed Mean Method shifts values by subtracting a, shrinking big calculations before adding a back.'
          },
          {
            heading: 'Method 3: Step-Deviation (Smallest Possible Numbers!)',
            text: 'When class widths h are equal, divide di by h to get tiny numbers ui = (xi - a) / h like -2, -1, 0, 1, 2!',
            formula: 'Mean = a + h × [sum(fi × ui) / sum(fi)]',
            voiceHi: 'Step-Deviation sabse tez hai: ui = (xi - a) / h karne se numbers bas -2, -1, 0, 1, 2 ban jaate hain! End mein h se guna mat bhoolna.',
            voiceEn: 'Step-Deviation divides by equal class width h, turning big midpoints into -2, -1, 0, 1, 2!'
          }
        ]
      },
      {
        id: '13.2',
        sec: 'Section 13.3',
        title: 'Mode of Grouped Data (Peak Bar Rule)',
        animId: 'ch13_mode',
        realLife: 'Which shoe size does a shopkeeper keep the most boxes of? The tallest bar wins — that is Mode!',
        steps: [
          {
            heading: 'Spot the Modal Class (Tallest Bar!)',
            text: 'Look for the class interval with the MAXIMUM frequency — call it the Modal Class! Its frequency is f1.',
            formula: 'Modal Class = Interval with Highest Frequency (f1)',
            voiceHi: 'Mode matlab jo sabse zyada baar aaye! Table mein jis group ki frequency sabse badi ho, wahi Modal Class hai (f1)!',
            voiceEn: 'Find the interval with the largest frequency — that tallest bar is your Modal Class with frequency f1!'
          },
          {
            heading: 'Identify Neighbors f0 and f2',
            text: 'Think 0 -> 1 -> 2 in order! f0 is the frequency BEFORE Modal Class, f1 is AT Modal Class, and f2 is AFTER Modal Class.',
            formula: 'f0 (Before)   ->   f1 (Peak!)   ->   f2 (After)',
            voiceHi: 'Counting yaad rakho 0, 1, 2! f1 beech wala sabse bada, f0 usse upar wala, aur f2 usse neeche wala!',
            voiceEn: 'Remember the sequence f0 -> f1 -> f2: f0 precedes the peak, f1 is the peak, f2 follows the peak.'
          },
          {
            heading: 'Read the Formula Around (f1 - f0)',
            text: 'Mode sits slightly pulled toward whichever neighbor bar is taller: Mode = l + [(f1 - f0) / (2f1 - f0 - f2)] × h.',
            formula: 'Mode = l + [(f1 - f0) / (2*f1 - f0 - f2)] × h',
            voiceHi: 'Formula hai l plus (f1 - f0) neeche (2f1 - f0 - f2), poore ke guna mein class size h!',
            voiceEn: 'Mode = l + [(f1 - f0) / (2f1 - f0 - f2)] × h, where l is lower limit and h is class width.'
          },
          {
            heading: 'Sanity Check After Solving',
            text: 'Your final Mode MUST lie strictly INSIDE the Modal Class limits! (e.g., if Modal Class is 30–40, Mode must be between 30 and 40).',
            formula: 'Always check:  l <= Mode <= l + h',
            voiceHi: 'Check zaroor karna: aapka Mode answer hamesha Modal Class ki range ke andar hi aana chahiye!',
            voiceEn: 'Instant check: your computed Mode must always fall inside the chosen Modal Class interval!'
          }
        ]
      },
      {
        id: '13.3',
        sec: 'Section 13.4',
        title: 'Median & Empirical Relation',
        animId: 'ch13_median',
        realLife: 'Line up all runners from lowest to highest score — the person standing strictly in the middle (50% mark) is the Median!',
        steps: [
          {
            heading: 'Step 1: Make Cumulative Frequency (cf) Column',
            text: 'Add frequencies running downward step-by-step (Less-than cf) so you know how many students fall below each limit! Ensure classes are continuous.',
            formula: 'cf1 = f1,   cf2 = f1 + f2,   ...,   Last cf = n',
            voiceHi: 'Median ke liye pehle cumulative frequency yani cf column banao — upar se neeche frequencies jodte jao, last number total n hoga!',
            voiceEn: 'Build the Cumulative Frequency (cf) column by adding frequencies downward until you reach total N.'
          },
          {
            heading: 'Step 2: Locate n/2 -> Median Class & Previous cf',
            text: 'Compute n/2. Find the first cf JUST GREATER than n/2 -> that row is the Median Class (lower limit l, frequency f). Crucial: take cf of the PREVIOUS row above!',
            formula: 'Pick Median Class where cf > n/2  (Take cf from row ABOVE!)',
            voiceHi: 'Sabse zaroori rule: n/2 se just badi cf wali line Median Class hai, par formula mein cf uske EK STEP UPAR wali row ka lete hain!',
            voiceEn: 'Find the first row with cf > n/2 to get l and f — then take cf from the row strictly ABOVE it!'
          },
          {
            heading: 'Step 3: Apply the Median Formula',
            text: 'Plug l, n/2, previous cf, f, and width h into the formula.',
            formula: 'Median = l + [((n/2) - cf) / f] × h',
            voiceHi: 'Formula hai: Median = l plus bracket mein (n/2 minus upar wala cf) divided by f, guna h!',
            voiceEn: 'Median = l + [((n/2) - cf) / f] × h.'
          },
          {
            heading: 'Step 4: The Empirical Magic Bridge',
            text: 'Know ANY two of Mean, Median, Mode? Find the third in 1 line: 3 Median = Mode + 2 Mean!',
            formula: '3 × Median = Mode + 2 × Mean',
            voiceHi: 'Teenon ka rishta yaad rakho: 3 Median = Mode + 2 Mean! Do pata hon toh teesra ek second mein mil jaata hai!',
            voiceEn: 'Empirical bridge: 3 Median = Mode + 2 Mean lets you find any missing average from the other two!'
          }
        ]
      }
    ],
    formulas: [
      'Direct Mean = sum(fi*xi) / sum(fi) | Step-Deviation = a + h*[sum(fi*ui)/sum(fi)].',
      'Mode = l + [(f1 - f0) / (2*f1 - f0 - f2)] × h.',
      'Median = l + [((n/2) - cf) / f] × h  (cf is cumulative frequency ABOVE median class).',
      'Empirical Relationship: 3 Median = Mode + 2 Mean.'
    ],
    examples: [
      { title: 'Given Mean = 20 and Mode = 26, find Median.', steps: ['3 Median = Mode + 2 Mean', '3 Median = 26 + 2(20) = 66', 'Median = 66 / 3 = 22'] },
      { title: 'Class mark of interval 25 - 45', steps: ['xi = (Lower + Upper) / 2', '= (25 + 45) / 2 = 70 / 2 = 35'] }
    ],
    quiz: [
      { q: 'Which central tendency uses the Cumulative Frequency (cf) table?', options: ['Mean', 'Median', 'Mode', 'Range'], a: 'Median', why: 'Median locates the n/2 middle student using cumulative frequency!' },
      { q: 'If Median = 12 and Mean = 10, what is the Mode?', options: ['14', '16', '8', '11'], a: '16', why: 'Mode = 3(12) - 2(10) = 36 - 20 = 16.' },
      { q: 'Class mark of interval 15 - 25 is:', options: ['10', '20', '40', '15'], a: '20', why: '(15 + 25) / 2 = 40 / 2 = 20.' }
    ]
  },

  {
    id: 14,
    part: 'Part II',
    title: 'Probability',
    tagline: 'Coins, Dice, 52 Playing Cards & Complement Rule (0 to 1)',
    color: 'tint-mint',
    summaryEn: 'Measure luck mathematically between 0 and 1! Master coins, dice, coloured ball bags, 52-card decks, and P(E) + P(not E) = 1.',
    summaryHi: 'Chance ko maths mein kaise naapte hain? Sikka, Ludo dice aur 52 cards ke saare sawal 0 se 1 ke scale par seekho!',
    vizType: 'prob-sim',
    concepts: [
      {
        id: '14.1',
        sec: 'Section 14.2',
        title: 'Theoretical Probability & 0-to-1 Scale',
        animId: 'ch14_formula',
        realLife: 'Tossing a fair coin or spinning a Ludo board — every outcome is equally likely before you spin!',
        steps: [
          {
            heading: 'Equally Likely Outcomes',
            text: 'When a fair die rolls, 1, 2, 3, 4, 5, and 6 have the exact same chance! We say all outcomes are equally likely.',
            formula: 'Fair Coin -> {H, T}   |   Fair Die -> {1, 2, 3, 4, 5, 6}',
            voiceHi: 'Jab sikka ya dice bina kisi cheating ke fair ho, toh har outcome ke aane ka chance bilkul barabar hota hai!',
            voiceEn: 'A fair coin or die gives every outcome an equally likely chance of happening.'
          },
          {
            heading: 'The Master Probability Formula',
            text: 'Probability P(E) = (Number of outcomes Favourable to E) / (Total number of possible outcomes).',
            formula: 'P(E) = Favourable Outcomes / Total Outcomes',
            voiceHi: 'Ek hi formula poora chapter chalata hai: P(E) = Jitne hum chahte hain, divided by Total kitne ho sakte hain!',
            voiceEn: 'One core ratio solves everything: P(E) equals favourable outcomes divided by total possible outcomes.'
          },
          {
            heading: 'Impossible (0) vs Sure (1) Events',
            text: 'Rolling 7 on a standard die is IMPOSSIBLE -> P = 0! Rolling a number less than 7 is SURE -> P = 1!',
            formula: 'Impossible Event: P = 0   |   Sure Event: P = 1',
            voiceHi: 'Ludo dice par 7 aana namumkin hai toh probability 0! Aur 7 se chhota aana pakka hai toh probability 1!',
            voiceEn: 'Impossible events have probability 0; certain (sure) events have probability 1.'
          },
          {
            heading: 'The Ironclad 0 to 1 Boundary',
            text: 'Probability can NEVER be negative and can NEVER exceed 1 (100%)! So 1.5 or -0.2 can NEVER be a probability.',
            formula: '0 <= P(E) <= 1   ALWAYS!',
            voiceHi: 'Hamesha yaad rakhna: probability kabhi negative nahi hoti aur kabhi 1 se badi nahi hoti!',
            voiceEn: 'Probability ALWAYS stays between 0 and 1 inclusive — negative numbers or numbers above 1 are impossible!'
          }
        ]
      },
      {
        id: '14.2',
        sec: 'Section 14.2',
        title: 'Complementary Events: P(E) + P(not E) = 1',
        animId: 'ch14_complement',
        realLife: 'If rain has a 0.35 chance today, NO rain has 1 - 0.35 = 0.65 chance — because either it rains or it doesn’t!',
        steps: [
          {
            heading: 'Either E Happens, OR Not-E Happens',
            text: 'Suppose a bag holds 3 Red balls and 5 Blue balls. Every draw is either Red OR Not-Red — no third option exists!',
            formula: 'P(E) + P(not E) = 1',
            voiceHi: 'Kisi event ke hone aur na hone ki probability ko jodne par hamesha 1 aata hai: P(E) + P(not E) = 1!',
            voiceEn: 'An event either occurs or does not occur, so their probabilities always add to 1: P(E) + P(not E) = 1.'
          },
          {
            heading: 'Flip Instantly: P(not E) = 1 - P(E)',
            text: 'If P(Winning) = 0.05, then P(Not Winning) = 1 - 0.05 = 0.95! Notice "Not-E" is written with a bar over E.',
            formula: 'P(not E) = 1 - P(E)',
            voiceHi: 'Jaise agar jeetne ka chance 0.05 hai, toh na jeetne ka chance 1 minus 0.05 = 0.95 hoga!',
            voiceEn: 'If P(E) = 0.05, simply subtract from 1 to find P(not E) = 0.95.'
          },
          {
            heading: 'Why Sum of All Elementary Probabilities = 1',
            text: 'Add probabilities of every single simple outcome (like P(Red) + P(Blue) + P(Green)): the total ALWAYS equals 1!',
            formula: 'P(E1) + P(E2) + ... + P(En) = 1',
            voiceHi: 'Thaili mein jitne bhi rang ki balls hon, sabki probabilities jodne par aakhir mein 1 hi banta hai!',
            voiceEn: 'Summing the probabilities of all elementary outcomes of an experiment always gives 1.'
          },
          {
            heading: 'Smart "At Least One" Trick',
            text: 'Need probability of "at least one defective pen" or "at least one Head"? Instead of counting 7 cases, just compute 1 - P(NONE)!',
            formula: 'P(At least one) = 1 - P(None)',
            voiceHi: 'Mast exam trick: jab pooche "at least one", toh 1 mein se "none" wala chance ghata do — seconds mein answer!',
            voiceEn: 'Fastest shortcut: P(at least one) is always 1 minus P(none)!'
          }
        ]
      },
      {
        id: '14.3',
        sec: 'Section 14.2',
        title: 'Coins, Two Dice & 52 Playing Cards Mastery',
        animId: 'ch14_cards_dice',
        realLife: 'Master the 3 classic board-exam worlds: 2 coins (4), 2 dice (36), and a standard deck of 52 cards!',
        steps: [
          {
            heading: 'Two Coins & Two Dice Sample Spaces',
            text: 'Toss 2 coins -> 4 outcomes: {HH, HT, TH, TT}. Roll 2 dice -> 6 × 6 = 36 pairs from (1,1) to (6,6)! Same-number doubles = 6 pairs -> 6/36 = 1/6.',
            formula: '2 Coins = 4 outcomes  |  2 Dice = 36 pairs',
            voiceHi: 'Do sikke uchhaalo toh 4 outcomes {HH, HT, TH, TT}, aur do dice phenko toh 6 guna 6 = 36 pairs bante hain!',
            voiceEn: 'Two coins give 4 outcomes {HH, HT, TH, TT}; two dice give 36 pairs (6 doubles => 6/36 = 1/6).'
          },
          {
            heading: 'Inside a 52-Card Deck: 4 Suits of 13',
            text: 'Total 52 cards = 26 RED (13 Hearts + 13 Diamonds) + 26 BLACK (13 Spades + 13 Clubs). Each suit has 13 cards!',
            formula: '52 = 26 Red (Hearts, Diamonds) + 26 Black (Spades, Clubs)',
            voiceHi: '52 patton mein 26 laal (Heart, Diamond) aur 26 kaale (Spade, Club) hote hain — har suit mein 13 patte!',
            voiceEn: 'A 52-card deck splits cleanly into 26 Red (Hearts & Diamonds) and 26 Black (Spades & Clubs) — 13 per suit!'
          },
          {
            heading: 'Face Cards = 12 (King, Queen, Jack ONLY!)',
            text: 'Watch the classic trap: Ace (A) is NOT a face card! Only K, Q, J have faces — 3 per suit × 4 suits = 12 Face Cards total (6 red, 6 black)!',
            formula: '12 Face Cards (4K + 4Q + 4J)   |   4 Aces (NOT face cards!)',
            voiceHi: 'Sabse bada trap: Ikka yani Ace face card NAHI hota! Sirf King, Queen, Jack milkar total 12 face cards hote hain!',
            voiceEn: 'Classic exam trap: Aces are NOT face cards! Only King, Queen, and Jack are face cards -> 12 total!'
          },
          {
            heading: 'Quick Card Probability Checks',
            text: 'Red King (Heart K, Diamond K): 2/52 = 1/26! Queen of Hearts: 1/52! Spade: 13/52 = 1/4! Non-Ace: 48/52 = 12/13!',
            formula: 'Red King: 2/52 = 1/26  |  Any Ace: 4/52 = 1/13',
            voiceHi: 'Ab check karo: Laal Badshah 2/52 = 1/26, Queen of Hearts 1/52, aur koi bhi Spade 13/52 = 1/4!',
            voiceEn: 'Try them: Red King = 2/52 = 1/26, Queen of Hearts = 1/52, any Spade = 13/52 = 1/4!'
          }
        ]
      }
    ],
    formulas: [
      'P(E) = (Favourable outcomes) / (Total equally likely outcomes).',
      '0 <= P(E) <= 1  (Impossible = 0, Sure = 1).',
      'Complement Rule: P(E) + P(not E) = 1  =>  P(not E) = 1 - P(E).',
      '52 Cards = 26 Red + 26 Black | 12 Face Cards (K, Q, J) | 4 Aces.'
    ],
    examples: [
      { title: 'Bag has 3 Red & 5 Black balls. P(Red) and P(Not Red)?', steps: ['Total = 3 + 5 = 8 balls', 'P(Red) = 3 / 8', 'P(Not Red) = 1 - 3/8 = 5 / 8'] },
      { title: 'One card drawn from 52 cards. P(Red Face Card)?', steps: ['Red Face Cards = Hearts (K,Q,J) + Diamonds (K,Q,J) = 6', 'P = 6 / 52 = 3 / 26'] }
    ],
    quiz: [
      { q: 'Which number CANNOT possibly be the probability of any event?', options: ['2 / 3', '-1.5', '15%', '0.7'], a: '-1.5', why: 'Probability must lie between 0 and 1 inclusive — never negative!' },
      { q: 'If P(E) = 0.05, what is the probability of "not E"?', options: ['0.05', '0.95', '0.5', '1.05'], a: '0.95', why: 'P(not E) = 1 - 0.05 = 0.95.' },
      { q: 'How many Face Cards are there in a standard pack of 52 cards?', options: ['4', '12', '16', '26'], a: '12', why: 'Only K, Q, J in each of the 4 suits -> 3 × 4 = 12 (Aces have no faces).' }
    ]
  }
];
