const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 478, Generate Random Point in a Circle. Outer rings are longer, so they need more points than inner ones. Taking the square root of a random number pushes the points outwards by exactly the right amount. Viewers play, pause, step or scrub, switch language, change speed and try random circles with small whole radius and centre.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 1, -1, [[0.25, 0.125], [0.64, 0.7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 0, 0, [[0.36, 0.4]]] },
    ex1: { name: ["Bán kính 5", "Radius five"], input: [5, 3, 0, [[0.81, 0.9], [0.04, 0.3]]] },
  },
  input: ([ops, args]) => [...args[0], [[0.25, 0.125]]],
  expected: (c) => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [r(1, 9), r(-5, 5), r(-5, 5), arr(r(1, 2), () => [r(0, 99) / 100, r(0, 99) / 100])];
  },
  code: [
    ["randPoint():", "randPoint():"],
    ["    u, v = hai số ngẫu nhiên đều trong [0, 1)", "    u, v = two uniform random numbers in [0, 1)"],
    ["    d = r · √u          (khoảng cách tới tâm)", "    d = r · √u          (distance from the centre)"],
    ["    góc = 2π · v", "    angle = 2π · v"],
    ["    trả về [x + d · cos(góc), y + d · sin(góc)]", "    return [x + d · cos(angle), y + d · sin(angle)]"],
  ],

  record([R, cx, cy, U]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const rd = (v) => +v.toFixed(2) + 0, en = (v) => String(rd(v)).replace("-", "−"), vi = (v) => en(v).replace(".", ","), answer = U.map(([u, v]) => { const d = R * Math.sqrt(u), a = 2 * Math.PI * v; if (d > R) throw new Error("outside"); return [cx + d * Math.cos(a), cy + d * Math.sin(a)]; }), NP = 160, inn = (f) => { let c = 0; for (let i = 1; i <= NP; i++) if (f((i * 0.7548776662) % 1) <= 0.5) c++; return c; }, a1 = inn((u) => u), a2 = inn(Math.sqrt);
    push(0, ["Bốc một điểm trong hình tròn, thật đều", "Pick a point in a circle, truly evenly"], [`Bán kính ${vi(R)}, tâm (${vi(cx)}; ${vi(cy)}). <b>Hai vùng bằng diện tích</b> phải có khả năng như nhau.`, `Radius ${en(R)}, centre (${en(cx)}, ${en(cy)}). <b>Two regions of equal area</b> must be equally likely.`], { m: 0 });
    push(0, ["Gọi nhiều lần thì điểm phủ đều", "Many calls cover the circle evenly"], [`Đây là ${NP} điểm. Không chỗ nào dày hơn hẳn chỗ nào.`, `Here are ${NP} points. No place is clearly denser than another.`], { m: 2 });
    push(1, ["Góc đều, khoảng cách cũng đều?", "Even angle and even distance?"], [`Điểm <b>dồn về tâm</b>: vòng tròn nhỏ chỉ chiếm <b>1/4</b> diện tích mà có tới ${a1} trong ${NP} điểm.`, `The points <b>crowd the centre</b>: the small circle has only <b>1/4</b> of the area but gets ${a1} of ${NP} points.`], { m: 1, h: 1 });
    push(1, ["Bốc trong hình vuông, ra ngoài thì bốc lại?", "Pick in the square, retry if outside?"], ["Đúng và đều. Nhưng khoảng <b>21%</b> số lần rơi ra ngoài, không biết trước phải bốc mấy lần. Có cách <b>chỉ bốc một lần</b>.", "Correct and even. But about <b>21%</b> of tries fall outside, so the number of tries is unknown. There is a way that <b>never retries</b>."], { m: 0, sq: 1 });
    push(2, ["Vành ngoài dài hơn nên cần nhiều điểm hơn", "Outer rings are longer and need more points"], ["Phần nằm trong khoảng cách d chiếm <b>(d / r)²</b> diện tích. Bốn vành này <b>bằng diện tích nhau</b>, vành ngoài cùng rất mỏng.", "What lies within distance d takes up <b>(d / r)²</b> of the area. These four rings have <b>equal area</b>, and the outermost is very thin."], { m: 0, rg: 1 });
    push(2, ["Muốn đều thì lấy căn bậc hai", "For evenness take the square root"], ["Rút u đều trong [0, 1) rồi đặt <b>d = r · √u</b>. Khi đó khả năng d nằm trong một vành đúng bằng <b>phần diện tích</b> của vành đó.", "Draw u evenly in [0, 1) and set <b>d = r · √u</b>. Then the chance of landing in a ring equals <b>its share of the area</b>."], { m: 2, rg: 1, lines: [0, 1, 2] });
    U.forEach(([u, v], i) => { const d = R * Math.sqrt(u); push(2, [`u = ${vi(u)}: d = ${vi(R)} · ${vi(Math.sqrt(u))} = ${vi(d)}`, `u = ${en(u)}: d = ${en(R)} · ${en(Math.sqrt(u))} = ${en(d)}`], [`Điểm nằm đâu đó trên vòng cách tâm <b>${vi(d)}</b>.`, `The point lies somewhere on the circle at distance <b>${en(d)}</b>.`], { m: 0, i, lines: [1, 2] }); push(2, [`v = ${vi(v)}: góc ${vi(360 * v)}°`, `v = ${en(v)}: angle ${en(360 * v)}°`], [`Quay từ trục ngang, ngược chiều kim đồng hồ. Điểm (<b>${vi(answer[i][0])}; ${vi(answer[i][1])}</b>).`, `Turn from the horizontal axis, counterclockwise. The point is (<b>${en(answer[i][0])}, ${en(answer[i][1])}</b>).`], { m: 0, i, an: 1, lines: [3, 4] }); });
    end([`Đều: vòng nhỏ 1/4 diện tích có ${a2} trong ${NP} điểm.`, `Even: the small circle with 1/4 of the area has ${a2} of ${NP} points.`], ["Hai số ngẫu nhiên, không bốc lại: <b>O(1)</b>.", "Two random numbers, no retries: <b>O(1)</b>."], ["Muốn phân bố theo ý mình: viết <b>phần tích lũy</b>, ở đây là (d / r)², rồi <b>đảo ngược</b> nó.", "To get the spread you want, write <b>the accumulated share</b>, here (d / r)², and <b>invert it</b>."], { m: 2, h: 1 });
    return { answer, steps, R, U, NP, answer };
  },

  draw(st, g, { R, U, NP }) {
    const { W } = g;
    let y = 0;

    const Q = Math.min(118, (W - 30) / 2), cx = W / 2, cy = y + Q + 8; g.box("C", cx, cy, 2 * Q, 2 * Q, { t: "", r: Q, c: "g0", fill: "none", layer: 0 }); if (st.sq) g.box("S", cx, cy, 2 * Q, 2 * Q, { t: "", r: 2, c: "g1", fill: "none", dash: true, layer: 0 }); if (st.rg) [1, 2, 3].forEach((k) => { const q = Q * Math.sqrt(k / 4); g.box("k" + k, cx, cy, 2 * q, 2 * q, { t: "", r: q, c: "g3", fill: "none", layer: 0 }); }); if (st.h) g.box("H", cx, cy, Q, Q, { t: "", r: Q / 2, c: "red", fill: "none", on: true, layer: 0 });
    if (st.sq) for (let i = 1; i <= NP; i++) { const a = (i * 0.7548776662) % 1, b = (i * 0.5698402909) % 1, x = 2 * a - 1, z = 2 * b - 1, inn = x * x + z * z <= 1; g.box("p" + i, cx + x * (Q - 3), cy + z * (Q - 3), 5, 5, { t: "", r: 2.5, c: inn ? "g0" : "red", fill: "solid" }); }
    if (st.m) for (let i = 1; i <= NP; i++) { const u = (i * 0.7548776662) % 1, v = (i * 0.5698402909) % 1, d = (Q - 3) * (st.m === 1 ? u : Math.sqrt(u)), a = 2 * Math.PI * v; g.box("p" + i, cx + d * Math.cos(a), cy - d * Math.sin(a), 5, 5, { t: "", r: 2.5, c: st.m === 1 ? "g1" : "g2", fill: "solid" }); }
    if (st.i != null) { const [u, v] = U[st.i], d = Q * Math.sqrt(u), a = 2 * Math.PI * v; g.box("D", cx, cy, 2 * d, 2 * d, { t: "", r: d, c: "g3", fill: "none", on: true, layer: 0 }); g.line("ax", cx, cy, cx + Q, cy, { c: "soft", w: 1.4, dash: true }); if (st.an) { const x = cx + d * Math.cos(a), z = cy - d * Math.sin(a); g.line("rr", cx, cy, x, z, { c: "g1", w: 2.4 }); g.box("pt", x, z, 13, 13, { t: "", r: 6.5, c: "g1", fill: "solid" }); } } g.box("O", cx, cy, 7, 7, { t: "", r: 3.5, c: "ink", fill: "solid" }); y = cy + Q + 12;
    g.text("floor", 0, y, "");
  },
};
