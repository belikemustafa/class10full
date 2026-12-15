# Maths Buddy — Interactive Class 10 & Foundation Maths Explorer

An animated, kid-friendly Maths learning website built directly from the **Class 10 Mathematics Part I & Part II Textbooks (2026–27)** — written in **100% pure English everywhere**, with an optional **Urdu Voice Translation (`ur-PK`)** mode inside the Voice Tutor when you explicitly click **Translate Voice to Urdu** or switch the voice toggle.

## Highlights

- **Chapter Concept Studio (All 14 Class 10 Chapters)**: Clicking any chapter card opens a dedicated Concept Studio explaining **every single textbook concept** step by step with custom **SVG Concept Animations** synced to the Voice Tutor (`Play Animated Lesson`, `Prev / Next Step`, Concept Playlist, plus Interactive Playground, Formulas & Textbook Examples, and Chapter Quiz).
- **100% English Text & Default Voice**: All headings, formulas, tables, calculator labels, and captions are clean English, with English voice active by default.
- **Optional Urdu Voice Translation**: Only when explicitly requested (`Translate Voice to Urdu`, `Translate Step to Urdu`, or switching `Voice: English` -> `Voice: Urdu Translation`), the tutor reads the translation aloud using a native Urdu voice (`ur-PK` / `ur-IN`) with automatic Roman Urdu voice fallback while keeping on-screen captions in clear English.
- **All Basic Maths Concepts**: Numbers & Place Value, BODMAS Order, Fractions & Decimals, Percentages & Ratios, Squares & Roots, Algebra Balance Scale, Basic Geometry & Pythagoras, and Number Line — each with mini-quizzes and audio explanations.
- **How Multiplication & Division Work Lab**: Interactive sliders and 3 visual modes for multiplication (Grid Array, Equal Bags, Number-Line Runner) + Fair-Sharing Cookie bowls and Euclid's Remainder Check for division.
- **2 to 12 Multiplication Tables Trainer**: Full 2–12 table selector, single-row & full-table voice chant, optional Urdu voice chant button, plus streak-tracked speed quiz.
- **Smart Kid & Class 10 Calculator**: Supports `+`, `-`, `×`, `÷`, powers, percentages, `sqrt()`, `sin`/`cos`/`tan` in degrees, `pi`, keyboard input, calculation history, and spoken answers.
- **5 Custom Animated Buddies**: `walking-orange.svg`, `loader-cat.svg`, `run-cycle.svg`, `moods.json`, and lazy-loaded `cat-laughing.svg`.

## Project Structure

- [index.html](index.html) — Main single-page app shell, tabs, accessible dialogs
- [css/styles.css](css/styles.css) — Claymorphism theme, Concept Theater layout, keyframe animations
- [js/data/basics-data.js](js/data/basics-data.js) — Foundation concepts & quizzes
- [js/data/chapters-data.js](js/data/chapters-data.js) — All 14 Class 10 chapters, 42 step-by-step concepts, formulas, examples & quizzes
- [js/concept-animator.js](js/concept-animator.js) — Step-by-step animated SVG theater renderer for every Class 10 concept
- [js/chapter-visuals.js](js/chapter-visuals.js) — Interactive SVG playgrounds for all 14 chapters
- [js/voice-agent.js](js/voice-agent.js) — English-default Voice Tutor + on-demand Urdu voice translation & Lottie `moods.json` controller
- [js/mult-div-lab.js](js/mult-div-lab.js) — Multiplication & Division interactive lab
- [js/tables-trainer.js](js/tables-trainer.js) — 2 to 12 Tables trainer & quiz
- [js/calculator.js](js/calculator.js) — Safe expression parser & talking calculator
- [js/app.js](js/app.js) — Navigation, Basics view, Concept Studio controller, Quizzes & Stars
