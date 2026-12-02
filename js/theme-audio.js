/* ==========================================================================
   FILE 9/13 (FIX LAPTOP · ANDROID · IOS): js/theme-audio.js
   2 Theme + Fix iOS Safari BGM/AudioContext + Piano Touch + Voice Fallback Safe
   ========================================================================== */

(function () {
  const THEME_STORAGE_KEY = "ctl_cinema_theme_v2";
  let audioCtx = null;
  let isAmbientPlaying = false;
  let ambientTimer = null;
  let activeVoiceId = null;
  let voiceFallbackTimer = null;
  let bgmFileBroken = false;

  // Mở khóa AudioContext đồng bộ + xung im lặng chuẩn cho Safari iOS
  function unlockAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (!audioCtx) return null;

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    try {
      const buffer = audioCtx.createBuffer(1, 1, 22050);
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.connect(audioCtx.destination);
      source.start(0);
    } catch (_) {}

    return audioCtx;
  }

  function showToast(msg) {
    if (typeof window.showToast === "function") {
      window.showToast(msg);
    }
  }

  /* ========================================================================
     1. HỆ THỐNG 2 THEME: ROXY NOIR <-> RICH LOOK + THEME-COLOR CHO MOBILE
     ======================================================================== */
  function syncMetaThemeColor(validTheme) {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = validTheme === "rich-look" ? "#0D0D0D" : "#0B0B0E";
  }

  function applyTheme(themeName) {
    const html = document.documentElement;
    const btnTheme = document.getElementById("btnTheme");
    const btnGateTheme = document.getElementById("btnGateTheme");
    const validTheme = themeName === "rich-look" ? "rich-look" : "roxy-noir";

    html.setAttribute("data-theme", validTheme);
    syncMetaThemeColor(validTheme);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, validTheme);
    } catch (_) {}

    if (btnTheme) {
      btnTheme.textContent =
        validTheme === "rich-look"
          ? "✦ Rich Look · Thượng Lưu"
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
        ? "Đã chuyển bảng màu Rich Look · Thượng Lưu"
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
     2. TỔNG HỢP ÂM THANH ĐÀN PIANO STEINWAY (TƯƠNG THÍCH LAPTOP · ANDROID · IOS)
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

  function playPianoFreq(freq, duration = 1.9, gainLevel = 0.34) {
    const ctx = unlockAudioContext();
    if (!ctx) return;

    const trigger = () => {
      const now = ctx.currentTime;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.linearRampToValueAtTime(gainLevel, now + 0.015);
      masterGain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2200, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + duration);

      const osc1 = ctx.createOscillator();
      osc1.type = "triangle";
      osc1.frequency.setValueAtTime(freq, now);

      const osc2 = ctx.createOscillator();
      osc2.type = "sawtooth";
      osc2.frequency.setValueAtTime(freq, now);

      const osc3 = ctx.createOscillator();
      osc3.type = "sine";
      osc3.frequency.setValueAtTime(freq * 2, now);

      const g1 = ctx.createGain();
      g1.gain.value = 0.65;
      const g2 = ctx.createGain();
      g2.gain.value = 0.22;
      const g3 = ctx.createGain();
      g3.gain.value = 0.18;

      osc1.connect(g1).connect(filter);
      osc2.connect(g2).connect(filter);
      osc3.connect(g3).connect(filter);
      filter.connect(masterGain).connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc3.start(now);
      osc1.stop(now + duration + 0.06);
      osc2.stop(now + duration + 0.06);
      osc3.stop(now + duration + 0.06);
    };

    if (ctx.state === "suspended") {
      ctx.resume().then(trigger).catch(() => {});
    } else {
      trigger();
    }
  }

  function highlightKey(noteName, ms = 320) {
    const keyEl = document.querySelector(`.piano-key[data-note="${noteName}"]`);
    if (!keyEl) return;
    keyEl.classList.add("active");
    setTimeout(() => keyEl.classList.remove("active"), ms);
  }

  function playMotif(motifType) {
    unlockAudioContext();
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
            playPianoFreq(found.freq, 1.9, 0.28);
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

      let lastTouchTime = 0;
      const triggerNote = () => {
        playPianoFreq(k.freq, 1.8, 0.34);
        highlightKey(k.note, 260);
        if (statusEl) {
          statusEl.textContent = `Nốt đang vang: ${k.note} · Steinway & Sons Model D`;
        }
      };

      btn.addEventListener("pointerdown", () => {
        lastTouchTime = Date.now();
        triggerNote();
      });

      // Fallback cho một số bản iOS Safari cần sự kiện click để mở khóa AudioContext
      btn.addEventListener("click", () => {
        if (Date.now() - lastTouchTime > 400) {
          triggerNote();
        } else {
          unlockAudioContext();
        }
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
     3. RADIO BGM ĐĨA XOAY (CHẠY TỐT CẢ MP3 LẪN DỰ PHÒNG TRÊN SAFARI IOS)
     ======================================================================== */
  function startAmbientLoop() {
    stopAmbientLoop();
    unlockAudioContext();
    isAmbientPlaying = true;

    const arpeggios = [
      [146.83, 220.0, 293.66, 349.23, 440.0],
      [130.81, 196.0, 261.63, 329.63, 392.0],
      [116.54, 174.61, 233.08, 293.66, 349.23],
      [110.0, 164.81, 220.0, 277.18, 329.63]
    ];
    let barIdx = 0;
    let noteIdx = 0;

    const tick = () => {
      if (!isAmbientPlaying) return;
      const bar = arpeggios[barIdx % arpeggios.length];
      const freq = bar[noteIdx % bar.length];
      playPianoFreq(freq, 2.4, noteIdx === 0 ? 0.3 : 0.22);

      noteIdx += 1;
      if (noteIdx >= bar.length) {
        noteIdx = 0;
        barIdx += 1;
      }
      ambientTimer = setTimeout(tick, 460);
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

  function stopBgm() {
    const bgmAudio = document.getElementById("bgmAudio");
    if (bgmAudio && !bgmAudio.paused) {
      bgmAudio.pause();
    }
    stopAmbientLoop();
    updateBgmUi(false);
  }

  function startBgmIfStopped() {
    const btnAudio = document.getElementById("btnAudio");
    const bgmAudio = document.getElementById("bgmAudio");
    const media = (window.CHAR_CONFIG && window.CHAR_CONFIG.media) || {};
    if (!btnAudio || btnAudio.classList.contains("is-playing")) return;

    // Luôn mở khóa Web Audio ĐỒNG BỘ trước (kèm silent buffer cho iOS)
    unlockAudioContext();
    stopVoicePlayback();

    if (bgmAudio && media.bgm && !bgmFileBroken) {
      bgmAudio.volume = 0.9;
      updateBgmUi(true);
      const p = bgmAudio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          if (!btnAudio.classList.contains("is-playing")) return;
          bgmFileBroken = true;
          startAmbientLoop();
          showToast("Đang phát nhạc Piano Steinway Nocturne");
        });
      }
    } else {
      startAmbientLoop();
      updateBgmUi(true);
      showToast("Đang phát nhạc Piano Steinway Nocturne");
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
      bgmAudio.onerror = () => {
        bgmFileBroken = true;
        if (btnAudio.classList.contains("is-playing") && !isAmbientPlaying) {
          startAmbientLoop();
          showToast("Đang phát nhạc Piano Steinway Nocturne");
        }
      };
    } else {
      bgmFileBroken = true;
    }

    btnAudio.addEventListener("click", () => {
      unlockAudioContext();
      const currentlyPlaying = !bgmAudio.paused || isAmbientPlaying;
      if (currentlyPlaying) {
        stopBgm();
        return;
      }
      startBgmIfStopped();
    });
  }

  /* ========================================================================
     4. VOICE SAMPLES PLAYER (CHỐNG KẸT NÚT TRÊN ANDROID / IOS)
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
    unlockAudioContext();
    const voiceAudio = document.getElementById("voiceAudio");
    const wasSame = activeVoiceId === voiceObj.id;

    stopVoicePlayback();
    if (wasSame) return;

    stopBgm();

    const card = document.querySelector(`.voice-card[data-voice-id="${voiceObj.id}"]`);
    const btn = card ? card.querySelector(".voice-play-btn") : null;
    activeVoiceId = voiceObj.id;
    if (card) card.classList.add("is-playing");
    if (btn) {
      btn.classList.add("playing");
      btn.innerHTML = "❚❚ Đang phát";
    }

    const fallbackSpeech = () => {
      const cleanText = (voiceObj.quote || "").replace(/[“”]/g, "");
      const maxWait = Math.min(14000, Math.max(3200, cleanText.length * 75));

      if ("speechSynthesis" in window && cleanText) {
        try {
          const utter = new SpeechSynthesisUtterance(cleanText);
          utter.lang = "vi-VN";
          utter.pitch = 0.84;
          utter.rate = 0.92;
          utter.onend = () => clearVoiceStates();
          utter.onerror = () => clearVoiceStates();
          window.speechSynthesis.speak(utter);
          showToast("Chưa có file .mp3 — Đang đọc thử thoại qua trình duyệt");
        } catch (_) {}
      } else {
        showToast("Chưa có file .mp3 cho câu thoại này.");
      }

      // Bộ đếm an toàn phòng trường hợp Android/iOS không kích hoạt onend
      voiceFallbackTimer = setTimeout(() => {
        if (activeVoiceId === voiceObj.id) {
          clearVoiceStates();
        }
      }, maxWait);
    };

    if (voiceAudio && voiceObj.audio) {
      voiceAudio.src = voiceObj.audio;
      voiceAudio.onended = () => clearVoiceStates();
      voiceAudio.onerror = () => fallbackSpeech();
      const p = voiceAudio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => fallbackSpeech());
      }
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
    stopBgm,
    playVoiceSample,
    stopVoicePlayback
  };
})();