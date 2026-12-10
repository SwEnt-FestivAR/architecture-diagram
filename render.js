// Renders window.DIAGRAM into the #diagram SVG with a hand-written font and clean rounded boxes.
(function () {
  const D = window.DIAGRAM;
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.getElementById("diagram");
  const root = document.createElementNS(NS, "g");
  svg.appendChild(root);

  // Theme styles live inside the SVG so the PNG export carries them too.
  // CSS rules override the light-mode presentation attributes set below.
  const themeStyle = document.createElementNS(NS, "style");
  themeStyle.textContent = `
    svg.dark .edge, svg.dark .arrow { stroke: #c9cdd1; }
    svg.dark .sep { stroke: #34393c; }
    svg.dark .grp { stroke: #4a5054; }
    svg.dark .box { stroke: #dcf35b; fill: #121414; stroke-width: 1.1; }
    svg.dark .dbox { stroke: #dcf35b; stroke-opacity: 0.6; }
    svg.dark .sub { stroke: #dcf35b; stroke-opacity: 0.45; }
    svg.dark .t-box, svg.dark .t-sub { fill: #dcf35b; }
    svg.dark .t-sub { fill-opacity: 0.8; }
    svg.dark .t-layer, svg.dark .t-plain { fill: #f1f1f1; }
    svg.dark .t-group { fill: #9aa0a6; }
  `;
  svg.insertBefore(themeStyle, root);

  const INK = "#1e1e1e";
  const FONT = "Excalifont, Virgil, 'Comic Sans MS', cursive";

  // Deterministic seed per element so the sketch looks the same on every load.
  function seed(str) {
    let h = 2166136261;
    for (const c of String(str)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return (h >>> 0) % 2147483647 || 1;
  }
  const base = { stroke: INK, roughness: 0.9, bowing: 0.8, strokeWidth: 0.8 };

  function text(str, x, y, size, opts = {}) {
    const lines = String(str).split("\n");
    const lh = size * 1.2;
    const t = document.createElementNS(NS, "text");
    t.setAttribute("x", x);
    t.setAttribute("font-family", FONT);
    t.setAttribute("font-size", size);
    t.setAttribute("fill", INK);
    t.setAttribute("text-anchor", opts.anchor || "middle");
    if (opts.cls) t.setAttribute("class", opts.cls);
    const y0 = opts.top ? y : y - ((lines.length - 1) * lh) / 2;
    t.setAttribute("y", y0);
    t.setAttribute("dominant-baseline", opts.top ? "hanging" : "central");
    lines.forEach((l, i) => {
      const s = document.createElementNS(NS, "tspan");
      s.setAttribute("x", x);
      if (i > 0) s.setAttribute("dy", lh);
      s.textContent = l;
      t.appendChild(s);
    });
    root.appendChild(t);
  }

  // Clean (non-sketchy) shapes: plain SVG with rounded corners.
  function style(el, opts, fill) {
    el.setAttribute("fill", fill || "none");
    el.setAttribute("stroke", opts.stroke || INK);
    el.setAttribute("stroke-width", opts.strokeWidth || 1);
    el.setAttribute("stroke-linejoin", "round");
    el.setAttribute("stroke-linecap", "round");
    if (opts.strokeLineDash) el.setAttribute("stroke-dasharray", opts.strokeLineDash.join(" "));
    if (opts.cls) el.setAttribute("class", opts.cls);
    root.appendChild(el);
  }

  function roundRect(x, y, w, h, r, opts, fill) {
    const el = document.createElementNS(NS, "rect");
    Object.entries({ x, y, width: w, height: h, rx: Math.min(r, w / 2, h / 2) }).forEach(([k, v]) => el.setAttribute(k, v));
    style(el, opts, fill);
  }

  function line(points, opts) {
    const el = document.createElementNS(NS, "polyline");
    el.setAttribute("points", points.map((p) => p.join(",")).join(" "));
    style(el, opts);
  }

  function arrowHead(tip, from, opts) {
    const a = Math.atan2(tip[1] - from[1], tip[0] - from[0]);
    const len = 5, spread = 0.45;
    const p1 = [tip[0] - len * Math.cos(a - spread), tip[1] - len * Math.sin(a - spread)];
    const p2 = [tip[0] - len * Math.cos(a + spread), tip[1] - len * Math.sin(a + spread)];
    line([p1, tip, p2], { ...opts, strokeLineDash: null, cls: "arrow" });
  }

  // ---- layers ----
  D.separators.forEach((y, i) =>
    line([[10, y], [D.width, y]], { ...base, seed: seed("sep" + i), strokeWidth: 0.5, stroke: "#9a9a9a", strokeLineDash: [3, 3], cls: "sep" })
  );
  D.layers.forEach((l) => text(l.label, l.x, l.y, 20, { anchor: "start", cls: "t-layer" }));

  // ---- groups ----
  D.groups.forEach((g, i) => {
    const s = seed("group" + i + g.label);
    roundRect(g.x1, g.y1, g.x2 - g.x1, g.y2 - g.y1, 6, { ...base, seed: s, strokeWidth: 0.5, stroke: "#7a7a7a", strokeLineDash: [3, 3], cls: "grp" });
    if (g.label) text(g.label, g.x1 + 2, g.y1 - 9, 7, { anchor: "start", cls: "t-group" });
  });

  // ---- nodes ----
  const byId = {};
  D.nodes.forEach((n) => {
    byId[n.id] = n;
    const kind = n.kind || "box";
    const s = seed(n.id);
    if (kind === "plain") {
      const ls = n.label.split("\n");
      n.w = n.w || Math.max(...ls.map((l) => l.length)) * (n.size || 10) * 0.55;
      n.h = n.h || ls.length * (n.size || 10) * 1.2 + 2;
      text(n.label, n.x, n.y, n.size || 10, { cls: "t-plain" });
      return;
    }
    const x = n.x - n.w / 2, y = n.y - n.h / 2;
    const opts = { ...base, seed: s, cls: "box" };
    if (kind === "dashed") Object.assign(opts, { strokeLineDash: [3, 3], stroke: "#7a7a7a", strokeWidth: 0.6, cls: "dbox" });
    roundRect(x, y, n.w, n.h, 4, opts, kind === "dashed" ? "none" : "#fff");

    if (n.sub) {
      const subSize = n.subSize || 4;
      const subLines = n.sub.split("\n").length;
      const sh = subLines * subSize * 1.2 + 4;
      const sy = y + n.h - sh - 3;
      roundRect(x + 3, sy, n.w - 6, sh, 2, { ...base, seed: s + 1, strokeWidth: 0.4, stroke: "#8a8a8a", strokeLineDash: [2, 2], cls: "sub" });
      text(n.sub, n.x, sy + sh / 2, subSize, { cls: "t-sub" });
      const size = n.size || (n.h > 40 ? 9 : 6);
      text(n.label, n.x, y + (sy - y) / 2 + 1, size, { cls: "t-box" });
    } else {
      const size = n.size || (n.w > 45 ? 5 : 5.2);
      text(n.label, n.x, n.y + (n.labelDy || 0), size, { cls: "t-box" });
    }
  });

  // ---- edges ----
  function rect(n) {
    return { x1: n.x - n.w / 2, y1: n.y - n.h / 2, x2: n.x + n.w / 2, y2: n.y + n.h / 2 };
  }

  // Resolve an endpoint. `toward` is the next point on the path, used for
  // alignment with a fixed side or for border intersection when no side is given.
  function resolve(ref, toward) {
    if (Array.isArray(ref)) return ref;
    const [id, side] = ref.split("@");
    const n = byId[id];
    if (!n) throw new Error("Unknown node: " + id);
    const r = rect(n);
    const clampX = (x) => (x > r.x1 + 3 && x < r.x2 - 3 ? x : n.x);
    const clampY = (y) => (y > r.y1 + 3 && y < r.y2 - 3 ? y : n.y);
    const t = toward || [n.x, n.y];
    if (side === "top") return [clampX(t[0]), r.y1];
    if (side === "bottom") return [clampX(t[0]), r.y2];
    if (side === "left") return [r.x1, clampY(t[1])];
    if (side === "right") return [r.x2, clampY(t[1])];
    // auto: intersect centre->toward with the rectangle border
    const dx = t[0] - n.x, dy = t[1] - n.y;
    if (!dx && !dy) return [n.x, n.y];
    const sx = dx ? n.w / 2 / Math.abs(dx) : Infinity;
    const sy = dy ? n.h / 2 / Math.abs(dy) : Infinity;
    const k = Math.min(sx, sy);
    return [n.x + dx * k, n.y + dy * k];
  }

  function centerOf(ref) {
    if (Array.isArray(ref)) return ref;
    const n = byId[ref.split("@")[0]];
    return [n.x, n.y];
  }

  D.edges.forEach((e, i) => {
    const via = e.via || [];
    // For side anchors, align with the other end when it is a single straight segment.
    let fromToward = via[0] || centerOf(e.to);
    let toToward = via[via.length - 1] || centerOf(e.from);
    let a = resolve(e.from, fromToward);
    let b = resolve(e.to, via.length ? toToward : a);
    if (!via.length && !Array.isArray(e.from) && !e.from.includes("@")) a = resolve(e.from, b);
    // Straight edge between two "@side" anchors: keep it vertical/horizontal when possible.
    if (!via.length && typeof e.from === "string" && e.from.includes("@") && typeof e.to === "string" && e.to.includes("@")) {
      b = resolve(e.to, a);
    }
    // Leave a small gap so arrowheads don't overlap borders.
    const pts = [a, ...via, b];
    const opts = { ...base, seed: seed("edge" + i), strokeWidth: 0.6, cls: "edge" };
    if (e.dashed) opts.strokeLineDash = [3, 3];
    line(pts, opts);
    const arrow = e.arrow || "end";
    if (arrow === "end" || arrow === "both") arrowHead(pts[pts.length - 1], pts[pts.length - 2], opts);
    if (arrow === "start" || arrow === "both") arrowHead(pts[0], pts[1], opts);
  });

  // ---- legend ----
  if (D.legend) {
    const L = D.legend, rowH = 22, pad = 10;
    const h = pad * 2 + 14 + L.items.length * rowH;
    roundRect(L.x, L.y, L.w, h, 6, { ...base, strokeWidth: 0.6, cls: "box" }, "#fff");
    text("Legend", L.x + pad, L.y + pad + 4, 9, { anchor: "start", cls: "t-box" });
    L.items.forEach((it, i) => {
      const y = L.y + pad + 24 + i * rowH;
      const a = [L.x + pad, y], b = [L.x + pad + 44, y];
      const opts = { ...base, strokeWidth: 0.8, cls: "edge" };
      if (it.dashed) opts.strokeLineDash = [3, 3];
      line([a, b], opts);
      if (it.arrow === "end" || it.arrow === "both") arrowHead(b, a, opts);
      if (it.arrow === "both") arrowHead(a, b, opts);
      text(it.label, L.x + pad + 54, y, 6.5, { anchor: "start", cls: "t-plain" });
    });
  }

  // ---- pan & zoom ----
  let vb = { x: 0, y: -20, w: D.width + 40, h: D.height + 40 };
  function apply() { svg.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`); }
  function fit() {
    const r = svg.getBoundingClientRect();
    const w = D.width + 40, h = D.height + 40;
    const scale = Math.min(r.width / w, r.height / h);
    vb = { w: r.width / scale, h: r.height / scale };
    vb.x = (w - vb.w) / 2;
    vb.y = -20 + (h - vb.h) / 2;
    apply();
  }
  fit();
  window.addEventListener("resize", fit);

  function toDiagram(cx, cy) {
    const r = svg.getBoundingClientRect();
    return [vb.x + ((cx - r.left) / r.width) * vb.w, vb.y + ((cy - r.top) / r.height) * vb.h];
  }
  const MIN_W = 40, MAX_W = 8000; // zoom limits, in diagram units visible across the screen
  const clampW = (w) => Math.min(Math.max(w, MIN_W), MAX_W);

  // Zoom by factor k (>1 = zoom out) keeping the diagram point under (clientX, clientY) fixed.
  function zoomAt(clientX, clientY, k) {
    const [px, py] = toDiagram(clientX, clientY);
    const nw = clampW(vb.w * k);
    const f = nw / vb.w;
    vb = { x: px - (px - vb.x) * f, y: py - (py - vb.y) * f, w: nw, h: vb.h * f };
    apply();
  }

  svg.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    zoomAt(ev.clientX, ev.clientY, Math.exp(ev.deltaY * 0.0015));
  }, { passive: false });

  // Pointer handling: one pointer pans, two pointers (touch) pinch-zoom and pan together.
  const pointers = new Map();
  let gesture = null;

  function startGesture() {
    const pts = [...pointers.values()];
    const r = svg.getBoundingClientRect();
    if (pts.length === 1) {
      gesture = { type: "pan", x: pts[0].x, y: pts[0].y, vb: { ...vb } };
    } else if (pts.length >= 2) {
      const [a, b] = pts;
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      gesture = {
        type: "pinch",
        dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        vb: { ...vb },
        anchor: toDiagram(mid.x, mid.y), // diagram point that stays under the fingers
        rect: r,
      };
    } else {
      gesture = null;
    }
    svg.classList.toggle("dragging", !!gesture);
  }

  svg.addEventListener("pointerdown", (ev) => {
    pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    startGesture();
    try { svg.setPointerCapture(ev.pointerId); } catch (_) { /* capture is optional */ }
  });

  svg.addEventListener("pointermove", (ev) => {
    if (!pointers.has(ev.pointerId)) return;
    pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (!gesture) return;
    const r = svg.getBoundingClientRect();
    if (gesture.type === "pan") {
      const p = pointers.get(ev.pointerId);
      vb.x = gesture.vb.x - ((p.x - gesture.x) / r.width) * vb.w;
      vb.y = gesture.vb.y - ((p.y - gesture.y) / r.height) * vb.h;
    } else {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const nw = clampW((gesture.vb.w * gesture.dist) / dist);
      const nh = (gesture.vb.h * nw) / gesture.vb.w;
      vb = {
        w: nw,
        h: nh,
        x: gesture.anchor[0] - ((mid.x - r.left) / r.width) * nw,
        y: gesture.anchor[1] - ((mid.y - r.top) / r.height) * nh,
      };
    }
    apply();
  });

  const end = (ev) => {
    pointers.delete(ev.pointerId);
    startGesture(); // continue panning with the remaining finger, if any
  };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  document.getElementById("fit").addEventListener("click", fit);

  // +/- buttons zoom around the centre of the screen.
  const centre = () => { const r = svg.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  document.getElementById("zoom-in").addEventListener("click", () => zoomAt(...centre(), 1 / 1.6));
  document.getElementById("zoom-out").addEventListener("click", () => zoomAt(...centre(), 1.6));

  // ---- theme toggle ----
  const themeBtn = document.getElementById("theme");
  function setTheme(dark) {
    document.body.classList.toggle("dark", dark);
    svg.classList.toggle("dark", dark);
    themeBtn.textContent = dark ? "Light mode" : "Dark mode";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }
  setTheme(localStorage.getItem("theme") === "dark");
  themeBtn.addEventListener("click", () => setTheme(!svg.classList.contains("dark")));
})();

// ---- PNG / SVG export ----
(function () {
  const D = window.DIAGRAM;
  const NS = "http://www.w3.org/2000/svg";
  const FONT_URL = "https://cdn.jsdelivr.net/npm/@excalidraw/excalidraw@0.18.0/dist/prod/fonts/Excalifont/Excalifont-Regular-a88b72a24fb54c9f94e3b5fdaa7481c9.woff2";
  // PNG widths tried in order: 29K (just under Chrome's ~268M-pixel canvas limit),
  // then 24K, 16K and 8K for browsers with smaller limits (e.g. Safari on iPhone).
  const PNG_WIDTHS = [29696, 24576, 15360, 7680];

  async function fontDataUrl() {
    const blob = await (await fetch(FONT_URL)).blob();
    return new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });
  }

  // Standalone copy of the whole diagram: full canvas, theme background, embedded font.
  async function buildSvg(pixelWidth) {
    const vb = { x: 0, y: 0, w: D.width, h: D.height };
    const clone = document.getElementById("diagram").cloneNode(true);
    clone.setAttribute("xmlns", NS);
    clone.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    clone.setAttribute("width", pixelWidth);
    clone.setAttribute("height", Math.round((vb.h * pixelWidth) / vb.w));
    clone.removeAttribute("style");
    clone.classList.remove("dragging");

    const bg = document.createElementNS(NS, "rect");
    Object.entries({ x: vb.x, y: vb.y, width: vb.w, height: vb.h, fill: clone.classList.contains("dark") ? "#0b0c0c" : "#fff" })
      .forEach(([k, v]) => bg.setAttribute(k, v));
    clone.insertBefore(bg, clone.firstChild);

    // Embed the font so text keeps the hand-written look anywhere the file is opened.
    const style = document.createElementNS(NS, "style");
    style.textContent = `@font-face { font-family: "Excalifont"; src: url(${await fontDataUrl()}) format("woff2"); }`;
    clone.insertBefore(style, clone.firstChild);
    return { svg: new XMLSerializer().serializeToString(clone), vb };
  }

  function save(blob, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function onClick(id, kind, run) {
    const btn = document.getElementById(id);
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      const label = btn.textContent;
      btn.textContent = "Exporting…";
      try {
        await run();
      } catch (err) {
        console.error(err);
        alert(kind + " export failed: " + err.message);
      } finally {
        btn.disabled = false;
        btn.textContent = label;
      }
    });
  }

  onClick("download-svg", "SVG", async () => {
    const { svg } = await buildSvg(D.width);
    save(new Blob([svg], { type: "image/svg+xml" }), "festivar-architecture.svg");
  });

  onClick("download", "PNG", async () => {
    const { svg, vb } = await buildSvg(PNG_WIDTHS[0]);
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
    // Give the embedded font a moment to apply before rasterising.
    await new Promise((r) => setTimeout(r, 100));

    // Largest first; step down if the browser can't allocate a canvas that big.
    let blob = null;
    for (const width of PNG_WIDTHS) {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = Math.round((vb.h * width) / vb.w);
      const ctx = canvas.getContext("2d");
      if (!ctx) continue;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
      if (blob) break;
    }
    if (!blob) throw new Error("the browser could not create the image");
    save(blob, "festivar-architecture.png");
  });
})();
