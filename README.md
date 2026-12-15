# Ganit Mitra (गणित मित्र) — Class 10 Maths Fun

An interactive, kid-friendly Mathematics learning web application built from the uploaded **Class 10 Mathematics Part I & Part II (2026–27)** textbooks and custom animations.

## Features

- **Hindi Voice Tutor (`गणित मित्र`)**: Uses the browser's Web Speech API (`hi-IN` preferred, with English fallback and live Hindi/English captions), speed selector, sentence-level playback, custom Read Aloud box, and an interactive **Moods.json** Lottie avatar.
- **All Basic Maths Concepts (8 Modules)**: Number Family, BODMAS, Fractions & Decimals, Ratios & Percentages, Squares & Roots, Algebra Balance Scale, Basic Geometry & Pythagoras, and Number Line Integers—each with live micro-demos and quick checks.
- **How Multiplication & Division Work Lab**: Interactive sliders and step-by-step animations showing Baskets/Groups, Number-Line Runner jumps, Array Grids with Order Swap (`A×B = B×A`), Fair-Sharing Bowls, and Repeated Subtraction with Remainders (`Dividend = Divisor × Quotient + Remainder`).
- **Multiplication Tables 2 to 12**: Click-to-hear rows, full 2–12 matrix view, `×10 / ×12` toggle, authentic **Hindi Pahada chanting**, and a 10-question Speed Quiz.
- **All 14 Class 10 Textbook Chapters (Part I & II)**:
  - **Part I**: 1. Real Numbers, 2. Polynomials, 3. Pair of Linear Equations, 4. Quadratic Equations, 5. Arithmetic Progressions, 6. Triangles, 7. Coordinate Geometry.
  - **Part II**: 8. Introduction to Trigonometry, 9. Some Applications of Trigonometry, 10. Circles, 11. Areas Related to Circles, 12. Surface Areas and Volumes, 13. Statistics, 14. Probability.
  - Every chapter has Hindi & English explanations, an interactive visualizer, key formulas, worked textbook examples, and a 3-question quiz.
- **Smart Kid & Class 10 Calculator**: Arithmetic plus `√`, `x²`, `x³`, `π`, and degree-based `sin`, `cos`, `tan` with keyboard support, history, and Hindi spoken answers.
- **5 Custom Animations Included**: `walking-orange.svg`, `loader-cat.svg`, `run-cycle.svg`, `moods.json`, and lazy-loaded `cat-laughing.svg`.

## Local Preview

```bash
python -m http.server 8765
```

Then open `http://localhost:8765` in your browser.
