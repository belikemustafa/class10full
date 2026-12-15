/* ==========================================================================
   Maths Buddy — Main Application Controller & Chapter Concept Studio
   100% English UI & default speech + optional on-demand Urdu voice translation
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'maths_buddy_progress_v1';

  const state = {
    activeView: 'home', // 'home' | 'basics' | 'multdiv' | 'tables' | 'chapters' | 'calculator'
    studioOpen: false,
    activeChapterId: 1,
    activeConceptIdx: 0,
    activeStepIdx: 0,
    activeStudioTab: 'concepts', // 'concepts' | 'playground' | 'formulas' | 'quiz'
    chapterFilter: 'all',
    stars: 0,
    completedChapters: [],
    completedBasics: [],
    quizAnswers: {},
    playToken: 0,
    isAutoPlaying: false,
    autoPlayTimer: null
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.stars === 'number') state.stars = parsed.stars;
      if (Array.isArray(parsed.completedChapters)) state.completedChapters = parsed.completedChapters;
      if (Array.isArray(parsed.completedBasics)) state.completedBasics = parsed.completedBasics;
    } catch (_e) {
      // Ignore storage errors
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        stars: state.stars,
        completedChapters: state.completedChapters,
        completedBasics: state.completedBasics
      }));
    } catch (_e) {
      // Ignore storage errors
    }
    const badge = document.getElementById('star-count');
    if (badge) badge.textContent = String(state.stars);
  }

  function stopAutoPlay() {
    state.playToken += 1;
    state.isAutoPlaying = false;
    if (state.autoPlayTimer) {
      clearTimeout(state.autoPlayTimer);
      state.autoPlayTimer = null;
    }
    window.MathsVoice?.stop();
  }

  function showToast(msg) {
    const existing = document.getElementById('maths-buddy-toast');
    if (existing) existing.remove();
    const div = document.createElement('div');
    div.id = 'maths-buddy-toast';
    div.className = 'toast-msg';
    div.setAttribute('role', 'status');
    div.textContent = msg;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3500);
  }

  function openCelebration(titleText, bodyText) {
    const dlg = document.getElementById('celebration-dialog');
    if (!dlg) return;
    const img = dlg.querySelector('#celebration-cat-img');
    if (img && !img.getAttribute('src')) {
      img.setAttribute('src', img.dataset.src);
    }
    const t = dlg.querySelector('#celebration-title');
    const b = dlg.querySelector('#celebration-msg');
    if (t) t.textContent = titleText || 'Awesome! Great Job!';
    if (b) b.textContent = bodyText || 'You solved it! Keep collecting stars!';
    window.MathsVoice?.setMood('Laughing');
    if (typeof dlg.showModal === 'function') {
      dlg.showModal();
    }
  }

  function celebrate(msg) {
    openCelebration('Awesome! Great Job!', msg);
  }

  function addStar(count = 1) {
    state.stars += count;
    saveProgress();
  }

  function addStars(count, reason) {
    state.stars += count;
    saveProgress();
    openCelebration('Star Reward Earned!', `${reason} (+${count} Stars)`);
  }

  function switchView(viewName, updateHash = true) {
    const valid = ['home', 'basics', 'multdiv', 'tables', 'chapters', 'calculator'];
    if (!valid.includes(viewName)) viewName = 'home';
    if (state.isAutoPlaying) stopAutoPlay();
    state.activeView = viewName;

    document.querySelectorAll('.nav-tab[data-view]').forEach((tab) => {
      const selected = tab.dataset.view === viewName;
      tab.setAttribute('aria-selected', String(selected));
      tab.toggleAttribute('focusgroupstart', selected);
      if (selected) {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });

    document.querySelectorAll('.view-panel').forEach((panel) => {
      panel.hidden = panel.id !== `panel-${viewName}`;
    });

    if (updateHash) {
      history.replaceState(null, '', `#${viewName}`);
    }

    const titles = {
      home: 'Home | Maths Buddy Class 10 Maths Fun',
      basics: 'Basic Maths | Maths Buddy',
      multdiv: 'How Multiply & Divide Work | Maths Buddy',
      tables: '2 to 12 Tables | Maths Buddy',
      chapters: 'Class 10 Chapters Concept Studio | Maths Buddy',
      calculator: 'Smart Calculator | Maths Buddy'
    };
    document.title = titles[viewName] || titles.home;
  }

  /* ========================================================================
     BASICS SECTION
     ======================================================================== */
  function renderBasics() {
    const host = document.getElementById('basics-grid');
    if (!host || !Array.isArray(window.BASICS_DATA)) return;

    host.innerHTML = '';
    window.BASICS_DATA.forEach((item) => {
      const card = document.createElement('article');
      card.className = `clay-card ${item.tint || 'tint-blue'}`;

      const head = document.createElement('div');
      head.className = 'card-head';
      head.innerHTML = `
        <span class="pill-tag">${item.badge}</span>
        <h3>${item.title}</h3>
      `;

      const enP = document.createElement('p');
      enP.textContent = item.en;

      const exBox = document.createElement('div');
      exBox.className = 'formula-box';
      exBox.textContent = item.example;

      const tipBox = document.createElement('div');
      tipBox.className = 'tip-box';
      tipBox.innerHTML = `<strong>Easy Kid Tip:</strong> ${item.easyTip}`;

      const btnRow = document.createElement('div');
      btnRow.style.display = 'flex';
      btnRow.style.gap = '8px';
      btnRow.style.flexWrap = 'wrap';
      btnRow.style.marginTop = '12px';

      const speakBtn = document.createElement('button');
      speakBtn.type = 'button';
      speakBtn.className = 'btn btn-accent btn-sm';
      speakBtn.textContent = 'Listen Aloud';
      speakBtn.addEventListener('click', () => {
        window.MathsVoice?.speak(item.en, item.ur, { mood: 'Singing' });
      });

      const urduBtn = document.createElement('button');
      urduBtn.type = 'button';
      urduBtn.className = 'btn btn-soft btn-sm';
      urduBtn.textContent = 'Urdu Voice';
      urduBtn.addEventListener('click', () => {
        window.MathsVoice?.speakUrduNow(item.en, item.ur, { mood: 'Singing' });
      });

      btnRow.append(speakBtn, urduBtn);

      const quizWrap = document.createElement('div');
      quizWrap.className = 'quiz-card';
      quizWrap.style.marginTop = '14px';
      const qTitle = document.createElement('div');
      qTitle.style.fontWeight = '800';
      qTitle.style.marginBottom = '8px';
      qTitle.textContent = `Quick Check: ${item.quiz.question}`;
      quizWrap.appendChild(qTitle);

      const optsRow = document.createElement('div');
      optsRow.className = 'quiz-options';
      const fb = document.createElement('div');
      fb.className = 'quiz-feedback';
      fb.style.marginTop = '8px';
      fb.style.fontWeight = '700';

      const expectedAnswer = typeof item.quiz.answer === 'number'
        ? item.quiz.options[item.quiz.answer]
        : item.quiz.answer;

      item.quiz.options.forEach((opt) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'quiz-opt';
        b.textContent = opt;
        b.addEventListener('click', () => {
          optsRow.querySelectorAll('.quiz-opt').forEach((btn) => {
            btn.disabled = true;
            if (btn.textContent === expectedAnswer) btn.classList.add('is-correct');
          });
          if (opt === expectedAnswer) {
            b.classList.add('is-correct');
            fb.textContent = `Awesome! ${item.quiz.explain}`;
            fb.style.color = '#15803D';
            if (!state.completedBasics.includes(item.id)) {
              state.completedBasics.push(item.id);
              addStar(1);
            }
            window.MathsVoice?.speak(
              `Awesome! Correct answer! ${item.quiz.explain}`,
              {
                ur: `بہت خوب! بالکل درست جواب!`,
                roman: `Bahut khoob! Bilkul durust jawab!`
              },
              { mood: 'Laughing' }
            );
          } else {
            b.classList.add('is-wrong');
            fb.textContent = `Good try! Correct answer: ${expectedAnswer} — ${item.quiz.explain}`;
            fb.style.color = '#B91C1C';
            window.MathsVoice?.speak(
              `Good try! The answer is ${expectedAnswer}. ${item.quiz.explain}`,
              {
                ur: `کوئی بات نہیں! درست جواب ${expectedAnswer} ہے۔`,
                roman: `Koi baat nahi! Durust jawab ${expectedAnswer} hai.`
              },
              { mood: 'Hopeful' }
            );
          }
        });
        optsRow.appendChild(b);
      });

      quizWrap.appendChild(optsRow);
      quizWrap.appendChild(fb);

      card.append(head, enP, exBox, tipBox, btnRow, quizWrap);
      host.appendChild(card);
    });
  }

  /* ========================================================================
     CLASS 10 CHAPTERS OVERVIEW + DEDICATED CHAPTER CONCEPT STUDIO
     ======================================================================== */
  function openChapterStudio(chapterId) {
    stopAutoPlay();
    state.activeChapterId = Number(chapterId) || 1;
    state.activeConceptIdx = 0;
    state.activeStepIdx = 0;
    state.activeStudioTab = 'concepts';
    state.studioOpen = true;
    renderChapters();
    document.getElementById('chapter-detail-view')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function playLessonFromCurrentStep() {
    const ch = (window.CHAPTERS_DATA || []).find((c) => c.id === state.activeChapterId);
    if (!ch || !ch.concepts || !ch.concepts.length) return;
    const concept = ch.concepts[state.activeConceptIdx] || ch.concepts[0];
    const steps = concept.steps || [];
    if (!steps.length) return;

    if (state.activeStepIdx >= steps.length - 1) {
      state.activeStepIdx = 0;
    }

    stopAutoPlay();
    const token = ++state.playToken;
    state.isAutoPlaying = true;
    renderChapters();

    function speakCurrentAndAdvance() {
      if (!state.isAutoPlaying || token !== state.playToken) return;
      const step = steps[state.activeStepIdx];
      if (!step) {
        state.isAutoPlaying = false;
        renderChapters();
        return;
      }

      const playNext = () => {
        if (!state.isAutoPlaying || token !== state.playToken) return;
        if (state.activeStepIdx < steps.length - 1) {
          state.autoPlayTimer = setTimeout(() => {
            if (!state.isAutoPlaying || token !== state.playToken) return;
            state.activeStepIdx += 1;
            renderChapters();
            speakCurrentAndAdvance();
          }, 550);
        } else {
          state.isAutoPlaying = false;
          renderChapters();
        }
      };

      if (window.MathsVoice?.speak) {
        window.MathsVoice.speak(
          step.voiceEn,
          { ur: step.voiceUr, roman: step.voiceUrRoman },
          { mood: 'Singing', onEnd: playNext }
        );
      } else {
        playNext();
      }
    }

    speakCurrentAndAdvance();
  }

  function renderStudioConceptsTab(container, ch) {
    const concepts = ch.concepts || [];
    if (!concepts.length) {
      container.innerHTML = '<p>No concepts found for this chapter.</p>';
      return;
    }
    if (state.activeConceptIdx >= concepts.length) state.activeConceptIdx = 0;
    const concept = concepts[state.activeConceptIdx];
    const steps = concept.steps || [];
    if (state.activeStepIdx >= steps.length) state.activeStepIdx = 0;
    const step = steps[state.activeStepIdx] || { heading: '', text: '', formula: '', voiceEn: '', voiceUr: '', voiceUrRoman: '' };

    // Concept Playlist Bar
    const playlist = document.createElement('div');
    playlist.className = 'concept-playlist';
    playlist.setAttribute('role', 'list');
    playlist.setAttribute('aria-label', 'Chapter Concepts Playlist');

    concepts.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `concept-pill-btn ${idx === state.activeConceptIdx ? 'active' : ''}`;
      btn.innerHTML = `
        <span class="concept-pill-sec">${c.sec} · Concept ${idx + 1}/${concepts.length}</span>
        <span class="concept-pill-title">${c.title}</span>
      `;
      btn.addEventListener('click', () => {
        stopAutoPlay();
        state.activeConceptIdx = idx;
        state.activeStepIdx = 0;
        renderChapters();
      });
      playlist.appendChild(btn);
    });

    // Theater (Left SVG Stage + Right Step Panel)
    const theater = document.createElement('div');
    theater.className = 'concept-theater';

    const stageWrap = document.createElement('div');
    stageWrap.className = 'concept-stage-wrap';

    const buddyBadge = document.createElement('div');
    buddyBadge.className = 'concept-buddy-badge';
    buddyBadge.innerHTML = '<img src="assets/animations/walking-orange.svg" alt="Study Buddy">';

    const svgHost = document.createElement('div');
    svgHost.className = 'concept-svg-host';
    window.ConceptAnimator?.render(concept.animId, state.activeStepIdx, svgHost);

    const realLifeBox = document.createElement('div');
    realLifeBox.className = 'tip-box';
    realLifeBox.style.margin = '0';
    realLifeBox.innerHTML = `<strong>Real-Life Idea:</strong> ${concept.realLife}`;

    stageWrap.append(buddyBadge, svgHost, realLifeBox);

    // Step Panel
    const stepPanel = document.createElement('div');
    stepPanel.className = 'concept-step-panel';

    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'step-dots';
    steps.forEach((_st, sIdx) => {
      const dotBtn = document.createElement('button');
      dotBtn.type = 'button';
      dotBtn.className = `step-dot-btn ${sIdx === state.activeStepIdx ? 'active' : ''}`;
      dotBtn.textContent = `Step ${sIdx + 1}`;
      dotBtn.addEventListener('click', () => {
        stopAutoPlay();
        state.activeStepIdx = sIdx;
        renderChapters();
      });
      dotsWrap.appendChild(dotBtn);
    });

    const stepHeading = document.createElement('h4');
    stepHeading.style.margin = '0';
    stepHeading.style.fontSize = '1.22rem';
    stepHeading.textContent = step.heading;

    const stepText = document.createElement('p');
    stepText.style.margin = '0';
    stepText.style.fontSize = '0.98rem';
    stepText.textContent = step.text;

    const formulaPill = document.createElement('div');
    formulaPill.className = 'step-formula-pill';
    formulaPill.textContent = step.formula;

    const controls = document.createElement('div');
    controls.className = 'theater-controls';

    const autoBtn = document.createElement('button');
    autoBtn.type = 'button';
    autoBtn.className = state.isAutoPlaying ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm';
    autoBtn.textContent = state.isAutoPlaying ? 'Stop Lesson' : 'Play Animated Lesson';
    autoBtn.addEventListener('click', () => {
      if (state.isAutoPlaying) {
        stopAutoPlay();
        renderChapters();
      } else {
        playLessonFromCurrentStep();
      }
    });

    const listenStepBtn = document.createElement('button');
    listenStepBtn.type = 'button';
    listenStepBtn.className = 'btn btn-accent btn-sm';
    listenStepBtn.textContent = 'Listen Step';
    listenStepBtn.addEventListener('click', () => {
      stopAutoPlay();
      renderChapters();
      window.MathsVoice?.speak(
        step.voiceEn,
        { ur: step.voiceUr, roman: step.voiceUrRoman },
        { mood: 'Singing' }
      );
    });

    const urduStepBtn = document.createElement('button');
    urduStepBtn.type = 'button';
    urduStepBtn.className = 'btn btn-soft btn-sm';
    urduStepBtn.textContent = 'Translate Step to Urdu';
    urduStepBtn.addEventListener('click', () => {
      stopAutoPlay();
      renderChapters();
      window.MathsVoice?.speakUrduNow(
        step.voiceEn,
        { ur: step.voiceUr, roman: step.voiceUrRoman },
        { mood: 'Singing' }
      );
    });

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'btn btn-soft btn-sm';
    prevBtn.textContent = '<- Prev Step';
    prevBtn.disabled = state.activeStepIdx === 0;
    prevBtn.addEventListener('click', () => {
      stopAutoPlay();
      state.activeStepIdx = Math.max(0, state.activeStepIdx - 1);
      renderChapters();
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    if (state.activeStepIdx < steps.length - 1) {
      nextBtn.className = 'btn btn-secondary btn-sm';
      nextBtn.textContent = 'Next Step ->';
      nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        state.activeStepIdx += 1;
        renderChapters();
      });
    } else if (state.activeConceptIdx < concepts.length - 1) {
      nextBtn.className = 'btn btn-secondary btn-sm';
      nextBtn.textContent = 'Next Concept ->';
      nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        state.activeConceptIdx += 1;
        state.activeStepIdx = 0;
        renderChapters();
      });
    } else {
      nextBtn.className = 'btn btn-secondary btn-sm';
      nextBtn.textContent = 'Take Chapter Quiz ->';
      nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        state.activeStudioTab = 'quiz';
        renderChapters();
      });
    }

    controls.append(autoBtn, listenStepBtn, urduStepBtn, prevBtn, nextBtn);
    stepPanel.append(dotsWrap, stepHeading, stepText, formulaPill, controls);

    theater.append(stageWrap, stepPanel);
    container.append(playlist, theater);
  }

  function renderStudioQuizTab(container, ch) {
    const chKey = `ch_${ch.id}`;
    if (!state.quizAnswers[chKey]) state.quizAnswers[chKey] = {};
    const answeredMap = state.quizAnswers[chKey];

    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = '14px';

    ch.quiz.forEach((qObj, qIdx) => {
      const card = document.createElement('div');
      card.className = 'quiz-card';
      const qHead = document.createElement('div');
      qHead.style.fontWeight = '800';
      qHead.style.marginBottom = '10px';
      qHead.textContent = `Q${qIdx + 1}. ${qObj.q}`;
      card.appendChild(qHead);

      const optsRow = document.createElement('div');
      optsRow.className = 'quiz-options';
      const fb = document.createElement('div');
      fb.style.marginTop = '8px';
      fb.style.fontWeight = '700';

      const prevPick = answeredMap[qIdx];
      qObj.options.forEach((opt) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'quiz-opt';
        b.textContent = opt;
        if (prevPick !== undefined) {
          b.disabled = true;
          if (opt === qObj.a) b.classList.add('is-correct');
          else if (opt === prevPick) b.classList.add('is-wrong');
        }
        b.addEventListener('click', () => {
          answeredMap[qIdx] = opt;
          const allAnswered = ch.quiz.every((_, i) => answeredMap[i] !== undefined);
          if (opt === qObj.a) {
            window.MathsVoice?.speak(
              `Great job! Correct! ${qObj.why}`,
              {
                ur: `بہت خوب! بالکل درست جواب!`,
                roman: `Bahut khoob! Bilkul durust jawab!`
              },
              { mood: 'Laughing' }
            );
          } else {
            window.MathsVoice?.speak(
              `Look closely! The right answer is ${qObj.a}. ${qObj.why}`,
              {
                ur: `غور سے دیکھیں! درست جواب ${qObj.a} ہے۔`,
                roman: `Ghaur se dekhein! Durust jawab ${qObj.a} hai.`
              },
              { mood: 'Hopeful' }
            );
          }
          if (allAnswered && !state.completedChapters.includes(ch.id)) {
            state.completedChapters.push(ch.id);
            const score = ch.quiz.filter((qq, ii) => answeredMap[ii] === qq.a).length;
            addStars(3, `Completed Chapter ${ch.id}: ${ch.title} (${score}/${ch.quiz.length} right)`);
          } else {
            renderChapters();
          }
        });
        optsRow.appendChild(b);
      });

      if (prevPick !== undefined) {
        if (prevPick === qObj.a) {
          fb.textContent = `Awesome! ${qObj.why}`;
          fb.style.color = '#15803D';
        } else {
          fb.textContent = `Answer: ${qObj.a} — ${qObj.why}`;
          fb.style.color = '#B91C1C';
        }
      }

      card.append(optsRow, fb);
      list.appendChild(card);
    });

    container.appendChild(list);
  }

  function renderChapters() {
    const overviewHead = document.getElementById('chapters-overview-header');
    const grid = document.getElementById('chapters-cards-grid');
    const detail = document.getElementById('chapter-detail-view');
    if (!grid || !detail || !Array.isArray(window.CHAPTERS_DATA)) return;

    if (!state.studioOpen) {
      if (overviewHead) overviewHead.hidden = false;
      grid.hidden = false;
      detail.hidden = true;

      const filtered = window.CHAPTERS_DATA.filter((ch) => {
        if (state.chapterFilter === 'part1') return ch.part === 'Part I';
        if (state.chapterFilter === 'part2') return ch.part === 'Part II';
        return true;
      });

      grid.innerHTML = '';
      filtered.forEach((ch) => {
        const isDone = state.completedChapters.includes(ch.id);
        const card = document.createElement('article');
        card.className = `clay-card interactive chapter-card ${ch.color || 'tint-blue'}`;
        card.innerHTML = `
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
              <span class="pill-tag">${ch.part} · Ch ${ch.id}</span>
              ${isDone ? '<span class="pill-tag pill-green">Completed</span>' : `<span class="pill-tag pill-amber">${(ch.concepts || []).length} Animated Concepts</span>`}
            </div>
            <h3 style="margin:6px 0 4px;">${ch.title}</h3>
            <p style="margin:0;font-size:0.9rem;color:var(--color-muted-fg);">${ch.tagline}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" style="margin-top:8px;">Open Concept Studio -></button>
        `;
        card.addEventListener('click', () => openChapterStudio(ch.id));
        grid.appendChild(card);
      });
      return;
    }

    // Dedicated Chapter Concept Studio
    if (overviewHead) overviewHead.hidden = true;
    grid.hidden = true;
    detail.hidden = false;

    const ch = window.CHAPTERS_DATA.find((c) => c.id === state.activeChapterId) || window.CHAPTERS_DATA[0];
    detail.className = `clay-card ${ch.color || 'tint-blue'}`;
    detail.innerHTML = '';

    // Studio Top Bar
    const topbar = document.createElement('div');
    topbar.className = 'studio-topbar';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'btn btn-soft btn-sm';
    backBtn.textContent = '<- Back to All 14 Chapters';
    backBtn.addEventListener('click', () => {
      stopAutoPlay();
      state.studioOpen = false;
      renderChapters();
    });

    const rightBtns = document.createElement('div');
    rightBtns.style.display = 'flex';
    rightBtns.style.gap = '8px';
    rightBtns.style.flexWrap = 'wrap';

    const sumBtn = document.createElement('button');
    sumBtn.type = 'button';
    sumBtn.className = 'btn btn-accent btn-sm';
    sumBtn.textContent = 'Listen Chapter Summary';
    sumBtn.addEventListener('click', () => {
      window.MathsVoice?.speak(ch.summaryEn, ch.summaryUr, { mood: 'Singing' });
    });

    const sumUrduBtn = document.createElement('button');
    sumUrduBtn.type = 'button';
    sumUrduBtn.className = 'btn btn-soft btn-sm';
    sumUrduBtn.textContent = 'Summary in Urdu';
    sumUrduBtn.addEventListener('click', () => {
      window.MathsVoice?.speakUrduNow(ch.summaryEn, ch.summaryUr, { mood: 'Singing' });
    });

    const nextChBtn = document.createElement('button');
    nextChBtn.type = 'button';
    nextChBtn.className = 'btn btn-secondary btn-sm';
    const nextId = ch.id < 14 ? ch.id + 1 : 1;
    nextChBtn.textContent = ch.id < 14 ? `Next: Ch ${nextId} ->` : 'Back to Ch 1 ->';
    nextChBtn.addEventListener('click', () => openChapterStudio(nextId));

    rightBtns.append(sumBtn, sumUrduBtn, nextChBtn);
    topbar.append(backBtn, rightBtns);

    // Chapter Header Info
    const headBlock = document.createElement('div');
    headBlock.style.marginBottom = '14px';
    headBlock.innerHTML = `
      <span class="pill-tag">${ch.part} · Chapter ${ch.id} Concept Studio</span>
      <h2 style="margin:8px 0 4px;">${ch.title}</h2>
      <p style="margin:0;color:var(--color-muted-fg);font-weight:700;">${ch.summaryEn}</p>
    `;

    // Studio Sub-Tabs
    const tablist = document.createElement('div');
    tablist.className = 'sub-tablist';
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', 'Chapter Study Modes');

    const tabs = [
      { id: 'concepts', label: `Animated Concepts (${(ch.concepts || []).length})` },
      { id: 'playground', label: 'Interactive Playground' },
      { id: 'formulas', label: 'Formulas & Examples' },
      { id: 'quiz', label: 'Chapter Quiz' }
    ];

    tabs.forEach((t) => {
      const tb = document.createElement('button');
      tb.type = 'button';
      tb.className = 'sub-tab';
      tb.setAttribute('role', 'tab');
      tb.setAttribute('aria-selected', String(state.activeStudioTab === t.id));
      tb.textContent = t.label;
      tb.addEventListener('click', () => {
        stopAutoPlay();
        state.activeStudioTab = t.id;
        renderChapters();
      });
      tablist.appendChild(tb);
    });

    const tabContent = document.createElement('div');
    if (state.activeStudioTab === 'concepts') {
      renderStudioConceptsTab(tabContent, ch);
    } else if (state.activeStudioTab === 'playground') {
      const vizHost = document.createElement('div');
      vizHost.className = 'lab-stage';
      vizHost.style.display = 'block';
      tabContent.appendChild(vizHost);
      window.ChapterVisuals?.render(ch.vizType, vizHost);
    } else if (state.activeStudioTab === 'formulas') {
      const fWrap = document.createElement('div');
      fWrap.className = 'grid-2';
      const fBox = document.createElement('div');
      fBox.innerHTML = `<h3>Formula Sheet</h3>` + ch.formulas.map((f) => `<div class="formula-box">${f}</div>`).join('');
      const eBox = document.createElement('div');
      eBox.innerHTML = `<h3>Solved Textbook Examples</h3>` + ch.examples.map((ex) => `
        <div class="example-box">
          <strong>${ex.title}</strong>
          <ol style="margin:6px 0 0;padding-left:20px;">${ex.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
        </div>
      `).join('');
      fWrap.append(fBox, eBox);
      tabContent.appendChild(fWrap);
    } else {
      renderStudioQuizTab(tabContent, ch);
    }

    detail.append(topbar, headBlock, tablist, tabContent);
  }

  /* ========================================================================
     NAVIGATION & GLOBAL CONTROLS
     ======================================================================== */
  function initNavigation() {
    document.querySelectorAll('[data-view]').forEach((el) => {
      el.addEventListener('click', () => {
        if (el.dataset.view === 'chapters' && el.classList.contains('nav-tab')) {
          state.studioOpen = false;
          renderChapters();
        }
        switchView(el.dataset.view);
      });
    });

    document.querySelectorAll('[data-jump-ch]').forEach((el) => {
      el.addEventListener('click', () => {
        switchView('chapters');
        openChapterStudio(Number(el.dataset.jumpCh));
      });
    });

    document.getElementById('science-soon-btn')?.addEventListener('click', () => {
      showToast('Science Part 1 & Part 2 PDFs detected! Tell me when you want the Science site!');
      window.MathsVoice?.speak(
        'Both Class 10 Science textbooks are ready! Say the word and we will build the Science website too!',
        {
          ur: 'سائنس کی دونوں کتابیں تیار ہیں! جب آپ کہیں گے، ہم سائنس کی اینیمیٹڈ ویب سائٹ بھی بنا دیں گے۔',
          roman: 'Science ki dono kitabein ready hain! Jab aap kahenge, hum Science ki animated website bhi bana denge!'
        },
        { mood: 'Hopeful' }
      );
    });

    document.querySelectorAll('[data-ch-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.chapterFilter = btn.dataset.chFilter;
        state.studioOpen = false;
        document.querySelectorAll('[data-ch-filter]').forEach((b) => {
          b.className = b === btn ? 'btn btn-primary btn-sm' : 'btn btn-soft btn-sm';
        });
        renderChapters();
      });
    });

    document.getElementById('celebration-close')?.addEventListener('click', () => {
      document.getElementById('celebration-dialog')?.close();
      window.MathsVoice?.setMood('Hopeful');
    });

    document.getElementById('open-buddies-btn')?.addEventListener('click', () => {
      const dlg = document.getElementById('buddies-dialog');
      const catImg = dlg?.querySelector('#showcase-laugh-cat');
      if (catImg && !catImg.getAttribute('src')) {
        catImg.setAttribute('src', catImg.dataset.src);
      }
      dlg?.showModal();
    });

    document.getElementById('buddies-close')?.addEventListener('click', () => {
      document.getElementById('buddies-dialog')?.close();
    });

    document.getElementById('hero-speak-welcome')?.addEventListener('click', () => {
      window.MathsVoice?.speak(
        'Welcome to Maths Buddy! Here we learn basic maths, tables 2 to 12, multiplication and division, and all 14 Class 10 chapters with step-by-step animations!',
        {
          ur: 'میتھس بڈی میں خوش آمدید! یہاں ہم بنیادی ریاضی، 2 سے 12 تک پہاڑے، ضرب و تقسیم اور دسویں جماعت کے تمام 14 ابواب اینیمیشن کے ساتھ سیکھیں گے۔',
          roman: 'Maths Buddy mein khush amdeed! Yahan hum basic maths, 2 se 12 tables, zarb wa taqseem aur Class 10 ke tamam 14 chapters animations ke saath seekhenge!'
        },
        { mood: 'Laughing' }
      );
    });

    const initialHash = (window.location.hash || '').replace('#', '');
    if (initialHash) {
      switchView(initialHash, false);
    } else {
      switchView('home', false);
    }
  }

  function boot() {
    loadProgress();
    saveProgress();
    window.MathsVoice?.init();
    renderBasics();
    window.MultDivLab?.init();
    window.TablesTrainer?.init();
    window.SmartCalculator?.init();
    renderChapters();
    initNavigation();
  }

  window.MathsApp = {
    addStars,
    addStar,
    openCelebration,
    celebrate,
    switchView,
    openChapterStudio
  };

  document.addEventListener('DOMContentLoaded', boot);
})();
