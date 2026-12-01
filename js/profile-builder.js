/* ==========================================================================
   FILE 12/13: js/profile-builder.js
   Form Tạo Nhanh Hồ Sơ {{user}}, Xuất Mẫu Ký Tự Chuẩn, Copy & Chế Độ Khung Hình
   ========================================================================== */

(function () {
  const DRAFT_STORAGE_KEY = "ctl_user_profile_draft";

  const FIELD_IDS = [
    "fName",
    "fAge",
    "fGender",
    "fStatus",
    "fBody",
    "fScent",
    "fFace",
    "fPersonality",
    "fValue",
    "fSecret",
    "fOpening"
  ];

  function getVal(id, fallback) {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const raw = (el.value || "").trim();
    return raw ? raw : fallback;
  }

  function buildTemplateText() {
    const name = getVal("fName", "[Nhập họ tên nhân vật của bạn]");
    const age = getVal("fAge", "[Tuổi]");
    const gender = getVal("fGender", "[Nam (Top khi đi cùng Lục) / Nữ / Khác]");
    const status = getVal(
      "fStatus",
      "[Ghi rõ thân phận + Gốc gác gia thế của bạn (Bình thường / Giới giải trí / Hay Gia thế quyền lực to hơn cả Chu gia)]"
    );
    const body = getVal(
      "fBody",
      "[VD: 1m88 cao lớn săn chắc, ngón tay thon dài đeo nhẫn bạc & đồng hồ vàng...]"
    );
    const face = getVal(
      "fFace",
      "[VD: Tóc đen nhánh vuốt ngược rủ vài lọn tóc lơi, sống mũi cao thẳng, đôi mắt sâu sắc lạnh, da trắng lạnh quý tộc...]"
    );
    const scent = getVal("fScent", "[VD: Hương rượu Champagne lạnh, gỗ trầm, bạc hà...]");
    const personality = getVal(
      "fPersonality",
      "[VD: Bề ngoài lịch thiệp quý tộc nhưng miệng tiện sắc sảo / Biết làm nũng ngọt ngào kết hợp máu S thích cưỡng ép giả vờ có kỹ thuật / Ương bướng ngầm...]"
    );
    const value = getVal(
      "fValue",
      "[Thứ khiến kẻ thực dụng và cực đoan nghệ thuật như Lục chịu để mắt hoặc hợp tác với bạn]"
    );
    const secret = getVal("fSecret", "[Điều bạn đang giấu kín]");
    const opening = getVal(
      "fOpening",
      "[Nhập thời gian, địa điểm và tình huống mở màn bạn muốn — Hoặc ghi: Tự động khớp theo hồ sơ]"
    );

    return `      ‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙
║ 𐙚 HỒ SƠ ĐỊNH DANH CÁ NHÂN — THƯỢNG HẢI HOA LỆ 𐙚 ║
      ˚────୨ৎ────ִֶָ

,˚˙✧˖° I. THÔNG TIN ĐỊNH DANH & GIA THẾ CỦA {{USER}} 𓂃 ࣪ ִֶָ🪽་༘࿐

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Họ và tên: ${name}
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tuổi & Giới tính / Vị trí: ${age} | ${gender}
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Thân phận, Gốc gác Gia thế & Mối quan hệ khởi điểm với Chu Thừa Lục:
   ${status}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Ngoại hình, Hình thể & Mùi hương đặc trưng:
   • Chiều cao & Vóc dáng: ${body}
   • Đường nét gương mặt & Khí chất: ${face}
   • Mùi hương cơ thể: ${scent}

˚────୨ৎ────ִֶָ

,｡‎ꫂ᭪݁｡ II. TÍNH CÁCH, GIÁ TRỊ LỢI ÍCH & BỐI CẢNH MỞ MÀN (TURN 1) ,,🪽་༘

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tính cách & Khẩu vị tương tác với Lục:
   ${personality}
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tài năng / Giá trị lợi ích đem lại cho Lục:
   ${value}
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Bí mật cá nhân (Sương mù thông tin — Lục chưa biết ở Turn 1):
   ${secret}
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Bối cảnh Mở màn Turn 1 (Không cố định — Tùy chỉnh 100% theo ý bạn):
   ${opening}

      ‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙`;
  }

  function updateTemplatePreview() {
    const box = document.getElementById("templateBox");
    if (!box) return;
    box.textContent = buildTemplateText();
  }

  function saveDraft() {
    const draft = {};
    FIELD_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) draft[id] = el.value;
    });
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch (_) {}
  }

  function restoreDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw);
      FIELD_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && typeof draft[id] === "string") {
          el.value = draft[id];
        }
      });
    } catch (_) {}
  }

  async function copyTemplate() {
    const box = document.getElementById("templateBox");
    if (!box) return;
    const text = box.textContent || "";

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("Clipboard fallback");
      }
    } catch (_) {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }

    if (typeof window.showToast === "function") {
      window.showToast("Đã copy Mẫu Hồ Sơ {{user}} — Dán vào khung chat để bắt đầu Turn 1!");
    }
  }

  function initProfileBuilder() {
    restoreDraft();
    updateTemplatePreview();

    FIELD_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => {
        updateTemplatePreview();
        saveDraft();
      });
    });

    const btnCopy = document.getElementById("btnCopy");
    if (btnCopy) {
      btnCopy.addEventListener("click", copyTemplate);
    }

    const btnReset = document.getElementById("btnResetForm");
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        FIELD_IDS.forEach((id) => {
          const el = document.getElementById(id);
          if (!el) return;
          if (el.tagName === "SELECT") {
            el.selectedIndex = 0;
          } else {
            el.value = "";
          }
        });
        try {
          localStorage.removeItem(DRAFT_STORAGE_KEY);
        } catch (_) {}
        updateTemplatePreview();
        if (typeof window.showToast === "function") {
          window.showToast("Đã đặt lại mẫu hồ sơ trống");
        }
      });
    }
  }

  /* ========================================================================
     CHẾ ĐỘ CHỤP ẢNH / KHUNG HÌNH ĐIỆN ẢNH (CAPTURE MODE)
     ======================================================================== */
  function initCaptureMode() {
    const btnEnter = document.getElementById("btnCaptureMode");
    const btnExit = document.getElementById("btnExitCapture");

    const toggleCapture = (enable) => {
      document.body.classList.toggle("capture-mode", enable);
      if (window.LucBoard && typeof window.LucBoard.draw === "function") {
        setTimeout(() => window.LucBoard.draw(), 80);
      }
    };

    if (btnEnter) {
      btnEnter.addEventListener("click", () => {
        toggleCapture(true);
        if (typeof window.showToast === "function") {
          window.showToast("Đã bật Khung hình Điện ảnh — Nhấn Esc hoặc nút góc phải để thoát");
        }
      });
    }

    if (btnExit) {
      btnExit.addEventListener("click", () => toggleCapture(false));
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("capture-mode")) {
        toggleCapture(false);
      }
    });
  }

  window.LucProfileBuilder = {
    init() {
      initProfileBuilder();
      initCaptureMode();
    }
  };
})();