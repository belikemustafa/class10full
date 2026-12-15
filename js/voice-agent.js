/* ==========================================================================
   Hindi Voice Agent ("गणित मित्र / Ganit Mitra") + Moods.json Lottie Controller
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
      label: 'गुणा कैसे काम करता है? (Multiply)',
      hi: 'गुणा का मतलब है एक ही संख्या को बार-बार जोड़ना! जैसे तीन गुणा चार का मतलब है चार को तीन बार जोड़ना, यानी चार जमा चार जमा चार बराबर बारह।',
      en: 'Multiplication is fast repeated addition! 3 times 4 means adding 4 three times: 4 plus 4 plus 4 equals 12.'
    },
    {
      label: 'भाग कैसे काम करता है? (Divide)',
      hi: 'भाग का मतलब है चीज़ों को बराबर-बराबर बाँटना! जैसे बारह टॉफ़ी को तीन दोस्तों में बाँटें, तो हर दोस्त को चार टॉफ़ी मिलेंगी। जो बच जाए वह शेषफल होता है।',
      en: 'Division means fair sharing! Sharing 12 sweets equally among 3 friends gives 4 sweets each, with 0 remainder.'
    },
    {
      label: 'Pythagoras Trick',
      hi: 'पाइथागोरस प्रमेय सिर्फ समकोण त्रिभुज में लगता है: कर्ण का वर्ग बराबर आधार का वर्ग जमा लंब का वर्ग। जैसे तीन, चार और पाँच की भुजाएँ!',
      en: 'Pythagoras Theorem works on right triangles: Hypotenuse squared equals Base squared plus Perpendicular squared, like 3, 4, 5!'
    },
    {
      label: 'Trigonometry 0°–90° Trick',
      hi: 'साइन के मान याद करने की मज़ेदार ट्रिक है: शून्य, एक, दो, तीन, चार लिखो, सबको चार से भाग दो और वर्गमूल लो! इससे शून्य, आधा, एक बटा रूट दो, रूट तीन बटा दो और एक मिल जाता है।',
      en: 'Easy Trigonometry trick for sine: take 0, 1, 2, 3, 4, divide each by 4 and take square root! You get 0, 1/2, 1/root 2, root 3/2, and 1.'
    },
    {
      label: 'Quadratic Formula',
      hi: 'श्रीधराचार्य का द्विघात सूत्र है: एक्स बराबर माइनस बी, प्लस या माइनस वर्गमूल बी स्क्वायर माइनस चार ए सी, पूरे के बटे दो ए।',
      en: 'The Quadratic Formula by Sridharacharya is: x equals minus b, plus or minus square root of b squared minus 4ac, all divided by 2a.'
    },
    {
      label: 'Probability Rule',
      hi: 'प्रायिकता का मान हमेशा शून्य और एक के बीच होता है। असंभव घटना की प्रायिकता शून्य और निश्चित घटना की प्रायिकता एक होती है।',
      en: 'Probability is always between 0 and 1. An impossible event has probability 0, and a sure event has probability 1.'
    }
  ];

  const state = {
    voices: [],
    selectedVoiceURI: '',
    rate: 0.95,
    langMode: 'hi', // 'hi' | 'en'
    isSpeaking: false,
    isPaused: false,
    queue: [],
    queueIndex: 0,
    lastHi: 'नमस्ते बच्चों! मैं गणित मित्र हूँ। किसी भी पाठ या सवाल पर क्लिक करें और हिंदी में समझें!',
    lastEn: 'Hello! I am Ganit Mitra. Click Listen on any topic to hear a friendly explanation!',
    lottieAnim: null,
    currentMood: 'Hopeful'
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
        // Ignore if animation not yet ready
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
        ? 'Hindi TTS voice ready! (हिंदी आवाज़ तैयार है)'
        : 'Hindi voice pack not found on device — showing Hindi captions + reading in best available voice.';
    }
  }

  function splitIntoSentences(text) {
    return String(text || '')
      .split(/(?<=[।.!?])\s+/)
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

  function speakNextChunk(onComplete) {
    if (!('speechSynthesis' in window)) {
      state.isSpeaking = false;
      updateUIState();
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
    utter.pitch = 1.05;

    utter.onend = () => {
      if (!state.isSpeaking) return;
      state.queueIndex += 1;
      speakNextChunk(onComplete);
    };

    utter.onerror = () => {
      state.isSpeaking = false;
      state.isPaused = false;
      setMood('Hopeful');
      updateUIState();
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
    setMood(mood);

    if (!('speechSynthesis' in window)) {
      updateUIState();
      return;
    }

    state.queue = splitIntoSentences(textToRead);
    state.queueIndex = 0;
    state.isSpeaking = true;
    state.isPaused = false;
    updateUIState();
    speakNextChunk(options.onEnd);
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
      langToggle.textContent = state.langMode === 'hi' ? 'Mode: हिन्दी (Hindi)' : 'Mode: Simple English';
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
