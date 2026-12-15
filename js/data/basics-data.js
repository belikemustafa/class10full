/* ==========================================================================
   All Basic Maths Concepts (8 Foundational Modules — English letters + Hinglish Voice)
   ========================================================================== */
window.BASICS_DATA = [
  {
    id: 'number-family',
    badge: 'Foundation 1',
    tint: 'tint-blue',
    title: 'Number Family (Natural, Whole, Integers, Rational & Prime)',
    en: 'Numbers live in nested families! Natural numbers (1, 2, 3...) count objects. Add 0 to get Whole numbers. Add negative numbers (-1, -2...) to get Integers. Fractions like p/q (q ≠ 0) are Rational numbers, while numbers like √2 and π that never end or repeat are Irrational!',
    hi: 'Numbers ek family ki tarah hote hain! Counting numbers 1, 2, 3 Natural numbers hain. Zero add karne par Whole numbers bante hain. Minus numbers add karne par Integers bante hain. p/q wale fractions Rational hote hain aur √2 jaise numbers Irrational kehlate hain!',
    example: 'Natural: 1, 2, 3 | Whole: 0, 1, 2 | Integers: -2, -1, 0, 1, 2 | Prime: 2, 3, 5, 7, 11',
    easyTip: 'Think of boxes inside boxes: Natural fits inside Whole, which fits inside Integers, which fits inside Rational!',
    demoType: 'number-classify',
    quiz: {
      question: 'Which is the smallest even prime number?',
      options: ['1', '2', '4', '0'],
      answer: 1,
      explain: '2 is the only even prime number because it has only two factors: 1 and 2!'
    }
  },
  {
    id: 'bodmas',
    badge: 'Foundation 2',
    tint: 'tint-amber',
    title: 'BODMAS / Order of Operations',
    en: 'When an expression has +, −, ×, ÷ and brackets, solve in order: Brackets first, then Orders (powers/roots), Division & Multiplication (left to right), and finally Addition & Subtraction.',
    hi: 'Jab ek sawaal mein kai signs hon, toh BODMAS order follow karein: pehle Brackets, phir Orders ya powers, phir Divide aur Multiply left to right, aur aakhir mein Add aur Subtract!',
    example: 'In 4 + 3 × 2: multiply first (3 × 2 = 6), then add (4 + 6 = 10), NOT (4+3)×2 = 14!',
    easyTip: 'Brackets are VIPs — always solve what is inside brackets first!',
    demoType: 'bodmas-stepper',
    quiz: {
      question: 'What is the value of 10 − 2 × 3 + 4?',
      options: ['28', '8', '16', '2'],
      answer: 1,
      explain: 'Multiply first: 2 × 3 = 6. Then left to right: 10 − 6 + 4 = 8.'
    }
  },
  {
    id: 'fractions-decimals',
    badge: 'Foundation 3',
    tint: 'tint-pink',
    title: 'Fractions & Decimals',
    en: 'A fraction shows equal parts of a whole! Top number = Numerator (parts taken). Bottom number = Denominator (total equal parts). Divide top by bottom to turn any fraction into a decimal.',
    hi: 'Fraction ka matlab hai kisi poori cheez ke barabar hisse! Upar wala number Numerator batata hai kitne hisse liye, aur neeche wala Denominator batata hai total kitne barabar hisse hain!',
    example: '3/4 of a pizza = 3 slices out of 4 = 0.75 = 75%',
    easyTip: 'Divide Numerator by Denominator to jump smoothly from a fraction to a decimal!',
    demoType: 'fraction-pizza',
    quiz: {
      question: 'What is 3/4 written as a decimal?',
      options: ['0.25', '0.50', '0.75', '3.4'],
      answer: 2,
      explain: '3 divided by 4 is 0.75!'
    }
  },
  {
    id: 'ratios-percent',
    badge: 'Foundation 4',
    tint: 'tint-green',
    title: 'Ratios & Percentages',
    en: 'A Ratio compares two quantities (like 2 : 3). Percentage means "per 100" (%). To convert a fraction to %, multiply by 100!',
    hi: 'Ratio do cheezon ko compare karta hai, jaise 2 is to 3. Percent ka matlab hota hai har 100 mein se kitna hissa! Fraction ko percent mein badalne ke liye 100 se multiply karein.',
    example: '25 out of 100 squares = 25/100 = 25% = 1 : 4 ratio.',
    easyTip: 'Per-cent literally means "out of 100" (like 100 paise in 1 rupee)!',
    demoType: 'percent-grid',
    quiz: {
      question: 'If you score 18 out of 20 in Maths, what is your percentage?',
      options: ['80%', '85%', '90%', '95%'],
      answer: 2,
      explain: '(18 / 20) × 100 = 90%!'
    }
  },
  {
    id: 'squares-roots',
    badge: 'Foundation 5',
    tint: 'tint-blue',
    title: 'Squares, Cubes & Roots',
    en: 'Squaring a number means multiplying it by itself (n² = n × n), like building a square tile grid! Square root (√) asks: which side length makes that area?',
    hi: 'Kisi number ka square karne ka matlab hai usko khud se multiply karna, jaise ek square grid banana! Square root iska ulta hai — woh batata hai ki side ki length kitni hai!',
    example: '5² = 5 × 5 = 25, so √25 = 5. Similarly 3³ = 3 × 3 × 3 = 27.',
    easyTip: 'Memorising squares from 1² to 20² makes Class 10 chapters super fast!',
    demoType: 'square-tiles',
    quiz: {
      question: 'What is √144?',
      options: ['11', '12', '13', '14'],
      answer: 1,
      explain: '12 × 12 = 144, so √144 = 12!'
    }
  },
  {
    id: 'algebra-starter',
    badge: 'Foundation 6',
    tint: 'tint-amber',
    title: 'Algebra Balance Scale',
    en: 'A variable like x is just a mystery box holding a number! An equation is like a weighing scale: whatever you add, subtract, multiply, or divide on one side, do the exact same on the other side.',
    hi: 'Algebra mein x ek mystery box hai jisme ek number chhupa hai! Equation ek tarazoo jaisi hoti hai — dono taraf same operation karo taaki balance bana rahe!',
    example: 'If x + 5 = 12, subtract 5 from both sides → x = 7!',
    easyTip: 'To move a +5 across the = sign, it turns into −5 on the other side!',
    demoType: 'balance-scale',
    quiz: {
      question: 'If 2x + 4 = 14, what is x?',
      options: ['4', '5', '6', '9'],
      answer: 1,
      explain: 'Subtract 4 → 2x = 10. Divide by 2 → x = 5!'
    }
  },
  {
    id: 'basic-geometry',
    badge: 'Foundation 7',
    tint: 'tint-pink',
    title: 'Basic Geometry & Pythagoras',
    en: 'Angles inside any triangle always add up to 180°. Perimeter is the boundary length around a shape, and Area is the space inside. In a right triangle, a² + b² = c²!',
    hi: 'Kisi bhi triangle ke teeno angles ka sum hamesha 180 degrees hota hai! Perimeter boundary ki length hai aur Area andar ki jagah. Right triangle mein a square plus b square equals c square hota hai!',
    example: 'A 3 cm by 4 cm right triangle always has hypotenuse √(3² + 4²) = √25 = 5 cm!',
    easyTip: 'Remember the famous 3-4-5 right triangle! Double it to get 6-8-10!',
    demoType: 'angle-slider',
    quiz: {
      question: 'Two angles of a triangle are 50° and 60°. What is the third angle?',
      options: ['60°', '70°', '80°', '90°'],
      answer: 1,
      explain: '180° − (50° + 60°) = 70°!'
    }
  },
  {
    id: 'integers-line',
    badge: 'Foundation 8',
    tint: 'tint-green',
    title: 'Positive & Negative Numbers (Number Line)',
    en: 'Think of a number line like an elevator: 0 is ground floor, positive (+) goes UP/RIGHT, and negative (−) goes DOWN/LEFT. Two minus signs multiplied together (− × −) turn into a plus (+)!',
    hi: 'Number line ko ek lift ki tarah samjhein: 0 ground floor hai, plus upar ya right jaata hai aur minus neeche ya left! Do minus signs ka multiply hamesha plus ban jaata hai!',
    example: '−3 + 5 = +2 (start at −3, jump 5 steps right to land on +2).',
    easyTip: 'Same signs multiply to PLUS (+ × + = +, − × − = +). Different signs multiply to MINUS!',
    demoType: 'number-line',
    quiz: {
      question: 'What is (−4) × (−3)?',
      options: ['−12', '12', '−7', '7'],
      answer: 1,
      explain: 'Negative times negative equals positive: 4 × 3 = +12!'
    }
  }
];
