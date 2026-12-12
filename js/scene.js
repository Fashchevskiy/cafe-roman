// Жива сцена кафе "Роман" на головній сторінці.
// Уся картинка малюється кодом (SVG), фото не потрібні.
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.getElementById("scene");
  if (!svg) return;

  // ---------- допоміжні функції ----------
  function make(tag, attrs = {}, parent = svg) {
    const node = document.createElementNS(NS, tag);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    parent.appendChild(node);
    return node;
  }
  const rect = (p, x, y, w, h, fill, rx = 0) => make("rect", { x, y, width: w, height: h, fill, rx }, p);
  const circle = (p, cx, cy, r, fill) => make("circle", { cx, cy, r, fill }, p);
  const ellipse = (p, cx, cy, rx, ry, fill) => make("ellipse", { cx, cy, rx, ry, fill }, p);
  const path = (p, d, fill, extra = {}) => make("path", { d, fill, ...extra }, p);
  const line = (p, d, color, width) => path(p, d, "none", {
    stroke: color, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const text = (p, x, y, value, size, fill, script) => {
    const t = make("text", { x, y, fill, "font-size": size, "text-anchor": "middle",
      style: "font-family:var(" + (script ? "--script" : "--text") + ")" }, p);
    t.textContent = value;
    return t;
  };
  const layer = () => make("g");

  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
  const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const wait = ms => tween(ms, () => {});
  function tween(ms, step) {
    return new Promise(done => {
      let start;
      requestAnimationFrame(function frame(now) {
        start ??= now;
        const t = Math.min((now - start) / ms, 1);
        step(ease(t), t);
        t < 1 ? requestAnimationFrame(frame) : done();
      });
    });
  }

  // Пара над гарячою кавою
  function steam(parent, x, y) {
    const g = make("g", { transform: `translate(${x} ${y})` }, parent);
    [-9, 0, 9].forEach((dx, i) => {
      const p = line(g, `M${dx} 0 c-9 -10 9 -16 0 -28 s8 -16 0 -24`, "#fff", 3);
      p.setAttribute("class", "steam");
      p.style.animationDelay = i * .6 + "s";
    });
    return g;
  }

  // Чашка (центр дна в точці 0,0)
  function coffeeCup(parent) {
    const g = make("g", {}, parent);
    line(g, "M11 -20 q14 2 0 14", "#fff8ee", 4);
    path(g, "M-13 -26 H13 L10 -4 Q9 0 4 0 H-4 Q-9 0 -10 -4 Z", "#fff8ee");
    ellipse(g, 0, -26, 13, 3, "#5a371f");
    rect(g, -11, -18, 22, 7, "#b8956a");
    const s = steam(g, 0, -32);
    s.setAttribute("transform", "translate(0 -32) scale(.7)");
    const api = {
      g, steam: s,
      move(x, y, scale = 1) { g.setAttribute("transform", `translate(${x} ${y}) scale(${scale})`); },
      show(on) { g.style.display = on ? "" : "none"; }
    };
    return api;
  }

  // ---------- фон ----------
  const back = layer();
  rect(back, 0, 0, 1600, 900, "#e3cfae");
  for (let x = 0; x < 1600; x += 80) rect(back, x, 0, 40, 660, "#dfc9a6");
  rect(back, 0, 560, 1600, 100, "#8c6642");
  for (let x = 20; x < 1600; x += 90) rect(back, x, 575, 60, 72, "#7d5938", 6);
  rect(back, 0, 660, 1600, 240, "#6b4a32");
  for (let y = 700; y < 900; y += 48) line(back, `M0 ${y} H1600`, "#5c3f2a", 3);
  for (let x = 0; x < 1600; x += 170) line(back, `M${x} 662 L${(x - 800) * 1.4 + 800} 900`, "#5c3f2a", 3);

  // Вікно зі снігом
  const clip = make("clipPath", { id: "win" }, back);
  rect(clip, 80, 230, 360, 270, "#000", 8);
  rect(back, 66, 216, 388, 298, "#3b2a1e", 14);
  const view = make("g", { "clip-path": "url(#win)" }, back);
  rect(view, 80, 230, 360, 270, "#27364f");
  [[80, 390, 90], [180, 350, 70], [260, 410, 100], [370, 370, 80]].forEach(([x, y, w]) => {
    rect(view, x, y, w, 160, "#18213a");
    for (let i = x + 12; i < x + w - 10; i += 24)
      for (let j = y + 14; j < 490; j += 30) rect(view, i, j, 10, 14, (i + j) % 3 ? "#f4c96b" : "#2e3a58");
  });
  for (let i = 0; i < 45; i++) {
    const flake = circle(view, 85 + Math.random() * 350, 220, 1.5 + Math.random() * 2.5, "#fff");
    flake.setAttribute("class", "snow");
    flake.style.animationDuration = 4 + Math.random() * 6 + "s";
    flake.style.animationDelay = -Math.random() * 10 + "s";
  }
  line(back, "M260 230 V500 M80 350 H440", "#3b2a1e", 9);
  rect(back, 60, 500, 400, 18, "#3b2a1e", 6);

  // Котик на підвіконні
  const cat = make("g", {}, back);
  const tail = line(cat, "M395 492 q35 2 30 40", "#2b211c", 11);
  tail.setAttribute("class", "tail");
  ellipse(cat, 372, 484, 34, 18, "#2b211c");
  circle(cat, 340, 478, 17, "#2b211c");
  path(cat, "M326 470 l2 -18 12 12 Z M343 463 l12 -12 2 19 Z", "#2b211c");
  line(cat, "M330 478 q4 3 8 0 M344 478 q4 3 8 0", "#e8dcc8", 2);

  // Годинник
  circle(back, 525, 290, 42, "#3b2a1e");
  circle(back, 525, 290, 35, "#fff8ee");
  const hourHand = line(back, "M525 290 V270", "#3b2a1e", 5);
  const minHand = line(back, "M525 290 V262", "#8c6642", 3);
  (function clock() {
    const d = new Date();
    hourHand.setAttribute("transform", `rotate(${(d.getHours() % 12) * 30 + d.getMinutes() / 2} 525 290)`);
    minHand.setAttribute("transform", `rotate(${d.getMinutes() * 6} 525 290)`);
    setTimeout(clock, 10000);
  })();

  // Дошка з меню
  rect(back, 590, 215, 210, 150, "#8c6642", 8);
  rect(back, 600, 225, 190, 130, "#221c19", 4);
  text(back, 695, 260, "Сьогодні", 34, "#fff", true);
  ["Лате ........ 85 ₴", "Капучино ... 75 ₴", "Круасан ..... 65 ₴"]
    .forEach((s, i) => text(back, 695, 292 + i * 24, s, 16, "#e8dcc8"));

  // Вітрина з солодощами
  rect(back, 930, 205, 400, 350, "#3b2a1e", 16);
  rect(back, 945, 220, 370, 320, "#f6e7c9", 8);
  text(back, 1130, 248, "Солодке", 30, "#3b2a1e", true);
  const sweets = {
    cake(x, y) {
      path(back, `M${x - 26} ${y} v-30 h52 v30 Z`, "#f3b6b0");
      rect(back, x - 26, y - 18, 52, 6, "#fff8ee");
      path(back, `M${x - 26} ${y - 30} q6 12 13 0 q6 12 13 0 q6 12 13 0 q6 12 13 0 v-6 h-52 Z`, "#7a3f2a");
      circle(back, x, y - 42, 7, "#c8323c");
    },
    cupcake(x, y) {
      path(back, `M${x - 17} ${y - 20} h34 l-6 20 h-22 Z`, "#8c6642");
      path(back, `M${x - 21} ${y - 19} q0 -16 13 -16 q8 -18 18 0 q13 0 11 16 Z`, "#f6d0dc");
      circle(back, x, y - 40, 5, "#c8323c");
    },
    donut(x, y) {
      circle(back, x, y - 21, 21, "#c98d4e");
      circle(back, x, y - 23, 18, "#e8809a");
      circle(back, x, y - 22, 6, "#f6e7c9");
      line(back, `M${x - 12} ${y - 29} l4 3 M${x + 8} ${y - 34} l2 5 M${x + 11} ${y - 16} l5 -2 M${x - 9} ${y - 11} l5 2`, "#fff", 3);
    },
    croissant(x, y) {
      path(back, `M${x - 30} ${y - 4} q6 -34 30 -32 q26 -2 30 32 q-14 -14 -30 -12 q-18 -2 -30 12 Z`, "#d99a45");
      line(back, `M${x - 9} ${y - 33} l-4 16 M${x + 9} ${y - 33} l4 16`, "#a86c28", 3);
    }
  };
  [["cake", "cupcake", "cake", "cupcake", "cake"],
   ["donut", "donut", "croissant", "donut", "croissant"],
   ["cupcake", "croissant", "cake", "donut", "cupcake"]].forEach((row, r) => {
    const y = 322 + r * 92;
    rect(back, 945, y, 370, 9, "#8c6642");
    row.forEach((kind, i) => sweets[kind](987 + i * 71, y));
  });
  path(back, "M960 225 L1040 225 L960 420 Z", "#fff", { opacity: .25 });

  // Двері
  rect(back, 1385, 245, 185, 420, "#3b2a1e", 8);
  rect(back, 1398, 258, 159, 407, "#27364f", 4);
  rect(back, 1410, 270, 135, 220, "#4a5d7d", 4);
  circle(back, 1418, 520, 8, "#b8956a");
  text(back, 1477, 315, "Відчинено", 30, "#fff", true);

  // Лампи
  [200, 520, 870, 1200, 1470].forEach((x, i) => {
    line(back, `M${x} 0 V150`, "#1a1412", 3);
    const glow = ellipse(back, x, 200, 80, 60, "#ffd98a");
    glow.setAttribute("class", "glow");
    glow.style.animationDelay = i * .5 + "s";
    path(back, `M${x - 40} 180 q4 -40 40 -40 q36 0 40 40 Z`, "#1a1412");
    circle(back, x, 182, 10, "#ffe9b0");
  });

  // Поличка з кавомашиною
  rect(back, 590, 525, 260, 40, "#4a3322", 4);
  rect(back, 645, 390, 130, 135, "#a8a29c", 14);
  rect(back, 655, 402, 110, 34, "#2b2421", 6);
  const lamp = circle(back, 672, 419, 6, "#6f6a66");
  circle(back, 705, 419, 8, "#e8dcc8");
  circle(back, 735, 419, 8, "#e8dcc8");
  rect(back, 665, 444, 90, 70, "#3a322e", 6);
  rect(back, 697, 444, 26, 16, "#c9c4bf", 3);
  rect(back, 675, 510, 70, 8, "#c9c4bf", 3);
  const stream = rect(back, 708, 460, 4, 0, "#5a371f", 2);

  // ---------- люди ----------
  // Рука з двома суглобами: знаходимо лікоть за положенням долоні
  function arm(upper, fore, shoulder, hand, color, skin) {
    const L = 50;
    const dx = hand[0] - shoulder[0], dy = hand[1] - shoulder[1];
    const d = Math.min(Math.hypot(dx, dy), L * 2 - .1) || 1;
    const a = Math.atan2(dy, dx) + Math.acos(d / (L * 2));
    const elbow = [shoulder[0] + Math.cos(a) * L, shoulder[1] + Math.sin(a) * L];
    const end = [shoulder[0] + dx / Math.hypot(dx, dy) * d, shoulder[1] + dy / Math.hypot(dx, dy) * d];
    upper.setAttribute("d", `M${shoulder} L${elbow} L${end}`);
    upper.setAttribute("stroke", color);
    fore.setAttribute("cx", end[0]);
    fore.setAttribute("cy", end[1]);
    fore.setAttribute("fill", skin);
  }

  function person(parent, look) {
    const g = make("g", {}, parent);
    const flip = make("g", {}, g);
    const { skin, hair, top, legs, style } = look;
    const farArm = line(flip, "", top, 17), farHand = circle(flip, 0, 0, 9, skin);
    const farLeg = line(flip, "", legs, 22), farShoe = ellipse(flip, 0, 0, 17, 9, "#1d1512");
    const nearLeg = line(flip, "", legs, 22), nearShoe = ellipse(flip, 0, 0, 17, 9, "#1d1512");
    const body = make("g", {}, flip);

    if (style === "long") path(body, "M-36 -268 q2 -44 36 -40 q38 0 36 46 l4 70 q-36 16 -78 0 Z", hair);
    path(body, "M-30 -130 L-27 -208 Q-24 -230 0 -230 Q26 -230 29 -208 L32 -130 Z", top);
    if (look.skirt) path(body, "M-30 -140 H30 L44 -88 H-40 Z", legs);
    if (look.apron) {
      path(body, "M-18 -195 H26 L32 -100 H-24 Z", "#1d1512");
      line(body, "M-18 -195 L-8 -228 M24 -195 L14 -228", "#1d1512", 4);
    }
    rect(body, -8, -240, 17, 18, skin);
    circle(body, 2, -262, 30, skin);
    ellipse(body, -10, -258, 6, 8, "#d99f7c");
    circle(body, 16, -266, 3.5, "#2b1d14");
    line(body, "M15 -249 q6 5 12 0", "#8a3f35", 3);
    circle(body, 11, -254, 5, "#e8948a").setAttribute("opacity", .5);

    const cap = "M-30 -258 Q-38 -300 2 -298 Q36 -298 33 -270 Q10 -270 -6 -282 Q-10 -262 -20 -250 Z";
    if (style !== "bald") path(body, cap, hair);
    else path(body, "M-28 -262 q-8 22 8 26 l6 -16 Z", hair);
    if (style === "bun") circle(body, -26, -294, 16, hair);
    if (style === "pony") path(body, "M-24 -286 q-34 6 -26 56 q18 -14 24 -38 Z", hair);
    if (look.hat) {
      path(body, "M-30 -280 q4 -34 34 -32 q28 0 30 32 Z", look.hat);
      rect(body, -34, -283, 72, 9, look.hat, 4);
    }
    if (look.glasses) {
      circle(body, 17, -265, 9, "none").setAttribute("stroke", "#2b1d14");
      line(body, "M8 -266 L-10 -262", "#2b1d14", 2);
    }
    if (look.beard) path(body, "M-4 -250 q18 6 36 -6 q0 36 -20 34 q-16 -4 -16 -28 Z", hair);

    const cane = look.cane ? line(flip, "", "#5a3a22", 7) : null;
    const nearArm = line(flip, "", top, 17), nearHand = circle(flip, 0, 0, 9, skin);

    const p = {
      x: 0, y: 0, dir: 1, size: 1.12, sit: 0, phase: 0, walking: false,
      hand: null, farTarget: null, cup: null, g,
      // перерахунок пози
      draw() {
        const s = this.sit, hipY = -130 + 55 * s;
        const bob = this.walking ? -Math.abs(Math.sin(this.phase)) * 5 : 0;
        const drop = 55 * s + bob;
        g.setAttribute("transform", `translate(${this.x} ${this.y}) scale(${this.size})`);
        flip.setAttribute("transform", `scale(${this.dir} 1)`);
        body.setAttribute("transform", `translate(0 ${drop})`);
        [[farLeg, farShoe, Math.PI, -10], [nearLeg, nearShoe, 0, 8]].forEach(([leg, shoe, shift, hx]) => {
          const a = this.walking ? Math.sin(this.phase + shift) * .45 : 0;
          const hip = [hx, hipY + bob];
          const stand = [hx + Math.sin(a) * 63, -130 + Math.cos(a) * 63];
          const bend = this.walking ? Math.max(0, Math.cos(this.phase + shift)) * .6 : 0;
          const standFoot = [stand[0] + Math.sin(a - bend) * 63, stand[1] + Math.cos(a - bend) * 63];
          const knee = mix(stand, [hx + 62, -73], s);
          const foot = mix(standFoot, [hx + 66, -8], s);
          leg.setAttribute("d", `M${hip} L${knee} L${foot}`);
          shoe.setAttribute("cx", foot[0] + 8);
          shoe.setAttribute("cy", foot[1] + 2);
        });
        const swing = this.walking ? Math.sin(this.phase) * 28 : 0;
        const shoulder = [0, -212 + drop];
        const near = this.hand || [10 - swing, -122 + drop];
        const far = this.farTarget || [-4 + swing, -122 + drop];
        arm(farArm, farHand, shoulder, far, top, skin);
        arm(nearArm, nearHand, shoulder, near, top, skin);
        if (cane) cane.setAttribute("d", `M${near} L${near[0] + 16} -2`);
        // чашка в руці
        if (this.cup) this.cup.move(this.x + near[0] * this.dir * this.size,
                                    this.y + (near[1] + 14) * this.size, this.size);
      },
      async walkTo(x) {
        const from = this.x, dist = Math.abs(x - from);
        if (!dist) return;
        this.dir = x > from ? 1 : -1;
        this.walking = true;
        const speed = look.old ? .14 : .22;   // пікселів за мілісекунду
        await tween(dist / speed, (_, t) => {
          this.x = lerp(from, x, t);
          this.phase = t * dist / 26;
          this.draw();
        });
        this.walking = false;
        this.draw();
      },
      // плавний рух долоні (координати відносно людини)
      async reach(to, ms = 600) {
        const from = this.hand || [10, -122 + 55 * this.sit];
        await tween(ms, t => { this.hand = mix(from, to, t); this.draw(); });
      },
      async pose(sit) {
        const from = this.sit;
        await tween(700, t => { this.sit = lerp(from, sit, t); this.draw(); });
      }
    };
    return p;
  }

  // Різні гості: заходять по черзі
  const guests = [
    { skin: "#f1c3a0", hair: "#3a2417", top: "#3f6b8a", legs: "#2e3440", style: "short", say: "Лате, будь ласка!" },
    { skin: "#f4ccab", hair: "#d7d2cc", top: "#7d5a6e", legs: "#4a3a48", style: "bun", skirt: true, glasses: true, old: true, say: "Мені капучино" },
    { skin: "#e8b08a", hair: "#a5471f", top: "#c4553d", legs: "#33364a", style: "long", skirt: true, say: "Раф, будь ласка" },
    { skin: "#e9b996", hair: "#e4e0da", top: "#5e6b4a", legs: "#4a4038", style: "bald", beard: true, glasses: true, cane: true, old: true, say: "Міцну, як завжди" },
    { skin: "#b97a52", hair: "#17110e", top: "#e0a33a", legs: "#3b4a63", style: "pony", say: "Какао!" },
    { skin: "#f0bd98", hair: "#6b4226", top: "#2f7d6d", legs: "#26262b", style: "short", hat: "#b23a48", say: "Американо з собою" }
  ];

  // ---------- бариста за стійкою ----------
  const staff = layer();
  const barista = person(staff, { skin: "#f1c3a0", hair: "#4a2a18", top: "#fff8ee", legs: "#2b2421", style: "bun", apron: true });
  Object.assign(barista, { x: 850, y: 752, size: 1.18, dir: -1 });
  barista.draw();
  // перерахунок координат сцени у координати людини
  const local = (p, x, y) => [(x - p.x) * p.dir / p.size, (y - p.y) / p.size];

  // ---------- стійка ----------
  const counter = layer();
  rect(counter, 575, 560, 545, 185, "#4a3322", 8);
  for (let x = 595; x < 1100; x += 85) rect(counter, x, 590, 65, 135, "#5c402b", 8);
  rect(counter, 560, 545, 575, 24, "#b8956a", 8);
  circle(counter, 847, 655, 46, "#0d0b0a");
  text(counter, 847, 668, "Роман", 36, "#fff", true);
  [1052, 1088].forEach(x => {
    path(counter, `M${x - 14} 545 q-4 -40 14 -40 q18 0 14 40 Z`, "#fff", { opacity: .55 });
    circle(counter, x, 530, 8, "#d99a45");
  });

  // ---------- гості ----------
  const walkers = layer();

  // ---------- столики ----------
  const furniture = layer();
  function chair(parent, x, dir) {
    line(parent, `M${x - 28 * dir} 728 L${x - 36 * dir} 625 M${x - 28 * dir} 728 H${x + 30 * dir}
      M${x - 24 * dir} 728 V815 M${x + 26 * dir} 728 V815`, "#2b1d14", 10);
  }
  function table(parent, x) {
    rect(parent, x - 7, 676, 14, 140, "#2b1d14");
    ellipse(parent, x, 818, 45, 10, "#2b1d14");
    ellipse(parent, x, 674, 85, 14, "#c9a77c");
    rect(parent, x - 85, 672, 170, 8, "#a67c52", 4);
  }

  // Людина з ноутбуком
  const seatA = layer();
  chair(seatA, 180, 1);
  const coder = person(seatA, { skin: "#e8b08a", hair: "#241710", top: "#46505f", legs: "#2e3440", style: "short", glasses: true });
  Object.assign(coder, { x: 180, y: 810, sit: 1 });
  const front = layer();
  table(front, 305);
  path(front, "M262 668 H330 L352 606 H342 L322 660 H262 Z", "#c9c4bf");
  circle(front, 340, 630, 5, "#fff");
  const coderCup = coffeeCup(front);
  coderCup.move(366, 670, 1.15);
  chair(front, 1330, -1);
  table(front, 1225);

  (function typing(now = 0) {
    if (!coder.sipping) {
      const tap = Math.sin(now / 70) * 4;
      coder.hand = [78 + Math.sin(now / 190) * 5, -133 + tap];
      coder.farTarget = [70, -133 - tap];
      coder.draw();
    }
    requestAnimationFrame(typing);
  })();

  async function coderLife() {
    for (;;) {
      await wait(7000);
      coder.sipping = true;
      await coder.reach(local(coder, 366, 650));
      coder.cup = coderCup;
      await coder.reach([30, -183], 900);
      await wait(900);
      await coder.reach(local(coder, 366, 654), 900);
      coder.cup = null;
      coderCup.move(366, 670, 1.15);
      coder.sipping = false;
    }
  }

  // Хмаринка з фразою
  const bubbles = layer();
  async function say(x, y, phrase, ms = 1500) {
    const g = make("g", { class: "bubble" }, bubbles);
    const w = phrase.length * 11 + 40;
    rect(g, x - w / 2, y - 34, w, 46, "#fff", 23);
    path(g, `M${x - 8} ${y + 10} l8 14 8 -14 Z`, "#fff");
    text(g, x, y - 4, phrase, 19, "#3b2a1e");
    await wait(ms);
    g.remove();
  }

  // ---------- один гість ----------
  let tableBusy = false;
  async function visit(look, staysForCoffee) {
    const guest = person(walkers, look);
    Object.assign(guest, { x: 1475, y: 812, dir: -1 });
    guest.g.style.opacity = 0;
    guest.draw();
    tween(700, t => guest.g.style.opacity = t);
    await guest.walkTo(1010);
    await say(1010, 438, look.say);

    // бариста наливає каву
    const cup = coffeeCup(staff);
    cup.steam.style.display = "none";
    cup.move(710, 510);
    lamp.setAttribute("fill", "#6fd36f");
    await barista.reach(local(barista, 750, 448), 600);
    await tween(2200, (_, t) => {
      const h = t < .1 ? t * 10 : t > .9 ? (1 - t) * 10 : 1;
      stream.setAttribute("height", 26 * h);
      stream.setAttribute("y", t > .9 ? 460 + 26 * (1 - h) : 460);
    });
    cup.steam.style.display = "";
    lamp.setAttribute("fill", "#6f6a66");

    // бере чашку і ставить на стійку
    await barista.reach(local(barista, 712, 496), 500);
    barista.cup = cup;
    await barista.reach(local(barista, 775, 470), 500);
    barista.dir = 1;
    barista.hand = local(barista, 825, 470);
    await barista.reach(local(barista, 940, 528), 800);
    barista.cup = null;
    cup.move(940, 547);
    walkers.parentNode.insertBefore(cup.g, bubbles);   // чашка тепер перед усіма
    say(850, 385, "Смачного!", 1300);
    barista.reach([10, -122], 700).then(() => {
      barista.hand = null;
      barista.dir = -1;
      barista.draw();
    });

    // гість забирає
    await guest.reach(local(guest, 940, 530), 700);
    guest.cup = cup;
    await guest.reach([44, -165], 600);
    say(1010, 438, "Дякую!", 1100);
    await wait(500);

    if (staysForCoffee && !tableBusy) {
      tableBusy = true;
      sitAndDrink(guest, cup);            // сідає, поки наступний замовляє
    } else {
      await guest.walkTo(1475);
      await leave(guest, cup);
    }
  }

  async function sitAndDrink(guest, cup) {
    await guest.walkTo(1330);
    guest.dir = -1;
    await guest.pose(1);
    const onTable = () => local(guest, 1262, 656);
    for (let i = 0; i < 3; i++) {
      await guest.reach(onTable(), 800);
      guest.cup = null;
      cup.move(1262, 672, guest.size);
      await wait(1600);
      guest.cup = cup;
      await guest.reach([30, -183], 900);
      await wait(1100);
    }
    await guest.reach(onTable(), 800);
    guest.cup = null;
    cup.move(1262, 672, guest.size);
    await guest.reach([20, -80], 400);
    guest.hand = null;
    await guest.pose(0);
    cup.show(false);
    await guest.walkTo(1475);
    await leave(guest, cup);
    tableBusy = false;
  }

  async function leave(guest, cup) {
    await tween(500, t => {
      guest.g.style.opacity = 1 - t;
      cup.g.style.opacity = 1 - t;
    });
    guest.g.remove();
    cup.g.remove();
  }

  async function run() {
    for (let i = 0; ; i++) {
      await visit(guests[i % guests.length], i % 2 === 0);
      await wait(900);
    }
  }

  // на вузьких екранах показуємо всю сцену, на широких заповнюємо екран
  const narrow = matchMedia("(max-aspect-ratio: 1/1)");
  const fit = () => svg.setAttribute("preserveAspectRatio", narrow.matches ? "xMidYMid meet" : "xMidYMax slice");
  narrow.addEventListener("change", fit);
  fit();

  coderLife();
  run();
})();
