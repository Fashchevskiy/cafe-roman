// Головна: кавова лоза, що "виростає" між фото під час гортання.
(() => {
  const gallery = document.getElementById("gallery");
  if (!gallery) return;
  const svg = document.getElementById("vine");
  const frames = [...gallery.querySelectorAll(".frame")];
  const NS = "http://www.w3.org/2000/svg";
  let strands = [], leaves = [], deepest = 0;

  function make(tag, attrs, parent = svg) {
    const node = document.createElementNS(NS, tag);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    parent.append(node);
    return node;
  }

  // Малюємо лозу за реальним розташуванням рамок
  function build() {
    svg.replaceChildren();
    strands = [];
    leaves = [];
    svg.setAttribute("viewBox", `0 0 ${gallery.clientWidth} ${gallery.clientHeight}`);

    for (let i = 0; i < frames.length - 1; i++) {
      const a = frames[i], b = frames[i + 1];
      // лоза виходить збоку рамки, огинає вільне місце і чіпляється за наступну
      const wide = a.offsetWidth < gallery.clientWidth * .75;   // чи є місце збоку
      const right = i % 2 === 0;                                // з якого боку вільно
      const x1 = wide ? a.offsetLeft + (right ? a.offsetWidth - 20 : 20) : a.offsetLeft + a.offsetWidth * (right ? .7 : .3);
      const y1 = a.offsetTop + a.offsetHeight * (wide ? .4 : 1) - (wide ? 0 : 22);
      const x2 = b.offsetLeft + b.offsetWidth * (wide ? (right ? .6 : .4) : (right ? .3 : .7));
      const y2 = b.offsetTop + 22;
      const bend = x2 + (right ? 130 : -130);
      const curve = wide ? `C${bend} ${y1} ${bend} ${y2 - 190} ${x2} ${y2}`
                         : `C${x1} ${(y1 + y2) / 2 + 50} ${x2} ${(y1 + y2) / 2 - 50} ${x2} ${y2}`;
      const guide = make("path", { d: `M${x1} ${y1} ${curve}`, fill: "none" });
      const length = guide.getTotalLength();

      // два стебла переплітаються між собою
      [[1, "#8c6a3f", 5], [-1, "#c9995f", 3]].forEach(([side, color, width]) => {
        let d = "";
        for (let s = 0; s <= length; s += 6) {
          const p = guide.getPointAtLength(s), q = guide.getPointAtLength(s + 1);
          const angle = Math.atan2(q.y - p.y, q.x - p.x) + Math.PI / 2;
          const off = Math.sin(s / 22) * 9 * side;
          d += (d ? "L" : "M") + (p.x + Math.cos(angle) * off).toFixed(1) + " " + (p.y + Math.sin(angle) * off).toFixed(1);
        }
        const path = make("path", { d, fill: "none", stroke: color, "stroke-width": width, "stroke-linecap": "round" });
        const total = path.getTotalLength();
        path.style.strokeDasharray = total;
        strands.push({ path, total, from: y1, to: y2 });
      });

      // листя та кавові зерна
      for (let s = 34, n = 0; s < length - 20; s += 46, n++) {
        const p = guide.getPointAtLength(s);
        const spot = make("g", { transform: `translate(${p.x} ${p.y}) rotate(${n % 2 ? 25 : 155})` });
        const leaf = make("g", { class: "leaf" }, spot);
        if (n % 3 === 2) {
          [[18, -6], [30, 5]].forEach(([x, y]) => {
            make("ellipse", { cx: x, cy: y, rx: 8, ry: 11, fill: "#6b3b1e", stroke: "#e8933c", "stroke-width": 1.5 }, leaf);
            make("path", { d: `M${x} ${y - 9} q-6 9 0 18`, fill: "none", stroke: "#2a170b", "stroke-width": 2 }, leaf);
          });
        } else {
          make("path", { d: "M6 0 Q24 -22 50 -2 Q26 18 6 0 Z", fill: n % 2 ? "#6f7a3e" : "#87904a" }, leaf);
          make("path", { d: "M6 0 Q26 -3 46 -2", fill: "none", stroke: "#c9c98a", "stroke-width": 1.2 }, leaf);
        }
        leaves.push({ node: leaf, y: p.y });
      }
    }
    grow();
  }

  // Лоза росте до лінії трохи нижче середини екрана
  function grow() {
    // вже вирощене не зникає, коли гортаєш назад
    deepest = Math.max(deepest, innerHeight * .85 - gallery.getBoundingClientRect().top);
    const line = deepest;
    strands.forEach(({ path, total, from, to }) => {
      const part = Math.min(1, Math.max(0, (line - from) / (to - from)));
      path.style.strokeDashoffset = total * (1 - part);
    });
    leaves.forEach(({ node, y }) => node.classList.toggle("grown", y < line));
  }

  // рамки плавно з'являються
  const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("seen");
  }), { threshold: .15 });
  frames.forEach(frame => watcher.observe(frame));

  addEventListener("scroll", grow, { passive: true });
  new ResizeObserver(build).observe(gallery);
})();
