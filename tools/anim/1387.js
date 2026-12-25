const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1387, Sort Integers by The Power Value. Walks of different numbers soon run into each other. Remember the step count of every number passed, and each new walk may stop at the first known one. Viewers play, pause, step or scrub, switch language, change speed and try random small ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 11, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [12, 15, 2] },
    ex1: { name: ["Từ 1 tới 6", "From 1 to 6"], input: [1, 6, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(1, 24), n = r(1, 7); return [a, a + n - 1, r(1, n)];
  },
  code: [
    ["nhớ = { 1: 0 }", "memo = { 1: 0 }"],
    ["bước(x):     đi theo luật (chẵn: x / 2,     lẻ: 3x + 1) tới khi gặp số đã biết", "steps(x):     follow the rule (even: x / 2,     odd: 3x + 1) until a known number"],
    ["    quay ngược lại:     mỗi số trên đường = số đứng sau nó + 1", "    going back:     each number on the way = the one after it + 1"],
    ["xếp các số lo … hi theo cặp (bước, giá trị)", "sort the numbers lo … hi by the pair (steps, value)"],
    ["trả về số thứ k", "return the k-th number"],
  ],

  record([lo, hi, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map([[1, 0]]), T = []; let tot = 0; for (let v = lo; v <= hi; v++) { const P = []; let x = v; while (!M.has(x)) { P.push(x); x = x % 2 ? 3 * x + 1 : x / 2; } let s = M.get(x); for (let i = P.length - 1; i >= 0; i--) M.set(P[i], ++s); T.push({ v, P, x, sx: M.get(x), s: M.get(v) }); tot += M.get(v); } const S = T.map((t) => t.v).sort((a, b) => M.get(a) - M.get(b) || a - b), answer = S[k - 1], n = T.length, sm = n <= 8 && T.every((t) => t.P.length <= 24), wk = T.reduce((a, t) => a + t.P.length, 0);
    push(0, ["Xếp các số theo số bước về 1", "Sort numbers by their steps down to 1"], [`Số chẵn thì <b>chia đôi</b>, số lẻ thì <b>nhân 3 cộng 1</b>, tới khi về 1. Xếp các số ${num(lo)}…${num(hi)} theo số bước, bằng nhau thì số nhỏ trước. Hỏi số thứ <b>${num(k)}</b>.`, `Even: <b>halve</b>. Odd: <b>times 3 plus 1</b>. Go on until 1. Sort ${numE(lo)}…${numE(hi)} by the number of steps, ties by value. Which one is number <b>${numE(k)}</b>?`], { n: 0 });
    push(0, [`Là số ${num(answer)}`, `It is ${numE(answer)}`], sm ? [`Thứ tự: ${S.join(", ")}.`, `The order: ${S.join(", ")}.`] : ["Sau khi xếp.", "After sorting."], { n, so: 1 });
    push(1, ["Số nào cũng đi hết đường về 1?", "Walk every number all the way to 1?"], [`Đúng, nhưng <b>đi lại cùng một đoạn đường</b> nhiều lần: tổng cộng ${num(tot)} bước. Các đường đi nhập vào nhau rất sớm.`, `Correct, but the <b>same stretch is walked</b> over and over: ${numE(tot)} step${es(tot)} in total. The walks merge very early.`], { n: 0 });
    push(2, ["Ghi nhớ mọi số đã đi qua", "Remember every number passed"], ["Gặp một số <b>đã biết số bước</b> thì dừng luôn. Mỗi số trên đường có số bước hơn số đứng sau nó đúng 1.", "On meeting a number with a <b>known step count</b>, stop. Each number on the way needs one step more than the next."], { n: 0, lines: [0, 1, 2] });
    if (sm) { T.forEach((t, i) => push(2, t.P.length ? [`${t.v}: ${t.s} bước`, `${t.v}: ${t.s} step${es(t.s)}`] : [`${t.v}: đã biết, ${t.s} bước`, `${t.v}: known, ${t.s} step${es(t.s)}`], t.P.length ? [`Đi ${t.P.length} bước thì gặp <b>${t.x}</b>, đã biết còn ${t.sx} bước. ${t.P.length} + ${t.sx} = <b>${t.s}</b>.`, `After ${t.P.length} step${es(t.P.length)} we meet <b>${t.x}</b>, known to need ${t.sx}. ${t.P.length} + ${t.sx} = <b>${t.s}</b>.`] : t.v === 1 ? ["Đang ở 1 rồi.", "Already at 1."] : ["Một đường đi trước đã qua số này. Không phải đi bước nào.", "An earlier walk passed here. No steps to take."], { n: i + 1, i, lines: t.P.length ? [1, 2] : [1] })); } else push(2, ["Tính số bước cho từng số", "Find the steps of each number"], ["Mỗi số trên đường chỉ tính một lần.", "Each number on the way is computed once."], { n: 0, lines: [1, 2] });
    push(2, ["Xếp theo số bước, rồi theo giá trị", "Sort by steps, then by value"], [`Lấy số thứ ${num(k)}.${sm ? ` Tất cả chỉ đi ${num(wk)} bước thay vì ${num(tot)}.` : ""}`, `Take number ${numE(k)}.${sm ? ` Only ${numE(wk)} step${es(wk)} walked instead of ${numE(tot)}.` : ""}`], { n, so: 1, lines: [3, 4] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Đi: mỗi số một lần. Xếp m số: <b>O(m log m)</b>.", "Walking: each number once. Sorting m numbers: <b>O(m log m)</b>."], ["Nhiều đường đi <b>nhập vào nhau</b>? Ghi nhớ kết quả ở những chỗ đã qua.", "Many walks <b>merge</b>? Remember the results along the way."], { n, so: 1, lines: [4] });
    return { answer, steps, T: sm ? T : [], S: sm ? S : [], k, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { T, S, k, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const n = T.length, sw = 56, u = Math.min(52, (W - sw - 8) / n), x0 = Math.max(sw, W / 2 - (n * u) / 2 + 20), y1 = y + 20, y2 = y1 + 36; g.text("l0", x0 - 8, y1, ["số", "number"], { size: 13.5, c: "soft", a: "end" }); g.text("l1", x0 - 8, y2, ["bước", "steps"], { size: 13.5, c: "soft", a: "end" }); T.forEach((t, i) => { const p = st.so ? S.indexOf(t.v) : i, x = x0 + (p + 0.5) * u, on = st.i === i, hit = st.so && t.v === answer; g.box("v" + i, x, y1, u - 6, 32, { t: String(t.v), size: 16.5, bold: true, r: 7, c: hit ? "g2" : on ? "g1" : "g0", fill: "tint", on: on || !!hit }); g.box("s" + i, x, y2, u - 6, 28, { t: i < st.n ? String(t.s) : "", size: 15, bold: true, r: 7, c: i < st.n ? (hit ? "g2" : "g3") : "line", fill: i < st.n ? "tint" : "pane", dash: i >= st.n }); }); y = y2 + 24; if (st.so) { const x = x0 + (k - 0.5) * u; g.text("ar", x, y + 6, "▲", { size: 14, c: "g2" }); y += 20; } if (st.i != null) { const t = T[st.i]; y += 2; if (t.P.length) chips("p", t.P.map(String).concat([String(t.x)]), (v, i) => (i === t.P.length ? "g2!" : i === 0 ? "g1" : "g0"), { size: 14, h: 27, min: 30 }); chips("q", [g.t([`${t.x}: còn ${t.sx} bước`, `${t.x}: ${t.sx} step${t.sx === 1 ? "" : "s"} left`])], () => "g2", { size: 14, h: 27 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
