/* ==========================================================================
   Voice Tutor ("Maths Buddy") + Moods.json Lottie Controller
   100% English UI & default English speech.
   Uses Urdu (ur-PK / ur-IN, with Roman Urdu fallback if no Urdu OS voice exists)
   ONLY when the user explicitly requests Urdu voice translation!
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
      en: 'Multiplication is fast repeated addition! 3 times 4 means adding 4 three times: 4 plus 4 plus 4 equals 12.',
      ur: {
        ur: 'ضرب کا مطلب ہے ایک ہی عدد کو بار بار جمع کرنا! جیسے 3 ضرب 4 کا مطلب ہے 4 کو تین بار جمع کرنا، یعنی 12۔',
        roman: 'Zarb ka matlab hai ek hi adad ko baar baar jama karna! Jaise 3 zarb 4 ka matlab hai 4 ko teen baar jama karna, yaani 12.'
      }
    },
    {
      label: 'How does Divide work?',
      en: 'Division means fair sharing! Sharing 12 cookies equally among 3 friends gives 4 cookies each, with 0 left over.',
      ur: {
        ur: 'تقسیم کا مطلب ہے برابر برابر بانٹنا! اگر 12 بسکٹ 3 دوستوں میں برابر بانٹیں تو ہر ایک کو 4 ملیں گے اور 0 بچے گا۔',
        roman: 'Taqseem ka matlab hai barabar barabar baantna! Agar 12 cookies 3 doston mein baantein toh har ek ko 4 milenge aur 0 bachega.'
      }
    },
    {
      label: 'Pythagoras Trick',
      en: 'Pythagoras Theorem works on right triangles: Hypotenuse squared equals Base squared plus Perpendicular squared, like 3, 4, 5!',
      ur: {
        ur: 'فیثاغورث کا اصول قائمۃ الزاویہ مثلث پر لاگو ہوتا ہے: وتر کا مربع برابر ہے قاعدہ کے مربع جمع عمود کے مربع کے، جیسے 3، 4، 5۔',
        roman: 'Pythagoras theorem right-angled triangle par lagta hai: Hypotenuse ka murabba Base aur Perpendicular ke murabbon ke majmuay ke barabar hota hai, jaise 3, 4, 5!'
      }
    },
    {
      label: 'Trigonometry 0 to 90 Trick',
      en: 'Easy Trigonometry trick for sine: take 0, 1, 2, 3, 4, divide each by 4 and take square root! You get 0, 1/2, 1/root 2, root 3/2, and 1.',
      ur: {
        ur: 'سائن کی قدریں یاد کرنے کا آسان طریقہ: 0، 1، 2، 3، 4 لکھیں، سب کو 4 پر تقسیم کریں اور جزر لیں! جواب 0، 1/2، 1/root 2، root 3/2 اور 1 آتا ہے۔',
        roman: 'Sine ki qadrein yaad rakhne ka aasaan tareeqa: 0, 1, 2, 3, 4 likhein, sab ko 4 par taqseem karein aur square root lein! Bas 0, 1/2, 1/root 2, root 3/2 aur 1 mil gaya.'
      }
    },
    {
      label: 'Quadratic Formula',
      en: 'The Quadratic Formula is: x equals minus b, plus or minus square root of b squared minus 4ac, all divided by 2a.',
      ur: {
        ur: 'دو درجی فارمولا یہ ہے: x برابر ہے منفی b، جمع یا تفریق جزر b مربع منفی 4ac، تقسیم 2a۔',
        roman: 'Quadratic Formula yeh hai: x barabar hai manfi b, jama ya tafreeq square root b murabba manfi 4ac, taqseem 2a.'
      }
    },
    {
      label: 'Probability Rule',
      en: 'Probability is always between 0 and 1. An impossible event has probability 0, and a sure event has probability 1.',
      ur: {
        ur: 'امکان یعنی پراببلیٹی ہمیشہ 0 اور 1 کے درمیان ہوتی ہے۔ ناممکن واقعے کا امکان 0 اور یقینی واقعے کا امکان 1 ہوتا ہے۔',
        roman: 'Probability hamesha 0 aur 1 ke darmiyan hoti hai. Namumkin waqiye ki probability 0 aur yaqeeni waqiye ki 1 hoti hai.'
      }
    }
  ];

  const DEFAULT_EN = 'Hello! I am Maths Buddy. Click any chapter or concept to watch step-by-step animations and hear clear explanations!';
  const DEFAULT_UR = {
    ur: 'السلام علیکم! میں میتھس بڈی ہوں۔ کسی بھی باب یا تصور پر کلک کریں اور مرحلہ وار اینیمیشن کے ساتھ آسانی سے سمجھیں۔',
    roman: 'Assalamu alaikum! Main Maths Buddy hoon. Kisi bhi chapter ya concept par click karein aur step-by-step animation ke saath aasani se samjhein!'
  };

  const state = {
    voices: [],
    selectedVoiceURI: '',
    rate: 0.95,
    langMode: 'en', // 'en' ALWAYS default; switches to 'ur' ONLY if user toggles or asks for Urdu voice
    isSpeaking: false,
    isPaused: false,
    activeIsUrdu: false,
    queue: [],
    queueIndex: 0,
    lastEn: DEFAULT_EN,
    lastUr: DEFAULT_UR,
    lottieAnim: null,
    currentMood: 'Hopeful',
    fallbackTimer: null,
    speechSession: 0
  };

  function el(id) {
    return document.getElementById(id);
  }

  function normalizeUrPayload(payload, fallbackEn) {
    if (!payload) {
      return { ur: fallbackEn || '', roman: fallbackEn || '' };
    }
    if (typeof payload === 'string') {
      return { ur: payload, roman: payload };
    }
    return {
      ur: payload.ur || payload.roman || fallbackEn || '',
      roman: payload.roman || payload.ur || fallbackEn || ''
    };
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
    container.innerHTML = '<img src="assets/animations/loader-cat.svg" alt="Maths Buddy Mascot" style="width:48px;height:48px;object-fit:contain;">';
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

  function findUrduVoice(voices) {
    const urVoices = voices.filter(v => /^ur(-|_|$)/i.test(v.lang) || /urdu/i.test(v.name));
    return (
      urVoices.find(v => /natural|google|asad|uzma|gul|salman/i.test(v.name)) ||
      urVoices[0] ||
      null
    );
  }

  function findEnglishVoice(voices) {
    const enVoices = voices.filter(v => /^en(-|_|$)/i.test(v.lang));
    return (
      enVoices.find(v => /natural|google|aria|jenny|guy|libby|samantha/i.test(v.name)) ||
      enVoices.find(v => /^en-(US|GB|AU|IN)/i.test(v.lang)) ||
      enVoices[0] ||
      voices[0] ||
      null
    );
  }

  function pickBestVoice(voices, useUrdu) {
    if (!voices.length) return null;
    if (useUrdu) {
      return findUrduVoice(voices) || findEnglishVoice(voices);
    }
    if (state.selectedVoiceURI) {
      const chosen = voices.find(v => v.voiceURI === state.selectedVoiceURI);
      if (chosen && /^en(-|_|$)/i.test(chosen.lang)) return chosen;
    }
    return findEnglishVoice(voices);
  }

  function populateVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) return;
    const rawVoices = window.speechSynthesis.getVoices() || [];
    const allowed = rawVoices.filter(v => /^(en|ur)(-|_|$)/i.test(v.lang) || /english|urdu/i.test(v.name));
    const voices = allowed.length ? allowed : rawVoices;
    state.voices = voices;

    const select = el('voice-select');
    if (!select) return;
    const prev = select.value;
    select.innerHTML = '';

    const sorted = [...voices].sort((a, b) => {
      const rank = (v) => (/^en-(US|GB|IN)/i.test(v.lang) ? 0 : /^en/i.test(v.lang) ? 1 : /^ur/i.test(v.lang) ? 2 : 3);
      return rank(a) - rank(b) || a.name.localeCompare(b.name);
    });

    if (!sorted.length) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Default Browser English Voice';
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
      const best = pickBestVoice(sorted, state.langMode === 'ur');
      if (best) {
        select.value = best.voiceURI;
        state.selectedVoiceURI = best.voiceURI;
      }
    }

    const hint = el('voice-availability-note');
    if (hint) {
      const hasUrdu = sorted.some(v => /^ur(-|_|$)/i.test(v.lang) || /urdu/i.test(v.name));
      hint.textContent = hasUrdu
        ? 'English voice active; Urdu voice pack ready for translation!'
        : 'English voice ready (Roman Urdu voice fallback available if Urdu translation is requested).';
    }
  }

  function splitIntoSentences(text) {
    return String(text || '')
      .split(/(?<=[.!?۔])\s+/)
      .map(s => s.trim())
      .filter(Boolean);
  }

  function updateUIState() {
    const caption = el('voice-caption');
    const playPauseBtn = el('voice-play-pause');
    const statusBadge = el('voice-status-badge');
    const langToggle = el('voice-lang-toggle');

    if (caption) {
      // Keep UI text 100% English at all times
      caption.textContent = state.activeIsUrdu && state.isSpeaking
        ? `[Urdu Voice Translation] ${state.lastEn}`
        : state.lastEn;
    }

    if (langToggle) {
      langToggle.textContent = state.langMode === 'ur'
        ? 'Voice: Urdu Translation'
        : 'Voice: English';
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
        ? (state.isPaused ? 'Paused' : (state.activeIsUrdu ? 'Urdu Voice...' : 'Speaking...'))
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
    state.activeIsUrdu = false;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setMood('Hopeful');
    updateUIState();
  }

  function speakNextChunk(sessionId, useUrdu, onComplete) {
    if (sessionId !== state.speechSession) return;

    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) {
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
      state.activeIsUrdu = false;
      setMood('Hopeful');
      updateUIState();
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    const chunk = state.queue[state.queueIndex];
    const utter = new SpeechSynthesisUtterance(chunk);
    const voice = pickBestVoice(state.voices, useUrdu);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = useUrdu ? 'ur-PK' : 'en-US';
    }
    utter.rate = state.rate;
    utter.pitch = 1.03;

    let finished = false;
    const advance = () => {
      if (finished || sessionId !== state.speechSession) return;
      finished = true;
      if (!state.isSpeaking) return;
      state.queueIndex += 1;
      speakNextChunk(sessionId, useUrdu, onComplete);
    };

    utter.onend = advance;
    utter.onerror = () => {
      if (finished || sessionId !== state.speechSession) return;
      finished = true;
      state.isSpeaking = false;
      state.isPaused = false;
      state.activeIsUrdu = false;
      setMood('Hopeful');
      updateUIState();
      if (typeof onComplete === 'function') {
        state.fallbackTimer = setTimeout(onComplete, 2600);
      }
    };

    window.speechSynthesis.speak(utter);
  }

  function startSpeech(enText, urPayload, useUrdu, options = {}) {
    const en = enText || DEFAULT_EN;
    const urObj = normalizeUrPayload(urPayload, en);
    state.lastEn = en;
    state.lastUr = urObj;

    let textToRead = en;
    if (useUrdu) {
      const hasNativeUrdu = Boolean(findUrduVoice(state.voices));
      textToRead = hasNativeUrdu ? urObj.ur : urObj.roman;
    }
    const mood = options.mood || 'Singing';

    stop();
    const mySession = state.speechSession;
    state.activeIsUrdu = Boolean(useUrdu);
    setMood(mood);

    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) {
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
    speakNextChunk(mySession, useUrdu, options.onEnd);
  }

  function speak(enText, urPayload, options = {}) {
    const useUrdu = options.forceUrdu === true || state.langMode === 'ur';
    startSpeech(enText, urPayload, useUrdu, options);
  }

  function speakUrduNow(enText, urPayload, options = {}) {
    startSpeech(enText || state.lastEn, urPayload || state.lastUr, true, options);
  }

  function togglePlayPause() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) return;
    if (!state.isSpeaking) {
      speak(state.lastEn, state.lastUr);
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
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis && 'onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = populateVoices;
    }

    const playPauseBtn = el('voice-play-pause');
    const stopBtn = el('voice-stop');
    const replayBtn = el('voice-replay');
    const rateSelect = el('voice-rate');
    const langToggle = el('voice-lang-toggle');
    const translateUrduBtn = el('voice-translate-urdu');
    const voiceSelect = el('voice-select');
    const drawerToggle = el('voice-drawer-toggle');
    const drawer = el('voice-drawer');
    const customForm = el('voice-custom-form');
    const customInput = el('voice-custom-input');
    const chipsContainer = el('voice-doubt-chips');

    playPauseBtn?.addEventListener('click', togglePlayPause);
    stopBtn?.addEventListener('click', stop);
    replayBtn?.addEventListener('click', () => speak(state.lastEn, state.lastUr));

    rateSelect?.addEventListener('change', (e) => {
      state.rate = parseFloat(e.target.value) || 0.95;
    });

    langToggle?.addEventListener('click', () => {
      state.langMode = state.langMode === 'en' ? 'ur' : 'en';
      state.selectedVoiceURI = '';
      populateVoices();
      updateUIState();
    });

    translateUrduBtn?.addEventListener('click', () => {
      speakUrduNow(state.lastEn, state.lastUr, { mood: 'Singing' });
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
        btn.addEventListener('click', () => speak(item.en, item.ur, { mood: 'Singing' }));
        chipsContainer.appendChild(btn);
      }
    }

    customForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = customInput?.value.trim();
      if (!val) return;
      speak(val, { ur: val, roman: val }, { mood: 'Singing' });
    });

    initMoodsLottie();
    updateUIState();
  }

  window.MathsVoice = {
    init: initControls,
    speak,
    speakUrduNow,
    stop,
    setMood,
    getMode: () => state.langMode
  };
})();
