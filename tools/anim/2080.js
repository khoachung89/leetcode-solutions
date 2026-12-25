const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2080, Range Frequency Queries. For one value only its positions matter. Keep a sorted list of positions per value and binary search the two ends of the asked range in that list. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and questions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["RangeFreqQuery", "query", "query", "query"], [[[4, 7, 4, 2, 4, 7, 2, 4, 4, 7]], [1, 7, 4], [3, 9, 7], [0, 5, 9]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["RangeFreqQuery", "query", "query", "query"], [[[5]], [0, 0, 5], [0, 0, 6], [0, 0, 1]]] },
    ex1: { name: ["Hỏi cả mảng", "Ask about the whole array"], input: [["RangeFreqQuery", "query", "query"], [[[3, 1, 3, 3, 1, 2]], [0, 5, 3], [0, 0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 10), A = arr(n, () => r(1, 4)), o = ["RangeFreqQuery"], a = [[A]]; for (let q = r(2, 4); q--;) { const x = r(0, n - 1); o.push("query"); a.push([x, r(x, n - 1), r(1, 5)]); } return [o, a];
  },
  code: [
    ["khởi tạo:   đi qua mảng,     thêm i vào danh sách  chỗ[arr[i]]          (tự động tăng dần)", "set up:   go through the array,     append i to the list  at[arr[i]]          (already sorted)"],
    ["query(left, right, value):", "query(left, right, value):"],
    ["    D = chỗ[value],     không có thì trả về 0", "    D = at[value],     if there is none return 0"],
    ["    a = số vị trí trong D  < left          (tìm nhị phân)", "    a = how many positions in D are  < left          (binary search)"],
    ["    b = số vị trí trong D  ≤ right          (tìm nhị phân)", "    b = how many positions in D are  ≤ right          (binary search)"],
    ["    trả về b − a", "    return b − a"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = args[0][0], n = A.length, M = new Map(); A.forEach((v, i) => { if (!M.has(v)) M.set(v, []); M.get(v).push(i); }); const answer = [null], Q = []; for (let q = 1; q < ops.length; q++) { const [l, h, v] = args[q], D = M.get(v) || [], a = D.filter((x) => x < l).length, b = D.filter((x) => x <= h).length; answer.push(b - a); if (q <= 8) Q.push({ q, l, h, v, a, b, D, x: b - a }); } const ks = [...M.keys()].sort((x, z) => x - z), sm = n <= 11 && ks.length <= 5 && Math.max(...A) <= 99999, rows = ks.map((v) => [v, M.get(v)]), last = answer.slice(1);
    push(0, ["Đếm một số trong một đoạn", "Count a number in a range"], ["Mảng không đổi. Hỏi rất nhiều lần: từ vị trí <b>left</b> tới <b>right</b>, số <b>value</b> xuất hiện mấy lần?", "The array never changes. Many questions: from place <b>left</b> to <b>right</b>, how often does <b>value</b> occur?"], { r: 0 });
    if (Q.length) push(0, [`Từ ${num(Q[0].l)} tới ${num(Q[0].h)}, số ${num(Q[0].v)}: ${num(Q[0].x)} lần`, `From ${numE(Q[0].l)} to ${numE(Q[0].h)}, value ${numE(Q[0].v)}: ${numE(Q[0].x)}`], ["Tính cả hai đầu đoạn.", "Both ends are included."], { r: 0, ...Q[0], hit: true });
    push(1, ["Mỗi lần hỏi lại đếm cả đoạn?", "Count through the range each time?"], [`${num(100000)} câu hỏi trên ${num(100000)} số là <b>10¹⁰</b> bước: quá chậm.`, `${numE(100000)} questions over ${numE(100000)} numbers is <b>10¹⁰</b> steps: too slow.`], { r: 0 });
    push(2, ["Mỗi giá trị một danh sách vị trí", "One list of positions per value"], ["Với một giá trị, chỉ cần biết <b>nó nằm ở đâu</b>. Đi từ trái sang nên danh sách đã sắp sẵn.", "For one value, only <b>where it occurs</b> matters. Going left to right, each list is already sorted."], { r: 1, lines: [0] });
    if (sm) Q.forEach((t) => { push(2, [`query(${t.l}, ${t.h}, ${t.v})`, `query(${t.l}, ${t.h}, ${t.v})`], t.D.length ? [`Tìm nhị phân trong danh sách của ${t.v}: ${t.a} vị trí &lt; ${t.l}, ${t.b} vị trí ≤ ${t.h}.`, `Binary search the list of ${t.v}: ${t.a} position${es(t.a)} &lt; ${t.l}, ${t.b} position${es(t.b)} ≤ ${t.h}.`] : [`Không có danh sách cho ${t.v}.`, `There is no list for ${t.v}.`], { r: 1, ...t, lines: t.D.length ? [1, 2, 3, 4] : [1, 2] }); push(2, [`Trả lời ${t.x}`, `The answer is ${t.x}`], t.D.length ? [`${t.b} − ${t.a} = <b>${t.x}</b>.`, `${t.b} − ${t.a} = <b>${t.x}</b>.`] : ["Số này không xuất hiện.", "It never occurs."], { r: 1, ...t, hit: true, lines: [t.D.length ? 5 : 2] }); }); else push(2, ["Hai lần tìm nhị phân mỗi câu", "Two binary searches per question"], ["Hiệu của hai kết quả là đáp án.", "The difference is the answer."], { r: 1, lines: [1, 2, 3, 4, 5] });
    end([last.length <= 6 ? `Các câu trả lời: <b>${last.map((v) => num(v)).join(", ")}</b>.` : `Đã trả lời <b>${num(last.length)}</b> câu.`, last.length <= 6 ? `The answers: <b>${last.map((v) => numE(v)).join(", ")}</b>.` : `<b>${numE(last.length)}</b> questions answered.`], ["Dựng <b>O(n)</b>, mỗi câu hỏi <b>O(log n)</b>. Tổng độ dài các danh sách đúng bằng n.", "Set-up <b>O(n)</b>, each question <b>O(log n)</b>. The lists have n entries in total."], ["Đếm trong một khoảng? <b>Danh sách vị trí đã sắp</b> + hai lần tìm nhị phân.", "Counting inside a range? <b>Sorted positions</b> + two binary searches."], { r: 1, lines: [5] });
    return { answer, steps, A: sm ? A : [], rows: sm ? rows : [], n, sm, last: last.length <= 8 ? last.map((v) => num(v)).join(", ") : "…", lastE: last.length <= 8 ? last.map((v) => numE(v)).join(", ") : "…", answer };
  },

  draw(st, g, { A, rows, n, sm, last, lastE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const s = Math.min(42, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, yc = y + 34, q = st.v != null, inn = (i) => q && i >= st.l && i <= st.h, fs = A.some((v) => v > 999) ? 11 : 16; if (q) g.box("wn", (X(st.l) + X(st.h)) / 2, yc, (st.h - st.l + 1) * s, 48, { t: "", r: 7, c: "g0", fill: "tint", layer: 0 }); A.forEach((v, i) => { const m = q && v === st.v, h = m && inn(i) && st.hit; g.box("a" + i, X(i), yc, s - 5, 34, { t: String(v), size: fs, bold: true, r: 6, c: h ? "g2" : m ? "g1" : "line", fill: h ? "solid" : m ? "tint" : "pane" }); g.text("i" + i, X(i), yc + 33, String(i), { size: 11.5, c: inn(i) ? "g0" : "soft", bold: inn(i) }); }); y = yc + 48; if (st.r) { const mx = Math.max(...rows.map((e) => e[1].length)), lw = 52, cw = Math.min(36, (W - lw - 10) / mx), x0 = W / 2 - (lw + cw * mx) / 2; rows.forEach(([v, D], k) => { const Yr = y + 15 + k * 34, cur = q && st.v === v; g.text("r" + k, x0 + lw / 2 - 6, Yr, v + ":", { size: 15, bold: true, c: cur ? "g1" : "ink" }); D.forEach((p, j) => { const h = cur && j >= st.a && j < st.b; g.box(`p${k}_${j}`, x0 + lw + (j + 0.5) * cw, Yr, cw - 5, 27, { t: String(p), size: 14, bold: true, r: 5, c: h ? "g2" : cur ? "g1" : "line", fill: h ? (st.hit ? "solid" : "tint") : "pane", on: h && !st.hit }); }); }); y += rows.length * 34 + 6; } if (q && st.part === 2) chips("c", [[`trước ${st.l}: ${st.a}`, `before ${st.l}: ${st.a}`], [`tới ${st.h}: ${st.b}`, `up to ${st.h}: ${st.b}`], ...(st.hit ? [`${st.b} − ${st.a} = ${st.x}`] : [])], (v, i) => (i === 2 ? "g2!" : i ? "g1" : "g0"), { size: 13.5, h: 27 }); }
    if (st.done) ans([last, lastE]);
    g.text("floor", 0, y, "");
  },
};
