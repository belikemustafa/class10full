# Ganit Mitra — Interactive Class 10 & Foundation Maths Explorer

An animated, kid-friendly Maths learning website built directly from the **Class 10 Mathematics Part I & Part II Textbooks (2026–27)** — featuring **100% English letters across the entire UI** with a warm **Hindi Voice Tutor (`hi-IN`)** that explains concepts naturally aloud in Romanized Hinglish or Simple English.

## Highlights

- **Chapter Concept Studio (All 14 Class 10 Chapters)**: Clicking any chapter card opens a dedicated Concept Studio explaining **every single textbook concept** step by step with custom **SVG Concept Animations** synced to the Hindi Voice Tutor (`Play Animated Lesson`, `Prev / Next Step`, Concept Playlist, plus Interactive Playground, Formulas & Textbook Examples, and Chapter Quiz).
- **Zero Hindi/Devanagari Script**: Every label, formula, tip, table chant, and voice caption uses clear English letters so kids who understand spoken Hindi but prefer reading English script never get stuck.
- **Hindi Voice Agent (`hi-IN`)**: Web Speech API (`window.speechSynthesis`) paired with a live **Lottie** tutor avatar (`moods.json`), speed control (`0.75x`, `0.95x`, `1.15x`), Hinglish / Simple English voice toggle, and interactive Ask Tutor doubts drawer.
- **All Basic Maths Concepts**: Numbers & Place Value, Addition & Subtraction, Fractions & Decimals, Percentages & Ratios, Integers & Number Line, BODMAS Order, Basic Geometry & Angles, and Area & Perimeter — each with mini-quizzes and audio explanations.
- **How Multiplication & Division Work Lab**: Interactive sliders and 3 visual modes for multiplication (Grid Array, Equal Bags, Number-Line Runner) + Fair-Sharing Laddoo bowls and Euclid's Remainder Check for division.
- **2 to 12 Multiplication Tables Trainer**: Full 2–12 table selector, single-row & full-table Hindi voice chant, plus streak-tracked speed quiz.
- **Smart Kid & Class 10 Calculator**: Supports `+`, `-`, `×`, `÷`, powers, percentages, `sqrt()`, `sin`/`cos`/`tan` in degrees, `pi`, keyboard input, calculation history, and spoken answers.
- **5 Custom Animated Buddies**: `walking-orange.svg`, `loader-cat.svg`, `run-cycle.svg`, `moods.json`, and lazy-loaded `cat-laughing.svg`.

## Project Structure

- [index.html](index.html) — Main single-page app shell, tabs, accessible dialogs
- [css/styles.css](css/styles.css) — Claymorphism theme, Concept Theater layout, keyframe animations
- [js/data/basics-data.js](js/data/basics-data.js) — Foundation concepts & quizzes
- [js/data/chapters-data.js](js/data/chapters-data.js) — All 14 Class 10 chapters, 44+ step-by-step concepts, formulas, examples & quizzes
- [js/concept-animator.js](js/concept-animator.js) — Step-by-step animated SVG theater renderer for every Class 10 concept
- [js/chapter-visuals.js](js/chapter-visuals.js) — Interactive SVG playgrounds for all 14 chapters
- [js/voice-agent.js](js/voice-agent.js) — Hindi Voice Tutor (`hi-IN`) + Lottie `moods.json` controller
- [js/mult-div-lab.js](js/mult-div-lab.js) — Multiplication & Division interactive lab
- [js/tables-trainer.js](js/tables-trainer.js) — 2 to 12 Tables trainer & quiz
- [js/calculator.js](js/calculator.js) — Safe expression parser & talking calculator
- [js/app.js](js/app.js) — Navigation, Basics view, Concept Studio controller, Quizzes & Stars
