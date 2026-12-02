/* ==========================================================================
   FILE 13/13 (FIX LAPTOP · ANDROID · IOS): js/main.js
   Gate Video Tương Thích Safari iOS, Chống Lỗi Audio, Scroll Offset & Touch Safe
   ========================================================================== */

(function () {
  let toastTimer = null;
  let revealObserver = null;

  window.showToast = function showToast(message) {
    const toast = document.getElementById("toastMsg");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  };

  function safeRun(label, fn) {
    try {
      fn();
    } catch (err) {
      console.error(`[ChuThuaLuc] Lỗi tại module ${label}:`, err);
    }
  }

  /* ========================================================================
     1. CHUYỂN TAB CHÍNH + CUỘN TRỪ CHIỀU CAO TOPBAR
     ======================================================================== */
  function revealInsidePanel(panel) {
    if (!panel) return;
    panel.querySelectorAll(".reveal-block").forEach((el) => {
      el.classList.add("is-visible");
    });
  }

  function activateTab(targetId, scrollSectionId) {
    const buttons = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".tab-panel");

    buttons.forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tab") === targetId);
    });

    let activePanel = null;
    panels.forEach((p) => {
      const hit = p.id === targetId;
      p.classList.toggle("active", hit);
      if (hit) activePanel = p;
    });

    revealInsidePanel(activePanel);

    if (targetId === "tab-board" && window.LucBoard) {
      requestAnimationFrame(() => {
        setTimeout(() => window.LucBoard.draw(), 110);
      });
    }

    if (scrollSectionId) {
      setTimeout(() => {
        const sec = document.getElementById(scrollSectionId);
        if (sec) {
          const headerOffset = window.innerWidth > 640 ? 84 : 16;
          const topPos = sec.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });
        }
      }, 110);
    }
  }

  function initTabs() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-tab");
        if (targetId) activateTab(targetId);
      });
    });
  }

  /* ========================================================================
     2. VIDEO INTRO FULL MÀN HÌNH & BẬT TIẾNG CHUẨN SAFARI IOS / ANDROID / LAP
     ======================================================================== */
  function initGateVideo() {
    const gate = document.getElementById("cinemaGate");
    const videoEl = document.getElementById("gateVideo");
    const btnSound = document.getElementById("btnGateVideoSound");
    const cfg = window.CHAR_CONFIG || {};
    const videoSrc = cfg.media && cfg.media.gateVideo;
    let gateSoundOn = false;
    let videoErrored = !videoSrc;

    if (!videoEl) return;

    // Bắt buộc đặt trước khi gán src để Safari iOS luôn phát inline
    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.playsInline = true;
    videoEl.setAttribute("playsinline", "");
    videoEl.setAttribute("webkit-playsinline", "");

    if (videoSrc) {
      videoEl.onerror = () => {
        videoErrored = true;
        console.warn("[ChuThuaLuc] Không tải được video Gate tại:", videoSrc);
      };
      videoEl.onloadeddata = () => {
        videoErrored = false;
      };
      videoEl.src = videoSrc;
      videoEl.load();
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }

      // Dự phòng nếu iPhone bật Chế độ nguồn điện thấp chặn autoplay lúc đầu
      if (gate) {
        const wakeVideo = () => {
          if (videoEl.paused && !gate.classList.contains("is-hidden")) {
            videoEl.play().catch(() => {});
          }
        };
        gate.addEventListener("pointerdown", wakeVideo, { once: true, passive: true });
      }
    }

    if (btnSound) {
      btnSound.addEventListener("click", () => {
        gateSoundOn = !gateSoundOn;

        if (gateSoundOn) {
          btnSound.textContent = "🔊 Tiếng Video: Bật";

          // Nếu chưa có file video hợp lệ -> phát đồng bộ nhạc Piano Steinway ngay
          if (videoErrored || videoEl.readyState === 0) {
            if (window.LucThemeAudio) {
              window.LucThemeAudio.startBgmIfStopped();
            }
            return;
          }

          // Mở khóa tiếng video chuẩn cho cả Safari iOS và Chrome/Android
          videoEl.removeAttribute("muted");
          videoEl.defaultMuted = false;
          videoEl.muted = false;
          videoEl.volume = 1.0;
          const p = videoEl.play();
          if (p && typeof p.catch === "function") {
            p.catch(() => {});
          }
          window.showToast("Đã bật tiếng Video Intro");

          // Kiểm tra nếu trình duyệt xác nhận video không có track tiếng gốc
          setTimeout(() => {
            if (!gateSoundOn) return;
            const definitelySilent =
              (typeof videoEl.webkitAudioDecodedByteCount === "number" &&
                videoEl.webkitAudioDecodedByteCount === 0) ||
              videoEl.mozHasAudio === false;

            if (definitelySilent && window.LucThemeAudio) {
              window.LucThemeAudio.startBgmIfStopped();
            }
          }, 500);
        } else {
          btnSound.textContent = "🔇 Tiếng Video: Tắt";
          videoEl.muted = true;
          videoEl.defaultMuted = true;
          if (window.LucThemeAudio) {
            window.LucThemeAudio.stopBgm();
          }
        }
      });
    }
  }

  function initCinemaGate() {
    const gate = document.getElementById("cinemaGate");
    const videoEl = document.getElementById("gateVideo");
    const btnSound = document.getElementById("btnGateVideoSound");
    const btnEnter = document.getElementById("btnEnterGate");
    const btnEnterMute = document.getElementById("btnEnterMute");
    const btnGateTheme = document.getElementById("btnGateTheme");
    const btnReopen = document.getElementById("btnReopenGate");

    if (!gate) {
      document.body.classList.remove("gate-locked");
      return;
    }

    initGateVideo();

    const openGate = (withMusic, targetTab, targetSection) => {
      document.body.classList.remove("gate-locked");
      gate.classList.add("is-opening");

      if (videoEl) {
        videoEl.muted = true;
        videoEl.defaultMuted = true;
      }
      if (btnSound) {
        btnSound.textContent = "🔇 Tiếng Video: Tắt";
      }

      if (targetTab) {
        activateTab(targetTab, targetSection);
      } else {
        revealInsidePanel(document.querySelector(".tab-panel.active"));
      }

      if (withMusic && window.LucThemeAudio) {
        window.LucThemeAudio.startBgmIfStopped();
      } else if (!withMusic && window.LucThemeAudio) {
        window.LucThemeAudio.stopBgm();
      }

      setTimeout(() => {
        gate.classList.add("is-hidden");
        gate.setAttribute("aria-hidden", "true");
        if (videoEl) videoEl.pause();
        if (window.LucBoard && typeof window.LucBoard.draw === "function") {
          window.LucBoard.draw();
        }
      }, 420);
    };

    if (btnEnter) {
      btnEnter.addEventListener("click", () => openGate(true));
    }

    if (btnEnterMute) {
      btnEnterMute.addEventListener("click", () => openGate(false));
    }

    document.querySelectorAll("[data-enter-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        const tab = el.getAttribute("data-enter-tab");
        const sec = el.getAttribute("data-enter-sec");
        openGate(false, tab, sec);
      });
    });

    if (btnGateTheme) {
      btnGateTheme.addEventListener("click", () => {
        if (window.LucThemeAudio) window.LucThemeAudio.toggleTheme();
      });
    }

    if (btnReopen) {
      btnReopen.addEventListener("click", () => {
        gate.removeAttribute("aria-hidden");
        gate.classList.remove("is-hidden", "is-opening");
        document.body.classList.add("gate-locked");
        if (videoEl) {
          videoEl.muted = true;
          videoEl.defaultMuted = true;
          videoEl.play().catch(() => {});
        }
      });
    }
  }

  /* ========================================================================
     3. HIỆU ỨNG ĐIỆN ẢNH: SPOTLIGHT CON TRỎ, SCROLL REVEAL & CÁNH HOA
     ======================================================================== */
  function initCursorSpotlight() {
    const spot = document.getElementById("cursorSpotlight");
    if (!spot || window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    let mouseX = -500;
    let mouseY = -500;
    let ticking = false;

    document.addEventListener(
      "pointermove",
      (e) => {
        mouseX = e.clientX - 170;
        mouseY = e.clientY - 170;
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(() => {
            spot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
            ticking = false;
          });
        }
      },
      { passive: true }
    );
  }

  function initScrollReveal() {
    const blocks = document.querySelectorAll(".reveal-block");
    if (!blocks.length) return;

    const hero = document.getElementById("sec-hero");
    if (hero) hero.classList.add("is-visible");

    if (!("IntersectionObserver" in window)) {
      blocks.forEach((b) => b.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    blocks.forEach((b) => revealObserver.observe(b));
  }

  function spawnOrchidPetals() {
    const layer = document.getElementById("petalLayer");
    if (!layer) return;
    layer.innerHTML = "";

    const count = 9;
    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("span");
      petal.className = `orchid-petal ${i % 2 === 1 ? "is-alt" : ""}`;

      const left = (6 + i * 10.5 + Math.random() * 5).toFixed(2);
      const duration = (12 + Math.random() * 8).toFixed(2);
      const delay = (-Math.random() * 16).toFixed(2);
      const drift = `${Math.round(-65 + Math.random() * 130)}px`;
      const spin = `${Math.round(180 + Math.random() * 220)}deg`;

      petal.style.left = `${left}%`;
      petal.style.animationDuration = `${duration}s`;
      petal.style.animationDelay = `${delay}s`;
      petal.style.setProperty("--drift-x", drift);
      petal.style.setProperty("--spin-deg", spin);

      layer.appendChild(petal);
    }
  }

  function initCinematicFx() {
    const btnFx = document.getElementById("btnCinematicFx");
    spawnOrchidPetals();

    if (!btnFx) return;
    btnFx.addEventListener("click", () => {
      const enabled = document.body.classList.toggle("fx-enabled");
      btnFx.textContent = enabled ? "✦ Điện ảnh: Bật" : "✦ Điện ảnh: Tắt";
      window.showToast(
        enabled
          ? "Đã bật hiệu ứng Điện ảnh, Spotlight & Cánh hoa"
          : "Đã tắt hiệu ứng nền để đọc tối giản"
      );
    });
  }

  /* ========================================================================
     4. KHỞI TẠO AN TOÀN TỪNG MODULE
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    safeRun("Tabs", initTabs);
    safeRun("ThemeAudio", () => window.LucThemeAudio && window.LucThemeAudio.init());
    safeRun("CinemaGate", initCinemaGate);
    safeRun("CinematicFx", initCinematicFx);
    safeRun("CursorSpotlight", initCursorSpotlight);
    safeRun("Render", () => window.LucRender && window.LucRender.init());
    safeRun("Board", () => window.LucBoard && window.LucBoard.init());
    safeRun("ProfileBuilder", () => window.LucProfileBuilder && window.LucProfileBuilder.init());
    safeRun("ScrollReveal", initScrollReveal);
  });
})();