/* ==========================================================================
   All Basic Maths Concepts (8 Foundational Modules with Hindi TTS & Micro-demos)
   ========================================================================== */
window.BASICS_DATA = [
  {
    id: 'number-family',
    badge: 'Foundation 1',
    tint: 'tint-blue',
    title: 'Number Family (संख्याओं का परिवार)',
    en: 'Numbers live in nested families! Natural numbers (1, 2, 3...) count objects. Add 0 to get Whole numbers. Add negative numbers (-1, -2...) to get Integers. Fractions like p/q (q ≠ 0) are Rational numbers, while numbers like √2 and π that never end or repeat are Irrational!',
    hi: 'संख्याओं का अपना एक प्यारा परिवार है! गिनती की संख्याएँ 1, 2, 3 प्राकृत संख्याएँ हैं। शून्य मिलाने पर पूर्ण संख्याएँ बनती हैं। ऋणात्मक संख्याएँ जोड़ने पर पूर्णांक बनते हैं। भिन्न p/q परिमेय संख्याएँ हैं और √2, π अपरिमेय संख्याएँ कहलाती हैं।',
    example: 'Natural: 1, 2, 3 | Whole: 0, 1, 2 | Integers: -2, -1, 0, 1, 2 | Prime: 2, 3, 5, 7, 11',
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
    hi: 'जब सवाल में कई चिह्न एक साथ हों, तो सही क्रम अपनाएँ: पहले कोष्ठक (Bracket), फिर घात (Of/Orders), फिर भाग और गुणा, और अंत में जोड़ और घटाव करें!',
    example: 'In 4 + 3 × 2: multiply first (3 × 2 = 6), then add (4 + 6 = 10), NOT (4+3)×2 = 14!',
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
    title: 'Fractions & Decimals (भिन्न और दशमलव)',
    en: 'A fraction shows equal parts of a whole! Top number = Numerator (parts taken). Bottom number = Denominator (total equal parts). Divide top by bottom to turn any fraction into a decimal.',
    hi: 'भिन्न का मतलब है किसी पूरी चीज़ के बराबर हिस्से! ऊपर वाली संख्या अंश (Numerator) बताती है कितने हिस्से लिए, और नीचे वाली संख्या हर (Denominator) बताती है कुल कितने बराबर हिस्से हैं।',
    example: '3/4 of a pizza = 3 slices out of 4 = 0.75 = 75%',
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
    title: 'Ratios & Percentages (अनुपात और प्रतिशत)',
    en: 'A Ratio compares two quantities (like 2 : 3). Percentage means "per 100" (%). To convert a fraction to %, multiply by 100!',
    hi: 'अनुपात दो चीज़ों की तुलना करता है, जैसे 2 : 3। प्रतिशत का मतलब है हर 100 में से कितना हिस्सा! भिन्न को प्रतिशत में बदलने के लिए 100 से गुणा करें।',
    example: '25 out of 100 squares = 25/100 = 25% = 1 : 4 ratio.',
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
    title: 'Squares, Cubes & Roots (वर्ग, घन और मूल)',
    en: 'Squaring a number means multiplying it by itself (n² = n × n), like building a square tile grid! Square root (√) asks: which side length makes that area?',
    hi: 'किसी संख्या का वर्ग करने का मतलब है उसे खुद से गुणा करना, जैसे बराबर टाइलों का वर्ग बनाना! वर्गमूल (√) इसका उल्टा है — वह बताता है कि वर्ग की एक भुजा कितनी लंबी है।',
    example: '5² = 5 × 5 = 25, so √25 = 5. Similarly 3³ = 3 × 3 × 3 = 27.',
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
    title: 'Algebra Balance Scale (बीजगणित तराज़ू)',
    en: 'A variable like x is just a mystery box holding a number! An equation is like a weighing scale: whatever you add, subtract, multiply, or divide on one side, do the exact same on the other side.',
    hi: 'बीजगणित में x एक जादुई डिब्बा है जिसमें कोई संख्या छिपी है! समीकरण एक तराज़ू की तरह होता है — दोनों तरफ एक जैसा जोड़ें या घटाएँ ताकि तराज़ू बराबर रहे।',
    example: 'If x + 5 = 12, subtract 5 from both sides → x = 7!',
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
    title: 'Basic Geometry & Pythagoras (ज्यामिति)',
    en: 'Angles inside any triangle always add up to 180°. Perimeter is the boundary length around a shape, and Area is the space inside. In a right triangle, a² + b² = c²!',
    hi: 'किसी भी त्रिभुज के तीनों कोणों का जोड़ हमेशा 180 डिग्री होता है! परिमाप बाहरी घेरा है और क्षेत्रफल अंदर की जगह। समकोण त्रिभुज में पाइथागोरस प्रमेय a² + b² = c² लागू होता है।',
    example: 'A 3 cm by 4 cm right triangle always has hypotenuse √(3² + 4²) = √25 = 5 cm!',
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
    title: 'Positive & Negative Numbers (संख्या रेखा)',
    en: 'Think of a number line like an elevator: 0 is ground floor, positive (+) goes UP/RIGHT, and negative (−) goes DOWN/LEFT. Two minus signs multiplied together (− × −) turn into a plus (+)!',
    hi: 'संख्या रेखा को एक लिफ्ट की तरह समझें: शून्य ज़मीन है, धन (+) ऊपर या दाएँ जाता है और ऋण (−) नीचे या बाएँ जाता है। दो ऋण चिह्नों का गुणा हमेशा धन (+) बन जाता है!',
    example: '−3 + 5 = +2 (start at −3, jump 5 steps right to land on +2).',
    demoType: 'number-line',
    quiz: {
      question: 'What is (−4) × (−3)?',
      options: ['−12', '12', '−7', '7'],
      answer: 1,
      explain: 'Negative times negative equals positive: 4 × 3 = +12!'
    }
  }
];
