/**
 * Class 10 Mathematics (Part I & Part II) — Complete Chapter Concept Lessons,
 * Formulas, Textbook Examples, Interactive Playground Hooks, and Quizzes.
 * 100% English everywhere on screen + genuine Urdu voice scripts (voiceUr + voiceUrRoman)
 * used ONLY when the user explicitly requests Urdu voice translation.
 */
window.CHAPTERS_DATA = [
  {
    id: 1,
    part: 'Part I',
    title: 'Real Numbers',
    tagline: 'Prime Factor Trees, HCF, LCM & Irrational Proofs',
    color: 'tint-blue',
    summaryEn: 'Every composite number has one unique prime-factor fingerprint! Master prime trees, HCF/LCM shortcuts, and why sqrt(2) is irrational.',
    summaryUr: {
      ur: 'ہر مرکب عدد کے مفرد اجزائے ضربی منفرد ہوتے ہیں۔ آئیں پرائم ٹری، عادِ اعظم، ذواضعافِ اقل اور غیر ناطق اعداد کو مرحلہ وار سمجھیں۔',
      roman: 'Har murakkab adad ke prime factors munfarid hote hain. Aaiye prime tree, HCF, LCM aur irrational numbers ko step by step samjhein.'
    },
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
            voiceEn: 'Prime numbers like 2, 3, 5, 7 are the indivisible LEGO blocks of maths. Multiplying them builds every composite number.',
            voiceUr: 'مفرد اعداد جیسے 2، 3، 5 اور 7 ریاضی کے بنیادی اینٹوں کی طرح ہیں۔ انہیں ضرب دے کر ہر مرکب عدد بنتا ہے۔',
            voiceUrRoman: 'Prime numbers jaise 2, 3, 5 aur 7 maths ke bunyadi blocks hain. Inhein zarb de kar har composite number banta hai.'
          },
          {
            heading: 'Split Using a Factor Tree',
            text: 'Take 140. Split by the smallest prime 2: 140 = 2 × 70. Split 70 = 2 × 35. Then split 35 = 5 × 7. Stop when every leaf is prime!',
            formula: '140 -> 2 × 70 -> 2 × 2 × 35 -> 2 × 2 × 5 × 7',
            voiceEn: 'Split 140 by the smallest prime 2: 140 gives 2 times 70, then 2 times 35, then 5 times 7. Stop when every leaf is prime.',
            voiceUr: '140 کو سب سے چھوٹے مفرد عدد 2 سے تقسیم کریں: 140 بنا 2 ضرب 70، پھر 2 ضرب 35، اور آخر میں 5 ضرب 7۔',
            voiceUrRoman: '140 ko sab se chhote prime 2 se taqseem karein: 140 bana 2 zarb 70, phir 2 zarb 35, aur aakhir mein 5 zarb 7.'
          },
          {
            heading: 'Write in Exponential Power Form',
            text: 'Group identical primes using exponents. Here 2 appears twice, 5 once, and 7 once.',
            formula: '140 = 2^2 × 5^1 × 7^1',
            voiceEn: 'Group matching primes with powers. Two appears twice, so we write 2 squared times 5 times 7.',
            voiceUr: 'ایک جیسے مفرد اعداد کو قوت نما کی شکل میں لکھیں۔ 2 دو بار آیا ہے اس لیے 2 کا مربع ضرب 5 ضرب 7۔',
            voiceUrRoman: 'Ek jaise prime numbers ko powers ki shakal mein likhein. Do do baar aaya hai isliye 2 square zarb 5 zarb 7.'
          },
          {
            heading: 'Uniqueness Guarantee',
            text: 'The Fundamental Theorem states this prime factorisation is unique (except order)! Notice: for 6^n to end with 0, it needs both 2 and 5 as prime factors — since 6 = 2 × 3 lacks 5, 6^n NEVER ends in zero.',
            formula: 'Unique apart from order | Ending in 0 needs (2 × 5)',
            voiceEn: 'This prime recipe is unique up to order! Also, ending in digit 0 always requires both 2 and 5 as prime factors.',
            voiceUr: 'حساب کا بنیادی اصول بتاتا ہے کہ یہ تجزی منفرد ہوتی ہے۔ نیز صفر پر ختم ہونے کے لیے 2 اور 5 دونوں کا شامل ہونا ضروری ہے۔',
            voiceUrRoman: 'Yeh prime factorisation bilkul unique hoti hai! Aur aakhir mein zero aane ke liye 2 aur 5 dono zaroori hote hain.'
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
            voiceEn: 'First write both numbers as prime powers: 6 equals 2 to the 1 times 3 to the 1, and 20 equals 2 squared times 5.',
            voiceUr: 'سب سے پہلے دونوں اعداد کے مفرد اجزائے ضربی قوتوں کے ساتھ لکھیں: 6 برابر 2 ضرب 3 اور 20 برابر 2 مربع ضرب 5۔',
            voiceUrRoman: 'Pehle dono adad ke prime factors powers ke saath likh lein: 6 barabar 2 zarb 3 aur 20 barabar 2 square zarb 5.'
          },
          {
            heading: 'HCF = Smallest Power of Common Primes',
            text: 'Only prime 2 is common to BOTH 6 and 20. Take the SMALLEST power of 2, which is 2^1 = 2.',
            formula: 'HCF(6, 20) = 2^1 = 2',
            voiceEn: 'For HCF, pick only COMMON primes and take their SMALLEST power. Only 2 is common, so HCF is 2.',
            voiceUr: 'عادِ اعظم کے لیے صرف مشترک مفرد عدد کی سب سے چھوٹی قوت لیتے ہیں۔ دونوں میں صرف 2 مشترک ہے اس لیے عادِ اعظم 2 ہے۔',
            voiceUrRoman: 'HCF ke liye sirf mushtarak prime ki sab se chhoti power lete hain. Dono mein 2 common hai isliye HCF 2 hai.'
          },
          {
            heading: 'LCM = Greatest Power of Every Prime',
            text: 'Include EVERY prime appearing in either number (2, 3, and 5) and take the HIGHEST power of each: 2^2 × 3^1 × 5^1 = 60.',
            formula: 'LCM(6, 20) = 2^2 × 3 × 5 = 60',
            voiceEn: 'For LCM, include EVERY prime involved and pick its HIGHEST power: 2 squared times 3 times 5 equals 60.',
            voiceUr: 'ذواضعافِ اقل کے لیے تمام مفرد اعداد کی سب سے بڑی قوتیں لیں: 2 کا مربع ضرب 3 ضرب 5 برابر 60۔',
            voiceUrRoman: 'LCM ke liye har prime ki sab se badi power lete hain: 2 square zarb 3 zarb 5 barabar 60.'
          },
          {
            heading: 'The Golden Two-Number Product Rule',
            text: 'For ANY two positive integers a and b, HCF(a, b) × LCM(a, b) = a × b. Check: 2 × 60 = 120, and 6 × 20 = 120! (Careful: this identity holds for 2 numbers, not 3 numbers.)',
            formula: 'HCF(a, b) × LCM(a, b) = a × b',
            voiceEn: 'Golden check for any two integers: HCF times LCM always equals a times b! Here 2 times 60 matches 6 times 20.',
            voiceUr: 'دو اعداد کے لیے سنہرا اصول: عادِ اعظم ضرب ذواضعافِ اقل ہمیشہ دونوں اعداد کے حاصلِ ضرب کے برابر ہوتا ہے۔',
            voiceUrRoman: 'Do adad ke liye sunehra qanoon: HCF zarb LCM hamesha a zarb b ke barabar hota hai! 2 zarb 60 aur 6 zarb 20 dono 120 hain.'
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
            voiceEn: 'Key theorem: if a prime p divides a squared, then p must divide a itself.',
            voiceUr: 'اہم اصول: اگر کوئی مفرد عدد p عدد a کے مربع کو تقسیم کرے تو وہ خود a کو بھی ضرور تقسیم کرے گا۔',
            voiceUrRoman: 'Aham usool: agar koi prime p, a square ko taqseem kare toh woh p khud a ko bhi taqseem karega.'
          },
          {
            heading: 'Proof by Contradiction: Assume Rational',
            text: 'Assume the opposite: suppose sqrt(2) = a / b where a and b are coprime integers (HCF(a, b) = 1, b != 0).',
            formula: 'Assume sqrt(2) = a / b,  HCF(a, b) = 1',
            voiceEn: 'Start by assuming the opposite: suppose sqrt(2) = a / b in lowest terms where a and b share no common factor.',
            voiceUr: 'تضاد کے ذریعے ثبوت کے لیے پہلے الٹ فرض کریں کہ جزر 2 ایک ناطق عدد a بٹا b ہے جہاں دونوں میں کوئی مشترک جزو نہیں۔',
            voiceUrRoman: 'Saboot ke liye pehle ulat farz karein ke square root 2 ek rational adad a/b hai jahan a aur b coprime hain.'
          },
          {
            heading: 'Square Both Sides & Trap Factor 2',
            text: 'Squaring gives 2b^2 = a^2, so 2 divides a^2 => 2 divides a! Write a = 2c. Put it back: 2b^2 = 4c^2 => b^2 = 2c^2, so 2 divides b too!',
            formula: '2 | a  AND  2 | b   =>   HCF >= 2',
            voiceEn: 'Squaring reveals 2 divides a. Substituting a = 2c then reveals 2 divides b as well!',
            voiceUr: 'دونوں طرف مربع لینے سے پتہ چلتا ہے کہ 2، a کو تقسیم کرتا ہے، اور a = 2c رکھنے سے 2، b کو بھی تقسیم کرتا ہے۔',
            voiceUrRoman: 'Dono taraf square lene se 2, a ko taqseem karta hai, aur a = 2c rakhne se 2, b ko bhi taqseem karta hai.'
          },
          {
            heading: 'Contradiction! So sqrt(2) is Irrational',
            text: 'Wait! Both a and b have factor 2, which contradicts our assumption that a and b were coprime! Also: Rational + Irrational (like 5 - sqrt(3)) is always Irrational.',
            formula: 'Contradiction -> sqrt(2) is Irrational',
            voiceEn: 'Contradiction! Both a and b share factor 2, proving our rational assumption impossible. Therefore sqrt(2) is irrational!',
            voiceUr: 'یہ ہمارے مفروضے سے متضاد ہے کیونکہ دونوں میں 2 مشترک آ گیا۔ پس ثابت ہوا کہ جزر 2 ایک غیر ناطق عدد ہے۔',
            voiceUrRoman: 'Tazad! Dono a aur b mein 2 common nikal aaya, isliye square root 2 yaqeenan ek irrational number hai!'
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
    summaryUr: {
      ur: 'گراف دیکھ کر بتائیں کہ کتنے صفر ہیں۔ جہاں گراف X محور کو کاٹے وہی صفر ہیں، اور الفا و بیٹا کا عددی سروں سے تعلق سیکھیں۔',
      roman: 'Graph dekh kar batayein kitne zeroes hain! Jahan graph X-axis ko kaate wahi zeroes hain, aur alpha wa beta ka a, b, c se rishta seekhein.'
    },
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
            voiceEn: 'A zero of p(x) is an x-value where height y = p(x) becomes zero, meaning the graph touches or crosses the X-axis.',
            voiceUr: 'کثیر رقمی کا صفر x کی وہ قدر ہے جس پر p(x) صفر ہو جائے، یعنی گراف X محور سے ملے۔',
            voiceUrRoman: 'Kaseer raqmi ka zero x ki woh qadar hai jis par p(x) zero ho jaye, yaani graph X-axis ko chhooye.'
          },
          {
            heading: 'Linear vs Quadratic Shape',
            text: 'Degree 1 (ax + b) is a straight line hitting the X-axis at most 1 time. Degree 2 (ax^2 + bx + c) forms a U-shaped Parabola hitting the X-axis up to 2 times!',
            formula: 'Degree n => At most n zeroes',
            voiceEn: 'Degree 1 draws a straight line with at most 1 zero. Degree 2 draws a U-shaped parabola with at most 2 zeroes.',
            voiceUr: 'درجہ 1 کی مساوات سیدھی لکیر بناتی ہے جس کا زیادہ سے زیادہ 1 صفر ہوتا ہے، جبکہ درجہ 2 پیرابولا بناتی ہے جس کے 2 صفر ہو سکتے ہیں۔',
            voiceUrRoman: 'Degree 1 seedhi line banati hai jiska zyada se zyada 1 zero hota hai, aur degree 2 U-shape parabola banati hai.'
          },
          {
            heading: 'Three Cases for a Parabola',
            text: 'Case 1: Cuts X-axis at 2 distinct points (2 zeroes). Case 2: Touches X-axis at exactly 1 vertex point (1 zero). Case 3: Floats completely above or below X-axis (0 zeroes!).',
            formula: '2 cuts -> 2 zeroes | 1 touch -> 1 zero | No touch -> 0 zeroes',
            voiceEn: 'Count the X-axis meetings: 2 cuts give 2 zeroes, 1 tangent touch gives 1 zero, and floating free means 0 real zeroes.',
            voiceUr: 'تین صورتیں ہیں: اگر پیرابولا X محور کو دو بار کاٹے تو 2 صفر، صرف ایک بار چھوئے تو 1 صفر، اور اوپر رہے تو کوئی حقیقی صفر نہیں۔',
            voiceUrRoman: 'Teen surtein hain: parabola X-axis ko do baar kaate toh 2 zeroes, ek baar chhooye toh 1 zero, aur hawa mein rahe toh 0 zeroes.'
          },
          {
            heading: 'Direction Clue: Coefficient a',
            text: 'If a > 0, the parabola smiles upward like a cup! If a < 0, it frowns downward like an umbrella.',
            formula: 'a > 0: Opens Up (Cup)   |   a < 0: Opens Down (Umbrella)',
            voiceEn: 'Quick clue: if leading coefficient a is positive, the parabola opens upward; if a is negative, it opens downward.',
            voiceUr: 'آسان اشارہ: اگر a مثبت ہو تو پیرابولا اوپر کی طرف کھلتا ہے، اور اگر منفی ہو تو نیچے کی طرف کھلتا ہے۔',
            voiceUrRoman: 'Aasaan ishara: agar a positive ho toh parabola oopar khulta hai, aur negative ho toh neeche khulta hai.'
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
            voiceEn: 'Suppose ax^2 + bx + c has zeroes alpha and beta. Comparing expanded factors reveals a neat shortcut!',
            voiceUr: 'فرض کریں دو درجی کثیر رقمی کے دو صفر الفا اور بیٹا ہیں۔ ان کے مجموعے اور حاصلِ ضرب کا آسان فارمولا ہے۔',
            voiceUrRoman: 'Farz karein quadratic polynomial ke do zeroes alpha aur beta hain. Inke majmua aur zarb ka aasaan formula hai.'
          },
          {
            heading: 'Sum of Zeroes = -b / a',
            text: 'Add both zeroes together: alpha + beta is ALWAYS equal to -(coefficient of x) / (coefficient of x^2).',
            formula: 'alpha + beta = -b / a',
            voiceEn: 'First golden formula: the sum of zeroes, alpha plus beta, always equals minus b divided by a.',
            voiceUr: 'پہلا فارمولا: دونوں صفروں کا مجموعہ الفا جمع بیٹا ہمیشہ منفی b تقسیم a کے برابر ہوتا ہے۔',
            voiceUrRoman: 'Pehla formula: alpha plus beta hamesha manfi b taqseem a ke barabar hota hai.'
          },
          {
            heading: 'Product of Zeroes = c / a',
            text: 'Multiply both zeroes together: alpha × beta is ALWAYS equal to (constant term) / (coefficient of x^2).',
            formula: 'alpha × beta = c / a',
            voiceEn: 'Second golden formula: the product of zeroes, alpha times beta, always equals constant c divided by a.',
            voiceUr: 'دوسرا فارمولا: دونوں صفروں کا حاصلِ ضرب الفا ضرب بیٹا ہمیشہ c تقسیم a کے برابر ہوتا ہے۔',
            voiceUrRoman: 'Doosra formula: alpha zarb beta hamesha c taqseem a ke barabar hota hai.'
          },
          {
            heading: 'Verify with x^2 - 2x - 8',
            text: 'Factorising gives (x - 4)(x + 2), so zeroes are 4 and -2. Sum = 4 + (-2) = 2 = -(-2)/1! Product = 4 × (-2) = -8 = -8/1! Matches perfectly!',
            formula: '4 + (-2) = 2 = -b/a   |   4 × (-2) = -8 = c/a',
            voiceEn: 'Test x^2 - 2x - 8: zeroes are 4 and -2. Their sum is 2 (-b/a) and product is -8 (c/a) — an exact match!',
            voiceUr: 'مثال x مربع منفی 2x منفی 8 کے صفر 4 اور منفی 2 ہیں۔ ان کا مجموعہ 2 اور حاصلِ ضرب منفی 8 بالکل درست آتا ہے۔',
            voiceUrRoman: 'Misaal x^2 - 2x - 8 ke zeroes 4 aur -2 hain. Inka majmua 2 (-b/a) aur zarb -8 (c/a) bilkul durust match karta hai.'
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
            voiceEn: 'Sometimes you are given the sum S and product P of zeroes and asked to build the original polynomial.',
            voiceUr: 'بعض اوقات سوال میں صفروں کا مجموعہ S اور حاصلِ ضرب P دیا ہوتا ہے اور کثیر رقمی بنانا ہوتا ہے۔',
            voiceUrRoman: 'Baaz auqat sawal mein zeroes ka majmua S aur zarb P diya hota hai aur polynomial banana hota hai.'
          },
          {
            heading: 'Plug into the Master Builder Formula',
            text: 'Just drop S and P right into: p(x) = k [x^2 - (Sum)x + Product], where k is any non-zero constant.',
            formula: 'p(x) = k [x^2 - Sx + P]',
            voiceEn: 'Use the builder recipe: p(x) = k [x^2 - Sx + P], where k is any non-zero constant.',
            voiceUr: 'اس کے لیے فارمولا استعمال کریں: k ضرب x مربع منفی Sx جمع P۔',
            voiceUrRoman: 'Iska formula istemal karein: k times [x square manfi Sx jama P].'
          },
          {
            heading: 'Clear Fractions Using k',
            text: 'Example: If Sum = 1/4 and Product = -1, write k [x^2 - (1/4)x - 1]. Pick k = 4 to wipe out the denominator 4 cleanly!',
            formula: 'p(x) = 4 [x^2 - (1/4)x - 1] = 4x^2 - x - 4',
            voiceEn: 'If S = 1/4 and P = -1, choose k = 4 to cancel the fraction cleanly: 4x^2 - x - 4.',
            voiceUr: 'اگر S برابر 1/4 اور P برابر منفی 1 ہو تو k برابر 4 رکھنے سے کسر ختم ہو کر 4x مربع منفی x منفی 4 بنتا ہے۔',
            voiceUrRoman: 'Agar S = 1/4 aur P = -1 ho toh k = 4 rakhne se fraction khatam ho kar 4x^2 - x - 4 banta hai.'
          },
          {
            heading: 'Note on Cubic Polynomials',
            text: 'For degree 3 (ax^3 + bx^2 + cx + d): Sum = -b/a, Pairwise Sum = c/a, Product = -d/a.',
            formula: 'alpha + beta + gamma = -b/a  |  alpha*beta*gamma = -d/a',
            voiceEn: 'Good to know: cubic polynomials have up to 3 zeroes with alternating minus-plus-minus coefficient signs.',
            voiceUr: 'اضافی نکتہ: سہ درجی کثیر رقمی کے تین صفر ہوتے ہیں جن کا مجموعہ منفی b بٹا a اور حاصلِ ضرب منفی d بٹا a ہوتا ہے۔',
            voiceUrRoman: 'Izafi nukta: cubic polynomial ke teen zeroes hote hain jinka majmua -b/a aur zarb -d/a hota hai.'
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
    summaryUr: {
      ur: 'دو یک درجی مساواتیں دو سیدھی لکیریں بناتی ہیں۔ تناسب دیکھ کر جانیں کہ وہ کہاں ملیں گی، اور متبادل یا اخراج کے طریقے سے حل کریں۔',
      roman: 'Do linear equations do seedhi lines banati hain! Ratios dekh kar jaanein woh kahan milengi, aur Substitution ya Elimination se hal karein.'
    },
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
            voiceEn: 'If a1/a2 does not equal b1/b2, the lines have different slopes and cross at exactly one unique point!',
            voiceUr: 'اگر a1 بٹا a2 اور b1 بٹا b2 برابر نہ ہوں تو دونوں خطوط ایک منفرد نقطے پر قطع کرتے ہیں اور ایک حل ملتا ہے۔',
            voiceUrRoman: 'Agar a1/a2 aur b1/b2 barabar na hon toh dono lines ek nuqte par milti hain aur ek munfarid hal milta hai.'
          },
          {
            heading: 'Case 2: Parallel Lines (No Solution)',
            text: 'When a1/a2 = b1/b2 != c1/c2, both lines have identical slope but different intercepts. Like railway tracks, they NEVER meet! Inconsistent.',
            formula: 'a1/a2 = b1/b2 != c1/c2   =>   Parallel (0 Solutions)',
            voiceEn: 'If a1/a2 = b1/b2 != c1/c2, the lines run parallel forever with zero solutions (inconsistent).',
            voiceUr: 'اگر پہلے دو تناسب برابر ہوں مگر تیسرا مختلف ہو تو خطوط متوازی ہوتے ہیں اور کبھی نہیں ملتے، یعنی کوئی حل نہیں۔',
            voiceUrRoman: 'Agar pehle do ratios barabar hon lekin c1/c2 alag ho toh lines parallel hoti hain — koi hal nahi.'
          },
          {
            heading: 'Case 3: Coincident Lines (Infinite Solutions)',
            text: 'When a1/a2 = b1/b2 = c1/c2, equation 2 is simply a scaled copy of equation 1 — both lines overlap completely everywhere!',
            formula: 'a1/a2 = b1/b2 = c1/c2   =>   Coincident (Infinite)',
            voiceEn: 'When all three ratios match, both equations represent the exact same line overlapping everywhere — infinitely many solutions!',
            voiceUr: 'اگر تینوں تناسب برابر ہوں تو دونوں خطوط ایک دوسرے پر منطبق ہوتے ہیں اور لا تعداد حل موجود ہوتے ہیں۔',
            voiceUrRoman: 'Agar teeno ratios barabar hon toh dono lines ek doosre par chadhti hain — beshumar hal maujood hote hain!'
          },
          {
            heading: 'Consistent vs Inconsistent Summary',
            text: 'At least 1 solution (Intersecting or Coincident) = Consistent. Zero solutions (Parallel) = Inconsistent.',
            formula: '1 or Infinite -> Consistent   |   0 -> Inconsistent',
            voiceEn: 'Quick rule: at least one intersection means consistent; parallel with no solution means inconsistent.',
            voiceUr: 'خلاصہ: اگر کم از کم ایک حل ہو تو نظام ہم آہنگ کہلاتا ہے، اور اگر کوئی حل نہ ہو تو غیر ہم آہنگ۔',
            voiceUrRoman: 'Khulasa: kam az kam ek hal mile toh Consistent, aur agar lines parallel hon toh Inconsistent.'
          }
        ]
      },
      {
        id: '3.2',
        sec: 'Section 3.3',
        title: 'Substitution Method (Plug & Solve)',
        animId: 'ch3_substitution',
        realLife: 'Just like trading two 5-cent coins for one 10-cent coin — replace one variable using its equivalent expression!',
        steps: [
          {
            heading: 'Step 1: Pick the Simplest Equation',
            text: 'Solve system: x + y = 14 and x - y = 4. Express one variable easily from equation (2): x = 4 + y.',
            formula: 'From x - y = 4   =>   x = 4 + y',
            voiceEn: 'Start with the easiest equation: from x - y = 4, express x alone as x = 4 + y.',
            voiceUr: 'متبادل طریقے میں آسان مساوات سے ایک متغیر کی قیمت نکالیں، جیسے x منفی y برابر 4 سے x برابر 4 جمع y ملتا ہے۔',
            voiceUrRoman: 'Substitution method mein aasaan equation se x nikaalein: x - y = 4 se x = 4 + y milta hai.'
          },
          {
            heading: 'Step 2: Substitute into the OTHER Equation',
            text: 'Replace x with (4 + y) inside x + y = 14. Notice x vanishes, leaving ONLY y!',
            formula: '(4 + y) + y = 14   =>   4 + 2y = 14',
            voiceEn: 'Substitute (4 + y) in place of x inside the first equation. Now only variable y remains!',
            voiceUr: 'اب پہلی مساوات میں x کی جگہ 4 جمع y درج کریں۔ اس طرح صرف متغیر y باقی رہ جائے گا۔',
            voiceUrRoman: 'Ab pehli equation mein x ki jagah (4 + y) rakh dein. Sirf y baqi bachega!'
          },
          {
            heading: 'Step 3: Solve for y',
            text: 'Subtract 4 from both sides: 2y = 10, so y = 5!',
            formula: '2y = 10   =>   y = 5',
            voiceEn: 'Solve the simple linear equation: 2y = 10 gives y = 5.',
            voiceUr: 'اب سیدھا حل کریں: 2y برابر 10 سے y کی قیمت 5 ملتی ہے۔',
            voiceUrRoman: 'Seedha hal karein: 2y = 10 se y = 5 milta hai.'
          },
          {
            heading: 'Step 4: Back-Substitute for x & Check',
            text: 'Put y = 5 back into x = 4 + y: x = 4 + 5 = 9! Check: 9 + 5 = 14 and 9 - 5 = 4!',
            formula: 'x = 9,  y = 5   (Verified!)',
            voiceEn: 'Plug y = 5 back into x = 4 + y to get x = 9. Both original equations check out!',
            voiceUr: 'اب y برابر 5 کو واپس رکھنے سے x برابر 9 ملتا ہے۔ دونوں مساواتوں کی تصدیق ہو گئی۔',
            voiceUrRoman: 'Ab y = 5 wapas rakhne se x = 4 + 5 = 9 milta hai. Dono equations verify ho gayin!'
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
            voiceEn: 'Multiply equation (2) by 2 so the x-coefficients match cleanly at 2x in both equations.',
            voiceUr: 'اخراج کے طریقے میں کسی ایک متغیر کا عددی سر برابر بناتے ہیں۔ دوسری مساوات کو 2 سے ضرب دیں تاکہ 2x بن جائے۔',
            voiceUrRoman: 'Elimination mein ek variable ka coefficient barabar banate hain. Doosri equation ko 2 se zarb dein taake 2x ban jaye.'
          },
          {
            heading: 'Subtract (Same Sign) or Add (Opposite Sign)',
            text: 'Both have +2x, so SUBTRACT the equations: (2x + 3y) - (2x - 4y) = 11 - 4. Notice 2x - 2x = 0!',
            formula: '7y = 7   =>   y = 1',
            voiceEn: 'Subtracting cancels 2x cleanly and gives 3y - (-4y) = 7y = 7, so y = 1!',
            voiceUr: 'دونوں کو تفریق کرنے سے 2x کٹ جاتا ہے اور 7y برابر 7 ملتا ہے، یعنی y برابر 1۔',
            voiceUrRoman: 'Tafreeq karne se 2x cancel ho jaata hai aur 7y = 7 se y = 1 milta hai!'
          },
          {
            heading: 'Find the Second Variable',
            text: 'Plug y = 1 into x - 2(1) = 2 => x = 4! Always verify in BOTH equations.',
            formula: 'x = 4,  y = 1',
            voiceEn: 'Substitute y = 1 into x - 2y = 2 to immediately find x = 4.',
            voiceUr: 'اب y برابر 1 مساوات میں درج کرنے سے x برابر 4 فوراً حاصل ہوتا ہے۔',
            voiceUrRoman: 'Ab y = 1 equation mein rakhne se x = 4 fauran mil jaata hai.'
          },
          {
            heading: 'Pro Tip for Opposite-Sign Pairs',
            text: 'If you get a weird true statement like 0 = 0, lines are Coincident (infinite solutions). If you get an impossible false statement like 0 = 5, lines are Parallel (no solution)!',
            formula: '0 = 0 -> Infinite   |   0 = 5 -> No Solution',
            voiceEn: 'Shortcut: ending at 0 = 0 means infinitely many solutions; ending at a false statement like 0 = 5 means parallel lines!',
            voiceUr: 'آسان اشارہ: اگر آخر میں 0 برابر 0 آئے تو لا تعداد حل، اور 0 برابر 5 جیسی غلط عبارت آئے تو کوئی حل نہیں۔',
            voiceUrRoman: 'Tip: agar aakhir mein 0 = 0 aaye toh beshumar hal, aur 0 = 5 jaisa galat bayan aaye toh koi hal nahi!'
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
    summaryUr: {
      ur: 'دو درجی مساوات ax مربع جمع bx جمع c برابر 0 کو آسانی سے حل کریں! تجزی، دو درجی فارمولا اور ممیّز D کی اقسام سمجھیں۔',
      roman: 'Quadratic equation ax^2 + bx + c = 0 ko aasani se hal karein! Factorisation, Quadratic Formula aur Discriminant D ko samjhein.'
    },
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
            voiceEn: 'Standard quadratic form is ax^2 + bx + c = 0, where highest power is 2 and a is non-zero.',
            voiceUr: 'دو درجی مساوات کی معیاری شکل ax مربع جمع bx جمع c برابر 0 ہے جہاں a صفر نہیں ہو سکتا۔',
            voiceUrRoman: 'Quadratic equation ki standard shakal ax^2 + bx + c = 0 hai jahan highest power 2 aur a zero nahi ho sakta.'
          },
          {
            heading: 'Test Disguised Equations by Simplifying',
            text: 'Do not judge before simplifying! For (x + 1)^2 = 2(x - 3), expand to x^2 + 2x + 1 = 2x - 6 => x^2 + 7 = 0. Since x^2 survives, YES it is quadratic!',
            formula: 'x^2 + 7 = 0  =>  Quadratic (a=1, b=0, c=7)',
            voiceEn: 'Always simplify first! If the x^2 term survives after cancelling like terms, it is quadratic.',
            voiceUr: 'فیصلہ کرنے سے پہلے مساوات کو مختصر کریں۔ اگر x مربع باقی رہے تو یہ دو درجی مساوات ہے۔',
            voiceUrRoman: 'Faisla karne se pehle simplify karein! Agar x square baqi rahe toh yeh quadratic equation hai.'
          },
          {
            heading: 'Turn Area Stories into Equations',
            text: 'Hall area = 300 m^2, Length = 2x + 1, Breadth = x. Area = x(2x + 1) = 300 => 2x^2 + x - 300 = 0.',
            formula: 'x(2x + 1) = 300   =>   2x^2 + x - 300 = 0',
            voiceEn: 'Modelling a rectangle of breadth x and length 2x + 1 with area 300 gives 2x^2 + x - 300 = 0.',
            voiceUr: 'عملی مثال: اگر مستطیل کی لمبائی 2x جمع 1 اور چوڑائی x ہو اور رقبہ 300 ہو تو مساوات 2x مربع جمع x منفی 300 برابر 0 بنتی ہے۔',
            voiceUrRoman: 'Misaal: agar length 2x + 1 aur width x ka area 300 ho toh equation 2x^2 + x - 300 = 0 banti hai.'
          },
          {
            heading: 'Roots vs Zeroes',
            text: 'A value alpha making a(alpha)^2 + b(alpha) + c = 0 is called a ROOT of the quadratic equation (just like a zero of a polynomial!).',
            formula: 'Roots of ax^2+bx+c=0  ==  Zeroes of ax^2+bx+c',
            voiceEn: 'The zeroes of polynomial ax^2 + bx + c are the exact same numbers as the roots of ax^2 + bx + c = 0.',
            voiceUr: 'کثیر رقمی کے صفروں کو ہی مساوات کے جڑیں یعنی روٹس کہا جاتا ہے۔',
            voiceUrRoman: 'Polynomial ke zeroes ko hi quadratic equation ke roots kaha jaata hai.'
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
            voiceEn: 'For 2x^2 - 5x + 3 = 0, find two numbers whose product is a*c = 6 and whose sum is b = -5.',
            voiceUr: 'تجزی کے لیے ایسے دو اعداد تلاش کریں جن کا حاصلِ ضرب 6 اور مجموعہ درمیان والا منفی 5 ہو۔',
            voiceUrRoman: 'Factorisation ke liye aise do adad dhoondein jinka zarb a*c = 6 aur majmua b = -5 ho.'
          },
          {
            heading: 'Split -5x into -2x - 3x',
            text: 'Since (-2) × (-3) = +6 and (-2) + (-3) = -5, rewrite -5x as -2x - 3x!',
            formula: '2x^2 - 2x - 3x + 3 = 0',
            voiceEn: 'The pair is -2 and -3! Rewrite -5x as -2x - 3x so we have four terms ready to pair.',
            voiceUr: 'یہ دو اعداد منفی 2 اور منفی 3 ہیں! درمیان والے منفی 5x کو منفی 2x منفی 3x میں تقسیم کر دیں۔',
            voiceUrRoman: 'Woh joda -2 aur -3 hai! Beech wale -5x ko -2x - 3x mein tod dein.'
          },
          {
            heading: 'Pull Common Factors in Two Pairs',
            text: 'From (2x^2 - 2x) pull out 2x -> 2x(x - 1). From (-3x + 3) pull out -3 -> -3(x - 1). Both brackets MUST match!',
            formula: '2x(x - 1) - 3(x - 1) = 0   =>   (2x - 3)(x - 1) = 0',
            voiceEn: 'Factor by grouping: pull 2x from the first pair and -3 from the second so both share (x - 1)!',
            voiceUr: 'جوڑے بنا کر مشترک اجزا باہر نکالیں تاکہ دونوں قوسین میں x منفی 1 یکساں آ جائے۔',
            voiceUrRoman: 'Do do ke jode bana kar common factors bahar nikaalein taake dono brackets (x - 1) ek jaise aayein.'
          },
          {
            heading: 'Zero-Product Property Gives Roots',
            text: 'Either 2x - 3 = 0 (x = 3/2) OR x - 1 = 0 (x = 1). Both roots found!',
            formula: 'x = 3/2   or   x = 1',
            voiceEn: 'Set each factor to zero: 2x - 3 = 0 gives x = 3/2, and x - 1 = 0 gives x = 1.',
            voiceUr: 'ہر قوس کو صفر کے برابر رکھنے سے دونوں روٹس 3/2 اور 1 حاصل ہو جاتے ہیں۔',
            voiceUrRoman: 'Har bracket ko zero ke barabar rakhne se roots 3/2 aur 1 mil jaate hain.'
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
            voiceEn: 'First calculate the discriminant D = b^2 - 4ac. It reveals the nature of roots immediately.',
            voiceUr: 'حل کرنے سے پہلے ممیّز D برابر b مربع منفی 4ac معلوم کریں، یہ روٹس کی نوعیت بتاتا ہے۔',
            voiceUrRoman: 'Hal karne se pehle Discriminant D = b^2 - 4ac maloom karein, yeh roots ki noiyat batata hai.'
          },
          {
            heading: 'Three Cases of Nature of Roots',
            text: 'If D > 0: 2 distinct real roots. If D = 0: 2 equal real roots (-b/2a each). If D < 0: NO real roots (square root of negative is not real!).',
            formula: 'D > 0: 2 Distinct | D = 0: 2 Equal | D < 0: No Real Roots',
            voiceEn: 'Three signals: D > 0 gives two distinct real roots, D = 0 gives two equal roots, D < 0 means no real roots.',
            voiceUr: 'تین صورتیں: اگر D مثبت ہو تو دو مختلف حقیقی روٹس، صفر ہو تو دو برابر روٹس، اور منفی ہو تو کوئی حقیقی روٹ نہیں۔',
            voiceUrRoman: 'Teen signals: D positive ho toh 2 mukhtalif real roots, D zero ho toh 2 barabar roots, aur negative ho toh koi real root nahi.'
          },
          {
            heading: 'The Universal Quadratic Formula',
            text: 'Plug a, b, and D into Shridharacharya’s formula: x = (-b ± sqrt(b^2 - 4ac)) / (2a).',
            formula: 'x = (-b ± sqrt(D)) / (2a)',
            voiceEn: 'When D >= 0, plug into the Quadratic Formula: x equals (-b plus or minus sqrt(D)) divided by 2a.',
            voiceUr: 'جب D صفر یا مثبت ہو تو دو درجی فارمولا لگائیں: x برابر منفی b جمع یا تفریق جزر D تقسیم 2a۔',
            voiceUrRoman: 'Universal Quadratic Formula istemal karein: x = (-b plus ya minus square root D) taqseem 2a.'
          },
          {
            heading: 'Solved Example: x^2 + 4x - 5 = 0',
            text: 'D = 4^2 - 4(1)(-5) = 16 + 20 = 36 > 0. So x = (-4 ± 6) / 2, giving x = 1 and x = -5!',
            formula: 'x = (-4 + 6)/2 = 1   or   (-4 - 6)/2 = -5',
            voiceEn: 'Example: D = 36 so sqrt(D) = 6, yielding x = (-4 + 6)/2 = 1 and (-4 - 6)/2 = -5.',
            voiceUr: 'مثال میں D برابر 36 اور اس کا جزر 6 ہے، جس سے جواب 1 اور منفی 5 نکلتے ہیں۔',
            voiceUrRoman: 'Misaal mein D = 36 aur iska square root 6 hai, jis se x = 1 aur x = -5 milte hain!'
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
    summaryUr: {
      ur: 'ایسا سلسلہ جس میں ہر قدم پر برابر عدد جمع یا تفریق ہو، حسابی سلسلہ کہلاتا ہے۔ سوواں رکن یا کل مجموعہ چند سیکنڈ میں نکالنا سیکھیں۔',
      roman: 'Aisi series jisme har qadam par barabar adad jama ya tafreeq ho, Arithmetic Progression kehlati hai. Seedhe 100th term ya sum nikaalna seekhein.'
    },
    vizType: 'ap-builder',
    concepts: [
      {
        id: '5.1',
        sec: 'Section 5.2',
        title: 'First Term (a) & Common Difference (d)',
        animId: 'ch5_ap_stairs',
        realLife: 'Savings increasing by 50 coins every week (100, 150, 200, 250...) climb a neat staircase with step size d = +50!',
        steps: [
          {
            heading: 'What Makes a List an AP?',
            text: 'An Arithmetic Progression (AP) is a list where each next term comes by adding the SAME fixed number d (called common difference).',
            formula: 'a,  a + d,  a + 2d,  a + 3d, ...',
            voiceEn: 'An AP adds the exact same fixed step d at every move: a, a + d, a + 2d, a + 3d.',
            voiceUr: 'حسابي سلسلے میں ہر اگلا رکن پچھلے رکن میں ایک ہی مقررہ فرق d جمع کرنے سے ملتا ہے۔',
            voiceUrRoman: 'AP mein har agla term pichhle mein ek hi muqarrar farq d jama karne se milta hai.'
          },
          {
            heading: 'Can d Be Positive, Negative, or Zero?',
            text: 'YES! Step up: 2, 5, 8 (d = +3). Step down: 100, 70, 40 (d = -30). Flat floor: 5, 5, 5 (d = 0).',
            formula: 'd can be +, -, or 0!',
            voiceEn: 'Common difference d can be positive (climbing), negative (stepping down), or zero (flat).',
            voiceUr: 'مشترک فرق d مثبت، منفی یا صفر بھی ہو سکتا ہے۔',
            voiceUrRoman: 'Common difference d positive, negative ya zero kuch bhi ho sakta hai.'
          },
          {
            heading: 'How to Test Any List for AP',
            text: 'Check adjacent differences: d1 = a2 - a1 and d2 = a3 - a2. Always subtract RIGHT minus LEFT! Only if all differences match is it an AP.',
            formula: 'Check:  a2 - a1 == a3 - a2 == a4 - a3',
            voiceEn: 'Always test right minus left: if a2 - a1 equals a3 - a2 everywhere, it is a true AP!',
            voiceUr: 'جانچنے کے لیے ہمیشہ اگلے رکن میں سے پچھلا رکن تفریق کریں۔ اگر ہر جگہ فرق برابر ہو تو وہ حسابی سلسلہ ہے۔',
            voiceUrRoman: 'Check karne ke liye hamesha a2 - a1 aur a3 - a2 nikaalein. Agar har jagah farq barabar ho toh woh AP hai.'
          },
          {
            heading: 'Example Check: 3, 1, -1, -3...',
            text: 'Here a = 3, and 1 - 3 = -2, (-1) - 1 = -2, (-3) - (-1) = -2. Constant step d = -2!',
            formula: 'a = 3,   d = -2',
            voiceEn: 'In 3, 1, -1, -3, every difference is -2, so first term a = 3 and d = -2.',
            voiceUr: 'سلسلہ 3، 1، منفی 1، منفی 3 میں پہلا رکن 3 اور مشترک فرق منفی 2 ہے۔',
            voiceUrRoman: 'Series 3, 1, -1, -3 mein pehla term a = 3 aur farq d = -2 hai.'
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
            voiceEn: 'Why (n - 1)? From term 1 to term n, you only make (n - 1) jumps of size d!',
            voiceUr: 'فارمولے میں n منفی 1 اس لیے آتا ہے کیونکہ پہلے قدم سے دسویں قدم تک جانے کے لیے صرف 9 چھلانگیں لگتی ہیں۔',
            voiceUrRoman: 'Formula mein (n - 1) isliye aata hai kyunki pehle step se nth step tak sirf (n - 1) qadam lagte hain!'
          },
          {
            heading: 'Find the 10th Term of 2, 7, 12...',
            text: 'Here a = 2, d = 7 - 2 = 5, n = 10. Plug in: a10 = 2 + (10 - 1) × 5 = 2 + 45 = 47!',
            formula: 'a10 = 2 + 9(5) = 47',
            voiceEn: 'For 2, 7, 12..., a10 = 2 + (10 - 1) × 5 = 2 + 45 = 47.',
            voiceUr: 'سلسلہ 2، 7، 12 کا دسواں رکن نکالنے کے لیے 2 جمع 9 ضرب 5 برابر 47 ملتا ہے۔',
            voiceUrRoman: '2, 7, 12 ka 10th term: 2 + 9 zarb 5 barabar 47!'
          },
          {
            heading: 'Reverse Use: Find WHICH Term is 78',
            text: 'In 3, 8, 13, 18..., put an = 78: 78 = 3 + (n - 1)5 => 75 = (n - 1)5 => n - 1 = 15 => n = 16th term!',
            formula: 'an = 78  =>  n = 16',
            voiceEn: 'To find which term equals 78, set 78 = 3 + (n - 1)5 and solve for n = 16.',
            voiceUr: 'اگر معلوم کرنا ہو کہ 78 کون سا رکن ہے تو an برابر 78 رکھ کر حل کرنے سے n برابر 16 آتا ہے۔',
            voiceUrRoman: 'Agar poocha jaye 78 kaun sa term hai toh an = 78 rakh kar n = 16 mil jaata hai.'
          },
          {
            heading: 'Can n Be Negative or a Fraction?',
            text: 'NEVER! Position n (1st, 2nd, 3rd...) must always be a positive whole number! If solving gives n = 54.6, that number does NOT belong to the AP.',
            formula: 'n must be a positive integer (1, 2, 3, ...)',
            voiceEn: 'Position n must always be a positive integer! A fractional n proves that number is not in the AP.',
            voiceUr: 'رکن کی ترتیب n کبھی کسر یا منفی نہیں ہو سکتی، یہ ہمیشہ ایک مثبت صحیح عدد ہوتا ہے۔',
            voiceUrRoman: 'Position n kabhi fraction ya negative nahi ho sakta, yeh hamesha positive whole number hota hai.'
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
            voiceEn: 'Pairing the AP forward and backward gives n equal pairs of (a + l), so Sn = (n/2)(a + l)!',
            voiceUr: 'گاؤس کی ترکیب: سلسلے کو سیدھا اور الٹا جمع کرنے سے ہر جوڑا برابر آتا ہے، پس مجموعہ n بٹا 2 ضرب a جمع l ہے۔',
            voiceUrRoman: 'Gauss ki trick: seedha aur ulta jama karne par har joda (a + l) barabar aata hai, isliye Sn = (n/2)(a + l).'
          },
          {
            heading: 'Expand When Last Term l Is Not Given',
            text: 'Substitute last term l = an = a + (n - 1)d into the rainbow formula to get the master Sum formula!',
            formula: 'Sn = (n / 2) [2a + (n - 1)d]',
            voiceEn: 'Replacing last term l with a + (n - 1)d gives the universal sum formula: Sn = (n/2)[2a + (n - 1)d].',
            voiceUr: 'جب آخری رکن نہ دیا ہو تو فارمولا Sn برابر n بٹا 2 ضرب 2a جمع n منفی 1 ضرب d استعمال کریں۔',
            voiceUrRoman: 'Jab aakhri term na diya ho toh formula Sn = (n/2)[2a + (n - 1)d] istemal karein.'
          },
          {
            heading: 'Sum of First n Natural Numbers',
            text: 'Special shortcut for 1 + 2 + 3 + ... + n: here a = 1, l = n, so Sn = n(n + 1) / 2!',
            formula: '1 + 2 + ... + n = n(n + 1) / 2',
            voiceEn: 'Famous shortcut: 1 + 2 + ... + n = n(n + 1) / 2. For n = 100, that is 5050!',
            voiceUr: 'پہلے n قدرتی اعداد کا مجموعہ n ضرب n جمع 1 بٹا 2 ہوتا ہے۔ 1 سے 100 تک کا مجموعہ 5050 ہے۔',
            voiceUrRoman: 'Pehle n natural numbers ka sum n(n+1)/2 hota hai. 1 se 100 tak ka sum seedha 5050!'
          },
          {
            heading: 'Bonus Formula: Find an Directly from Sn',
            text: 'Need the 10th term when you only know Sum formulas? Subtract S9 from S10!',
            formula: 'an = Sn - S(n - 1)',
            voiceEn: 'Neat trick: subtracting S(n-1) from Sn isolates the exact nth term an!',
            voiceUr: 'اگر صرف مجموعے معلوم ہوں تو Sn میں سے S(n-1) تفریق کر کے سیدھا an حاصل کیا جا سکتا ہے۔',
            voiceUrRoman: 'Smart trick: Sn mein se S(n-1) tafreeq karein toh seedha nth term an mil jaata hai!'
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
    summaryUr: {
      ur: 'ایک جیسی شکل مگر مختلف سائز کو مشابہ مثلث کہتے ہیں۔ تھیلس کا تناسبی اصول اور AA، SSS، SAS قوانین آسانی سے سیکھیں۔',
      roman: 'Ek jaisi shakal matlab Similar Triangles! Thales ka BPT theorem aur AA, SSS, SAS qawaneen aasani se seekhein.'
    },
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
            voiceEn: 'Congruent means exact clone: identical shape AND identical size.',
            voiceUr: 'متماثل اشکال یعنی شکل بھی ایک جیسی اور ناپ بھی بالکل برابر۔',
            voiceUrRoman: 'Congruent matlab bilkul ek jaisi shakal aur ek jaisa size.'
          },
          {
            heading: 'Similar = Zoomed Version (Same Shape)',
            text: 'All circles, all squares, and all equilateral triangles are ALWAYS similar! Size can be zoomed bigger or smaller.',
            formula: 'Similar: Same Shape (Size may scale by k)',
            voiceEn: 'Similar figures share the exact same shape even if one is zoomed larger or smaller than the other.',
            voiceUr: 'مشابہ اشکال کی شکل ایک جیسی ہوتی ہے مگر سائز چھوٹا یا بڑا ہو سکتا ہے۔',
            voiceUrRoman: 'Similar figures ki shakal ek jaisi hoti hai lekin size chhota ya bada ho sakta hai.'
          },
          {
            heading: 'Two Must-Have Rules for Polygons',
            text: 'Two polygons with the same number of sides are similar ONLY if: (1) corresponding angles are EQUAL, AND (2) corresponding sides are in the SAME RATIO!',
            formula: 'Angles Equal  AND  Sides Proportional',
            voiceEn: 'For general polygons like quadrilaterals, BOTH equal angles AND proportional sides must hold.',
            voiceUr: 'دو کثیرالاضلاع اشکال تبھی مشابہ ہوں گی جب ان کے زاویے برابر اور اضلاع ایک ہی تناسب میں ہوں۔',
            voiceUrRoman: 'Do polygons tabhi similar hongi jab angles barabar aur sides ek hi ratio mein hon.'
          },
          {
            heading: 'Watch the Square vs Rhombus Trap',
            text: 'A square and a rhombus have proportional sides (1:1), yet are NOT similar because angles differ (90° vs tilted)!',
            formula: 'Triangles are special: satisfying ONE gives the other!',
            voiceEn: 'Unlike quadrilaterals, triangles are special — matching angles automatically force proportional sides!',
            voiceUr: 'مثلث کی خاص بات یہ ہے کہ اگر زاویے برابر ہوں تو اضلاع خود بخود متناسب ہو جاتے ہیں۔',
            voiceUrRoman: 'Triangle ki khaas baat yeh hai ke angles barabar hon toh sides khud ba khud mutanasib ho jaati hain!'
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
            voiceEn: 'Draw line DE parallel to side BC inside triangle ABC, cutting AB at D and AC at E.',
            voiceUr: 'تھیلس کے اصول کے لیے مثلث ABC میں قاعدہ BC کے متوازی ایک خط DE کھینچیں۔',
            voiceUrRoman: 'Thales theorem ke liye triangle ABC mein base BC ke parallel ek khat DE khinchein.'
          },
          {
            heading: 'Why BPT Holds (Area Proof Idea)',
            text: 'Triangles BDE and CDE share the SAME base DE and lie between the SAME parallels DE || BC, so Area(BDE) = Area(CDE)! Dividing Area(ADE) by both gives equal ratios!',
            formula: 'Area(BDE) = Area(CDE)   =>   AD / DB = AE / EC',
            voiceEn: 'Triangles BDE and CDE share base DE between parallels, so their areas match — forcing AD/DB = AE/EC!',
            voiceUr: 'کیونکہ DE اور BC متوازی ہیں، مثلث BDE اور CDE کا رقبہ برابر ہوتا ہے جس سے دونوں اضلاع کا تناسب برابر آتا ہے۔',
            voiceUrRoman: 'Kyunki DE || BC hai, triangle BDE aur CDE ka area barabar hota hai jis se AD/DB = AE/EC banta hai.'
          },
          {
            heading: 'Theorem 6.1 Statement (BPT)',
            text: 'A line drawn parallel to one side of a triangle divides the other two sides in the EXACT same ratio.',
            formula: 'DE || BC   =>   AD / DB = AE / EC   (and AD/AB = AE/AC)',
            voiceEn: 'BPT states: if DE is parallel to BC, then AD / DB equals AE / EC (and AD / AB equals AE / AC).',
            voiceUr: 'بنیادی تناسبی اصول کے مطابق اگر DE متوازی BC ہو تو AD بٹا DB برابر AE بٹا EC ہوتا ہے۔',
            voiceUrRoman: 'BPT kehta hai agar DE parallel BC hai toh AD / DB barabar AE / EC hota hai.'
          },
          {
            heading: 'Theorem 6.2: Converse of BPT',
            text: 'Works in reverse too! If you measure AD/DB and find it equals AE/EC, then line DE MUST be parallel to BC!',
            formula: 'AD / DB = AE / EC   =>   DE || BC',
            voiceEn: 'Converse of BPT: if AD/DB equals AE/EC, then line DE is guaranteed parallel to BC!',
            voiceUr: 'اس کا الٹ بھی درست ہے: اگر AD بٹا DB اور AE بٹا EC برابر ہوں تو خط DE لازماً BC کے متوازی ہوگا۔',
            voiceUrRoman: 'Iska ulat bhi durust hai: agar AD/DB = AE/EC mile toh DE zaroor BC ke parallel hoga.'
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
            voiceEn: 'AA Shortcut: if just two angles match, angle-sum forces the third to match too — instant similarity!',
            voiceUr: 'پہلا اصول AA ہے: اگر دو مثلثوں کے صرف دو زاویے بھی برابر ہوں تو دونوں مثلث مشابہ ہوتے ہیں۔',
            voiceUrRoman: 'Pehla usool AA hai: agar do triangles ke sirf do angles bhi barabar hon toh dono similar hain.'
          },
          {
            heading: 'SSS Side-Ratio Shortcut',
            text: 'If ALL THREE pairs of sides are in the same ratio (say every side doubled: AB/DE = BC/EF = CA/FD = 1/2), the triangles are similar!',
            formula: 'AB/DE = BC/EF = CA/FD   =>   SSS Similarity',
            voiceEn: 'SSS Rule: if all three pairs of corresponding sides share the exact same scale ratio, angles match automatically!',
            voiceUr: 'دوسرا اصول SSS ہے: اگر تینوں اضلاع کا تناسب یکساں ہو تو مثلث مشابہ ہوتے ہیں۔',
            voiceUrRoman: 'Doosra usool SSS hai: agar teeno sides ka ratio barabar ho toh triangles similar hote hain.'
          },
          {
            heading: 'SAS Included-Angle Shortcut',
            text: 'Careful! The equal angle MUST sit RIGHT BETWEEN the two proportional sides (Side-Angle-Side)!',
            formula: 'AB/DE = AC/DF  AND  angle A = angle D  =>  SAS Similarity',
            voiceEn: 'SAS Rule: two pairs of sides share the same ratio AND the angle sandwiched between them is equal.',
            voiceUr: 'تیسرا اصول SAS ہے: دو متناسب اضلاع کے عین درمیان والا زاویہ برابر ہونا چاہیے۔',
            voiceUrRoman: 'Teesra usool SAS hai: do mutanasib sides ke bilkul darmiyan wala angle barabar hona chahiye.'
          },
          {
            heading: 'Order of Vertices Matters!',
            text: 'Never shuffle vertex letters! Writing △ABC ~ △DEF locks A<->D, B<->E, C<->F, and AB/DE = BC/EF = AC/DF.',
            formula: 'Vertex Order Gives Exact Matching Sides',
            voiceEn: 'Always write vertices in matching correspondence order so side ratios align without errors.',
            voiceUr: 'مشابہت لکھتے وقت راسوں کی ترتیب ہمیشہ صحیح رکھیں تاکہ متناظر اضلاع درست ملیں۔',
            voiceUrRoman: 'Similarity likhte waqt vertices ki tarteeb hamesha sahi rakhein taake matching sides ghalat na hon.'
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
    summaryUr: {
      ur: 'نقاط کے درمیان فاصلہ معلوم کرنے کا فارمولا، تقسیم کا فارمولا اور درمیانی نقطہ نکالنا سیکھیں۔',
      roman: 'Do points ke darmiyan fasla maloom karne ka Distance Formula, Section Formula aur Mid-Point nikaalna seekhein.'
    },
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
            voiceEn: 'Between points A and B, horizontal step (x2 - x1) and vertical step (y2 - y1) form a right triangle.',
            voiceUr: 'نقاط A اور B کے درمیان افقی فرق x2 منفی x1 اور عمودی فرق y2 منفی y1 ایک قائمۃ الزاویہ مثلث بناتے ہیں۔',
            voiceUrRoman: 'Points A aur B ke darmiyan horizontal step (x2 - x1) aur vertical step (y2 - y1) ek right triangle banate hain.'
          },
          {
            heading: 'Apply Pythagoras Theorem!',
            text: 'Diagonal distance AB is the hypotenuse! Square the two legs, add them, and take the positive square root.',
            formula: 'AB = sqrt((x2 - x1)^2 + (y2 - y1)^2)',
            voiceEn: 'Pythagoras gives Distance AB = sqrt((x2 - x1)^2 + (y2 - y1)^2). Sign does not matter because squaring makes it positive!',
            voiceUr: 'فیثاغورث کے اصول سے فاصلہ AB برابر جزر (x2 منفی x1) مربع جمع (y2 منفی y1) مربع بنتا ہے۔',
            voiceUrRoman: 'Pythagoras se Distance AB = square root (x2 - x1)^2 + (y2 - y1)^2 banta hai.'
          },
          {
            heading: 'Special Origin Shortcut',
            text: 'Distance from Origin O(0, 0) to any point P(x, y) is super quick: sqrt(x^2 + y^2). For example, (3, 4) is distance 5!',
            formula: 'OP from (0, 0) = sqrt(x^2 + y^2)',
            voiceEn: 'Distance from origin (0, 0) to (x, y) simplifies directly to sqrt(x^2 + y^2).',
            voiceUr: 'مبدا (0, 0) سے کسی بھی نقطے کا فاصلہ صرف جزر (x مربع جمع y مربع) ہوتا ہے، جیسے (3, 4) کا فاصلہ 5 ہے۔',
            voiceUrRoman: 'Origin (0, 0) se fasla bilkul aasaan hai: sirf square root (x^2 + y^2), jaise (3, 4) ka fasla 5.'
          },
          {
            heading: 'Checking Collinearity & Shapes',
            text: 'Three points A, B, C lie on ONE straight line (collinear) if two smaller distances add up to the longest distance: AB + BC = AC!',
            formula: 'Collinear if  AB + BC = AC',
            voiceEn: 'Three points are collinear when the sum of the two shorter distances equals the longest distance.',
            voiceUr: 'اگر دو چھوٹے فاصلوں کا مجموعہ سب سے بڑے فاصلے کے برابر ہو تو تینوں نقاط ایک ہی خط پر ہوتے ہیں۔',
            voiceUrRoman: 'Agar do chhote faslon ka majmua sab se bade fasle ke barabar aaye toh teeno points collinear hote hain.'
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
            voiceEn: 'Point P divides segment AB internally in ratio m1 : m2. Cross-multiplying gives its exact coordinates!',
            voiceUr: 'اگر نقطہ P خط AB کو m1 نسبت m2 میں تقسیم کرے تو اس کے محددات کراس ضرب سے ملتے ہیں۔',
            voiceUrRoman: 'Agar point P line AB ko m1 : m2 ratio mein taqseem kare toh uske coordinates cross-multiply se milte hain.'
          },
          {
            heading: 'The Cross-Multiply Trick!',
            text: 'Remember the X-shape criss-cross: multiply m1 with the FAR point (x2, y2), and multiply m2 with the FAR point (x1, y1)!',
            formula: 'm1 <-> B(x2, y2)   |   m2 <-> A(x1, y1)',
            voiceEn: 'Criss-cross rule: weight B by m1 and A by m2, add them up, and divide by m1 + m2!',
            voiceUr: 'کراس ترکیب یاد رکھیں: m1 کو دور والے x2 سے اور m2 کو x1 سے ضرب دے کر جمع کریں۔',
            voiceUrRoman: 'Criss-cross yaad rakhein: m1 ko B(x2, y2) se aur m2 ko A(x1, y1) se zarb de kar jama karein.'
          },
          {
            heading: 'Write the Full Section Formula',
            text: 'Both x and y follow the exact same weighted-average pattern.',
            formula: 'P(x, y) = ((m1*x2 + m2*x1)/(m1+m2), (m1*y2 + m2*y1)/(m1+m2))',
            voiceEn: 'Section Formula: x = (m1*x2 + m2*x1)/(m1+m2), and y = (m1*y2 + m2*y1)/(m1+m2).',
            voiceUr: 'تقسیم کا فارمولا ہے: (m1 x2 جمع m2 x1) بٹا (m1 جمع m2)، اور اسی طرح y کے لیے۔',
            voiceUrRoman: 'Section Formula: x = (m1*x2 + m2*x1)/(m1+m2) aur y = (m1*y2 + m2*y1)/(m1+m2).'
          },
          {
            heading: 'Trick for X-axis / Y-axis Cuts',
            text: 'Any point on the X-axis has y = 0; any point on the Y-axis has x = 0! Put ratio k : 1 when you need to find the unknown ratio itself.',
            formula: 'Point on X-axis: (x, 0)   |   Use ratio k : 1',
            voiceEn: 'When finding an unknown ratio, assume ratio k : 1 — solving for one variable k is super fast!',
            voiceUr: 'جب نسبت معلوم نہ ہو تو اسے k نسبت 1 فرض کریں، اس سے سوال بہت تیزی سے حل ہوتا ہے۔',
            voiceUrRoman: 'Jab ratio maloom karna ho toh k : 1 farz karein — ek variable k nikaalna bahut aasaan hai!'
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
            voiceEn: 'For the exact midpoint, the ratio is 1 : 1, turning the Section Formula into a simple average!',
            voiceUr: 'بالکل درمیانی نقطہ یعنی 1 نسبت 1، جس سے تقسیم کا فارمولا سادہ اوسط بن جاتا ہے۔',
            voiceUrRoman: 'Bilkul darmiyani nuqta yani 1 : 1 ratio, jis se Section Formula seedha average ban jaata hai.'
          },
          {
            heading: 'Just Average the X and Y Coordinates!',
            text: 'Add the two x-values and divide by 2; add the two y-values and divide by 2.',
            formula: 'Mid-Point M = ((x1 + x2)/2, (y1 + y2)/2)',
            voiceEn: 'Mid-Point M is simply ((x1 + x2)/2, (y1 + y2)/2) — the average of both coordinates!',
            voiceUr: 'درمیانی نقطہ M برابر ہے (x1 جمع x2) بٹا 2 اور (y1 جمع y2) بٹا 2۔',
            voiceUrRoman: 'Mid-Point M = ((x1 + x2)/2, (y1 + y2)/2) — bas dono coordinates ka average!'
          },
          {
            heading: 'Example: Halfway Between (2, 3) and (6, 7)',
            text: 'x = (2 + 6)/2 = 4, and y = (3 + 7)/2 = 5. Halfway meetup point is M(4, 5)!',
            formula: 'M = (4, 5)',
            voiceEn: 'Between (2, 3) and (6, 7): average x is 4, average y is 5 -> Mid-Point (4, 5)!',
            voiceUr: '(2, 3) اور (6, 7) کا درمیانی نقطہ (4, 5) آتا ہے۔',
            voiceUrRoman: '(2, 3) aur (6, 7) ka mid-point (4, 5) aata hai!'
          },
          {
            heading: 'Parallelogram Diagonals Secret!',
            text: 'In any parallelogram ABCD, diagonals AC and BD bisect each other — meaning Mid-Point of AC == Mid-Point of BD! Super handy for finding a missing 4th corner.',
            formula: 'Mid-Point(AC) = Mid-Point(BD)',
            voiceEn: 'Exam favorite: parallelogram diagonals share the exact same midpoint, letting you find any missing fourth vertex!',
            voiceUr: 'متوازی الاضلاع کے دونوں وتروں کا درمیانی نقطہ یکساں ہوتا ہے، اس سے چوتھا کونا آسانی سے مل جاتا ہے۔',
            voiceUrRoman: 'Parallelogram ke dono diagonals ka mid-point ek hi hota hai — is se chautha vertex fauran mil jaata hai!'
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
    summaryUr: {
      ur: 'قائمۃ الزاویہ مثلث کے زاویوں اور اضلاع کی نسبتیں سیکھیں۔ SOH CAH TOA، 0 سے 90 ڈگری کا جدول اور تین بنیادی مساواتیں سمجھیں۔',
      roman: 'Right triangle ke angles aur sides ke ratios seekhein! SOH CAH TOA, 0 se 90 degree table trick aur teen bunyadi identities samjhein.'
    },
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
            voiceEn: 'Relative to angle A, label the three sides: Opposite (facing A), Adjacent (next to A), and Hypotenuse (longest).',
            voiceUr: 'قائمۃ الزاویہ مثلث میں زاویہ A کے سامنے والا ضلع عمود O، ساتھ والا قاعدہ A اور سب سے لمبا وتر H کہلاتا ہے۔',
            voiceUrRoman: 'Right triangle mein angle A ke saamne Opposite O, saath wala Adjacent A aur sab se lambi side Hypotenuse H hoti hai.'
          },
          {
            heading: 'Meet Sin, Cos, and Tan (SOH CAH TOA)',
            text: 'sin A = Opposite / Hypotenuse (SOH), cos A = Adjacent / Hypotenuse (CAH), and tan A = Opposite / Adjacent = sin A / cos A (TOA)!',
            formula: 'sin A = O/H  |  cos A = A/H  |  tan A = O/A = sin/cos',
            voiceEn: 'Remember SOH-CAH-TOA: Sine is Opp/Hyp, Cosine is Adj/Hyp, and Tangent is Opp/Adj!',
            voiceUr: 'سائن برابر O بٹا H، کوسائن برابر A بٹا H، اور ٹینجنٹ برابر O بٹا A ہوتا ہے۔',
            voiceUrRoman: 'SOH CAH TOA yaad rakhein: Sin = O/H, Cos = A/H aur Tan = O/A!'
          },
          {
            heading: 'Meet Their Three Flip Twins (Reciprocals)',
            text: 'Flip sin upside down -> cosec A = H/O. Flip cos -> sec A = H/A. Flip tan -> cot A = A/O!',
            formula: 'cosec A = 1/sin A  |  sec A = 1/cos A  |  cot A = 1/tan A',
            voiceEn: 'The other three ratios are simple flips: cosec flips sin, sec flips cos, and cot flips tan!',
            voiceUr: 'باقی تین نسبتیں الٹ ہیں: سائن کا الٹ کوسیک، کوس کا الٹ سیک، اور ٹین کا الٹ کوٹ ہے۔',
            voiceUrRoman: 'Baqi teen ulat karne se milte hain: sin ka ulat cosec, cos ka ulat sec aur tan ka ulat cot!'
          },
          {
            heading: 'Notice: Ratio Depends ONLY on Angle, Not Size',
            text: 'Whether your right triangle is 3-4-5 cm or 30-40-50 m, sin A stays 3/5 because enlarged triangles are SIMILAR!',
            formula: 'Zooming triangle changes size, NOT sin/cos/tan!',
            voiceEn: 'Scaling a right triangle larger or smaller leaves all trig ratios unchanged because the triangles stay similar!',
            voiceUr: 'مثلث چھوٹا ہو یا بڑا، اگر زاویہ وہی رہے تو تکونیاتی نسبتیں کبھی نہیں بدلتیں۔',
            voiceUrRoman: 'Triangle chhota ho ya bada, agar angle wahi hai toh trig ratios kabhi nahi badalte.'
          }
        ]
      },
      {
        id: '8.2',
        sec: 'Section 8.3',
        title: 'Standard Angles Table (0°, 30°, 45°, 60°, 90°)',
        animId: 'ch8_angles_table',
        realLife: 'Do not memorize 30 numbers! Generate the entire table in 10 seconds using the 0-1-2-3-4 root trick!',
        steps: [
          {
            heading: 'Step 1: Write 0, 1, 2, 3, 4 & Divide by 4',
            text: 'Above angles 0°, 30°, 45°, 60°, 90°, write 0, 1, 2, 3, 4, divide each by 4, and take square roots!',
            formula: 'sqrt(0/4),  sqrt(1/4),  sqrt(2/4),  sqrt(3/4),  sqrt(4/4)',
            voiceEn: 'Zero-to-Four trick: write 0, 1, 2, 3, 4 over 4 and take square roots — that creates the entire sin row!',
            voiceUr: 'آسان ترکیب: 0، 1، 2، 3، 4 لکھیں، سب کو 4 پر تقسیم کریں اور جزر لے لیں، سائن کی پوری قطار تیار ہے۔',
            voiceUrRoman: 'Aasaan trick: 0, 1, 2, 3, 4 likhein, sab ko 4 par taqseem karein aur square root lein — sin ki row taiyar!'
          },
          {
            heading: 'Step 2: Instant Sin Values',
            text: 'Simplifying gives sin = 0, 1/2, 1/sqrt(2), sqrt(3)/2, and 1!',
            formula: 'sin:  0,   1/2,   1/sqrt(2),   sqrt(3)/2,   1',
            voiceEn: 'Simplified sin values from 0 to 90 degrees: 0, 1/2, 1/sqrt(2), sqrt(3)/2, 1.',
            voiceUr: 'سائن کی قدریں ترتیب سے 0، آدھا، 1 بٹا جزر 2، جزر 3 بٹا 2 اور 1 ہیں۔',
            voiceUrRoman: 'Sin ki qadrein: 0, 1/2, 1/sqrt(2), sqrt(3)/2 aur 1!'
          },
          {
            heading: 'Step 3: Reverse the Row for Cos!',
            text: 'Write sin backwards from right to left to get cos: 1, sqrt(3)/2, 1/sqrt(2), 1/2, 0!',
            formula: 'cos:  1,   sqrt(3)/2,   1/sqrt(2),   1/2,   0',
            voiceEn: 'For the cos row, simply reverse the sin row! Notice sin 45 and cos 45 are equal at 1/sqrt(2).',
            voiceUr: 'کوس کی قدروں کے لیے سائن کی قطار کو الٹی ترتیب میں لکھ دیں۔ 45 ڈگری پر دونوں برابر ہوتے ہیں۔',
            voiceUrRoman: 'Cos ke liye sin ki row ko ulta likh dein! 45 degree par dono barabar hote hain.'
          },
          {
            heading: 'Step 4: Divide Sin / Cos for Tan!',
            text: 'tan = sin / cos gives: tan 0 = 0, tan 30 = 1/sqrt(3), tan 45 = 1, tan 60 = sqrt(3), tan 90 = Not Defined (1/0)!',
            formula: 'tan:  0,   1/sqrt(3),   1,   sqrt(3),   Not Defined',
            voiceEn: 'Divide sin by cos to get tan: 0, 1/sqrt(3), 1, sqrt(3), and Not Defined at 90 degrees.',
            voiceUr: 'ٹین نکالنے کے لیے سائن کو کوس پر تقسیم کریں۔ ٹین 45 برابر 1 اور ٹین 90 غیر معین ہے۔',
            voiceUrRoman: 'Tan nikaalne ke liye sin ko cos par taqseem karein. Tan 45 = 1 aur Tan 90 Not Defined hota hai.'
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
            voiceEn: 'Dividing Pythagoras O^2 + A^2 = H^2 by H^2 directly proves Identity 1: sin^2 A + cos^2 A = 1!',
            voiceUr: 'پہلی بنیادی مساوات: سائن مربع A جمع کوس مربع A ہمیشہ 1 ہوتا ہے۔',
            voiceUrRoman: 'Pehli bunyadi identity: sin square A + cos square A hamesha 1 hota hai!'
          },
          {
            heading: 'Identity 2: Divide Everything by cos^2 A',
            text: 'Divide Identity 1 by cos^2 A: (sin/cos)^2 + 1 = (1/cos)^2, giving 1 + tan^2 A = sec^2 A!',
            formula: '1 + tan^2 A = sec^2 A   (or sec^2 A - tan^2 A = 1)',
            voiceEn: 'Dividing Identity 1 by cos^2 A unlocks Identity 2: 1 + tan^2 A = sec^2 A.',
            voiceUr: 'پہلی مساوات کو کوس مربع سے تقسیم کرنے پر دوسری مساوات 1 جمع ٹین مربع A برابر سیک مربع A ملتی ہے۔',
            voiceUrRoman: 'Pehli identity ko cos^2 A se taqseem karne par 1 + tan^2 A = sec^2 A milta hai.'
          },
          {
            heading: 'Identity 3: Divide Everything by sin^2 A',
            text: 'Divide Identity 1 by sin^2 A: 1 + (cos/sin)^2 = (1/sin)^2, giving 1 + cot^2 A = cosec^2 A!',
            formula: '1 + cot^2 A = cosec^2 A   (or cosec^2 A - cot^2 A = 1)',
            voiceEn: 'Dividing Identity 1 by sin^2 A unlocks Identity 3: 1 + cot^2 A = cosec^2 A.',
            voiceUr: 'سائن مربع سے تقسیم کرنے پر تیسری مساوات 1 جمع کوٹ مربع A برابر کوسیک مربع A حاصل ہوتی ہے۔',
            voiceUrRoman: 'Sin^2 A se taqseem karne par teesri identity 1 + cot^2 A = cosec^2 A hasil hoti hai.'
          },
          {
            heading: 'Golden Exam Proof Tip',
            text: 'Stuck on a trig proof LHS = RHS? Convert tan, cot, sec, cosec into SIN and COS — 90% of problems simplify automatically!',
            formula: 'Proof Trick: Turn everything into sin A & cos A!',
            voiceEn: 'Universal proof strategy: rewrite tan, cot, sec, and cosec in terms of sin and cos and simplify!',
            voiceUr: 'ثبوت کا سنہرا اصول: اگر سوال مشکل لگے تو سب نسبتوں کو سائن اور کوس میں بدل دیں۔',
            voiceUrRoman: 'Saboot ka sunehra usool: sab ratios ko sin aur cos mein badal dein — sawal khud hal ho jayega!'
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
    summaryUr: {
      ur: 'بغیر کسی لمبے فیتے کے مینار یا عمارت کی بلندی معلوم کریں۔ خطِ نظر، زاویہ صعود اور زاویہ نزول کا استعمال سیکھیں۔',
      roman: 'Bina kisi lambe scale ke minar ya tower ki bulandi maloom karein! Line of Sight, Angle of Elevation aur Angle of Depression seekhein.'
    },
    vizType: 'heights-tower',
    concepts: [
      {
        id: '9.1',
        sec: 'Section 9.1',
        title: 'Line of Sight & Angle of Elevation',
        animId: 'ch9_elevation',
        realLife: 'Looking up at the top of a tall tower or a flying kite creates a skyward Angle of Elevation!',
        steps: [
          {
            heading: 'Two Essential Lines',
            text: 'Imagine looking straight ahead — that is your Horizontal Level. When your eyes tilt to spot an object’s top, that beam is the Line of Sight!',
            formula: 'Horizontal Level (eye straight)  &  Line of Sight (eye -> object)',
            voiceEn: 'Horizontal level goes straight from your eye; Line of Sight connects your eye straight to the object!',
            voiceUr: 'آنکھ سے سیدھی افقی سطح اور چیز کی طرف جانے والا خطِ نظر دو بنیادی لکیریں ہیں۔',
            voiceUrRoman: 'Aankh se seedhi horizontal line aur object tak jaane wali Line of Sight do bunyadi lines hain.'
          },
          {
            heading: 'Looking UP = Angle of Elevation',
            text: 'When the object is ABOVE horizontal eye level, the angle you lift your head upward is the Angle of Elevation.',
            formula: 'Object ABOVE eye  =>  Angle of Elevation',
            voiceEn: 'When you look UP above eye level, the angle between horizontal and line of sight is the Angle of Elevation.',
            voiceUr: 'جب آپ اوپر کی طرف کسی بلندی کو دیکھیں تو بننے والا زاویہ زاویہ صعود کہلاتا ہے۔',
            voiceUrRoman: 'Jab oopar ki taraf kisi bulandi ko dekhein toh banne wala angle Angle of Elevation kehlata hai.'
          },
          {
            heading: 'Pick the Right Trig Ratio (Usually Tan!)',
            text: 'You usually want Height (Opposite) and know Ground Distance (Adjacent). That pairs O and A — so tan(theta) = Height / Distance is your hero!',
            formula: 'tan(theta) = Height / Ground Distance',
            voiceEn: 'Since Height is Opposite and Ground Distance is Adjacent, tan(theta) = Height / Distance solves most tower problems!',
            voiceUr: 'بلندی عمود اور زمینی فاصلہ قاعدہ ہوتا ہے، اس لیے زیادہ تر سوالوں میں ٹین تھیٹا استعمال ہوتا ہے۔',
            voiceUrRoman: 'Height Opposite aur ground distance Adjacent hota hai, isliye zyada tar tan theta kaam aata hai.'
          },
          {
            heading: 'Watch Out for Observer Height!',
            text: 'If a 1.5 m tall boy holds a clinometer, add his 1.5 m eye height to the triangle’s top part to get TOTAL building height!',
            formula: 'Total Height = Triangle Opposite + Observer Eye Height',
            voiceEn: 'Careful! If the observer’s eye height is given (like 1.5 m), add it at the end to get total tower height!',
            voiceUr: 'احتیاط کریں: اگر دیکھنے والے کی بلندی دی ہو تو آخر میں کل بلندی کے لیے اسے جمع ضرور کریں۔',
            voiceUrRoman: 'Ihtiyat karein: agar observer ki height (jaise 1.5 m) di ho toh aakhir mein use jama zaroor karein!'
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
            voiceEn: 'When looking DOWN from a cliff or roof, the Angle of Depression is always measured downward from the TOP horizontal.',
            voiceUr: 'جب بلندی سے نیچے کسی کشتی یا گاڑی کو دیکھیں تو اوپری افقی خط سے نیچے کا زاویہ زاویہ نزول ہوتا ہے۔',
            voiceUrRoman: 'Jab chhat se neeche kisi boat ya gaadi ko dekhein toh oopar ki horizontal line se neeche ka angle Angle of Depression hota hai.'
          },
          {
            heading: 'Common Mistake to NEVER Make',
            text: 'NEVER draw the angle of depression against the vertical tower wall! Always draw a horizontal dashed line outward from the observer’s eye first.',
            formula: 'ALWAYS measure from HORIZONTAL, never from vertical wall!',
            voiceEn: 'Never measure against the vertical wall — always draw the horizontal ceiling line at the observer’s eye first!',
            voiceUr: 'یہ غلطی کبھی نہ کریں: زاویہ ہمیشہ افقی خط کے ساتھ بنتا ہے، عمودی دیوار کے ساتھ نہیں۔',
            voiceUrRoman: 'Yeh ghalti kabhi na karein: angle hamesha horizontal line se banta hai, khadi deewar ke saath nahi!'
          },
          {
            heading: 'Use Z-Shape Alternate Interior Angles',
            text: 'Since top horizontal || flat ground, the Line of Sight makes a Z-shape! So Angle of Depression at top == Angle of Elevation from bottom!',
            formula: 'Top Angle of Depression  ==  Bottom Angle of Elevation (Z-rule)',
            voiceEn: 'Because top horizontal and ground are parallel, Alternate Interior Z-angles make Top Depression equal Bottom Elevation!',
            voiceUr: 'متبادلہ اندرونی زاویوں کی وجہ سے اوپر والا زاویہ نزول نیچے والے زاویہ صعود کے برابر ہوتا ہے۔',
            voiceUrRoman: 'Z-rule ke mutabiq oopar wala Angle of Depression neeche wale Angle of Elevation ke barabar hota hai!'
          },
          {
            heading: 'Solved Ship Distance Example',
            text: 'From a 75 m lighthouse, angle of depression to a ship is 45°. By Z-angle, elevation = 45°. tan(45°) = 1 => Distance = 75 m!',
            formula: '75 / d = tan(45°) = 1   =>   d = 75 m',
            voiceEn: 'From a 75 m cliff at 45° depression, Z-angle gives tan(45°) = 1, so ship distance is 75 m!',
            voiceUr: 'مثال: 75 میٹر بلند لائٹ ہاؤس سے 45 ڈگری پر جہاز کا فاصلہ بھی 75 میٹر آتا ہے۔',
            voiceUrRoman: '75 meter lighthouse se 45 degree par ship ka fasla bhi 75 meter aata hai!'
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
            voiceEn: 'Sanity check: walking closer increases the angle! The steeper angle (60°) always sits closer to the tower base.',
            voiceUr: 'ہمیشہ یاد رکھیں: ٹاور کے جتنے قریب آئیں گے زاویہ اتنا بڑا ہوگا، یعنی 60 ڈگری قریب اور 30 ڈگری دور۔',
            voiceUrRoman: 'Hamesha yaad rakhein: tower ke jitne qareeb aayenge angle utna bada hoga — 60 qareeb aur 30 door.'
          },
          {
            heading: 'Draw Two Overlapping Right Triangles',
            text: 'Both triangles share the SAME tower height h! Call the near base x and total far base (x + walk_distance).',
            formula: 'Near Triangle: h / x = tan(60°)   |   Far Triangle: h / (x + d) = tan(30°)',
            voiceEn: 'Both triangles share tower height h. Express h from each triangle using tan(60°) and tan(30°).',
            voiceUr: 'دونوں قائمۃ الزاویہ مثلثوں میں ٹاور کی بلندی h مشترک ہوتی ہے۔ دونوں سے h کی مساواتیں بنائیں۔',
            voiceUrRoman: 'Dono triangles mein tower height h mushtarak hoti hai. Dono ke liye tan equations likhein.'
          },
          {
            heading: 'Solve Using Exact tan Values (1/sqrt(3), 1, sqrt(3))',
            text: 'From near triangle, h = x*sqrt(3). Substitute into far triangle: x*sqrt(3) / (x + d) = 1 / sqrt(3) => 3x = x + d => d = 2x!',
            formula: '3x = x + d   =>   x = d / 2',
            voiceEn: 'Cross-multiplying sqrt(3) × sqrt(3) gives 3x = x + d, immediately solving x = d / 2!',
            voiceUr: 'دوسری مساوات میں رکھنے سے 3x برابر x جمع d بنتا ہے، جس سے x برابر d بٹا 2 آسانی سے نکلتا ہے۔',
            voiceUrRoman: 'Value rakhne se 3x = x + d banta hai, jis se x = d / 2 aasani se mil jaata hai!'
          },
          {
            heading: 'Use sqrt(3) = 1.732 Only at the Very End',
            text: 'Keep sqrt(3) symbolic as long as possible so square roots cancel neatly; multiply 1.732 only if a decimal answer is requested.',
            formula: 'Keep exact sqrt(3) until final line!',
            voiceEn: 'Keep sqrt(3) symbolic until the very last step — it often cancels out nicely!',
            voiceUr: 'بہتر ترکیب: جزر 3 کی اعشاری قیمت 1.732 بالکل آخر میں رکھیں کیونکہ اکثر یہ کٹ جاتا ہے۔',
            voiceUrRoman: 'Tip: sqrt(3) ki value 1.732 bilkul aakhir mein rakhein — aksar yeh beech mein hi cancel ho jaata hai.'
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
    tagline: 'Secant vs Tangent, Radius Perpendicular to Tangent & Equal External Tangents',
    color: 'tint-blue',
    summaryEn: 'Why does a bicycle wheel touch the flat road at one point at 90 degrees? Prove Theorem 10.1 and Theorem 10.2 with crystal-clear visuals!',
    summaryUr: {
      ur: 'سائیکل کا پہیہ سڑک کو صرف ایک نقطے پر چھوتا ہے، اسے مماس کہتے ہیں۔ رداس کا 90 ڈگری اصول اور بیرونی مماسوں کا برابر ہونا سیکھیں۔',
      roman: 'Wheel road ko sirf ek nuqte par chhoota hai — isay Tangent kehte hain! Radius 90 degree theorem aur bahar se do barabar tangents seekhein.'
    },
    vizType: 'circle-tangent',
    concepts: [
      {
        id: '10.1',
        sec: 'Section 10.2',
        title: 'Secant vs Tangent (0, 1, or 2 Touches)',
        animId: 'ch10_secant_tangent',
        realLife: 'A knife cutting right through a round pizza is a Secant (2 hits); a flat ruler just skimming the rim is a Tangent (1 touch)!',
        steps: [
          {
            heading: 'Case 1: Non-Intersecting Line (0 Points)',
            text: 'A line passing completely outside the circle has ZERO common points with it.',
            formula: '0 Common Points -> Non-Intersecting Line',
            voiceEn: 'Case 1: A line completely outside shares zero common points with the circle.',
            voiceUr: 'پہلی صورت: اگر خط دائرے سے باہر گزر جائے تو کوئی مشترک نقطہ نہیں ہوتا۔',
            voiceUrRoman: 'Pehli surat: agar line circle ke bahar se guzre toh 0 common points hote hain.'
          },
          {
            heading: 'Case 2: Secant (2 Points)',
            text: 'A line slicing cleanly through the inside of a circle cuts it at TWO distinct points — called a Secant!',
            formula: '2 Common Points -> Secant',
            voiceEn: 'Case 2: A line cutting straight through a circle intersects at two distinct points — called a Secant.',
            voiceUr: 'دوسری صورت: اگر خط دائرے کو دو نقاط پر کاٹے تو اسے قاطع خط یعنی سیکنٹ کہتے ہیں۔',
            voiceUrRoman: 'Doosri surat: agar line circle ko do points par kaate toh use Secant kehte hain.'
          },
          {
            heading: 'Case 3: Tangent (EXACTLY 1 Point)',
            text: 'A line skimming the edge at ONE unique Point of Contact is a Tangent! Only ONE tangent can pass through a given point on the circle.',
            formula: '1 Point of Contact -> Tangent (Max 2 parallel tangents!)',
            voiceEn: 'Case 3: A line grazing the circle at ONE single point is a Tangent! You can have at most 2 parallel tangents.',
            voiceUr: 'تیسری صورت: اگر خط دائرے کو صرف ایک نقطے پر چھوئے تو اسے مماس یعنی ٹینجنٹ کہتے ہیں۔',
            voiceUrRoman: 'Teesri surat: agar line circle ko sirf ek point par chhooye toh use Tangent kehte hain.'
          },
          {
            heading: 'How Many Tangents From Where?',
            text: 'Point INSIDE circle: 0 tangents. Point ON circle: 1 tangent. Point OUTSIDE circle: exactly 2 tangents!',
            formula: 'Inside: 0  |  On circle: 1  |  Outside: 2 tangents',
            voiceEn: 'Count rule: 0 tangents from inside, 1 from on the rim, and 2 from any outside point!',
            voiceUr: 'یاد رکھیں: دائرے کے اندر سے صفر، کنارے پر ایک، اور بیرونی نقطے سے دو مماس کھینچے جا سکتے ہیں۔',
            voiceUrRoman: 'Yaad rakhein: circle ke andar se 0, rim par 1, aur bahari nuqte se 2 tangents khinche ja sakte hain!'
          }
        ]
      },
      {
        id: '10.2',
        sec: 'Section 10.2',
        title: 'Theorem 10.1: Tangent Perpendicular to Radius at Contact',
        animId: 'ch10_perp_radius',
        realLife: 'Whenever a problem shows a tangent touching a circle, your brain should immediately draw a 90° box at the contact point!',
        steps: [
          {
            heading: 'Take Any Other Point Q on the Tangent',
            text: 'Let tangent XY touch circle at P. Pick ANY other point Q on line XY. Since Q cannot lie inside the circle, Q lies OUTSIDE it!',
            formula: 'OQ > OP (radius) for every Q != P',
            voiceEn: 'Every point Q != P on the tangent lies outside the circle, making OQ strictly longer than radius OP.',
            voiceUr: 'مماس پر نقطہ تماس P کے علاوہ کوئی بھی نقطہ Q دائرے سے باہر ہوتا ہے، اس لیے OQ رداس OP سے بڑا ہے۔',
            voiceUrRoman: 'Tangent par P ke ilawa koi bhi doosra point Q circle se bahar hota hai, isliye OQ radius OP se bada hai.'
          },
          {
            heading: 'Shortest Distance = Perpendicular!',
            text: 'Because OP is the SHORTEST distance from centre O to line XY, geometry proves OP MUST be perpendicular (90°) to XY!',
            formula: 'Theorem 10.1: OP ⊥ XY  (angle OPQ = 90°)',
            voiceEn: 'Since the shortest segment from a point to a line is perpendicular, radius OP is 90° to the tangent!',
            voiceUr: 'جیومیٹری کے مطابق مرکز سے سب سے کم فاصلہ عمود ہوتا ہے، پس رداس مماس پر 90 ڈگری بناتا ہے۔',
            voiceUrRoman: 'Sab se chhota fasla 90 degree par hota hai, isliye radius OP tangent par perpendicular hota hai!'
          },
          {
            heading: 'Pythagoras Unlocks Right Triangle OPQ',
            text: 'Immediately angle OPQ = 90°, so Hypotenuse is OQ (from centre to external point)! Use Pythagoras: OQ^2 = OP^2 + PQ^2.',
            formula: 'r^2 + (Tangent)^2 = (Centre Distance)^2',
            voiceEn: 'With 90° at P, OQ is the hypotenuse! Use r^2 + tangent^2 = distance_from_centre^2.',
            voiceUr: '90 ڈگری بنتے ہی فیثاغورث لاگو ہوتا ہے: رداس مربع جمع مماس مربع برابر مرکز سے فاصلہ کا مربع۔',
            voiceUrRoman: '90 degree milte hi Pythagoras lagta hai: r^2 + tangent^2 = OQ^2.'
          },
          {
            heading: 'Quick Check: r = 5 cm, OQ = 13 cm',
            text: 'Tangent PQ = sqrt(13^2 - 5^2) = sqrt(169 - 25) = sqrt(144) = 12 cm!',
            formula: '5-12-13 Right Triangle -> PQ = 12 cm',
            voiceEn: 'If radius is 5 cm and OQ is 13 cm, Pythagoras gives tangent length PQ = 12 cm.',
            voiceUr: 'اگر رداس 5 اور فاصلہ 13 ہو تو فیثاغورث سے مماس کی لمبائی 12 سینٹی میٹر آتی ہے۔',
            voiceUrRoman: 'Agar radius 5 aur OQ = 13 ho toh tangent ki lambai PQ = 12 cm aati hai.'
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
            voiceEn: 'Draw tangents PA and PB from outside point P, and join radii OA and OB (both making 90° angles).',
            voiceUr: 'بیرونی نقطہ P سے دو مماس PA اور PB کھینچیں۔ دونوں رداسوں پر 90 ڈگری کے زاویے بنتے ہیں۔',
            voiceUrRoman: 'Bahari nuqte P se do tangents PA aur PB khinchein; A aur B par 90 degree angles bante hain.'
          },
          {
            heading: 'Prove △OAP ≅ △OBP by RHS Congruence',
            text: 'Right angle: 90° = 90°. Hypotenuse: OP = OP (shared!). Side: OA = OB (radii!). Therefore by RHS, the two triangles are exact clones!',
            formula: '△OAP ≅ △OBP  (by RHS Congruence)',
            voiceEn: 'By RHS congruence (90°, shared hypotenuse OP, equal radii OA = OB), triangles OAP and OBP are congruent!',
            voiceUr: 'RHS اصول کے تحت دونوں مثلث OAP اور OBP متماثل ہیں کیونکہ وتر OP مشترک اور رداس OA برابر OB ہے۔',
            voiceUrRoman: 'RHS congruence se dono triangles OAP aur OBP congruent hain kyunki OP mushtarak aur OA = OB hai.'
          },
          {
            heading: 'Theorem 10.2: PA = PB & Symmetric Angles',
            text: 'By CPCT: Tangent lengths PA = PB! Plus, line OP bisects BOTH angle APB and central angle AOB!',
            formula: 'PA = PB   |   angle APO = angle BPO   |   angle AOP = angle BOP',
            voiceEn: 'Hence PA = PB! Also, line OP evenly splits both the tip angle APB and central angle AOB.',
            voiceUr: 'ثابت ہوا کہ بیرونی نقطے سے کھینچے گئے دونوں مماس PA اور PB لمبائی میں ہمیشہ برابر ہوتے ہیں۔',
            voiceUrRoman: 'Sabit hua ke dono tangents PA aur PB ki lambai hamesha barabar hoti hai!'
          },
          {
            heading: 'Quad AOBP Angle Sum = 360° Shortcut',
            text: 'Since two corners are 90° + 90° = 180°, the remaining two angles MUST be supplementary: angle AOB + angle APB = 180°!',
            formula: 'angle AOB + angle APB = 180°',
            voiceEn: 'Handy shortcut: in kite OAPB, central angle AOB + tangent tip angle APB ALWAYS equals 180°!',
            voiceUr: 'آسان نتیجہ: مرکزی زاویہ AOB اور مماسی زاویہ APB کا مجموعہ ہمیشہ 180 ڈگری ہوتا ہے۔',
            voiceUrRoman: 'Aasaan shortcut: angle AOB + angle APB hamesha 180 degree hota hai!'
          }
        ]
      }
    ],
    formulas: [
      'A tangent touches a circle at ONE single point.',
      'Theorem 10.1: Tangent perpendicular to Radius at the point of contact (90°).',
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
    summaryUr: {
      ur: 'پیزا کے ٹکڑے کو سیکٹر کہتے ہیں۔ تھیٹا بٹا 360 کے فارمولے سے قوس کی لمبائی، سیکٹر کا رقبہ اور قطعہ دائرہ نکالنا سیکھیں۔',
      roman: 'Pizza ke slice ko Sector kehte hain! Theta / 360 fraction se arc length, sector area aur segment area nikaalna seekhein.'
    },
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
            voiceEn: 'A full circle holds 360°. Any slice of central angle theta is simply the fraction (theta / 360) of the whole!',
            voiceUr: 'مکمل دائرہ 360 ڈگری کا ہوتا ہے۔ تھیٹا زاویے کا ٹکڑا پورے دائرے کا تھیٹا بٹا 360 واں حصہ ہے۔',
            voiceUrRoman: 'Poora circle 360 degree ka hota hai. Theta angle ka slice kul circle ka (theta / 360) hissa hai.'
          },
          {
            heading: 'Sector Area Formula (Pizza Slice)',
            text: 'Take fraction (theta / 360) of full circle area pi * r^2!',
            formula: 'Area of Sector = (theta / 360) × pi × r^2',
            voiceEn: 'Multiply the circle area by fraction (theta / 360): Sector Area = (theta / 360) × pi × r^2.',
            voiceUr: 'سیکٹر کا رقبہ معلوم کرنے کے لیے تھیٹا بٹا 360 کو پائی r مربع سے ضرب دیں۔',
            voiceUrRoman: 'Sector Area = (theta / 360) zarb pi r^2!'
          },
          {
            heading: 'Arc Length Formula (Pizza Crust)',
            text: 'Need only the curved rim length? Take the SAME fraction (theta / 360) of circumference 2 * pi * r!',
            formula: 'Length of Arc = (theta / 360) × 2 × pi × r',
            voiceEn: 'For curved rim length, multiply full circumference by the same fraction: Arc = (theta / 360) × 2 × pi × r.',
            voiceUr: 'قوس کی لمبائی کے لیے تھیٹا بٹا 360 کو محیط 2 پائی r سے ضرب دیں۔',
            voiceUrRoman: 'Arc ki lambai ke liye (theta / 360) zarb 2 pi r karein.'
          },
          {
            heading: 'Special Quarter Circle (Quadrant, 90°)',
            text: 'When theta = 90°, 90/360 = 1/4, so Area of Quadrant = (1/4) × pi × r^2!',
            formula: 'Quadrant (90°) Area = (pi × r^2) / 4',
            voiceEn: 'A 90-degree quadrant is 1/4th of a circle, so its area is simply (pi × r^2) / 4.',
            voiceUr: 'دائرے کے چوتھائی حصے یعنی 90 ڈگری کواڈرینٹ کا رقبہ پائی r مربع بٹا 4 ہوتا ہے۔',
            voiceUrRoman: '90 degree quadrant circle ka chauthai hissa hota hai, iska area (pi * r^2) / 4 hai.'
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
            voiceEn: 'A clock minute hand sweeps 360° in 60 minutes -> 6° per minute! So in 5 minutes, theta = 30°.',
            voiceUr: 'گھڑی کی منٹ والی سوئی 1 منٹ میں 6 ڈگری گھومتی ہے، پس 5 منٹ میں 30 ڈگری کا زاویہ بنتا ہے۔',
            voiceUrRoman: 'Ghadi ki minute hand 1 minute mein 6 degree ghoomti hai, toh 5 minute mein 30 degree banta hai!'
          },
          {
            heading: 'Major Sector = Circle - Minor Sector',
            text: 'Once you cut a minor slice of angle theta, the giant leftover pizza is the Major Sector with angle (360° - theta)!',
            formula: 'Major Sector Area = pi*r^2 - Minor Sector  (or (360-theta)/360 * pi*r^2)',
            voiceEn: 'Major Sector is everything remaining: subtract Minor Sector from full circle, or use angle (360° - theta).',
            voiceUr: 'بڑا سیکٹر معلوم کرنے کے لیے پورے دائرے کے رقبے میں سے چھوٹا سیکٹر تفریق کر دیں۔',
            voiceUrRoman: 'Major Sector ke liye poore circle ke area mein se minor sector tafreeq kar dein.'
          },
          {
            heading: 'Brooch, Fan Blades & Wiper Problems',
            text: 'Equal sectors around a circle? Divide 360° by number of parts (e.g., 8 umbrella ribs -> 360/8 = 45° each; 10 brooch sectors -> 36° each)!',
            formula: 'n Equal Sectors  =>  theta = 360° / n',
            voiceEn: 'For equal wedges like umbrella ribs or fan sectors, divide 360° by total wedges n to get theta!',
            voiceUr: 'اگر دائرے کو برابر حصوں میں بانٹا گیا ہو تو 360 کو حصوں کی تعداد سے تقسیم کر کے تھیٹا نکالیں۔',
            voiceUrRoman: 'Barabar hisson ke liye 360 ko kul hisson n se taqseem karke theta nikaalein.'
          },
          {
            heading: 'Super Shortcut Linking Arc & Sector',
            text: 'If Arc length l and radius r are given (without angle!), Sector Area is simply 1/2 × l × r — just like a triangle!',
            formula: 'Sector Area = (1/2) × Arc Length l × Radius r',
            voiceEn: 'Handy shortcut: Sector Area = (1/2) × l × r works like base-times-height for curved pizza slices!',
            voiceUr: 'اگر قوس کی لمبائی l اور رداس r معلوم ہو تو سیکٹر کا رقبہ سیدھا 1/2 ضرب l ضرب r سے نکل آتا ہے۔',
            voiceUrRoman: 'Shortcut: agar arc l aur radius r pata ho toh Sector Area seedha 1/2 zarb l zarb r hota hai!'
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
            voiceEn: 'A Segment is the region trapped between a straight chord AB and the curved arc — NOT the whole pizza wedge!',
            voiceUr: 'وتر اور قوس کے درمیان گھرا ہوا حصہ قطعہ دائرہ یعنی سیگمنٹ کہلاتا ہے۔',
            voiceUrRoman: 'Chord aur arc ke darmiyan wala hissa Segment kehlata hai.'
          },
          {
            heading: 'Visual Subtraction: Sector - △OAB',
            text: 'Look at the pizza slice OAB. It consists of △OAB + Minor Segment! Remove △OAB, and ONLY the Minor Segment stays!',
            formula: 'Area(Minor Segment) = Area(Sector OAB) - Area(△OAB)',
            voiceEn: 'To isolate the Minor Segment, simply take the full Sector OAB and subtract the inner Triangle OAB!',
            voiceUr: 'چھوٹے قطعہ کا رقبہ نکالنے کے لیے سیکٹر کے رقبے میں سے اندرونی مثلث OAB کا رقبہ تفریق کریں۔',
            voiceUrRoman: 'Minor Segment ka area nikaalne ke liye Sector OAB mein se andar wala Triangle OAB tafreeq karein!'
          },
          {
            heading: 'How to Find Area(△OAB) Easily',
            text: 'Three easy cases: 90° right triangle => (1/2)*r^2. 60° equilateral triangle => (sqrt(3)/4)*r^2. General theta => (1/2)*r^2*sin(theta) or split into two right triangles!',
            formula: '90°: (1/2)r^2  |  60°: (sqrt(3)/4)r^2  |  General: (1/2)r^2*sin(theta)',
            voiceEn: 'Find Triangle OAB quickly: (1/2)r^2 for 90°, (sqrt(3)/4)r^2 for 60°, or drop a perpendicular for 120°!',
            voiceUr: 'مثلث کا رقبہ: 90 ڈگری کے لیے 1/2 r مربع اور 60 ڈگری کے لیے جزر 3 بٹا 4 ضرب r مربع استعمال کریں۔',
            voiceUrRoman: 'Triangle OAB ka area: 90 degree ke liye (1/2)r^2 aur 60 degree ke liye (sqrt(3)/4)r^2 istemal karein.'
          },
          {
            heading: 'Major Segment by Subtracting from Circle',
            text: 'Never compute Major Segment from scratch — just take Full Circle Area minus Minor Segment Area!',
            formula: 'Major Segment = pi*r^2 - Area(Minor Segment)',
            voiceEn: 'Always get Major Segment by subtracting Minor Segment from the full circle area pi*r^2!',
            voiceUr: 'بڑے قطعہ کا رقبہ معلوم کرنے کے لیے پورے دائرے کے رقبے میں سے چھوٹا قطعہ تفریق کر دیں۔',
            voiceUrRoman: 'Major Segment ke liye poore circle mein se minor segment tafreeq kar dein!'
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
    summaryEn: 'Glue real 3D solids together — like ice-cream cones, medicine capsules, and hollow bowls! Know when hidden faces disappear (Surface Area) vs when spaces add (Volume).',
    summaryUr: {
      ur: 'جب تین جہتی شکلیں آپس میں جڑتی ہیں تو سطحی رقبے میں صرف ظاہری سطح گنتے ہیں، جبکہ حجم ہمیشہ سیدھا جمع ہوتا ہے۔',
      roman: 'Jab 3D shapes judti hain toh Surface Area mein sirf bahari satah ginte hain, jabke Volume hamesha seedha jama hota hai.'
    },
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
            voiceEn: 'Think of painting! Hidden glued circular joints between two solids NEVER count toward Surface Area.',
            voiceUr: 'سنہرا اصول: سطحی رقبے کا مطلب صرف وہ بیرونی حصے ہیں جن پر رنگ کیا جا سکے، اندرونی چھپے جوڑ شامل نہیں ہوتے۔',
            voiceUrRoman: 'Sunehra usool: Surface Area ka matlab sirf bahari satah hai, andar chipke hue faces shamil nahi hote.'
          },
          {
            heading: 'Capsule Example: 2 Hemispheres + Cylinder',
            text: 'A capsule has 2 curved hemispherical caps + 1 curved cylinder pipe: Total SA = CSA(Cylinder) + 2 × CSA(Hemisphere)!',
            formula: 'Capsule SA = 2*pi*r*h + 2*(2*pi*r^2)',
            voiceEn: 'For a medicine capsule, add only the exposed curved surfaces: Cylinder CSA + two Hemisphere CSAs!',
            voiceUr: 'کیپسول میں درمیان کا بیلن اور دونوں سروں کے دو نصف کرے شامل ہیں، پس صرف ان کی خم دار سطحوں کو جمع کریں۔',
            voiceUrRoman: 'Capsule mein darmiyan cylinder aur dono taraf 2 hemispheres ki curved surfaces ko jama karein.'
          },
          {
            heading: 'Spinning Top & Scooped Cavity',
            text: 'Spinning top toy = CSA(Cone) + CSA(Hemisphere). Surprised by a hemisphere hollowed OUT of a wooden cube? Its Surface Area INCREASES: Cube TSA - Circle Base + Hemisphere CSA!',
            formula: 'Hollowed Block SA = TSA(Cube) - pi*r^2 + 2*pi*r^2 = TSA + pi*r^2',
            voiceEn: 'When a hemisphere is carved out of a cube, remove the circular opening pi*r^2 but ADD the curved bowl inside (+ 2*pi*r^2)!',
            voiceUr: 'اگر مکعب میں سے نصف کرہ کھودا جائے تو سطحی رقبہ بڑھ جاتا ہے: مکعب کے رقبے میں پائی r مربع کا اضافہ ہوتا ہے۔',
            voiceUrRoman: 'Cube mein se hemisphere khodne par Surface Area badh jaata hai: Cube TSA - pi*r^2 + 2*pi*r^2.'
          },
          {
            heading: 'Watch Cylinder Height vs Total Capsule Length',
            text: 'In capsule problems, cylinder height h = Total Length - 2r (because two hemisphere caps of thickness r each sit at both ends)!',
            formula: 'Cylinder h = Total Length - 2r',
            voiceEn: 'Always subtract the two hemispherical cap radii (Total Length - 2r) to find the cylinder’s true height h!',
            voiceUr: 'دھیان رکھیں: کیپسول کی کل لمبائی میں سے دونوں سروں کا 2r تفریق کر کے بیلن کی لمبائی نکالیں۔',
            voiceUrRoman: 'Khayal rakhein: capsule ki kul lambai mein se 2r tafreeq karke cylinder ki height h nikaalein.'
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
            voiceEn: 'Unlike surface area, solid volumes always add directly: Volume(Total) = Volume(Part 1) + Volume(Part 2)!',
            voiceUr: 'حجم میں کوئی چیز چھپتی نہیں، اس لیے دو جڑی ہوئی اشکال کا کل حجم دونوں کے حجموں کو جمع کر کے ملتا ہے۔',
            voiceUrRoman: 'Volume mein kuch nahi chhupta, isliye kul volume dono hisson ke volumes ko jama karke milta hai!'
          },
          {
            heading: 'Glass Bump / Pen-Stand Depressions -> Subtract!',
            text: 'If a wooden pen stand has 4 conical holes carved out, or a glass has a raised bottom dome: Apparent Volume - Displaced Volume!',
            formula: 'Net Capacity = Outer Volume - Carved/Raised Inner Volume',
            voiceEn: 'When material is carved out or displaced (like conical pen holes), subtract the carved volume from the outer solid.',
            voiceUr: 'اگر گلاس کی تہہ میں ابھار ہو یا لکڑی میں گڑھے بنے ہوں تو ظاہری حجم میں سے اندرونی حجم تفریق کریں۔',
            voiceUrRoman: 'Agar glass mein ubhar ho ya holes khode gaye hon toh outer volume mein se inner volume tafreeq karein.'
          },
          {
            heading: 'Cone is 1/3rd of Same-Base Cylinder!',
            text: 'Imagine pouring water from a Cone into a Cylinder of the SAME radius r and height h — it takes EXACTLY 3 cones to fill 1 cylinder!',
            formula: 'Vol(Cone) = (1/3) × pi × r^2 × h',
            voiceEn: 'A cone holds exactly 1/3rd the volume of a cylinder with the same base radius and height!',
            voiceUr: 'مخروط کا حجم یکساں بنیاد اور بلندی والے بیلن کے حجم کا ایک تہائی یعنی 1/3 ہوتا ہے۔',
            voiceUrRoman: 'Cone ka volume barabar base aur height wale cylinder ka ek tihai (1/3) hota hai!'
          },
          {
            heading: 'Sphere vs Hemisphere',
            text: 'Full Sphere Volume = (4/3)*pi*r^3. Cut cleanly in half -> Hemisphere Volume = (2/3)*pi*r^3!',
            formula: 'Sphere = (4/3)*pi*r^3   |   Hemisphere = (2/3)*pi*r^3',
            voiceEn: 'A full sphere has volume (4/3)*pi*r^3; cutting it in half gives hemisphere volume (2/3)*pi*r^3.',
            voiceUr: 'مکمل کرہ کا حجم 4/3 پائی r مکعب اور نصف کرہ کا حجم 2/3 پائی r مکعب ہوتا ہے۔',
            voiceUrRoman: 'Sphere ka volume (4/3)pi r^3 aur Hemisphere ka (2/3)pi r^3 hota hai.'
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
            voiceEn: 'Remember: Cone Curved Surface Area pi*r*l uses slant height l = sqrt(r^2 + h^2), while Volume uses vertical height h!',
            voiceUr: 'مخروط کے سطحی رقبے میں ترچھی بلندی l اور حجم میں عمودی بلندی h استعمال ہوتی ہے۔',
            voiceUrRoman: 'Cone ke surface area mein slant height l = sqrt(r^2 + h^2) aur volume mein vertical height h lagti hai.'
          },
          {
            heading: 'Cylinder: Unrolled Label Sheet',
            text: 'Peel a soup can label flat: it opens into a rectangle of width 2*pi*r and height h! So CSA = 2*pi*r*h, TSA = 2*pi*r(r + h).',
            formula: 'Cylinder CSA = 2*pi*r*h  |  Vol = pi*r^2*h',
            voiceEn: 'Unrolling a cylinder label forms a rectangle of size 2*pi*r by h, giving CSA = 2*pi*r*h.',
            voiceUr: 'بیلن کی خم دار سطح کا رقبہ 2 پائی r h اور حجم پائی r مربع h ہوتا ہے۔',
            voiceUrRoman: 'Cylinder ka CSA = 2*pi*r*h aur Volume = pi*r^2*h hota hai.'
          },
          {
            heading: 'Sphere & Hemisphere Surface Areas',
            text: 'Sphere has only 1 curved shell: 4*pi*r^2. Cut in half: Curved bowl CSA = 2*pi*r^2, plus flat circular lid = 3*pi*r^2 TSA!',
            formula: 'Sphere = 4*pi*r^2  |  Hemisphere CSA = 2*pi*r^2  |  TSA = 3*pi*r^2',
            voiceEn: 'Sphere SA is 4*pi*r^2; Hemisphere curved bowl is 2*pi*r^2, and adding its circular flat lid makes TSA = 3*pi*r^2.',
            voiceUr: 'کرہ کا سطحی رقبہ 4 پائی r مربع، نصف کرہ کا خم دار رقبہ 2 پائی r مربع اور کل رقبہ 3 پائی r مربع ہے۔',
            voiceUrRoman: 'Sphere SA 4*pi*r^2, Hemisphere CSA 2*pi*r^2 aur flat lid mila kar TSA 3*pi*r^2 hota hai.'
          },
          {
            heading: 'Factor Out Common pi*r Before Multiplying!',
            text: 'Before putting pi = 22/7, factor out pi*r or pi*r^2 from BOTH solids! That turns 5 multiplications into just 1 clean step!',
            formula: 'e.g. pi*r*l + 2*pi*r*h = pi*r(l + 2h)',
            voiceEn: 'Pro shortcut: factor out pi*r or pi*r^2 first before plugging in 22/7 to avoid messy decimal rounding!',
            voiceUr: 'حساب آسان بنانے کے لیے پہلے پائی r مشترک لیں اور بالکل آخر میں 22/7 کی قیمت رکھیں۔',
            voiceUrRoman: 'Shortcut: pehle common pi*r bahar nikaalein, bilkul aakhir mein pi = 22/7 rakhein!'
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
    summaryUr: {
      ur: 'جماعتی جدول سے اوسط یعنی مین، عادہ یعنی موڈ اور وسطانیہ یعنی میڈین آسانی سے نکالیں اور تینوں کا آپسی رشتہ سمجھیں۔',
      roman: 'Grouped tables se Mean (ausat), Mode aur Median nikaalna aur 3 Median = Mode + 2 Mean ka rishta samjhein!'
    },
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
            voiceEn: 'Represent each class interval by its midpoint xi = (Lower + Upper) / 2.',
            voiceUr: 'ہر جماعتی وقفے کا درمیانی نقطہ xi نکالنے کے لیے نچلی اور اوپری حد کو جمع کر کے 2 پر تقسیم کریں۔',
            voiceUrRoman: 'Har class interval ka mid-point xi = (Lower + Upper) / 2 nikaalein!'
          },
          {
            heading: 'Method 1: Direct Method',
            text: 'Multiply each midpoint xi by its frequency fi, add them all, and divide by total students N = sum(fi).',
            formula: 'Mean = sum(fi × xi) / sum(fi)',
            voiceEn: 'Direct Method: Mean = sum(fi × xi) / sum(fi). Best when numbers are small!',
            voiceUr: 'براہ راست طریقے میں fi کو xi سے ضرب دے کر سب کو جمع کریں اور کل تعداد سے تقسیم کر دیں۔',
            voiceUrRoman: 'Direct method: Mean = sum(fi * xi) / sum(fi). Chhote numbers ke liye sab se behtar!'
          },
          {
            heading: 'Method 2: Assumed Mean (Shrink Large Numbers!)',
            text: 'Guess a middle class mark as Assumed Mean a, find differences di = xi - a, then add back mean of di!',
            formula: 'Mean = a + sum(fi × di) / sum(fi),   di = xi - a',
            voiceEn: 'Assumed Mean Method shifts values by subtracting a, shrinking big calculations before adding a back.',
            voiceUr: 'مفروضہ اوسط طریقے میں درمیانی قدر a کو تفریق کر کے بڑے اعداد کو چھوٹا بنا دیا جاتا ہے۔',
            voiceUrRoman: 'Assumed Mean method mein a ko tafreeq karke di = xi - a nikaalte hain taake hisab chhota ho jaye.'
          },
          {
            heading: 'Method 3: Step-Deviation (Smallest Possible Numbers!)',
            text: 'When class widths h are equal, divide di by h to get tiny numbers ui = (xi - a) / h like -2, -1, 0, 1, 2!',
            formula: 'Mean = a + h × [sum(fi × ui) / sum(fi)]',
            voiceEn: 'Step-Deviation divides by equal class width h, turning big midpoints into -2, -1, 0, 1, 2!',
            voiceUr: 'اسٹیپ ڈیوی ایشن میں یکساں چوڑائی h سے تقسیم کر کے اعداد کو منفی 2، منفی 1، 0، 1، 2 بنا لیا جاتا ہے۔',
            voiceUrRoman: 'Step-Deviation sab se tez hai: ui = (xi - a)/h karne se numbers -2, -1, 0, 1, 2 ban jaate hain!'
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
            voiceEn: 'Find the interval with the largest frequency — that tallest bar is your Modal Class with frequency f1!',
            voiceUr: 'جدول میں جس جماعت کا تعدد سب سے زیادہ ہو وہ عادہ کی جماعت یعنی موڈل کلاس کہلاتی ہے۔',
            voiceUrRoman: 'Table mein jis class ki frequency sab se zyada ho wahi Modal Class (f1) hai!'
          },
          {
            heading: 'Identify Neighbors f0 and f2',
            text: 'Think 0 -> 1 -> 2 in order! f0 is the frequency BEFORE Modal Class, f1 is AT Modal Class, and f2 is AFTER Modal Class.',
            formula: 'f0 (Before)   ->   f1 (Peak!)   ->   f2 (After)',
            voiceEn: 'Remember the sequence f0 -> f1 -> f2: f0 precedes the peak, f1 is the peak, f2 follows the peak.',
            voiceUr: 'ترتیب یاد رکھیں f0، f1، f2: f1 سب سے بڑا، f0 اس سے پہلے اور f2 اس کے بعد کا تعدد ہے۔',
            voiceUrRoman: 'Tarteeb yaad rakhein f0 -> f1 -> f2: f1 peak hai, f0 us se pehle aur f2 us ke baad wala!'
          },
          {
            heading: 'Read the Formula Around (f1 - f0)',
            text: 'Mode sits slightly pulled toward whichever neighbor bar is taller: Mode = l + [(f1 - f0) / (2f1 - f0 - f2)] × h.',
            formula: 'Mode = l + [(f1 - f0) / (2*f1 - f0 - f2)] × h',
            voiceEn: 'Mode = l + [(f1 - f0) / (2f1 - f0 - f2)] × h, where l is lower limit and h is class width.',
            voiceUr: 'عادہ برابر ہے l جمع (f1 منفی f0) بٹا (2 f1 منفی f0 منفی f2) ضرب h۔',
            voiceUrRoman: 'Mode = l + [(f1 - f0) / (2*f1 - f0 - f2)] zarb h.'
          },
          {
            heading: 'Sanity Check After Solving',
            text: 'Your final Mode MUST lie strictly INSIDE the Modal Class limits! (e.g., if Modal Class is 30–40, Mode must be between 30 and 40).',
            formula: 'Always check:  l <= Mode <= l + h',
            voiceEn: 'Instant check: your computed Mode must always fall inside the chosen Modal Class interval!',
            voiceUr: 'تصدیق کے لیے دیکھیں کہ آپ کا جواب عادہ کی جماعت کی حدود کے اندر ہی آنا چاہیے۔',
            voiceUrRoman: 'Check zaroor karein ke aapka Mode jawab Modal Class ki hadon ke andar hi aana chahiye!'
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
            voiceEn: 'Build the Cumulative Frequency (cf) column by adding frequencies downward until you reach total N.',
            voiceUr: 'وسطانیہ کے لیے اوپر سے نیچے تعدد جمع کرتے ہوئے مجموعی تعدد cf کا کالم بنائیں۔',
            voiceUrRoman: 'Median ke liye oopar se neeche frequencies jama karke Cumulative Frequency (cf) column banayein.'
          },
          {
            heading: 'Step 2: Locate n/2 -> Median Class & Previous cf',
            text: 'Compute n/2. Find the first cf JUST GREATER than n/2 -> that row is the Median Class (lower limit l, frequency f). Crucial: take cf of the PREVIOUS row above!',
            formula: 'Pick Median Class where cf > n/2  (Take cf from row ABOVE!)',
            voiceEn: 'Find the first row with cf > n/2 to get l and f — then take cf from the row strictly ABOVE it!',
            voiceUr: 'n بٹا 2 سے ٹھیک بڑا cf وسطانی جماعت بتاتا ہے، لیکن فارمولے میں cf اس کے ایک سطر اوپر والا لیا جاتا ہے۔',
            voiceUrRoman: 'n/2 se just bada cf Median Class batata hai, lekin formula mein cf us se ek row OOPAR wala lete hain!'
          },
          {
            heading: 'Step 3: Apply the Median Formula',
            text: 'Plug l, n/2, previous cf, f, and width h into the formula.',
            formula: 'Median = l + [((n/2) - cf) / f] × h',
            voiceEn: 'Median = l + [((n/2) - cf) / f] × h.',
            voiceUr: 'وسطانیہ کا فارمولا ہے: l جمع (n بٹا 2 منفی cf) بٹا f ضرب h۔',
            voiceUrRoman: 'Median = l + [((n/2) - cf) / f] zarb h.'
          },
          {
            heading: 'Step 4: The Empirical Magic Bridge',
            text: 'Know ANY two of Mean, Median, Mode? Find the third in 1 line: 3 Median = Mode + 2 Mean!',
            formula: '3 × Median = Mode + 2 × Mean',
            voiceEn: 'Empirical bridge: 3 Median = Mode + 2 Mean lets you find any missing average from the other two!',
            voiceUr: 'تینوں اوسطوں کا تجرباتی رشتہ: 3 وسطانیہ برابر عادہ جمع 2 اوسط۔',
            voiceUrRoman: 'Empirical rishta: 3 Median = Mode + 2 Mean se kisi bhi teesre ko fauran nikaala ja sakta hai!'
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
    summaryUr: {
      ur: 'موقع یا امکان کو ریاضی میں صفر سے ایک کے پیمانے پر ناپیں۔ سکے، لڈو کا دانہ اور 52 تاش کے پتوں کے تمام سوال سیکھیں۔',
      roman: 'Probability ko maths mein 0 se 1 ke scale par naapein! Sikka, dice aur 52 playing cards ke saare sawal seekhein.'
    },
    vizType: 'prob-sim',
    concepts: [
      {
        id: '14.1',
        sec: 'Section 14.2',
        title: 'Theoretical Probability & 0-to-1 Scale',
        animId: 'ch14_formula',
        realLife: 'Tossing a fair coin or spinning a board spinner — every outcome is equally likely before you spin!',
        steps: [
          {
            heading: 'Equally Likely Outcomes',
            text: 'When a fair die rolls, 1, 2, 3, 4, 5, and 6 have the exact same chance! We say all outcomes are equally likely.',
            formula: 'Fair Coin -> {H, T}   |   Fair Die -> {1, 2, 3, 4, 5, 6}',
            voiceEn: 'A fair coin or die gives every outcome an equally likely chance of happening.',
            voiceUr: 'منصفانہ سکے یا پانسے میں ہر نتیجے کے آنے کا امکان برابر ہوتا ہے۔',
            voiceUrRoman: 'Fair coin ya die mein har outcome ke aane ka chance bilkul barabar hota hai.'
          },
          {
            heading: 'The Master Probability Formula',
            text: 'Probability P(E) = (Number of outcomes Favourable to E) / (Total number of possible outcomes).',
            formula: 'P(E) = Favourable Outcomes / Total Outcomes',
            voiceEn: 'One core ratio solves everything: P(E) equals favourable outcomes divided by total possible outcomes.',
            voiceUr: 'امکان کا بنیادی فارمولا: موافق نتائج کی تعداد تقسیم کل ممکنہ نتائج کی تعداد۔',
            voiceUrRoman: 'Probability ka bunyadi formula: Favourable outcomes taqseem Total outcomes!'
          },
          {
            heading: 'Impossible (0) vs Sure (1) Events',
            text: 'Rolling 7 on a standard die is IMPOSSIBLE -> P = 0! Rolling a number less than 7 is SURE -> P = 1!',
            formula: 'Impossible Event: P = 0   |   Sure Event: P = 1',
            voiceEn: 'Impossible events have probability 0; certain (sure) events have probability 1.',
            voiceUr: 'ناممکن واقعے کا امکان صفر ہوتا ہے، جبکہ یقینی واقعے کا امکان ایک ہوتا ہے۔',
            voiceUrRoman: 'Impossible event ki probability 0 aur Sure event ki probability 1 hoti hai.'
          },
          {
            heading: 'The Ironclad 0 to 1 Boundary',
            text: 'Probability can NEVER be negative and can NEVER exceed 1 (100%)! So 1.5 or -0.2 can NEVER be a probability.',
            formula: '0 <= P(E) <= 1   ALWAYS!',
            voiceEn: 'Probability ALWAYS stays between 0 and 1 inclusive — negative numbers or numbers above 1 are impossible!',
            voiceUr: 'امکان کبھی منفی نہیں ہو سکتا اور نہ ہی 1 سے زیادہ ہو سکتا ہے، یہ ہمیشہ 0 اور 1 کے درمیان رہتا ہے۔',
            voiceUrRoman: 'Probability hamesha 0 aur 1 ke darmiyan rehti hai — kabhi negative ya 1 se badi nahi ho sakti!'
          }
        ]
      },
      {
        id: '14.2',
        sec: 'Section 14.2',
        title: 'Complementary Events: P(E) + P(not E) = 1',
        animId: 'ch14_complement',
        realLife: 'If rain has a 0.35 chance today, NO rain has 1 - 0.35 = 0.65 chance — because either it rains or it does not!',
        steps: [
          {
            heading: 'Either E Happens, OR Not-E Happens',
            text: 'Suppose a bag holds 3 Red balls and 5 Blue balls. Every draw is either Red OR Not-Red — no third option exists!',
            formula: 'P(E) + P(not E) = 1',
            voiceEn: 'An event either occurs or does not occur, so their probabilities always add to 1: P(E) + P(not E) = 1.',
            voiceUr: 'کسی واقعے کے ہونے اور نہ ہونے کے امکانات کا مجموعہ ہمیشہ 1 ہوتا ہے۔',
            voiceUrRoman: 'Kisi event ke hone aur na hone ki probabilities ka majmua hamesha 1 hota hai!'
          },
          {
            heading: 'Flip Instantly: P(not E) = 1 - P(E)',
            text: 'If P(Winning) = 0.05, then P(Not Winning) = 1 - 0.05 = 0.95! Notice "Not-E" is written with a bar over E.',
            formula: 'P(not E) = 1 - P(E)',
            voiceEn: 'If P(E) = 0.05, simply subtract from 1 to find P(not E) = 0.95.',
            voiceUr: 'اگر جیتنے کا امکان 0.05 ہے تو نہ جیتنے کا امکان 1 میں سے تفریق کر کے 0.95 ملتا ہے۔',
            voiceUrRoman: 'Agar P(E) = 0.05 hai toh P(not E) = 1 - 0.05 = 0.95 milta hai.'
          },
          {
            heading: 'Why Sum of All Elementary Probabilities = 1',
            text: 'Add probabilities of every single simple outcome (like P(Red) + P(Blue) + P(Green)): the total ALWAYS equals 1!',
            formula: 'P(E1) + P(E2) + ... + P(En) = 1',
            voiceEn: 'Summing the probabilities of all elementary outcomes of an experiment always gives 1.',
            voiceUr: 'کسی تجربے کے تمام بنیادی نتائج کے امکانات کو جمع کرنے پر ہمیشہ 1 آتا ہے۔',
            voiceUrRoman: 'Tamam bunyadi outcomes ki probabilities jama karne par hamesha 1 banta hai.'
          },
          {
            heading: 'Smart "At Least One" Trick',
            text: 'Need probability of "at least one defective pen" or "at least one Head"? Instead of counting 7 cases, just compute 1 - P(NONE)!',
            formula: 'P(At least one) = 1 - P(None)',
            voiceEn: 'Fastest shortcut: P(at least one) is always 1 minus P(none)!',
            voiceUr: 'کم از کم ایک کا امکان نکالنے کے لیے 1 میں سے کوئی نہیں کا امکان تفریق کر دیں۔',
            voiceUrRoman: 'Fast trick: P(at least one) nikaalne ke liye 1 mein se P(none) tafreeq karein!'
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
            voiceEn: 'Two coins give 4 outcomes {HH, HT, TH, TT}; two dice give 36 pairs (6 doubles => 6/36 = 1/6).',
            voiceUr: 'دو سکوں کے 4 نتائج اور دو پانسوں کے 36 جوڑے بنتے ہیں۔',
            voiceUrRoman: 'Do coins ke 4 outcomes {HH, HT, TH, TT} aur do dice ke 6*6 = 36 pairs bante hain.'
          },
          {
            heading: 'Inside a 52-Card Deck: 4 Suits of 13',
            text: 'Total 52 cards = 26 RED (13 Hearts + 13 Diamonds) + 26 BLACK (13 Spades + 13 Clubs). Each suit has 13 cards!',
            formula: '52 = 26 Red (Hearts, Diamonds) + 26 Black (Spades, Clubs)',
            voiceEn: 'A 52-card deck splits cleanly into 26 Red (Hearts & Diamonds) and 26 Black (Spades & Clubs) — 13 per suit!',
            voiceUr: '52 تاش کے پتوں میں 26 سرخ اور 26 سیاہ پتے ہوتے ہیں، ہر رنگ میں 13 پتے ہیں۔',
            voiceUrRoman: '52 cards mein 26 Red (Hearts, Diamonds) aur 26 Black (Spades, Clubs) hote hain — har suit mein 13 cards!'
          },
          {
            heading: 'Face Cards = 12 (King, Queen, Jack ONLY!)',
            text: 'Watch the classic trap: Ace (A) is NOT a face card! Only K, Q, J have faces — 3 per suit × 4 suits = 12 Face Cards total (6 red, 6 black)!',
            formula: '12 Face Cards (4K + 4Q + 4J)   |   4 Aces (NOT face cards!)',
            voiceEn: 'Classic exam trap: Aces are NOT face cards! Only King, Queen, and Jack are face cards -> 12 total!',
            voiceUr: 'اہم نکتہ: یکہ فیس کارڈ نہیں ہوتا! صرف بادشاہ، ملکہ اور غلام مل کر کل 12 فیس کارڈز ہوتے ہیں۔',
            voiceUrRoman: 'Aham baat: Ace face card NAHI hota! Sirf King, Queen aur Jack mila kar 12 face cards hote hain.'
          },
          {
            heading: 'Quick Card Probability Checks',
            text: 'Red King (Heart K, Diamond K): 2/52 = 1/26! Queen of Hearts: 1/52! Spade: 13/52 = 1/4! Non-Ace: 48/52 = 12/13!',
            formula: 'Red King: 2/52 = 1/26  |  Any Ace: 4/52 = 1/13',
            voiceEn: 'Try them: Red King = 2/52 = 1/26, Queen of Hearts = 1/52, any Spade = 13/52 = 1/4!',
            voiceUr: 'سرخ بادشاہ کا امکان 2/52 یعنی 1/26، اور کسی بھی یکے کا امکان 4/52 یعنی 1/13 ہوتا ہے۔',
            voiceUrRoman: 'Red King = 2/52 = 1/26, Queen of Hearts = 1/52 aur koi bhi Spade = 13/52 = 1/4!'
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
