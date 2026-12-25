const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 900, RLE Iterator. Never unpack. Only the current run and how many of it are left matter; a big request eats whole runs at once and stops inside the one that covers it. Viewers play, pause, step or scrub, switch language, change speed and try random a few runs and a few requests.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["RLEIterator", "next", "next", "next", "next"], [[[4, 7, 0, 2, 3, 5, 5, 1]], [3], [2], [4], [5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["RLEIterator", "next", "next", "next", "next"], [[[3, 8, 0, 9, 2, 5]], [2], [1], [1], [2]]] },
    ex1: { name: ["Loạt rất dài", "A huge run"], input: [["RLEIterator", "next", "next", "next"], [[[1000000000, 6, 2, 9]], [999999999], [2], [5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const e = []; for (let i = r(1, 5); i--;) e.push(r(0, 6), r(0, 9)); const o = ["RLEIterator"], a = [[e]]; for (let q = r(1, 5); q--;) { o.push("next"); a.push([r(1, 6)]); } return [o, a];
  },
  code: [
    ["giữ các cặp (số lần, giá trị),     i = cặp đang đọc", "keep the pairs (count, value),     i = the pair being read"],
    ["next(n):     chừng nào còn cặp:", "next(n):     while pairs are left:"],
    ["    số lần của cặp i ≥ n:     trừ đi n,     trả về giá trị", "    count of pair i ≥ n:     take n off,     return its value"],
    ["    không đủ:     n −= số lần,     sang cặp sau", "    not enough:     n −= count,     go to the next pair"],
    ["hết cặp:     trả về −1", "no pairs left:     return −1"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const E = args[0][0], m = E.length / 2, C0 = [], V = []; for (let i = 0; i < m; i++) { C0.push(E[2 * i]); V.push(E[2 * i + 1]); } const c = [...C0], answer = [null], S = []; let i = 0; for (let q = 1; q < ops.length; q++) { let n = args[q][0], a = -1; const n0 = n, e = [], b4 = c.slice(); while (i < m) { if (c[i] >= n) { c[i] -= n; e.push([i, n]); a = V[i]; n = 0; break; } n -= c[i]; if (c[i]) e.push([i, c[i]]); c[i] = 0; i++; } answer.push(a); S.push({ n: n0, a, e, c: [...c], b4, lf: n, i }); } const T = C0.reduce((s, v) => s + v, 0), R = answer.slice(1), sm = m <= 7 && S.length <= 10, m1 = (v, f) => (v < 0 ? "−1" : f(v));
    push(0, ["Đọc một dãy đã nén", "Read from a packed sequence"], ["Cặp (số lần, giá trị) nghĩa là giá trị đó lặp lại bấy nhiêu lần. <b>next(n)</b> đọc qua n phần tử nữa và trả về <b>phần tử cuối cùng vừa đọc</b>, hết dãy thì trả về −1.", "A pair (count, value) means the value repeated that many times. <b>next(n)</b> reads n more items and returns <b>the last one read</b>, or −1 if they run out."], { c: C0 });
    push(0, R.length <= 7 ? [`Trả về: ${R.map((v) => m1(v, num)).join(", ")}`, `Returned: ${R.map((v) => m1(v, numE)).join(", ")}`] : [`${num(R.length)} lệnh`, `${numE(R.length)} calls`], [`Dãy có tất cả ${num(T)} phần tử.`, `The sequence holds ${numE(T)} item${es(T)} in all.`], { c: C0 });
    push(1, ["Giải nén ra rồi đọc?", "Unpack it, then read?"], ["Một số lần có thể tới <b>1 tỉ</b>. Giải nén ra là hết bộ nhớ.", "A single count may be <b>1 billion</b>. Unpacking would eat all the memory."], { c: C0 });
    push(2, ["Chỉ nhớ loạt đang đọc còn mấy", "Remember what is left of the current run"], ["Mọi phần tử trong một loạt đều giống nhau, nên không cần tách ra. Loạt không đủ thì <b>ăn hết cả loạt</b> rồi sang loạt sau.", "All items of a run are the same, so there is no need to split them. If a run is too short, <b>eat all of it</b> and move on."], { c: C0, lines: [0] });
    if (sm) S.forEach((t) => push(2, [`next(${num(t.n)}) → ${m1(t.a, num)}`, `next(${numE(t.n)}) → ${m1(t.a, numE)}`], [`${t.e.length ? `Lấy ${t.e.map(([j, k]) => `${num(k)} số ${num(V[j])}`).join(", rồi ")}.` : "Không còn gì để lấy."}${t.a < 0 ? ` Vẫn thiếu ${num(t.lf)}: trả về <b>−1</b>.` : ""}`, `${t.e.length ? `Take ${t.e.map(([j, k]) => `${numE(k)} of value ${numE(V[j])}`).join(", then ")}.` : "Nothing is left to take."}${t.a < 0 ? ` Still ${numE(t.lf)} short: return <b>−1</b>.` : ""}`], { c: t.c, b: t.b4, e: t.e, lines: t.a < 0 ? [1, 3, 4] : t.e.length > 1 ? [1, 2, 3] : [1, 2] })); else push(2, ["Mỗi loạt bị bỏ qua tối đa một lần", "Each run is passed at most once"], [`${num(m)} loạt, ${num(R.length)} lệnh.`, `${numE(m)} runs, ${numE(R.length)} calls.`], { c: C0, lines: [1, 2, 3, 4] });
    end([R.length <= 7 ? `Trả về: <b>${R.map((v) => m1(v, num)).join(", ")}</b>` : `Xong ${num(R.length)} lệnh.`, R.length <= 7 ? `Returned: <b>${R.map((v) => m1(v, numE)).join(", ")}</b>` : `${numE(R.length)} calls done.`], ["Chỉ đi tới, không lùi: tổng cộng <b>O(số cặp + số lệnh)</b>.", "It only moves forward: <b>O(pairs + calls)</b> in total."], ["Dữ liệu nén thì <b>làm việc ngay trên dạng nén</b>, tính theo cả loạt.", "With packed data, <b>work on the packed form</b>, a whole run at a time."], { c: [...c] });
    return { answer, steps, C0: sm ? C0 : [], V: sm ? V : [], T, sm, tx: R.length <= 7 ? R.map((v) => m1(v, String)).join(", ") : "✓", answer };
  },

  draw(st, g, { C0, V, T, sm, tx }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều loạt để vẽ)", "(too many runs to draw)"]); else { const m = V.length, K = ["g0", "g3", "g4", "g2", "soft"], h = 30, lab = 76, w = W - lab - 78, mx = Math.max(1, ...C0), sf = (v) => (v >= 1e6 ? g.t([String(+(v / 1e6).toFixed(2)).replace(".", ",") + " tr", +(v / 1e6).toFixed(2) + "M"]) : String(v)); V.forEach((v, i) => { const cy = y + 15 + i * h, L = C0[i] ? Math.max(6, (C0[i] / mx) * w) : 0, k = C0[i] ? (st.c[i] / C0[i]) * L : 0, e = (st.e || []).find((x) => x[0] === i), q = e ? (e[1] / C0[i]) * L : 0; g.box("v" + i, lab - 26, cy, 36, 24, { t: String(v), size: 14, bold: true, r: 6, c: K[i % 5], fill: "tint", on: !!e }); if (!L) g.text("z" + i, lab + 4, cy, ["0 lần", "0 times"], { size: 12.5, c: "soft", a: "start" }); else { g.box("f" + i, lab + L / 2, cy, L, 22, { r: 4, c: "line", fill: "pane", layer: 0 }); if (k > 0.5) g.box("k" + i, lab + L - k / 2, cy, k, 22, { r: 4, c: K[i % 5], fill: "tint" }); if (q > 0.5) g.box("q" + i, lab + L - k - q / 2, cy, q, 22, { r: 4, c: "g1", fill: "solid" }); g.text("n" + i, lab + L + 8, cy, [`còn ${sf(st.c[i])}`, `${sf(st.c[i])} left`], { size: 12.5, bold: true, c: e ? "g1" : "soft", a: "start" }); } }); y += m * h + 4; note("lg", st.e ? ["cam: vừa đọc", "orange: just read"] : ["ô vuông: giá trị, thanh: số lần", "square: value, bar: how many times"], { size: 12.5, c: st.e ? "g1" : "soft" }); }
    if (st.done) ans([tx, tx]);
    g.text("floor", 0, y, "");
  },
};
