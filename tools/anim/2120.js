const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2120, Execution of All Suffix Instructions Staying in a Grid. The limits are tiny, so simply walk every suffix from the start cell. Two things need care, each walk starts afresh, and the step that leaves the grid is not counted. Viewers play, pause, step or scrub, switch language, change speed and try random small grids and instructions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, [1, 2], "UURDRRL"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, [0, 1], "RRDDLU"] },
    ex1: { name: ["Lưới chỉ có một ô", "A grid of one cell"], input: [1, [0, 0], "LRUD"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5); return [n, [r(0, n - 1), r(0, n - 1)], arr(r(1, 8), () => "LRUD"[r(0, 3)]).join("")];
  },
  code: [
    ["với mỗi i từ 0 tới m − 1:", "for each i from 0 to m − 1:"],
    ["    robot về lại ô xuất phát,     đếm = 0", "    the robot returns to the start cell,     count = 0"],
    ["    với mỗi lệnh từ i trở đi:     bước thử", "    for each instruction from i on:     take the step"],
    ["        ra ngoài lưới:   dừng;       còn ở trong:   đếm += 1", "        outside the grid:   stop;       still inside:   count += 1"],
    ["    kết quả[i] = đếm", "    result[i] = count"],
    ["trả về kết quả", "return result"],
  ],

  record([n, [sr, sc], s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M1 = { L: [0, -1], R: [0, 1], U: [-1, 0], D: [1, 0] }, m = s.length, answer = [], T = [], sm = n <= 6 && m <= 10; for (let i = 0; i < m; i++) { let a = sr, b = sc, c = 0, ex = false; const P = [[a, b]]; for (let j = i; j < m; j++) { a += M1[s[j]][0]; b += M1[s[j]][1]; if (P.length < 40) P.push([a, b]); if (a < 0 || b < 0 || a >= n || b >= n) { ex = true; break; } c++; } answer.push(c); if (sm) T.push({ i, c, ex, P }); } const tt = answer.reduce((x, z) => x + z, 0), bi = answer.indexOf(Math.max(...answer)), T0 = sm ? T[bi] : null;
    push(0, ["Robot đi được mấy lệnh?", "How many instructions can it follow?"], ["Với mỗi vị trí i, robot <b>xuất phát lại</b> ở ô ● và làm các lệnh từ i trở đi, tới khi ra khỏi lưới hoặc hết lệnh.", "For every i the robot <b>starts again</b> at ● and follows the instructions from i on, until it leaves the grid or they run out."], { k: 0 });
    push(0, ["Mỗi vị trí một kết quả", "One result per position"], [`Ví dụ bắt đầu từ lệnh ${num(bi)} thì đi được ${num(answer[bi])}.`, `For example, from instruction ${numE(bi)} it follows ${numE(answer[bi])}.`], { k: m, t: T0, show: true });
    push(1, ["Đi tiếp từ chỗ lượt trước dừng?", "Continue where the last walk ended?"], ["Không. Mỗi lượt đều <b>bắt đầu lại từ ô xuất phát</b>. Và bước đưa robot ra ngoài <b>không được tính</b>.", "No. Every walk <b>starts from the start cell</b>. And the step that leaves the grid <b>does not count</b>."], { k: 0 });
    push(2, ["Cứ mô phỏng thẳng", "Just simulate it"], ["Tối đa 500 lệnh, nên chỉ khoảng 125 nghìn bước. Không cần gì phức tạp hơn.", "At most 500 instructions, so about 125 thousand steps. Nothing fancier is needed."], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Từ lệnh ${t.i}: được ${t.c}`, `From ${t.i}: ${t.c} followed`], t.ex ? [`Lệnh ${t.i + t.c} (${s[t.i + t.c]}) đưa robot <b>ra ngoài</b>, không tính.`, `Instruction ${t.i + t.c} (${s[t.i + t.c]}) takes it <b>outside</b>, not counted.`] : ["Làm trọn mọi lệnh còn lại.", "It follows all that remain."], { k: t.i + 1, t, lines: t.ex ? [1, 2, 3, 4] : [1, 2, 4] })); else push(2, ["Lần lượt từng vị trí i", "Every i in turn"], [`Tổng cộng ${num(tt)} bước hợp lệ.`, `${numE(tt)} valid steps in total.`], { lines: [1, 2, 3, 4] });
    end(["Mọi vị trí đã có kết quả.", "Every position has its result."], ["Mỗi i đi tối đa m bước: <b>O(m²)</b>.", "At most m steps for every i: <b>O(m²)</b>."], ["Đọc <b>giới hạn</b> trước. Nhỏ thì mô phỏng thẳng, ít sai nhất.", "Read the <b>limits</b> first. When small, plain simulation is the safest."], { k: m, lines: [5] });
    return { answer, steps, n, sr, sc, s0: sm ? s : "", sm, answer };
  },

  draw(st, g, { n, sr, sc, s0, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều lệnh để vẽ)", "(too many instructions to draw)"]); else { const s = Math.min(48, 200 / n), X = (j) => W / 2 + (j - (n - 1) / 2) * s, yt = y + s * 0.75 + s / 2, Y = (i) => yt + i * s, t = st.t; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g.box(`c${i}_${j}`, X(j), Y(i), s - 3, s - 3, { t: "", r: 5, c: "line", fill: "pane", layer: 0 }); const sn = new Set(); if (t) for (let z = 1; z < t.P.length; z++) { const [a, b] = t.P[z - 1], [c, d] = t.P[z], out0 = t.ex && z === t.P.length - 1, dx = d - b, dy = c - a, ek = [t.P[z - 1], t.P[z]].map(String).sort().join("|"), o = sn.has(ek) ? 6 : 0, u = out0 ? 0.62 : 1; sn.add(ek); g.line("p" + z, X(b) + (dy ? o : 0), Y(a) + (dx ? o : 0), X(b) + dx * s * u + (dy ? o : 0), Y(a) + dy * s * u + (dx ? o : 0), { c: out0 ? "red" : "g1", w: 2.8, arrow: true, dash: out0, layer: 1 }); } g.box("st", X(sc), Y(sr), 16, 16, { t: "", r: 8, c: "g0", fill: "solid", layer: 2 }); if (t && t.c) { const [a, b] = t.P[t.c]; g.box("en", X(b), Y(a), 22, 22, { t: "", r: 11, c: "g2", fill: "none", on: true, layer: 2 }); } y = Y(n - 1) + s / 2 + s * 0.3; const m = s0.length, sw = 48, cw = Math.min(38, (W - sw - 6) / m), x0 = W / 2 - (sw + cw * m) / 2 + sw, C = (i) => x0 + (i + 0.5) * cw, ya = y + 22, yb = ya + 38; g.text("l0", x0 - sw / 2 - 2, ya, ["lệnh", "moves"], { size: 12.5, c: "soft" }); g.text("l1", x0 - sw / 2 - 2, yb, ["kết quả", "result"], { size: 12, c: "soft" }); [...s0].forEach((c, i) => { const u = t && i >= t.i && i < t.i + t.c, bad = t && t.ex && i === t.i + t.c, on = i < st.k; g.box("m" + i, C(i), ya, cw - 5, 31, { t: c, size: 16, bold: true, r: 5, c: bad ? "red" : u ? "g1" : "line", fill: bad || u ? "tint" : "pane", on: bad || u }); g.box("r" + i, C(i), yb, cw - 5, 29, { t: on ? String(answer[i]) : "", size: 15, bold: true, r: 5, c: on ? "g2" : "line", fill: on ? "tint" : "none", dash: !on, on: t && t.i === i }); }); y = yb + 24; }
    if (st.done) ans(sm ? `[${answer.join(", ")}]` : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
