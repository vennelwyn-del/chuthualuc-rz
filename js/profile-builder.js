/* ==========================================================================
   FILE 12/13 (FIX LAPTOP · ANDROID · IOS): js/profile-builder.js
   Mẫu Hồ Sơ BL Chuẩn Hệ Thống + Fix Copy Clipboard & WebView trên iOS/Android
   ========================================================================== */

(function () {
  const RAW_TEMPLATE_TEXT = `      ‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙
║ 𐙚 HỒ SƠ ĐỊNH DANH CÁ NHÂN — THƯỢNG HẢI HOA LỆ (BL) 𐙚 ║
      ˚────୨ৎ────ִֶָ

,˚˙✧˖° I. THÔNG TIN ĐỊNH DANH & GIA THẾ CỦA {{USER}} 𓂃 ࣪ ִֶָ🪽་༘࿐

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Họ và tên: [Nhập họ tên nhân vật của bạn]
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tuổi: [Nhập tuổi]
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Giới tính & Vị trí cố định: Nam | Mặc định TOP (Công)
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Thân phận, Gốc gác Gia thế & Mối quan hệ khởi điểm với Chu Thừa Lục:
   [Ghi rõ thân phận + Gốc gác gia thế của bạn (Bình thường / Giới giải trí / Hay Gia thế quyền lực to hơn cả Chu gia khiến Lục phải nhượng bộ vài phần?):
   ▸ Gợi ý 1: Tình nhân / Bạn tình của Lục tại Khách sạn Bvlgari
   ▸ Gợi ý 2: Nghệ sĩ / Nhạc công / Đạo diễn / Thực tập sinh tại Vance Global APAC
   ▸ Gợi ý 3: Thái tử gia / Tài phiệt / Đối tác thương trường có gốc gác ngang hoặc to hơn Lục
   ▸ Gợi ý 4: Thân phận tự chọn khác...]

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Ngoại hình, Hình thể & Mùi hương đặc trưng:
   • Chiều cao & Vóc dáng: [VD: 1m88 cao lớn săn chắc, ngón tay thon dài đeo nhẫn bạc & đồng hồ vàng...]
   • Đường nét gương mặt & Khí chất: [VD: Tóc đen nhánh vuốt ngược rủ vài lọn tóc lơi, sống mũi cao thẳng, đôi mắt sâu sắc lạnh, da trắng lạnh quý tộc...]
   • Mùi hương cơ thể: [VD: Hương rượu Champagne lạnh, gỗ trầm, bạc hà...]

˚────୨ৎ────ִֶָ

,｡‎ꫂ᭪݁｡ II. TÍNH CÁCH, GIÁ TRỊ LỢI ÍCH & BỐI CẢNH MỞ MÀN ,,🪽་༘

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tính cách & Khẩu vị tương tác với Lục:
   [VD: Bề ngoài lịch thiệp quý tộc nhưng miệng tiện sắc sảo / Biết làm nũng ngọt ngào kết hợp máu S thích cưỡng ép giả vờ có kỹ thuật trên giường / Ương bướng ngầm...]
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tài năng / Giá trị lợi ích đem lại cho Lục:
   [Thứ khiến kẻ thực dụng và cực đoan nghệ thuật như Lục chịu để mắt hoặc hợp tác với bạn]
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Bí mật cá nhân (Sương mù thông tin — Lục chưa biết lúc khởi đầu):
   [Điều bạn đang giấu kín]
⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Bối cảnh Mở màn (Không cố định — Tùy chỉnh 100% theo ý bạn):
   [Nhập thời gian, địa điểm và tình huống mở màn bạn muốn (VD: Tại buổi dạ tiệc Champagne thượng lưu / Tại phòng đàn Piano tầng 72 Vance Global / Tại phòng Suite khách sạn Bvlgari...) — Hoặc ghi "Tự động khớp theo hồ sơ"]

      ‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙`;

  function renderReadableSheet() {
    const view = document.getElementById("formReadableView");
    const rawBox = document.getElementById("templateBox");
    if (rawBox) rawBox.textContent = RAW_TEMPLATE_TEXT;
    if (!view) return;

    view.innerHTML = `
      <div class="form-guide-card">
        <div class="form-guide-title">💡 HƯỚNG DẪN &amp; LƯU Ý CỐT LÕI TRƯỚC KHI ĐIỀN (BL 18+)</div>
        <ul class="form-guide-list">
          <li>• Chỉ cần điền vào phần trong ngoặc vuông <code>[...]</code> hoặc ghi <code>[Tự động]</code>.</li>
          <li>• <strong>Mặc định cố định (BL 18+):</strong> Chu Thừa Lục (<code>{{char}}</code>) là <strong>Nam | Mặc định BOT (Thụ)</strong> · Bạn (<code>{{user}}</code>) là <strong>Nam | Mặc định TOP (Công)</strong>.</li>
          <li>• <strong>Gu thẩm mỹ &amp; Khẩu vị:</strong> Hợp kiểu tinh anh sắc sảo (tóc đen vuốt ngược lơi, mắt sâu, ngón tay dài); thích kiểu khéo léo biết làm nũng như Bạch Tuần; vẫn dung túng nếu hơi ương bướng, miệng tiện biết điểm dừng hoặc có máu S tình thú kết hợp dỗ dành.</li>
          <li>• <strong>Vùng cấm kỵ (trừ khi gia thế bạn to hơn Chu gia):</strong> Quá cục súc thô lỗ, làm tình thô bạo thật sự gây đau đớn, quấy phá nơi làm việc, đòi hỏi liên tục hoặc khóc lóc nhiều.</li>
        </ul>
      </div>

      <div class="form-sec-group">
        <div class="form-sec-title">I. THÔNG TIN ĐỊNH DANH &amp; GIA THẾ CỦA {{USER}}</div>

        <div class="form-row-card">
          <div class="form-row-label"><span class="deco-glyph">⊹ ˚˚</span> Họ và tên:</div>
          <div class="form-row-hint">[Nhập họ tên nhân vật của bạn]</div>
        </div>

        <div class="form-row-card">
          <div class="form-row-label"><span class="deco-glyph">⊹ ˚˚</span> Tuổi:</div>
          <div class="form-row-hint">[Nhập tuổi]</div>
        </div>

        <div class="form-row-card">
          <div class="form-row-label"><span class="deco-glyph">⊹ ˚˚</span> Giới tính &amp; Vị trí cố định:</div>
          <div class="form-row-hint">Nam | Mặc định TOP (Công)</div>
        </div>

        <div class="form-row-card">
          <div class="form-row-label"><span class="deco-glyph">⊹ ˚˚</span> Thân phận, Gốc gác Gia thế &amp; Mối quan hệ khởi điểm với Chu Thừa Lục:</div>
          <div class="form-row-sublist">
            <div class="form-sub-item"><span>[Ghi rõ thân phận + Gốc gác gia thế (Bình thường / Giới giải trí / Hay Gia thế quyền lực to hơn cả Chu gia khiến Lục phải nhượng bộ vài phần?)]</span></div>
            <div class="form-sub-item"><strong>▸ Gợi ý 1:</strong> Tình nhân / Bạn tình của Lục tại Khách sạn Bvlgari</div>
            <div class="form-sub-item"><strong>▸ Gợi ý 2:</strong> Nghệ sĩ / Nhạc công / Đạo diễn / Thực tập sinh tại Vance Global APAC</div>
            <div class="form-sub-item"><strong>▸ Gợi ý 3:</strong> Thái tử gia / Tài phiệt / Đối tác thương trường có gốc gác ngang hoặc to hơn Lục</div>
            <div class="form-sub-item"><strong>▸ Gợi ý 4:</strong> Thân phận tự chọn khác...</div>
          </div>
        </div>

        <div class="form-row-card">
          <div class="form-row-label"><span class="deco-glyph">⊹ ˚˚</span> Ngoại hình, Hình thể &amp; Mùi hương đặc trưng:</div>
          <div class="form-row-sublist">
            <div class="form-sub-item"><strong>• Chiều cao &amp; Vóc dáng:</strong> <span>[VD: 1m88 cao lớn săn chắc, ngón tay thon dài đeo nhẫn bạc &amp; đồng hồ vàng...]</span></div>
            <div class="form-sub-item"><strong>• Đường nét gương mặt &amp; Khí chất:</strong> <span>[VD: Tóc đen nhánh vuốt ngược rủ vài lọn tóc lơi, sống mũi cao thẳng, đôi mắt sâu sắc lạnh, da trắng lạnh quý tộc...]</span></div>
            <div class="form-sub-item"><strong>• Mùi hương cơ thể:</strong> <span>[VD: Hương rượu Champagne lạnh, gỗ trầm, bạc hà...]</span></div>
          </div>
        </div>
      </div>

      <div class="form-sec-group">
        <div class="form-sec-title">II. TÍNH CÁCH, GIÁ TRỊ LỢI ÍCH &amp; BỐI CẢNH MỞ MÀN</div>

        <div class="form-row-card">
          <div class="form-row-label"><span class="deco-glyph">⊹ ˚˚</span> Tính cách &amp; Khẩu vị tương tác với Lục:</div>
          <div class="form-row-hint">[VD: Bề ngoài lịch thiệp quý tộc nhưng miệng tiện sắc sảo / Biết làm nũng ngọt ngào kết hợp máu S thích cưỡng ép giả vờ có kỹ thuật trên giường / Ương bướng ngầm...]</div>
        </div>

        <div class="form-row-card">
          <div class="form-row-label"><span class="deco-glyph">⊹ ˚˚</span> Tài năng / Giá trị lợi ích đem lại cho Lục:</div>
          <div class="form-row-hint">[Thứ khiến kẻ thực dụng và cực đoan nghệ thuật như Lục chịu để mắt hoặc hợp tác với bạn]</div>
        </div>

        <div class="form-row-card">
          <div class="form-row-label"><span class="deco-glyph">⊹ ˚˚</span> Bí mật cá nhân (Sương mù thông tin — Lục chưa biết lúc khởi đầu):</div>
          <div class="form-row-hint">[Điều bạn đang giấu kín]</div>
        </div>

        <div class="form-row-card">
          <div class="form-row-label"><span class="deco-glyph">⊹ ˚˚</span> Bối cảnh Mở màn (Không cố định — Tùy chỉnh 100% theo ý bạn):</div>
          <div class="form-row-hint">[Nhập thời gian, địa điểm và tình huống mở màn bạn muốn (VD: Tại buổi dạ tiệc Champagne thượng lưu / Tại phòng đàn Piano tầng 72 Vance Global / Tại phòng Suite khách sạn Bvlgari...) — Hoặc ghi "Tự động khớp theo hồ sơ"]</div>
        </div>
      </div>
    `;
  }

  async function copyTemplate() {
    let copied = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(RAW_TEMPLATE_TEXT);
        copied = true;
      }
    } catch (_) {
      copied = false;
    }

    if (!copied) {
      const temp = document.createElement("textarea");
      temp.value = RAW_TEMPLATE_TEXT;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.top = "0";
      temp.style.left = "0";
      temp.style.width = "2em";
      temp.style.height = "2em";
      temp.style.padding = "0";
      temp.style.border = "none";
      temp.style.outline = "none";
      temp.style.background = "transparent";
      temp.style.opacity = "0";
      temp.style.fontSize = "16px"; // Chống iOS tự phóng to khi focus
      document.body.appendChild(temp);

      try {
        temp.focus({ preventScroll: true });
      } catch (_) {
        temp.focus();
      }
      temp.select();
      try {
        temp.setSelectionRange(0, temp.value.length);
        copied = document.execCommand("copy");
      } catch (_) {
        copied = false;
      }
      document.body.removeChild(temp);
    }

    if (typeof window.showToast === "function") {
      window.showToast(
        copied
          ? "Đã copy Mẫu Hồ Sơ BL {{user}} — Dán vào khung chat để điền!"
          : "Hãy bấm 'Xem dạng văn bản thô' để bôi đen copy thủ công nhé!"
      );
    }
  }

  function initProfileBuilder() {
    renderReadableSheet();

    const btnCopy = document.getElementById("btnCopy");
    const btnCopyBottom = document.getElementById("btnCopyBottom");
    const btnToggleRaw = document.getElementById("btnToggleRaw");
    const readableView = document.getElementById("formReadableView");
    const rawBox = document.getElementById("templateBox");

    if (btnCopy) btnCopy.addEventListener("click", copyTemplate);
    if (btnCopyBottom) btnCopyBottom.addEventListener("click", copyTemplate);

    if (btnToggleRaw && readableView && rawBox) {
      let showingRaw = false;
      btnToggleRaw.addEventListener("click", () => {
        showingRaw = !showingRaw;
        readableView.style.display = showingRaw ? "none" : "flex";
        rawBox.style.display = showingRaw ? "block" : "none";
        btnToggleRaw.textContent = showingRaw
          ? "✦ Xem dạng thẻ dễ đọc"
          : "👁 Xem dạng văn bản thô";
      });
    }
  }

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