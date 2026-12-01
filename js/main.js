/* ==========================================================================
   FILE 13/13: js/main.js
   Điểm Khởi Chạy Tổng Thể: Toast, Chuyển Tab, Hiệu Ứng Điện Ảnh & Cánh Hoa Phong Lan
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

  /* ========================================================================
     1. HỆ THỐNG CHUYỂN TAB CHÍNH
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
            setTimeout(() => window.LucBoard.draw(), 40);
          });
        }
      });
    });
  }

  /* ========================================================================
     2. HIỆU ỨNG ĐIỆN ẢNH & CÁNH HOA PHONG LAN RƠI
     ======================================================================== */
  function spawnOrchidPetals() {
    const layer = document.getElementById("petalLayer");
    if (!layer) return;
    layer.innerHTML = "";

    const count = 14;
    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("span");
      petal.className = "orchid-petal";

      const left = (Math.random() * 100).toFixed(2);
      const duration = (12 + Math.random() * 9).toFixed(2);
      const delay = (-Math.random() * 18).toFixed(2);
      const drift = `${Math.round(-70 + Math.random() * 140)}px`;
      const spin = `${Math.round(180 + Math.random() * 240)}deg`;
      const sizeScale = (0.72 + Math.random() * 0.55).toFixed(2);

      petal.style.left = `${left}%`;
      petal.style.animationDuration = `${duration}s`;
      petal.style.animationDelay = `${delay}s`;
      petal.style.setProperty("--drift-x", drift);
      petal.style.setProperty("--spin-deg", spin);
      petal.style.width = `${Math.round(11 * sizeScale)}px`;
      petal.style.height = `${Math.round(17 * sizeScale)}px`;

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
          : "Đã tắt hiệu ứng nền để đọc văn bản tối giản"
      );
    });
  }

  /* ========================================================================
     3. KHỞI TẠO TOÀN BỘ ỨNG DỤNG
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    if (window.LucThemeAudio) window.LucThemeAudio.init();
    if (window.LucRender) window.LucRender.init();
    if (window.LucBoard) window.LucBoard.init();
    if (window.LucProfileBuilder) window.LucProfileBuilder.init();
    initTabs();
    initCinematicFx();
  });
})();