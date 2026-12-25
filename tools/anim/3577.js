const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3577, Count the Number of Computer Unlocking Permutations. If anything is no harder than computer 0, the easiest such machine can never open. Otherwise computer 0 alone opens everything, so the rest go in any order: a plain factorial. Viewers play, pause, step or scrub, switch language, change speed and try random lists of computers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 6, 4, 9, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3]] },
    ex1: { name: ["Có máy không bao giờ mở được", "One can never open"], input: [[3, 5, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), (q) => r(2, 9)).map((v, i) => (i ? v : r(1, 3)))];
  },
  code: [
    ["đáp án = 1", "answer = 1"],
    ["với i = 1 … n − 1:", "for i = 1 … n − 1:"],
    ["    nếu độ phức tạp[i] ≤ độ phức tạp[0]:   return 0", "    if complexity[i] ≤ complexity[0]:   return 0"],
    ["    đáp án = đáp án · i   mod (10⁹ + 7)", "    answer = answer · i   mod (10⁹ + 7)"],
    ["return đáp án", "return answer"],
  ],

  record([C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = C.length, T = []; let a = 1n, bad = -1; for (let i = 1; i < n; i++) { if (C[i] <= C[0]) { bad = i; T.push({ i, no: true }); break; } a = a * BigInt(i) % 1000000007n; if (T.length < 14) T.push({ i, a: Number(a) }); } const answer = bad >= 0 ? 0 : Number(a), mn = bad >= 0 ? C.indexOf(Math.min(...C.slice(1)), 1) : -1, o1 = [...C.keys()], o2 = [0, ...o1.slice(1).reverse()];
    push(0, ["Mở khóa từng máy, máy 0 mở sẵn", "Unlock the computers; number 0 is open"], ["Máy i cần một máy <b>đứng trước nó</b>, đã mở và <b>đơn giản hơn hẳn</b>.", "Computer i needs one <b>with a smaller index</b>, already open and <b>strictly simpler</b>."], {});
    push(0, answer ? [`Có ${num(answer)} thứ tự mở`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} order${es(answer)}`] : ["Ở đây không có thứ tự nào", "Here no order works"], answer ? [`Ví dụ: <b>${(n <= 8 ? o2 : o2.slice(0, 8)).join(", ")}</b>${n > 8 ? ", …" : ""}.`, `For example <b>${(n <= 8 ? o2 : o2.slice(0, 8)).join(", ")}</b>${n > 8 ? ", …" : ""}.`] : [`Máy ${mn} không có máy nào đơn giản hơn đứng trước.`, `Computer ${mn} has nothing simpler before it.`], answer ? { or: o2 } : { i: mn, no: true });
    push(1, ["Thử mọi hoán vị rồi kiểm tra?", "Generate and test every permutation?"], ["Có <b>(n − 1)!</b> hoán vị. Với n = 100.000 thì không tưởng.", "There are <b>(n − 1)!</b> of them. Unthinkable for n = 100,000."], {});
    push(1, ["Phải theo dõi ai mở được ai?", "Track who opens whom?"], ["Nghe phức tạp, nhưng hãy để ý riêng <b>máy 0</b>.", "It sounds complex, but look closely at <b>computer 0</b>."], {});
    push(2, ["Máy 0 đứng trước tất cả và mở sẵn", "Computer 0 comes first and is open"], ["Máy nào khó hơn máy 0 thì <b>lúc nào cũng mở được</b> nhờ máy 0.", "Any computer harder than 0 <b>can be opened at any time</b> by computer 0."], { i: 0, lines: [0] });
    T.forEach((t) => push(2, t.no ? [`Máy ${t.i}: ${num(C[t.i])} ≤ ${num(C[0])}`, `Computer ${t.i}: ${numE(C[t.i])} ≤ ${numE(C[0])}`] : [`Máy ${t.i}: ${num(C[t.i])} > ${num(C[0])}`, `Computer ${t.i}: ${numE(C[t.i])} > ${numE(C[0])}`], t.no ? [`Máy dễ nhất trong số đó <b>không ai mở nổi</b>. Đáp án là 0.`, `The easiest of the rest has <b>nobody to open it</b>. The answer is 0.`] : [`Máy 0 mở được. Chèn nó vào một trong <b>${t.i}</b> chỗ sau máy 0: tổng ${num(t.a)} thứ tự.`, `Computer 0 opens it. Insert it into any of <b>${t.i}</b> place${es(t.i)} after computer 0: ${numE(t.a)} order${es(t.a)}.`], { i: t.i, no: t.no, a: t.no ? null : num(t.a), lines: t.no ? [1, 2] : [1, 3] }));
    end([`Số thứ tự: <b>${num(answer)}</b>.`, `Number of orders: <b>${numE(answer)}</b>.`], ["Một lượt nhân: <b>O(n)</b>.", "One pass of multiplying: <b>O(n)</b>."], ["Ràng buộc nhìn rối? Tìm <b>phần tử khó nhất</b> hoặc <b>phần tử giúp được tất cả</b>.", "Tangled constraints? Look for <b>the hardest item</b> or <b>one that helps everybody</b>."], answer ? { or: o1, lines: [4] } : { i: mn, no: true, lines: [2] });
    return { answer, steps, C, n };
  },

  draw(st, g, { C, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 12) note("b", ["(quá nhiều máy để vẽ)", "(too many computers to draw)"]); else { y += 22; const on = st.i != null, mc = Math.min(54, (W - 10) / n), q = bars("b", C, 120, (v, i) => (i === 0 ? "g0!" : on && st.no && i === st.i ? "red!" : on && !st.no && i <= st.i ? "g2" + (i === st.i ? "!" : "") : st.or ? "g2" : ""), { max: mc }); C.forEach((_, i) => g.text("m" + i, q.X(i), y + 2, [`máy ${i}`, `no. ${i}`], { size: mc > 44 ? 13 : 11 })); y += 14; g.line("lv", q.X(0) - mc / 2 + 2, q.Y(C[0]), q.X(n - 1) + mc / 2 - 2, q.Y(C[0]), { c: "g0", w: 2.5, dash: true, layer: 2 }); if (on && st.i && !st.no) g.line("op", q.X(0), q.Y(C[0]) - 4, q.X(st.i), q.Y(C[st.i]) - 4, { c: "g2", w: 3, arrow: true, bend: 18, layer: 2 }); note("n", ["vạch: độ phức tạp của máy 0", "line: complexity of computer 0"], { size: 13 });
    if (st.or) { note("on", ["một thứ tự mở", "one opening order"], { size: 13 }); chips("o", st.or.slice(0, 12), (v) => (v ? "g2" : "g0!"), { size: 15 }); } if (st.a) chips("z", [[`số thứ tự: ${st.a}`, `orders: ${st.a}`]], () => "g4"); }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
