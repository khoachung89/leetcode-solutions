const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2420, Find All Good Indices. One pass from the left counts how long the numbers have not gone up; one from the right counts how long they will not go down. A position is good when both counts beside it reach k. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 4, 7, 3, 5, 2, 2, 8, 9], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 1, 1, 3, 4, 1], 2] },
    ex1: { name: ["Không có vị trí nào", "No good position"], input: [[2, 1, 1, 2], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 10); return [arr(n, () => r(1, 9)), r(1, Math.min(3, Math.floor(n / 2)))];
  },
  code: [
    ["xuống[i] = xuống[i − 1] + 1 nếu A[i] ≤ A[i − 1],     không thì 1          (đi từ trái)", "down[i] = down[i − 1] + 1 if A[i] ≤ A[i − 1],     otherwise 1          (from the left)"],
    ["lên[i] = lên[i + 1] + 1 nếu A[i] ≤ A[i + 1],     không thì 1          (đi từ phải)", "up[i] = up[i + 1] + 1 if A[i] ≤ A[i + 1],     otherwise 1          (from the right)"],
    ["với mỗi i từ k tới n − k − 1:", "for each i from k to n − k − 1:"],
    ["    xuống[i − 1] ≥ k   và   lên[i + 1] ≥ k:   i là vị trí tốt", "    down[i − 1] ≥ k   and   up[i + 1] ≥ k:   i is good"],
    ["trả về các vị trí tốt", "return the good positions"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = Array(n).fill(1), U = Array(n).fill(1); for (let i = 1; i < n; i++) if (A[i] <= A[i - 1]) D[i] = D[i - 1] + 1; for (let i = n - 2; i >= 0; i--) if (A[i] <= A[i + 1]) U[i] = U[i + 1] + 1; const answer = [], T = []; for (let i = k; i < n - k; i++) { const a = D[i - 1] >= k, b = U[i + 1] >= k; if (a && b) answer.push(i); if (n <= 13) T.push({ i, a, b, g: a && b, R: [...answer] }); } const sm = n <= 13, W1 = answer.length ? answer[0] : -1;
    push(0, [`${num(k)} số trước và ${num(k)} số sau`, `${numE(k)} before and ${numE(k)} after`], [`Vị trí i <b>tốt</b> khi ${num(k)} số ngay trước <b>không tăng</b> và ${num(k)} số ngay sau <b>không giảm</b>. A[i] thì không xét.`, `Position i is <b>good</b> when the ${numE(k)} just before <b>never rise</b> and the ${numE(k)} just after <b>never fall</b>. A[i] itself is ignored.`], {});
    push(0, answer.length ? [`Có ${num(answer.length)} vị trí tốt`, `${numE(answer.length)} good position${es(answer.length)}`] : ["Không có vị trí tốt", "No good position"], W1 >= 0 && sm ? [`Ví dụ i = ${W1}: trước là ${A.slice(W1 - k, W1).join(", ")}, sau là ${A.slice(W1 + 1, W1 + 1 + k).join(", ")}.`, `For example i = ${W1}: before it ${A.slice(W1 - k, W1).join(", ")}, after it ${A.slice(W1 + 1, W1 + 1 + k).join(", ")}.`] : ["Mỗi bên phải có đủ k số.", "Each side needs k numbers."], { e: W1 >= 0 ? W1 : null, a: true, b: true });
    push(1, ["Mỗi i xem lại cả hai bên?", "Recheck both sides for every i?"], ["Mỗi vị trí mất 2k bước: <b>O(n × k)</b>, tới O(n²) khi k lớn.", "Each position costs 2k steps: <b>O(n × k)</b>, up to O(n²) for large k."], {});
    push(2, ["Đếm đoạn không tăng, từ trái", "Count runs that never rise, from the left"], ["xuống[i]: đoạn <b>kết thúc tại i</b> dài bao nhiêu mà chưa tăng lần nào.", "down[i]: how long the run <b>ending at i</b> is without a rise."], { d: true, lines: [0] });
    push(2, ["Đếm đoạn không giảm, từ phải", "Count runs that never fall, from the right"], ["lên[i]: đoạn <b>bắt đầu tại i</b> dài bao nhiêu mà chưa giảm lần nào.", "up[i]: how long the run <b>starting at i</b> is without a fall."], { d: true, u: true, lines: [1] });
    if (sm) T.forEach((t) => push(2, t.g ? [`i = ${t.i}: tốt`, `i = ${t.i}: good`] : [`i = ${t.i}: không tốt`, `i = ${t.i}: not good`], [`Trước: ${D[t.i - 1]} ${t.a ? "≥" : "<"} ${k}. Sau: ${U[t.i + 1]} ${t.b ? "≥" : "<"} ${k}.`, `Before: ${D[t.i - 1]} ${t.a ? "≥" : "<"} ${k}. After: ${U[t.i + 1]} ${t.b ? "≥" : "<"} ${k}.`], { d: true, u: true, e: t.i, a: t.a, b: t.b, R: t.R, lines: t.g ? [2, 3] : [2] })); else push(2, ["Mỗi vị trí hai phép so", "Two comparisons per position"], ["Nhìn ô ngay trước và ngay sau.", "Look at the cell before and the cell after."], { lines: [2, 3] }); if (sm && !T.length) push(2, ["Không vị trí nào đủ hai bên", "No position has both sides"], ["Mảng quá ngắn so với k.", "The array is too short for k."], { d: true, u: true, lines: [2] });
    end(answer.length && answer.length <= 10 ? [`Vị trí tốt: <b>${answer.join(", ")}</b>.`, `Good positions: <b>${answer.join(", ")}</b>.`] : answer.length ? [`Có <b>${num(answer.length)}</b> vị trí tốt.`, `<b>${numE(answer.length)}</b> good positions.`] : ["Không có vị trí tốt nào.", "No good position."], ["Ba lượt qua mảng: <b>O(n)</b>.", "Three passes over the array: <b>O(n)</b>."], ["Điều kiện ở cả hai phía? <b>Tính trước từ trái và từ phải</b>.", "Conditions on both sides? <b>Precompute from the left and the right</b>."], { d: true, u: true, R: answer, fin: true, lines: [4] });
    return { answer, steps, A, D, U, k0: k, n, sm, big: answer.length <= 10 ? answer.join(", ") : null, na: answer.length };
  },

  draw(st, g, { A, D, U, k0, n, sm, big, na }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const e = st.e, L = (i) => e != null && i < e && i >= e - k0, Rr = (i) => e != null && i > e && i <= e + k0, R = st.R || [], cw = Math.min(40, (W - 56) / n), x = W / 2 + 20, C = bars("v", A, 60, (_, i) => (i === e ? "g1!" : L(i) ? (st.a ? "g2" : "red") : Rr(i) ? (st.b ? "g2" : "red") : st.fin && R.includes(i) ? "g1!" : e != null ? "-" : "g0"), { max: cw, idx: false, x, w: cw * n }); const row = (key, V, f, lab) => { const cy = y + 13; g.text(key + "l", Math.max(22, C.X(0) - C.c / 2 - 20), cy, lab, { size: 12, c: "soft" }); V.forEach((v, i) => g.box(key + i, C.X(i), cy, C.c - 4, 23, { t: String(v), size: 13, bold: true, r: 4, ...look(f(i)) })); y = cy + 15; }; if (st.d) row("d", D, (i) => (i === e - 1 ? (st.a ? "g2!" : "red!") : "g3"), ["xuống", "down"]); if (st.u) row("u", U, (i) => (i === e + 1 ? (st.b ? "g2!" : "red!") : "g4"), ["lên", "up"]); for (let i = 0; i < n; i++) g.text("i" + i, C.X(i), y + 8, String(i), { size: 12, bold: i === e || (st.fin && R.includes(i)), c: i === e || R.includes(i) ? "g1" : "soft" }); y += 20; note("k", [`k = ${k0}${R.length && !st.fin ? `, đã có: ${R.join(", ")}` : ""}`, `k = ${k0}${R.length && !st.fin ? `, found: ${R.join(", ")}` : ""}`], { size: 13, bold: true }); }
    if (st.done) ans(na === 0 ? ["không có", "none"] : big || [`${na} vị trí`, `${na} positions`]);
    g.text("floor", 0, y, "");
  },
};
