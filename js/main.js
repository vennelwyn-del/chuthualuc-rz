/* ==========================================================================
   FILE 13/13 (CẬP NHẬT): js/main.js
   Điều Khiển Gate Điện Ảnh, Chống Crash Từng Module, Chuyển Tab & Cánh Hoa
   ========================================================================== */

(function () {
  let toastTimer = null;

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
     1. HỆ THỐNG CHUYỂN TAB CHÍNH (CHẠY ĐỘC LẬP ĐẦU TIÊN)
     ======================================================================== */
  function initTabs() {
    const buttons = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".tab-panel");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-tab");
        if (!targetId) return;

        buttons.forEach((b) => b.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));

        btn.classList.add("active");
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) {
          targetPanel.classList.add("active");
        }

        if (targetId === "tab-board" && window.LucBoard) {
          requestAnimationFrame(() => {
            setTimeout(() => window.LucBoard.draw(), 50);
          });
        }
      });
    });
  }

  /* ========================================================================
     2. GIAO DIỆN GATE ĐIỆN ẢNH (MỞ / QUAY LẠI CỔNG & ĐỔI THEME TRÊN GATE)
     ======================================================================== */
  function syncGateThemeLabel() {
    const btnGateTheme = document.getElementById("btnGateTheme");
    if (!btnGateTheme) return;
    const current = document.documentElement.getAttribute("data-theme");
    btnGateTheme.textContent =
      current === "twilight-grimoire"
        ? "✦ Bảng màu: Twilight Grimoire"
        : "☾ Bảng màu: Violet Nightfall";
  }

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

    syncGateThemeLabel();

    const openGate = (withMusic) => {
      document.body.classList.remove("gate-locked");
      gate.classList.add("is-opening");

      if (withMusic) {
        const btnAudio = document.getElementById("btnAudio");
        if (btnAudio && !btnAudio.classList.contains("is-playing")) {
          btnAudio.click();
        }
      }

      setTimeout(() => {
        gate.classList.add("is-hidden");
        gate.setAttribute("aria-hidden", "true");
        if (window.LucBoard && typeof window.LucBoard.draw === "function") {
          window.LucBoard.draw();
        }
      }, 560);
    };

    if (btnEnter) {
      btnEnter.addEventListener("click", () => openGate(true));
    }

    if (btnEnterMute) {
      btnEnterMute.addEventListener("click", () => openGate(false));
    }

    if (btnGateTheme) {
      btnGateTheme.addEventListener("click", () => {
        const btnTheme = document.getElementById("btnTheme");
        if (btnTheme) btnTheme.click();
        syncGateThemeLabel();
      });
    }

    if (btnReopen) {
      btnReopen.addEventListener("click", () => {
        syncGateThemeLabel();
        gate.removeAttribute("aria-hidden");
        gate.classList.remove("is-hidden", "is-opening");
        document.body.classList.add("gate-locked");
      });
    }
  }

  /* ========================================================================
     3. HIỆU ỨNG ĐIỆN ẢNH NHẸ & CÁNH HOA PHONG LAN (7 CÁNH MƯỢT 60FPS)
     ======================================================================== */
  function spawnOrchidPetals() {
    const layer = document.getElementById("petalLayer");
    if (!layer) return;
    layer.innerHTML = "";

    const count = 7;
    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("span");
      petal.className = "orchid-petal";

      const left = (10 + i * 13 + Math.random() * 6).toFixed(2);
      const duration = (13 + Math.random() * 8).toFixed(2);
      const delay = (-Math.random() * 16).toFixed(2);
      const drift = `${Math.round(-60 + Math.random() * 120)}px`;
      const spin = `${Math.round(180 + Math.random() * 200)}deg`;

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
          ? "Đã bật hiệu ứng Điện ảnh & Cánh hoa Phong lan"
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
    safeRun("Render", () => window.LucRender && window.LucRender.init());
    safeRun("Board", () => window.LucBoard && window.LucBoard.init());
    safeRun("ProfileBuilder", () => window.LucProfileBuilder && window.LucProfileBuilder.init());
  });
})();