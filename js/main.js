/* ==========================================================================
   FILE 13/13 (BẢN MỚI): js/main.js
   Gate Ảnh 1 (Video + Canvas Bàn Tay Piano), 6 Cột Vòm, Spotlight, Reveal & Petals
   ========================================================================== */

(function () {
  let toastTimer = null;
  let pianoAnimRaf = null;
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
     1. CHUYỂN TAB CHÍNH + REVEAL NỘI DUNG TRONG TAB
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
        setTimeout(() => window.LucBoard.draw(), 60);
      });
    }

    if (scrollSectionId) {
      setTimeout(() => {
        const sec = document.getElementById(scrollSectionId);
        if (sec) {
          sec.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 90);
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
     2. VIDEO INTRO HOẶC HOẠT ẢNH CANVAS BÀN TAY ĐÁNH ĐÀN GIỮA GATE
     ======================================================================== */
  function stopPianoHandsCanvas() {
    if (pianoAnimRaf) {
      cancelAnimationFrame(pianoAnimRaf);
      pianoAnimRaf = null;
    }
  }

  function startPianoHandsCanvas() {
    const canvas = document.getElementById("pianoHandsCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    stopPianoHandsCanvas();

    const w = canvas.width;
    const h = canvas.height;
    const whiteCount = 14;
    const keyW = w / whiteCount;
    const particles = Array.from({ length: 18 }, (_, idx) => ({
      x: (idx * 37) % w,
      y: (idx * 23) % h,
      r: 0.8 + (idx % 3) * 0.5,
      vy: 0.18 + (idx % 4) * 0.08
    }));

    function drawFrame(t) {
      const time = t * 0.001;
      const isRich = document.documentElement.getAttribute("data-theme") === "rich-look";
      const accentColor = isRich ? "rgba(200, 169, 107," : "rgba(159, 213, 200,";
      const glowColor = isRich ? "rgba(139, 115, 85," : "rgba(160, 31, 45,";

      ctx.clearRect(0, 0, w, h);

      // Nền tối sâu & luồng ánh đèn sân khấu
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.25, 10, w * 0.5, h * 0.55, w * 0.72);
      bg.addColorStop(0, glowColor + "0.26)");
      bg.addColorStop(0.55, "rgba(11, 11, 14, 0.88)");
      bg.addColorStop(1, "#0B0B0E");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Bàn phím đại dương cầm Steinway ở nửa dưới
      const activeKey = Math.floor((Math.sin(time * 2.1) * 0.5 + 0.5) * (whiteCount - 1));
      const activeKey2 = (activeKey + 4) % whiteCount;
      const kbY = h * 0.54;
      const kbH = h * 0.44;

      for (let i = 0; i < whiteCount; i += 1) {
        const x = i * keyW;
        const pressed = i === activeKey || i === activeKey2;
        const pressOffset = pressed ? 3.5 : 0;

        ctx.fillStyle = pressed
          ? accentColor + "0.82)"
          : "rgba(241, 237, 230, 0.24)";
        ctx.fillRect(x + 1, kbY + pressOffset, keyW - 2, kbH);

        ctx.strokeStyle = "rgba(200, 205, 210, 0.16)";
        ctx.strokeRect(x + 1, kbY + pressOffset, keyW - 2, kbH);

        if (pressed) {
          const keyGlow = ctx.createRadialGradient(
            x + keyW / 2,
            kbY + 12,
            2,
            x + keyW / 2,
            kbY + 12,
            34
          );
          keyGlow.addColorStop(0, accentColor + "0.45)");
          keyGlow.addColorStop(1, "transparent");
          ctx.fillStyle = keyGlow;
          ctx.fillRect(x - 24, kbY - 24, 78, 78);
        }
      }

      // Phím đen đàn Piano
      for (let i = 0; i < whiteCount - 1; i += 1) {
        if (i % 7 === 2 || i % 7 === 6) continue;
        const bx = (i + 1) * keyW - keyW * 0.3;
        ctx.fillStyle = "#0B0B0E";
        ctx.fillRect(bx, kbY, keyW * 0.6, kbH * 0.6);
        ctx.strokeStyle = "rgba(200, 205, 210, 0.22)";
        ctx.strokeRect(bx, kbY, keyW * 0.6, kbH * 0.6);
      }

      // Bóng đôi bàn tay nghệ sĩ lướt uyển chuyển trên phím đàn
      const drawHand = (baseX, phase, mirror) => {
        const hoverX = baseX + Math.sin(time * 1.45 + phase) * 34;
        const hoverY = kbY - 8 + Math.cos(time * 2.6 + phase) * 5;

        ctx.save();
        ctx.translate(hoverX, hoverY);
        if (mirror) ctx.scale(-1, 1);

        // Cổ tay & mu bàn tay thon dài
        ctx.fillStyle = "rgba(241, 237, 230, 0.14)";
        ctx.strokeStyle = accentColor + "0.48)";
        ctx.lineWidth = 1.1;

        ctx.beginPath();
        ctx.moveTo(-26, -78);
        ctx.quadraticCurveTo(-18, -28, -22, -4);
        ctx.quadraticCurveTo(0, 6, 22, -2);
        ctx.quadraticCurveTo(18, -32, 6, -78);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 5 ngón tay dương cầm lướt phím
        for (let f = 0; f < 5; f += 1) {
          const fx = -18 + f * 9.5;
          const tap = Math.max(0, Math.sin(time * 4.2 + f * 1.3 + phase)) * 10;
          ctx.beginPath();
          ctx.moveTo(fx, -4);
          ctx.quadraticCurveTo(fx + 2, 12 + tap * 0.5, fx + 3, 24 + tap);
          ctx.strokeStyle = accentColor + (tap > 5 ? "0.85)" : "0.45)");
          ctx.lineWidth = 2.6;
          ctx.lineCap = "round";
          ctx.stroke();
        }
        ctx.restore();
      };

      drawHand(w * 0.34, 0, false);
      drawHand(w * 0.68, 1.9, true);

      // Bụi sáng ánh đèn trên phím đàn
      particles.forEach((p) => {
        p.y -= p.vy;
        if (p.y < 0) p.y = h;
        ctx.fillStyle = accentColor + "0.35)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      pianoAnimRaf = requestAnimationFrame(drawFrame);
    }

    pianoAnimRaf = requestAnimationFrame(drawFrame);
  }

  function initGateVideoOrCanvas() {
    const videoEl = document.getElementById("gateVideo");
    const cfg = window.CHAR_CONFIG || {};
    const videoSrc = cfg.media && cfg.media.gateVideo;

    startPianoHandsCanvas();

    if (videoEl && videoSrc) {
      videoEl.onloadeddata = () => {
        videoEl.classList.add("visible");
        videoEl.play().catch(() => {});
        stopPianoHandsCanvas();
      };
      videoEl.onerror = () => {
        videoEl.classList.remove("visible");
      };
      videoEl.src = videoSrc;
    }
  }

  /* ========================================================================
     3. ĐIỀU KHIỂN GATE (6 CỘT VÒM + NÚT MỞ + THANH CHÂN TRANG)
     ======================================================================== */
  function initCinemaGate() {
    const gate = document.getElementById("cinemaGate");
    const btnEnter = document.getElementById("btnEnterGate");
    const btnEnterMute = document.getElementById("btnEnterMute");
    const btnGateTheme = document.getElementById("btnGateTheme");
    const btnReopen = document.getElementById("btnReopenGate");

    if (!gate) {
      document.body.classList.remove("gate-locked");
      return;
    }

    initGateVideoOrCanvas();

    const openGate = (withMusic, targetTab, targetSection) => {
      document.body.classList.remove("gate-locked");
      gate.classList.add("is-opening");

      if (targetTab) {
        activateTab(targetTab, targetSection);
      } else {
        revealInsidePanel(document.querySelector(".tab-panel.active"));
      }

      if (withMusic && window.LucThemeAudio) {
        window.LucThemeAudio.startBgmIfStopped();
      }

      setTimeout(() => {
        gate.classList.add("is-hidden");
        gate.setAttribute("aria-hidden", "true");
        stopPianoHandsCanvas();
        if (window.LucBoard && typeof window.LucBoard.draw === "function") {
          window.LucBoard.draw();
        }
      }, 580);
    };

    if (btnEnter) {
      btnEnter.addEventListener("click", () => openGate(true));
    }

    if (btnEnterMute) {
      btnEnterMute.addEventListener("click", () => openGate(false));
    }

    // Bấm vào 6 Cột Cổng Vòm (01 -> 06) hoặc link chân trang Gate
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
        const videoEl = document.getElementById("gateVideo");
        if (!videoEl || !videoEl.classList.contains("visible")) {
          startPianoHandsCanvas();
        }
      });
    }
  }

  /* ========================================================================
     4. HIỆU ỨNG ĐIỆN ẢNH: SPOTLIGHT CON TRỎ, SCROLL REVEAL & CÁNH HOA
     ======================================================================== */
  function initCursorSpotlight() {
    const spot = document.getElementById("cursorSpotlight");
    if (!spot || window.matchMedia("(hover: none)").matches) return;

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

    // Hiện ngay Hero đầu tiên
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
     5. KHỞI TẠO AN TOÀN TỪNG MODULE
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