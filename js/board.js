/* ==========================================================================
   FILE 11/13 (FIX LAPTOP · ANDROID · IOS): js/board.js
   Sơ Đồ Quan Hệ SVG Pinboard: ResizeObserver, Chống Cắt Nhãn Mép & Touch Mobile
   ========================================================================== */

(function () {
  let focusedNodeId = null;
  let resizeTimer = null;

  function clearFocus() {
    focusedNodeId = null;
    document.querySelectorAll(".board-node").forEach((node) => {
      node.classList.remove("is-focused", "is-dimmed");
    });
    document.querySelectorAll(".wire-path").forEach((path) => {
      path.classList.remove("highlighted", "dimmed");
    });
    document.querySelectorAll(".wire-label").forEach((lbl) => {
      lbl.classList.remove("highlighted", "dimmed");
    });
  }

  function applyFocus(nodeId) {
    const edges = window.BOARD_EDGES || [];
    if (focusedNodeId === nodeId) {
      clearFocus();
      return;
    }

    focusedNodeId = nodeId;
    const connectedIds = new Set([nodeId]);
    const connectedEdgeIndices = new Set();

    edges.forEach((edge, idx) => {
      if (edge.from === nodeId || edge.to === nodeId) {
        connectedIds.add(edge.from);
        connectedIds.add(edge.to);
        connectedEdgeIndices.add(idx);
      }
    });

    document.querySelectorAll(".board-node").forEach((node) => {
      const id = node.id;
      node.classList.toggle("is-focused", id === nodeId);
      node.classList.toggle("is-dimmed", !connectedIds.has(id));
    });

    document.querySelectorAll(".wire-path").forEach((path) => {
      const idx = Number(path.getAttribute("data-edge-idx"));
      const hit = connectedEdgeIndices.has(idx);
      path.classList.toggle("highlighted", hit);
      path.classList.toggle("dimmed", !hit);
    });

    document.querySelectorAll(".wire-label").forEach((lbl) => {
      const idx = Number(lbl.getAttribute("data-edge-idx"));
      const hit = connectedEdgeIndices.has(idx);
      lbl.classList.toggle("highlighted", hit);
      lbl.classList.toggle("dimmed", !hit);
    });

    // Trên màn hình nhỏ (dây SVG ẩn), hiển thị tóm tắt liên kết gọn qua Toast
    if (window.innerWidth <= 900 && typeof window.showToast === "function") {
      const relatedLabels = [];
      edges.forEach((edge) => {
        if (edge.from === nodeId || edge.to === nodeId) {
          relatedLabels.push(edge.label);
        }
      });
      if (relatedLabels.length > 0) {
        const nodeNameEl = document.querySelector(`#${nodeId} .node-text strong`);
        const nodeName = nodeNameEl ? nodeNameEl.textContent : "Thẻ";
        const msg =
          relatedLabels.length <= 2
            ? `${nodeName}: ${relatedLabels.join(" · ")}`
            : `Đang lọc ${relatedLabels.length} dây nối của ${nodeName}`;
        window.showToast(msg);
      }
    }
  }

  function drawBoardWires() {
    const canvas = document.getElementById("boardCanvas");
    const svg = document.getElementById("wiresSvg");
    const labelsLayer = document.getElementById("wireLabels");
    const edges = window.BOARD_EDGES || [];

    if (!canvas || !svg || !labelsLayer) return;

    const canvasRect = canvas.getBoundingClientRect();
    if (canvasRect.width === 0 || canvasRect.height === 0) return;

    svg.setAttribute("viewBox", `0 0 ${canvasRect.width} ${canvasRect.height}`);
    svg.innerHTML = "";
    labelsLayer.innerHTML = "";

    // Trên màn hình nhỏ (<= 900px) chuyển sang lưới card nên ẩn dây SVG
    if (window.innerWidth <= 900) return;

    edges.forEach((edge, idx) => {
      const fromEl = document.getElementById(edge.from);
      const toEl = document.getElementById(edge.to);
      if (!fromEl || !toEl) return;

      const r1 = fromEl.getBoundingClientRect();
      const r2 = toEl.getBoundingClientRect();

      const x1 = r1.left - canvasRect.left + r1.width / 2;
      const y1 = r1.top - canvasRect.top + r1.height / 2;
      const x2 = r2.left - canvasRect.left + r2.width / 2;
      const y2 = r2.top - canvasRect.top + r2.height / 2;

      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const bend = Number(edge.bend || 24);

      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const qx = mx + (-dy / len) * bend;
      const qy = my + (dx / len) * bend;

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute(
        "d",
        `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
      );
      path.setAttribute("class", `wire-path type-${edge.type || "private"}`);
      path.setAttribute("data-edge-idx", String(idx));
      svg.appendChild(path);

      // Tọa độ điểm giữa thực trên đường cong Bézier bậc 2 (t = 0.5)
      const rawLx = 0.25 * x1 + 0.5 * qx + 0.25 * x2;
      const rawLy = 0.25 * y1 + 0.5 * qy + 0.25 * y2;

      // Kẹp tọa độ nhãn trong vùng an toàn để không bị mép bảng cắt chữ
      const padX = Math.min(84, canvasRect.width * 0.12);
      const lx = Math.max(padX, Math.min(canvasRect.width - padX, rawLx));
      const ly = Math.max(18, Math.min(canvasRect.height - 18, rawLy));

      const labelEl = document.createElement("div");
      labelEl.className = "wire-label";
      labelEl.setAttribute("data-edge-idx", String(idx));
      labelEl.style.left = `${lx.toFixed(1)}px`;
      labelEl.style.top = `${ly.toFixed(1)}px`;
      labelEl.textContent = edge.label;
      labelsLayer.appendChild(labelEl);
    });

    // Giữ trạng thái focus nếu đang bật
    if (focusedNodeId) {
      const current = focusedNodeId;
      focusedNodeId = null;
      applyFocus(current);
    }
  }

  function scheduleDraw() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawBoardWires, 90);
  }

  function bindBoardEvents() {
    document.querySelectorAll(".board-node").forEach((node) => {
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        applyFocus(node.id);
      });
    });

    const btnReset = document.getElementById("btnResetBoard");
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        clearFocus();
        if (typeof window.showToast === "function") {
          window.showToast("Đã khôi phục toàn bộ dây nối quan hệ");
        }
      });
    }

    const canvas = document.getElementById("boardCanvas");
    if (canvas) {
      canvas.addEventListener("click", (e) => {
        if (e.target === canvas || e.target.id === "wiresSvg" || e.target.id === "wireLabels") {
          clearFocus();
        }
      });

      if ("ResizeObserver" in window) {
        const ro = new ResizeObserver(() => scheduleDraw());
        ro.observe(canvas);
      }
    }

    window.addEventListener("resize", scheduleDraw);
    window.addEventListener("orientationchange", () => {
      setTimeout(drawBoardWires, 180);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        drawBoardWires();
      });
    }
  }

  window.LucBoard = {
    init() {
      bindBoardEvents();
      drawBoardWires();
    },
    draw: drawBoardWires,
    reset: clearFocus
  };
})();