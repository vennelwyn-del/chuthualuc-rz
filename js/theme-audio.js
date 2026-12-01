/* ==========================================================================
   FILE 9/13 (BẢN MỚI): js/theme-audio.js
   2 Theme Mới (Roxy Noir & Rich Look), Radio Đĩa Xoay, Voice & Đàn Piano Steinway
   ========================================================================== */

(function () {
  const THEME_STORAGE_KEY = "ctl_cinema_theme_v2";
  let audioCtx = null;
  let isAmbientPlaying = false;
  let ambientTimer = null;
  let activeVoiceId = null;
  let voiceFallbackTimer = null;

  function getAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function showToast(msg) {
    if (typeof window.showToast === "function") {
      window.showToast(msg);
    }
  }

  /* ========================================================================
     1. HỆ THỐNG 2 THEME MỚI: ROXY NOIR <-> RICH LOOK
     ======================================================================== */
  function applyTheme(themeName) {
    const html = document.documentElement;
    const btnTheme = document.getElementById("btnTheme");
    const btnGateTheme = document.getElementById("btnGateTheme");
    const validTheme = themeName === "rich-look" ? "rich-look" : "roxy-noir";

    html.setAttribute("data-theme", validTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, validTheme);
    } catch (_) {}

    if (btnTheme) {
      btnTheme.textContent =
        validTheme === "rich-look"
          ? "✦ Rich Look · Tài Phiệt Thượng Lưu"
          : "☾ Roxy Noir · Đêm Thượng Hải";
    }

    if (btnGateTheme) {
      btnGateTheme.textContent =
        validTheme === "rich-look" ? "✦ Rich Look" : "☾ Roxy Noir";
    }

    if (window.LucBoard && typeof window.LucBoard.draw === "function") {
      setTimeout(() => window.LucBoard.draw(), 60);
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "roxy-noir" ? "rich-look" : "roxy-noir";
    applyTheme(next);
    showToast(
      next === "rich-look"
        ? "Đã chuyển bảng màu Rich Look · Tài Phiệt Thượng Lưu"
        : "Đã chuyển bảng màu Roxy Noir · Đêm Thượng Hải"
    );
    return next;
  }

  function initThemeSwitcher() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch (_) {}

    const initial =
      saved || (window.CHAR_CONFIG && window.CHAR_CONFIG.defaultTheme) || "roxy-noir";
    applyTheme(initial);

    const btnTheme = document.getElementById("btnTheme");
    if (btnTheme) {
      btnTheme.addEventListener("click", () => toggleTheme());
    }
  }

  /* ========================================================================
     2. TỔNG HỢP ÂM THANH ĐÀN PIANO STEINWAY (WEB AUDIO API)
     ======================================================================== */
  const PIANO_NOTES = [
    { note: "C4", label: "Do", freq: 261.63, type: "white" },
    { note: "C#4", label: "", freq: 277.18, type: "black" },
    { note: "D4", label: "Re", freq: 293.66, type: "white" },
    { note: "D#4", label: "", freq: 311.13, type: "black" },
    { note: "E4", label: "Mi", freq: 329.63, type: "white" },
    { note: "F4", label: "Fa", freq: 349.23, type: "white" },
    { note: "F#4", label: "", freq: 369.99, type: "black" },
    { note: "G4", label: "Sol", freq: 392.0, type: "white" },
    { note: "G#4", label: "", freq: 415.3, type: "black" },
    { note: "A4", label: "La", freq: 440.0, type: "white" },
    { note: "A#4", label: "", freq: 466.16, type: "black" },
    { note: "B4", label: "Si", freq: 493.88, type: "white" },
    { note: "C5", label: "Do⁵", freq: 523.25, type: "white" }
  ];

  function playPianoFreq(freq, duration = 1.6, gainLevel = 0.2) {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(gainLevel, now + 0.014);
    masterGain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    const osc1 = ctx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc3 = ctx.createOscillator();
    osc3.type = "sine";
    osc3.frequency.setValueAtTime(freq * 0.5, now);

    const g1 = ctx.createGain();
    g1.gain.value = 0.72;
    const g2 = ctx.createGain();
    g2.gain.value = 0.16;
    const g3 = ctx.createGain();
    g3.gain.value = 0.24;

    osc1.connect(g1).connect(masterGain);
    osc2.connect(g2).connect(masterGain);
    osc3.connect(g3).connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
    osc3.stop(now + duration + 0.05);
  }

  function highlightKey(noteName, ms = 320) {
    const keyEl = document.querySelector(`.piano-key[data-note="${noteName}"]`);
    if (!keyEl) return;
    keyEl.classList.add("active");
    setTimeout(() => keyEl.classList.remove("active"), ms);
  }

  function playMotif(motifType) {
    const statusEl = document.getElementById("pianoStatusText");
    const seqNocturne = [
      { notes: ["D4"], delay: 0 },
      { notes: ["F4"], delay: 420 },
      { notes: ["A4"], delay: 840 },
      { notes: ["C5"], delay: 1260 },
      { notes: ["A#4"], delay: 1740 },
      { notes: ["A4"], delay: 2180 },
      { notes: ["G4"], delay: 2620 },
      { notes: ["E4"], delay: 3060 },
      { notes: ["D4", "A4"], delay: 3520 }
    ];

    const seqSupernova = [
      { notes: ["C4", "D#4", "G4"], delay: 0 },
      { notes: ["G#4", "C5"], delay: 680 },
      { notes: ["G4", "B4", "D4"], delay: 1360 },
      { notes: ["C4", "G4", "C5"], delay: 2100 }
    ];

    const chosen = motifType === "supernova" ? seqSupernova : seqNocturne;
    if (statusEl) {
      statusEl.textContent =
        motifType === "supernova"
          ? "Đang vang hòa âm: SUPERNOVA · Gothic Vương Quyền"
          : "Đang vang hòa âm: Nocturne Đêm Thượng Hải (D thứ)";
    }

    chosen.forEach((step) => {
      setTimeout(() => {
        step.notes.forEach((n) => {
          const found = PIANO_NOTES.find((item) => item.note === n);
          if (found) {
            playPianoFreq(found.freq, 1.85, 0.16);
            highlightKey(n, 420);
          }
        });
      }, step.delay);
    });
  }

  function initSteinwayPiano() {
    const keyboard = document.getElementById("pianoKeyboard");
    const statusEl = document.getElementById("pianoStatusText");
    if (!keyboard) return;

    keyboard.innerHTML = "";
    PIANO_NOTES.forEach((k) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `piano-key ${k.type}`;
      btn.dataset.note = k.note;
      btn.setAttribute("aria-label", `Phím ${k.note}`);
      if (k.label) {
        const lbl = document.createElement("span");
        lbl.className = "key-note-label";
        lbl.textContent = k.label;
        btn.appendChild(lbl);
      }

      const triggerNote = () => {
        playPianoFreq(k.freq, 1.65, 0.22);
        highlightKey(k.note, 260);
        if (statusEl) {
          statusEl.textContent = `Nốt đang vang: ${k.note} · Steinway & Sons Model D`;
        }
      };

      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        triggerNote();
      });
      keyboard.appendChild(btn);
    });

    document.querySelectorAll(".piano-motif-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        playMotif(btn.dataset.motif || "nocturne");
      });
    });
  }

  /* ========================================================================
     3. RADIO BGM ĐĨA XOAY (MỞ KHÓA ÂM THANH ĐỒNG BỘ + ÂM LƯỢNG NGHE RÕ)
     ======================================================================== */
  function startAmbientLoop() {
    stopAmbientLoop();
    getAudioContext();
    isAmbientPlaying = true;
    const chords = [
      [293.66, 349.23, 440.0],
      [261.63, 329.63, 392.0],
      [220.0, 293.66, 349.23],
      [246.94, 293.66, 392.0]
    ];
    let idx = 0;

    const tick = () => {
      if (!isAmbientPlaying) return;
      const chord = chords[idx % chords.length];
      chord.forEach((freq, i) => {
        setTimeout(() => {
          if (isAmbientPlaying) playPianoFreq(freq, 2.3, 0.2);
        }, i * 180);
      });
      idx += 1;
      ambientTimer = setTimeout(tick, 1800);
    };
    tick();
  }

  function stopAmbientLoop() {
    isAmbientPlaying = false;
    if (ambientTimer) {
      clearTimeout(ambientTimer);
      ambientTimer = null;
    }
  }

  function updateBgmUi(playing) {
    const btnAudio = document.getElementById("btnAudio");
    const audioState = document.getElementById("audioState");
    if (!btnAudio || !audioState) return;
    btnAudio.classList.toggle("is-playing", playing);
    audioState.textContent = playing ? "❚❚" : "▶";
  }

  async function startBgmIfStopped() {
    const btnAudio = document.getElementById("btnAudio");
    const bgmAudio = document.getElementById("bgmAudio");
    const media = (window.CHAR_CONFIG && window.CHAR_CONFIG.media) || {};
    if (!btnAudio || btnAudio.classList.contains("is-playing")) return;

    // Mở khóa AudioContext NGAY LẬP TỨC trong click (trước bất kỳ await nào)
    getAudioContext();
    stopVoicePlayback();

    try {
      if (bgmAudio && media.bgm) {
        bgmAudio.volume = 0.85;
        await bgmAudio.play();
        updateBgmUi(true);
      } else {
        throw new Error("No BGM");
      }
    } catch (_) {
      startAmbientLoop();
      updateBgmUi(true);
      showToast("Đang phát hợp âm Piano Steinway Nocturne");
    }
  }

  function initBgmRadio() {
    const btnAudio = document.getElementById("btnAudio");
    const audioLabel = document.getElementById("audioLabel");
    const bgmAudio = document.getElementById("bgmAudio");
    if (!btnAudio || !bgmAudio) return;

    const media = (window.CHAR_CONFIG && window.CHAR_CONFIG.media) || {};
    if (audioLabel && media.bgmTitle) {
      audioLabel.textContent = media.bgmTitle;
    }
    if (media.bgm) {
      bgmAudio.src = media.bgm;
    }

    btnAudio.addEventListener("click", async () => {
      getAudioContext();
      const currentlyPlaying = !bgmAudio.paused || isAmbientPlaying;
      if (currentlyPlaying) {
        bgmAudio.pause();
        stopAmbientLoop();
        updateBgmUi(false);
        return;
      }
      await startBgmIfStopped();
    });
  }

  /* ========================================================================
     4. VOICE SAMPLES PLAYER
     ======================================================================== */
  function clearVoiceStates() {
    if (voiceFallbackTimer) {
      clearTimeout(voiceFallbackTimer);
      voiceFallbackTimer = null;
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    document.querySelectorAll(".voice-card").forEach((c) => c.classList.remove("is-playing"));
    document.querySelectorAll(".voice-play-btn").forEach((b) => {
      b.classList.remove("playing");
      b.innerHTML = "▶ Nghe thoại";
    });
    activeVoiceId = null;
  }

  function stopVoicePlayback() {
    const voiceAudio = document.getElementById("voiceAudio");
    if (voiceAudio && !voiceAudio.paused) {
      voiceAudio.pause();
      voiceAudio.currentTime = 0;
    }
    clearVoiceStates();
  }

  function playVoiceSample(voiceObj) {
    if (!voiceObj) return;
    const voiceAudio = document.getElementById("voiceAudio");
    const wasSame = activeVoiceId === voiceObj.id;

    stopVoicePlayback();
    if (wasSame) return;

    const bgmAudio = document.getElementById("bgmAudio");
    if (bgmAudio && !bgmAudio.paused) bgmAudio.pause();
    stopAmbientLoop();
    updateBgmUi(false);

    const card = document.querySelector(`.voice-card[data-voice-id="${voiceObj.id}"]`);
    const btn = card ? card.querySelector(".voice-play-btn") : null;
    activeVoiceId = voiceObj.id;
    if (card) card.classList.add("is-playing");
    if (btn) {
      btn.classList.add("playing");
      btn.innerHTML = "❚❚ Đang phát";
    }

    const fallbackSpeech = () => {
      if ("speechSynthesis" in window) {
        const cleanText = voiceObj.quote.replace(/[“”]/g, "");
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = "vi-VN";
        utter.pitch = 0.84;
        utter.rate = 0.92;
        utter.onend = () => clearVoiceStates();
        utter.onerror = () => clearVoiceStates();
        window.speechSynthesis.speak(utter);
        showToast("Chưa có file .mp3 — Đang đọc thử khẩu khí qua trình duyệt");
      } else {
        showToast("Chưa có file .mp3 cho câu thoại này.");
        voiceFallbackTimer = setTimeout(() => clearVoiceStates(), 2600);
      }
    };

    if (voiceAudio && voiceObj.audio) {
      voiceAudio.src = voiceObj.audio;
      voiceAudio.onended = () => clearVoiceStates();
      voiceAudio.onerror = () => fallbackSpeech();
      voiceAudio.play().catch(() => fallbackSpeech());
    } else {
      fallbackSpeech();
    }
  }

  window.LucThemeAudio = {
    init() {
      initThemeSwitcher();
      initSteinwayPiano();
      initBgmRadio();
    },
    toggleTheme,
    startBgmIfStopped,
    playVoiceSample,
    stopVoicePlayback
  };
})();