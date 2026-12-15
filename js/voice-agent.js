/* ==========================================================================
   Hindi Voice Tutor ("Ganit Mitra") + Moods.json Lottie Controller
   All on-screen captions & scripts use English letters (Hinglish / English)
   ========================================================================== */
(function () {
  const MOOD_FRAMES = {
    Laughing: [0, 95],
    Shocked: [96, 191],
    Singing: [192, 287],
    Hopeful: [288, 383],
    Puffed: [384, 479],
    Goofy: [480, 600]
  };

  const DOUBT_ANSWERS = [
    {
      label: 'How does Multiply work?',
      hi: 'Multiplication ka matlab hota hai ek hi number ko baar-baar add karna! Jaise 3 times 4 ka matlab hai 4 ko 3 baar add karna: 4 plus 4 plus 4 equals 12!',
      en: 'Multiplication is fast repeated addition! 3 times 4 means adding 4 three times: 4 plus 4 plus 4 equals 12.'
    },
    {
      label: 'How does Divide work?',
      hi: 'Division ka matlab hai cheezon ko barabar-barabar baantna! Jaise 12 laddoo 3 doston mein baantein, toh har dost ko 4 laddoo milenge aur 0 bachega.',
      en: 'Division means fair sharing! Sharing 12 sweets equally among 3 friends gives 4 sweets each, with 0 remainder.'
    },
    {
      label: 'Pythagoras Trick',
      hi: 'Pythagoras Theorem sirf right-angled triangle mein lagta hai: Hypotenuse square equals Base square plus Perpendicular square! Jaise 3, 4 aur 5!',
      en: 'Pythagoras Theorem works on right triangles: Hypotenuse squared equals Base squared plus Perpendicular squared, like 3, 4, 5!'
    },
    {
      label: 'Trigonometry 0 to 90 Trick',
      hi: 'Sin ke values yaad karne ki easy trick: 0, 1, 2, 3, 4 likho, sabko 4 se divide karo aur square root lo! Bas 0, 1/2, 1/root 2, root 3/2 aur 1 mil gaya!',
      en: 'Easy Trigonometry trick for sine: take 0, 1, 2, 3, 4, divide each by 4 and take square root! You get 0, 1/2, 1/root 2, root 3/2, and 1.'
    },
    {
      label: 'Quadratic Formula',
      hi: 'Sridharacharya ka Quadratic Formula hai: x equals minus b, plus or minus square root of b square minus 4ac, whole divided by 2a!',
      en: 'The Quadratic Formula by Sridharacharya is: x equals minus b, plus or minus square root of b squared minus 4ac, all divided by 2a.'
    },
    {
      label: 'Probability Rule',
      hi: 'Probability hamesha 0 aur 1 ke beech hoti hai. Impossible event ki probability 0 hoti hai, aur sure event ki probability 1 hoti hai!',
      en: 'Probability is always between 0 and 1. An impossible event has probability 0, and a sure event has probability 1.'
    }
  ];

  const state = {
    voices: [],
    selectedVoiceURI: '',
    rate: 0.95,
    langMode: 'hi', // 'hi' (Hinglish with hi-IN voice) | 'en' (Simple English)
    isSpeaking: false,
    isPaused: false,
    queue: [],
    queueIndex: 0,
    lastHi: 'Namaste! Main Ganit Mitra hoon. Kisi bhi chapter ya concept par click karein aur animation ke saath aasani se samjhein!',
    lastEn: 'Hello! I am Ganit Mitra. Click any chapter or concept to watch step-by-step animations and hear clear explanations!',
    lottieAnim: null,
    currentMood: 'Hopeful',
    fallbackTimer: null,
    speechSession: 0
  };

  function el(id) {
    return document.getElementById(id);
  }

  function initMoodsLottie() {
    const container = el('voice-lottie-box');
    if (!container) return;

    if (window.lottie && typeof window.lottie.loadAnimation === 'function') {
      try {
        container.innerHTML = '';
        state.lottieAnim = window.lottie.loadAnimation({
          container,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          path: 'assets/animations/moods.json'
        });
        state.lottieAnim.addEventListener('DOMLoaded', () => {
          setMood('Hopeful');
        });
        state.lottieAnim.addEventListener('data_failed', () => {
          renderFallbackCat(container);
        });
      } catch (_err) {
        renderFallbackCat(container);
      }
    } else {
      renderFallbackCat(container);
    }
  }

  function renderFallbackCat(container) {
    container.innerHTML = '<img src="assets/animations/loader-cat.svg" alt="Ganit Mitra Mascot" style="width:48px;height:48px;object-fit:contain;">';
  }

  function setMood(moodName) {
    state.currentMood = moodName;
    const range = MOOD_FRAMES[moodName] || MOOD_FRAMES.Hopeful;
    if (state.lottieAnim && typeof state.lottieAnim.playSegments === 'function') {
      try {
        state.lottieAnim.playSegments(range, true);
      } catch (_err) {
        // Ignore if not loaded yet
      }
    }
  }

  function pickBestVoice(voices, langMode) {
    if (!voices.length) return null;
    if (state.selectedVoiceURI) {
      const chosen = voices.find(v => v.voiceURI === state.selectedVoiceURI);
      if (chosen) return chosen;
    }

    if (langMode === 'hi') {
      const hiVoices = voices.filter(v => /^hi(-|_|$)/i.test(v.lang) || /hindi/i.test(v.name));
      const preferred =
        hiVoices.find(v => /natural|swara|madhur|google/i.test(v.name)) ||
        hiVoices.find(v => /kalpana|hemant|lekha/i.test(v.name)) ||
        hiVoices[0];
      if (preferred) return preferred;
    }

    const enIn = voices.find(v => /^en-IN/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    return enIn || voices[0];
  }

  function populateVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    state.voices = voices;

    const select = el('voice-select');
    if (!select) return;
    const prev = select.value;
    select.innerHTML = '';

    const sorted = [...voices].sort((a, b) => {
      const aHi = /^hi/i.test(a.lang) ? 0 : /^en-IN/i.test(a.lang) ? 1 : 2;
      const bHi = /^hi/i.test(b.lang) ? 0 : /^en-IN/i.test(b.lang) ? 1 : 2;
      return aHi - bHi || a.name.localeCompare(b.name);
    });

    if (!sorted.length) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Default Browser Voice';
      select.appendChild(opt);
      return;
    }

    for (const v of sorted) {
      const opt = document.createElement('option');
      opt.value = v.voiceURI;
      opt.textContent = `${v.name} (${v.lang})`;
      select.appendChild(opt);
    }

    if (prev && sorted.some(v => v.voiceURI === prev)) {
      select.value = prev;
      state.selectedVoiceURI = prev;
    } else {
      const best = pickBestVoice(sorted, state.langMode);
      if (best) {
        select.value = best.voiceURI;
        state.selectedVoiceURI = best.voiceURI;
      }
    }

    const hint = el('voice-availability-note');
    if (hint) {
      const hasHindi = sorted.some(v => /^hi/i.test(v.lang) || /hindi/i.test(v.name));
      hint.textContent = hasHindi
        ? 'Hindi TTS voice ready!'
        : 'Hindi voice pack not found on device — reading with best available voice + live captions.';
    }
  }

  function splitIntoSentences(text) {
    return String(text || '')
      .split(/(?<=[.!?])\s+/)
      .map(s => s.trim())
      .filter(Boolean);
  }

  function updateUIState() {
    const caption = el('voice-caption');
    const playPauseBtn = el('voice-play-pause');
    const statusBadge = el('voice-status-badge');

    if (caption) {
      caption.textContent = state.langMode === 'hi' ? state.lastHi : state.lastEn;
    }

    if (playPauseBtn) {
      if (state.isSpeaking && !state.isPaused) {
        playPauseBtn.textContent = 'Pause';
        playPauseBtn.setAttribute('aria-label', 'Pause voice explanation');
      } else if (state.isPaused) {
        playPauseBtn.textContent = 'Resume';
        playPauseBtn.setAttribute('aria-label', 'Resume voice explanation');
      } else {
        playPauseBtn.textContent = 'Play';
        playPauseBtn.setAttribute('aria-label', 'Play voice explanation');
      }
    }

    if (statusBadge) {
      statusBadge.textContent = state.isSpeaking
        ? (state.isPaused ? 'Paused' : 'Speaking...')
        : 'Ready';
    }
  }

  function stop() {
    state.speechSession += 1;
    if (state.fallbackTimer) {
      clearTimeout(state.fallbackTimer);
      state.fallbackTimer = null;
    }
    state.queue = [];
    state.queueIndex = 0;
    state.isSpeaking = false;
    state.isPaused = false;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setMood('Hopeful');
    updateUIState();
  }

  function speakNextChunk(sessionId, onComplete) {
    if (sessionId !== state.speechSession) return;

    if (!('speechSynthesis' in window)) {
      state.isSpeaking = false;
      updateUIState();
      if (typeof onComplete === 'function') {
        state.fallbackTimer = setTimeout(onComplete, 3200);
      }
      return;
    }

    if (state.queueIndex >= state.queue.length) {
      state.isSpeaking = false;
      state.isPaused = false;
      setMood('Hopeful');
      updateUIState();
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    const chunk = state.queue[state.queueIndex];
    const utter = new SpeechSynthesisUtterance(chunk);
    const voice = pickBestVoice(state.voices, state.langMode);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = state.langMode === 'hi' ? 'hi-IN' : 'en-IN';
    }
    utter.rate = state.rate;
    utter.pitch = 1.04;

    let finished = false;
    const advance = () => {
      if (finished || sessionId !== state.speechSession) return;
      finished = true;
      if (!state.isSpeaking) return;
      state.queueIndex += 1;
      speakNextChunk(sessionId, onComplete);
    };

    utter.onend = advance;
    utter.onerror = () => {
      if (finished || sessionId !== state.speechSession) return;
      finished = true;
      state.isSpeaking = false;
      state.isPaused = false;
      setMood('Hopeful');
      updateUIState();
      if (typeof onComplete === 'function') {
        state.fallbackTimer = setTimeout(onComplete, 2600);
      }
    };

    window.speechSynthesis.speak(utter);
  }

  function speak(hiText, enText, options = {}) {
    const hi = hiText || enText || '';
    const en = enText || hiText || '';
    state.lastHi = hi;
    state.lastEn = en;

    const textToRead = state.langMode === 'hi' ? hi : en;
    const mood = options.mood || 'Singing';

    stop();
    const mySession = state.speechSession;
    setMood(mood);

    if (!('speechSynthesis' in window)) {
      updateUIState();
      if (typeof options.onEnd === 'function') {
        state.fallbackTimer = setTimeout(options.onEnd, 3200);
      }
      return;
    }

    state.queue = splitIntoSentences(textToRead);
    state.queueIndex = 0;
    state.isSpeaking = true;
    state.isPaused = false;
    updateUIState();
    speakNextChunk(mySession, options.onEnd);
  }

  function togglePlayPause() {
    if (!('speechSynthesis' in window)) return;
    if (!state.isSpeaking) {
      speak(state.lastHi, state.lastEn);
      return;
    }
    if (state.isPaused) {
      window.speechSynthesis.resume();
      state.isPaused = false;
      setMood('Singing');
    } else {
      window.speechSynthesis.pause();
      state.isPaused = true;
      setMood('Hopeful');
    }
    updateUIState();
  }

  function initControls() {
    populateVoices();
    if ('speechSynthesis' in window && 'onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = populateVoices;
    }

    const playPauseBtn = el('voice-play-pause');
    const stopBtn = el('voice-stop');
    const replayBtn = el('voice-replay');
    const rateSelect = el('voice-rate');
    const langToggle = el('voice-lang-toggle');
    const voiceSelect = el('voice-select');
    const drawerToggle = el('voice-drawer-toggle');
    const drawer = el('voice-drawer');
    const customForm = el('voice-custom-form');
    const customInput = el('voice-custom-input');
    const chipsContainer = el('voice-doubt-chips');

    playPauseBtn?.addEventListener('click', togglePlayPause);
    stopBtn?.addEventListener('click', stop);
    replayBtn?.addEventListener('click', () => speak(state.lastHi, state.lastEn));

    rateSelect?.addEventListener('change', (e) => {
      state.rate = parseFloat(e.target.value) || 0.95;
    });

    langToggle?.addEventListener('click', () => {
      state.langMode = state.langMode === 'hi' ? 'en' : 'hi';
      langToggle.textContent = state.langMode === 'hi' ? 'Voice: Hinglish (Hindi Voice)' : 'Voice: Simple English';
      state.selectedVoiceURI = '';
      populateVoices();
      updateUIState();
    });

    voiceSelect?.addEventListener('change', (e) => {
      state.selectedVoiceURI = e.target.value;
    });

    drawerToggle?.addEventListener('click', () => {
      if (!drawer) return;
      const expanded = drawerToggle.getAttribute('aria-expanded') === 'true';
      drawer.hidden = expanded;
      drawerToggle.setAttribute('aria-expanded', String(!expanded));
      drawerToggle.textContent = expanded ? 'Ask Tutor' : 'Hide Tutor';
    });

    if (chipsContainer) {
      chipsContainer.innerHTML = '';
      for (const item of DOUBT_ANSWERS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip-btn';
        btn.textContent = item.label;
        btn.addEventListener('click', () => speak(item.hi, item.en, { mood: 'Singing' }));
        chipsContainer.appendChild(btn);
      }
    }

    customForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = customInput?.value.trim();
      if (!val) return;
      speak(val, val, { mood: 'Singing' });
    });

    initMoodsLottie();
    updateUIState();
  }

  window.GanitVoice = {
    init: initControls,
    speak,
    stop,
    setMood,
    getMode: () => state.langMode
  };
})();
