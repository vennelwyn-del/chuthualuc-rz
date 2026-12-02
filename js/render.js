/* ==========================================================================
   FILE 10/13 (CẬP NHẬT PROMPT 02/12): js/render.js
   Render động: Hero, Voices, Slowburn, Canon, NPC, !wechat (Góc nhìn {{user}}) & !weibo
   ========================================================================== */

(function () {
  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ========================================================================
     1. ẢNH CHÍNH HERO, NỀN & CÁC LINK ĐIỀU HƯỚNG
     ======================================================================== */
  function initHeroMediaAndLinks() {
    const cfg = window.CHAR_CONFIG || {};
    const media = cfg.media || {};
    const links = cfg.links || {};

    const charImg = document.getElementById("charImg");
    const fallback = document.getElementById("portraitFallback");
    if (charImg && media.portrait) {
      charImg.onload = () => {
        charImg.classList.add("visible");
        if (fallback) fallback.classList.add("hidden");
      };
      charImg.onerror = () => {
        charImg.classList.remove("visible");
        if (fallback) fallback.classList.remove("hidden");
      };
      charImg.src = media.portrait;
    }

    const pageBgImg = document.getElementById("pageBgImg");
    if (pageBgImg && media.pageBg) {
      pageBgImg.onload = () => pageBgImg.classList.add("loaded");
      pageBgImg.onerror = () => pageBgImg.classList.remove("loaded");
      pageBgImg.src = media.pageBg;
    }

    const mainSiteTop = document.getElementById("mainSiteTop");
    const mainSiteBottom = document.getElementById("mainSiteBottom");
    [mainSiteTop, mainSiteBottom].forEach((el) => {
      if (!el) return;
      if (links.mainSiteUrl) {
        el.href = links.mainSiteUrl;
      } else {
        el.href = "#";
        el.removeAttribute("target");
        el.addEventListener("click", (e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (typeof window.showToast === "function") {
            window.showToast("Bạn có thể gắn link Website chính tại file js/config.js");
          }
        });
      }
    });

    const sourceLink = document.getElementById("sourceLink");
    if (sourceLink && links.portraitSourceUrl) {
      sourceLink.href = links.portraitSourceUrl;
      sourceLink.style.display = "inline-flex";
    }

    const playLink = document.getElementById("playLink");
    if (playLink && links.chatBotUrl) {
      playLink.href = links.chatBotUrl;
      playLink.style.display = "inline-flex";
    }
  }

  /* ========================================================================
     2. VOICE SAMPLES
     ======================================================================== */
  function renderVoices() {
    const grid = document.getElementById("voiceGrid");
    const voices = (window.CHAR_CONFIG && window.CHAR_CONFIG.voices) || [];
    if (!grid) return;

    if (!Array.isArray(voices) || voices.length === 0) {
      grid.innerHTML = `<p style="color:var(--text-muted);text-align:center;">Chưa có dữ liệu Voice trong config.js.</p>`;
      return;
    }

    grid.innerHTML = voices
      .map(
        (v) => `
      <article class="voice-card frosted-card" data-voice-id="${escHtml(v.id)}">
        <div class="voice-head">
          <h3 class="voice-title">𝜗ৎ ${escHtml(v.title)}</h3>
          <span class="voice-tag">${escHtml(v.tag)}</span>
        </div>
        <p class="voice-quote">${escHtml(v.quote)}</p>
        <div class="voice-meta">
          <button type="button" class="voice-play-btn" data-voice-btn="${escHtml(v.id)}">
            ▶ Nghe thoại
          </button>
          <div style="display:flex;align-items:center;gap:0.55rem;">
            <span class="voice-bars" aria-hidden="true">
              <i class="voice-bar"></i><i class="voice-bar"></i>
              <i class="voice-bar"></i><i class="voice-bar"></i>
            </span>
            <small style="color:var(--text-muted);">${escHtml(v.duration)}</small>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll("[data-voice-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-voice-btn");
        const found = voices.find((item) => item.id === id);
        if (found && window.LucThemeAudio) {
          window.LucThemeAudio.playVoiceSample(found);
        }
      });
    });
  }

  /* ========================================================================
     3. SLOWBURN STAGES & MA TRẬN GU THẨM MỸ
     ======================================================================== */
  function renderSlowburnAndTaste() {
    const stagesContainer = document.getElementById("slowburnStages");
    const tasteContainer = document.getElementById("tasteVsDealbreakers");
    const cfg = window.CHAR_CONFIG || {};

    if (stagesContainer && Array.isArray(cfg.slowburnStages)) {
      stagesContainer.innerHTML = cfg.slowburnStages
        .map(
          (st, idx) => `
        <div class="stage-item ${idx === 0 ? "active" : ""}" data-stage="${idx}">
          <div class="stage-header">
            <span class="stage-badge">${escHtml(st.stage)}</span>
            <span class="stage-turns">${escHtml(st.turns)}</span>
          </div>
          <div class="stage-title">${escHtml(st.title)}</div>
          <p class="stage-body">${escHtml(st.desc)}</p>
        </div>
      `
        )
        .join("");

      stagesContainer.querySelectorAll(".stage-item").forEach((el) => {
        el.addEventListener("click", () => {
          stagesContainer.querySelectorAll(".stage-item").forEach((x) => x.classList.remove("active"));
          el.classList.add("active");
        });
      });
    }

    if (tasteContainer && cfg.tasteMatrix) {
      const tm = cfg.tasteMatrix;
      const aesthetic = Array.isArray(tm.aesthetic) ? tm.aesthetic : [];
      const tolerated = Array.isArray(tm.tolerated) ? tm.tolerated : [];
      const dealbreakers = Array.isArray(tm.dealbreakers) ? tm.dealbreakers : [];

      tasteContainer.innerHTML = `
        <div class="taste-group">
          <div class="taste-group-title">✦ Gu Ngoại Hình Nam Giới &amp; Tính Cách Chuẩn Của Lục</div>
          <div class="taste-list">
            ${aesthetic.map((t) => `<div class="taste-pill-item taste-yes">✓ ${escHtml(t)}</div>`).join("")}
          </div>
        </div>

        <div class="taste-group">
          <div class="taste-group-title">✦ Những Điểm Lục Chịu Dung Túng (Tình Thú)</div>
          <div class="taste-list">
            ${tolerated.map((t) => `<div class="taste-pill-item taste-tolerate">◈ ${escHtml(t)}</div>`).join("")}
          </div>
        </div>

        <div class="taste-group">
          <div class="taste-group-title">✦ Vùng Cấm Kỵ (Chạm Là Lạnh Mặt Đuổi Cổ)</div>
          <div class="taste-list">
            ${dealbreakers.map((t) => `<div class="taste-pill-item taste-no">✕ ${escHtml(t)}</div>`).join("")}
          </div>
        </div>

        <div class="taste-exception">♛ ${escHtml(tm.exception || "")}</div>
      `;
    }
  }

  /* ========================================================================
     4. BIÊN NIÊN SỬ 4 SỰ KIỆN CANON & 3 ĐỊA ĐIỂM
     ======================================================================== */
  function renderCanonAndLocations() {
    const canonGrid = document.getElementById("canonGrid");
    const locGrid = document.getElementById("locationsGrid");
    const cfg = window.CHAR_CONFIG || {};

    if (canonGrid && Array.isArray(cfg.canonEvents)) {
      canonGrid.innerHTML = cfg.canonEvents
        .map(
          (ev) => `
        <article class="canon-card frosted-card">
          <span class="canon-date">𐙚 ${escHtml(ev.date)}</span>
          <h3 class="canon-title">${escHtml(ev.title)}</h3>
          <p class="canon-summary">${escHtml(ev.summary)}</p>
          <p class="canon-quote">${escHtml(ev.quote)}</p>
        </article>
      `
        )
        .join("");
    }

    if (locGrid && Array.isArray(cfg.locations)) {
      locGrid.innerHTML = cfg.locations
        .map(
          (loc) => `
        <article class="location-card frosted-card">
          <span class="location-tag">${escHtml(loc.tag)}</span>
          <h3 class="location-title">${escHtml(loc.title)}</h3>
          <p class="location-desc">${escHtml(loc.desc)}</p>
          <div class="location-rule">⌖ ${escHtml(loc.rule)}</div>
        </article>
      `
        )
        .join("");
    }
  }

  /* ========================================================================
     5. DANH SÁCH NPC & ĐỒNG BỘ ẢNH THUMB TRÊN PINBOARD
     ======================================================================== */
  function renderNpcs(filter = "all") {
    const grid = document.getElementById("npcGrid");
    const npcs = Array.isArray(window.NPCS_DATA) ? window.NPCS_DATA : [];
    if (!grid) return;

    const filtered =
      filter === "all" ? npcs : npcs.filter((item) => item.category === filter);

    grid.innerHTML = filtered
      .map(
        (npc) => `
      <article class="npc-card frosted-card">
        <div class="npc-top">
          <div class="npc-avatar">
            <img src="${escHtml(npc.avatar)}" alt="${escHtml(npc.name)}"
                 onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';" />
            <div class="npc-fallback" style="display:none;">${escHtml(npc.fallback)}</div>
          </div>
          <div class="npc-identity">
            <h3 class="npc-name">${escHtml(npc.name)}</h3>
            <div class="npc-hanzi">${escHtml(npc.hanzi)} · ${escHtml(npc.age)}</div>
            <div class="npc-role">${escHtml(npc.role)}</div>
          </div>
        </div>
        <span class="npc-badge">𐙚 ${escHtml(npc.categoryLabel)}</span>
        <p class="npc-desc">${escHtml(npc.desc)}</p>
        <div class="npc-detail-row">${escHtml(npc.detail)}</div>
      </article>
    `
      )
      .join("");
  }

  function initNpcFilters() {
    document.querySelectorAll(".npc-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".npc-filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderNpcs(btn.getAttribute("data-filter") || "all");
      });
    });
  }

  function syncBoardThumbnails() {
    const cfg = window.CHAR_CONFIG || {};
    const npcs = Array.isArray(window.NPCS_DATA) ? window.NPCS_DATA : [];
    const map = {
      luc: cfg.media && cfg.media.portrait
    };
    npcs.forEach((n) => {
      map[n.id] = n.avatar;
    });

    document.querySelectorAll(".node-thumb[data-thumb]").forEach((box) => {
      const key = box.getAttribute("data-thumb");
      const src = map[key];
      if (!src) return;
      const img = document.createElement("img");
      img.alt = key;
      img.onload = () => {
        const span = box.querySelector("span");
        if (span) span.style.display = "none";
        box.appendChild(img);
      };
      img.onerror = () => img.remove();
      img.src = src;
    });
  }

  /* ========================================================================
     6. MÔ PHỎNG LỆNH !WECHAT (MÁY {{USER}}), !WEIBO (HOT SEARCH + FEED) & !TOMTAT
     ======================================================================== */
  let activeWcThreadId = "nghiemhuc";
  let activeWcTab = "chat"; // "chat" | "moments"

  function renderSimulator(mode) {
    const vp = document.getElementById("simViewport");
    const cfg = window.CHAR_CONFIG || {};
    if (!vp) return;

    /* ----------------------------------------------------------------------
       CHẾ ĐỘ 1: !WEIBO (HOT SEARCH + NEWSFEED + DIỄN ĐÀN GIỚI)
       ---------------------------------------------------------------------- */
    if (mode === "weibo") {
      const wb = cfg.weiboData;
      if (!wb) {
        vp.innerHTML = `<p style="color:var(--text-muted);">Chưa có dữ liệu Weibo trong config.js.</p>`;
        return;
      }

      const hotList = Array.isArray(wb.hotSearch) ? wb.hotSearch : [];
      const feedList = Array.isArray(wb.newsfeed) ? wb.newsfeed : [];
      const forumList = Array.isArray(wb.forumThreads) ? wb.forumThreads : [];

      vp.innerHTML = `
        <div class="wb-shell">
          <div class="wb-top-layout">
            <!-- BẢNG HOT SEARCH WEIBO -->
            <div class="wb-hot-card">
              <div class="wb-section-head">
                <span class="wb-title-badge">🔥 BẢNG HOT SEARCH WEIBO · THƯỢNG HẢI</span>
                <small style="color:var(--text-muted);">Cập nhật theo dòng thời gian thực</small>
              </div>
              <div class="wb-hot-list">
                ${hotList
                  .map(
                    (h) => `
                  <div class="wb-hot-row">
                    <span class="wb-rank ${h.rank <= 3 ? "is-top3" : ""}">${h.rank}</span>
                    <div class="wb-hot-main">
                      <div class="wb-hot-topic">${escHtml(h.topic)}</div>
                      <small class="wb-hot-cat">${escHtml(h.category)} · Độ nóng ${escHtml(h.heat)}</small>
                    </div>
                    <span class="wb-hot-badge badge-${escHtml(h.badgeType)}">${escHtml(h.badge)}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            <!-- NEWSFEED WEIBO -->
            <div class="wb-feed-col">
              <div class="wb-section-head">
                <span class="wb-title-badge">✦ NEWSFEED WEIBO &amp; TRẠNG THÁI @666_999</span>
                <small style="color:var(--text-muted);">Công khai trên máy {{user}}</small>
              </div>
              <div class="wb-feed-list">
                ${feedList
                  .map(
                    (p) => `
                  <article class="wb-feed-card">
                    <div class="wb-feed-head">
                      <div>
                        <strong class="wb-author">${escHtml(p.author)}</strong>
                        <span class="wb-verified">${escHtml(p.verified)}</span>
                      </div>
                      <small class="wb-time">${escHtml(p.time)}</small>
                    </div>
                    <p class="wb-feed-content">${escHtml(p.content)}</p>
                    <div class="wb-feed-stats">${escHtml(p.stats)}</div>
                  </article>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <!-- DIỄN ĐÀN GIỚI ẨN DANH -->
          <div class="wb-forum-section">
            <div class="wb-section-head">
              <span class="wb-title-badge">💬 DIỄN ĐÀN GIỚI GIẢI TRÍ &amp; THƯỢNG LƯU (ẨN DANH)</span>
              <small style="color:var(--text-muted);">Chủ đề bàn tán hậu trường C-biz</small>
            </div>
            <div class="wb-forum-grid">
              ${forumList
                .map(
                  (f) => `
                <article class="wb-forum-card">
                  <span class="wb-forum-tag">${escHtml(f.tag)}</span>
                  <h4 class="wb-forum-title">${escHtml(f.title)}</h4>
                  <div class="wb-forum-replies">
                    ${(f.replies || []).map((r) => `<div class="wb-reply-item">${escHtml(r)}</div>`).join("")}
                  </div>
                </article>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
      return;
    }

    /* ----------------------------------------------------------------------
       CHẾ ĐỘ 2: !WECHAT (ĐỘC QUYỀN TRÊN ĐIỆN THOẠI {{USER}} + MOMENTS)
       ---------------------------------------------------------------------- */
    if (mode === "wechat") {
      const wc = cfg.wechatData;
      if (!wc) {
        vp.innerHTML = `<p style="color:var(--text-muted);">Chưa có dữ liệu WeChat trong config.js.</p>`;
        return;
      }

      const threads = Array.isArray(wc.threads) ? wc.threads : [];
      const moments = Array.isArray(wc.moments) ? wc.moments : [];
      const current = threads.find((t) => t.id === activeWcThreadId) || threads[0];
      const msgs = (current && Array.isArray(current.messages)) ? current.messages : [];

      vp.innerHTML = `
        <div class="wc-wrap">
          <div class="wc-privacy-banner">
            🔒 ${escHtml(wc.privacyNote)}
          </div>

          <div class="wc-mode-bar">
            <button type="button" class="mini-pill-btn ${activeWcTab === "chat" ? "active" : ""}" data-wc-mode="chat">
              💬 Tin nhắn của {{user}}
            </button>
            <button type="button" class="mini-pill-btn ${activeWcTab === "moments" ? "active" : ""}" data-wc-mode="moments">
              ⭕ Khoảnh khắc (Moments / 朋友圈)
            </button>
          </div>

          ${
            activeWcTab === "moments"
              ? `
            <div class="wc-moments-list">
              ${moments
                .map(
                  (m) => `
                <article class="wc-moment-card">
                  <div class="wc-moment-head">
                    <strong>${escHtml(m.author)}</strong>
                    <span class="wc-moment-badge">${escHtml(m.privacyBadge)}</span>
                  </div>
                  <p class="wc-moment-caption">${escHtml(m.caption)}</p>
                  <div class="wc-moment-photo">${escHtml(m.photoLabel)}</div>
                  <small class="wc-time">${escHtml(m.time)}</small>
                </article>
              `
                )
                .join("")}
            </div>
          `
              : `
            <div class="wc-shell">
              <div class="wc-sidebar">
                ${threads
                  .map(
                    (t) => `
                  <button type="button" class="wc-chat-item ${current && t.id === current.id ? "active" : ""}" data-wc-id="${escHtml(t.id)}">
                    <strong>${escHtml(t.name)}</strong>
                    <small>${escHtml(t.subtitle)}</small>
                  </button>
                `
                  )
                  .join("")}
              </div>
              <div class="wc-main">
                <div class="wc-topbar">💬 ${escHtml(current ? current.name : "")}</div>
                <div class="wc-messages">
                  ${msgs
                    .map(
                      (m) => `
                    <div class="wc-msg wc-msg-${escHtml(m.from)}">
                      ${
                        m.transfer
                          ? `<div class="wc-transfer-card"><strong>✦ Đính kèm:</strong> ${escHtml(m.transfer)}</div>`
                          : ""
                      }
                      <div class="wc-bubble">${escHtml(m.text)}</div>
                      <span class="wc-time">${escHtml(m.time)}</span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>
          `
          }
        </div>
      `;

      vp.querySelectorAll("[data-wc-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeWcTab = btn.getAttribute("data-wc-mode") || "chat";
          renderSimulator("wechat");
        });
      });

      vp.querySelectorAll("[data-wc-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeWcThreadId = btn.getAttribute("data-wc-id");
          renderSimulator("wechat");
        });
      });
      return;
    }

    /* ----------------------------------------------------------------------
       CHẾ ĐỘ 3: !TOMTAT (MINH HỌA HỆ THỐNG HUD 1-OR-2 BLOCK)
       ---------------------------------------------------------------------- */
    vp.innerHTML = `
      <div class="hud-sim-shell">
        <p style="font-size:0.94rem;color:var(--text-secondary);">
          Hệ thống HUD tự động tách <strong>1 Block</strong> ở các lượt thường và <strong>2 Block</strong> mỗi mốc 10 Turn (hoặc khi bạn gõ <code>!tomtat</code>). Nhấn vào thanh bên dưới để xem cấu trúc:
        </p>

        <details class="hud-details-mock" open>
          <summary>⋆. 𐙚 ̊ [BLOCK 1 — HỒ SƠ LƯU TRỮ ĐỊNH KỲ (MỐC TURN 10 / !tomtat)] 𓂃 ࣪ ִֶָ🪽་༘࿐</summary>
          <div class="hud-mock-body">
            <div class="hud-mock-section">
              <strong>,˚˙✧˖° PHÂN KHU 1:</strong> Cột mốc tích lũy &amp; Giá trị thực dụng/thẩm mỹ mà Chu Thừa Lục ghi nhận ở {{user}}.
            </div>
            <div class="hud-mock-section">
              <strong>,｡‎ꫂ᭪݁｡ PHÂN KHU 2:</strong> Diễn biến chi tiết 10 Turn gần nhất.
            </div>
            <div class="hud-mock-section">
              <strong>˶‎ꫂ᭪݁˶ ⋆｡ PHÂN KHU 3 &amp; 4:</strong> Thông tin thật đã mở khóa trên bề mặt &amp; Lịch trình Vance Global / Bvlgari sắp tới.
            </div>
          </div>
        </details>

        <details class="hud-details-mock">
          <summary>⋆. 𐙚 ̊ [BLOCK 2 — QUAN SÁT THỰC TẠI CUỐI TURN (LUÔN HIỆN Ở MỌI LƯỢT)] 𓂃 ࣪ ִֶָ🪽་༘࿐</summary>
          <div class="hud-mock-body">
            <div class="hud-mock-section">
              <strong>BLOCK I:</strong> Lượt Turn | Thời gian &amp; Thời tiết Thượng Hải | Danh bạ Điện thoại của {{user}} &amp; Trạng thái @666_999.
            </div>
            <div class="hud-mock-section">
              <strong>BLOCK II (100% Camera POV):</strong> Trang phục, cử chỉ, giọng nói bề mặt của Chu Thừa Lục (không lộ suy nghĩ nội tâm hay chỉ số ẩn).
            </div>
            <div class="hud-mock-section">
              <strong>BLOCK III:</strong> Động thái Nghiêm Húc, Mama Trần, Bạch Tuần hoặc NOVA trong tầm mắt {{user}}.
            </div>
          </div>
        </details>
      </div>
    `;
  }

  function initSimulatorTabs() {
    const activeBtn = document.querySelector(".sim-tab-btn.active");
    const initialMode = activeBtn ? activeBtn.getAttribute("data-sim") : "weibo";
    renderSimulator(initialMode || "weibo");

    document.querySelectorAll(".sim-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".sim-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderSimulator(btn.getAttribute("data-sim") || "weibo");
      });
    });
  }

  window.LucRender = {
    init() {
      initHeroMediaAndLinks();
      renderVoices();
      renderSlowburnAndTaste();
      renderCanonAndLocations();
      renderNpcs("all");
      initNpcFilters();
      syncBoardThumbnails();
      initSimulatorTabs();
    }
  };
})();