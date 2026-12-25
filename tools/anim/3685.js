const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3685, Subsequence Sum After Capping Elements. A cap x keeps the smaller values and turns all the rest into identical copies of x. As x grows, values only join the small group, so one table of reachable sums serves every cap. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and targets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 3, 5, 3], 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 2, 4], 5] },
    ex1: { name: ["Mục tiêu quá lớn", "The target is too large"], input: [[2, 2], 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6); return [arr(n, () => r(1, n)), r(1, 12)];
  },
  code: [
    ["sắp nums tăng dần,   tới được = {0},   i = 0", "sort nums,   reach = {0},   i = 0"],
    ["với x = 1 → n:", "for x = 1 → n:"],
    ["    khi nums[i] < x:   thêm nums[i] vào bảng tổng tới được,   i += 1", "    while nums[i] < x:   add nums[i] to the reachable sums,   i += 1"],
    ["    n − i số còn lại đều thành x", "    the other n − i values all become x"],
    ["    đúng nếu có j ≤ n − i  mà  k − j · x  tới được", "    true if some j ≤ n − i  has  k − j · x  reachable"],
    ["return các câu trả lời", "return all answers"],
  ],

  record([A0, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A0.length, A = [...A0].sort((a, b) => a - b), answer = [], L = []; let R = new Uint8Array(k + 1); R[0] = 1; let i = 0; const sm = k <= 40 && n <= 12, list = () => (sm ? [...R].map((v, j) => (v ? j : -1)).filter((v) => v >= 0) : []); for (let x = 1; x <= n; x++) { const add = []; while (i < n && A[i] < x) { for (let q = k; q >= A[i]; q--) if (R[q - A[i]]) R[q] = 1; add.push(A[i]); i++; } let ok = false, hj = -1; const T = []; for (let j = 0; j <= n - i && j * x <= k; j++) { if (j < 14) T.push(k - j * x); if (R[k - j * x]) { ok = true; hj = j; break; } } answer.push(ok); if (L.length < 10) L.push({ x, i, add, ok, hj, T, R: list() }); } const cap = (x) => A.map((v) => Math.min(v, x)), yn = (v, e) => (e ? (v ? "true" : "false") : v ? "đúng" : "sai"), q2 = L.find((q) => q.ok) || L[0];
    push(0, ["Cắt mọi số xuống tối đa x", "Cap every number at x"], [`Với mỗi x từ 1 đến ${n}: thay số lớn hơn x bằng x. Có dãy con nào <b>tổng đúng ${num(k)}</b> không?`, `For each x from 1 to ${n}: replace larger numbers by x. Does some subsequence <b>sum to exactly ${numE(k)}</b>?`], { x: q2.x });
    push(0, ["Trả lời riêng cho từng x", "One answer for each x"], [`<b>${answer.slice(0, 8).map((v) => yn(v)).join(", ")}${n > 8 ? ", …" : ""}</b>.`, `<b>${answer.slice(0, 8).map((v) => yn(v, 1)).join(", ")}${n > 8 ? ", …" : ""}</b>.`], { x: q2.x, t: n });
    push(1, ["Làm lại bài tổng con cho mỗi x?", "Redo subset sum for each x?"], ["4.000 lần, mỗi lần 4.000 · 4.000 bước: <b>64 tỉ</b>.", "4,000 times 4,000 · 4,000 steps: <b>64 billion</b>."], { x: q2.x });
    push(1, ["x lớn hơn thì dễ hơn?", "Does a larger x make it easier?"], answer.some((v, j) => j && answer[j - 1] && !v) ? [`Không. Ở đây x = ${answer.findIndex((v, j) => j && answer[j - 1] && !v)} được mà x = ${answer.findIndex((v, j) => j && answer[j - 1] && !v) + 1} thì không. <b>Phải xét từng x</b>.`, `No. Here x = ${answer.findIndex((v, j) => j && answer[j - 1] && !v)} works but x = ${answer.findIndex((v, j) => j && answer[j - 1] && !v) + 1} does not. <b>Every x needs a look</b>.`] : ["Không chắc. Số to hơn có thể <b>nhảy qua</b> đúng tổng cần. Phải xét từng x.", "Not always. Larger numbers may <b>jump over</b> the needed sum. Every x needs a look."], { x: q2.x });
    push(2, ["Sắp xếp, chia hai nhóm", "Sort, then two groups"], ["Số <b>nhỏ hơn x</b> giữ nguyên. Số còn lại <b>đều thành x</b>, giống hệt nhau.", "Numbers <b>below x</b> stay. All the others <b>become x</b>, identical copies."], { x: q2.x, lines: [0] });
    L.forEach((q) => { push(2, q.add.length ? [`x = ${q.x}: thêm ${q.add.join(", ")} vào bảng`, `x = ${q.x}: add ${q.add.join(", ")} to the table`] : [`x = ${q.x}: bảng không đổi`, `x = ${q.x}: the table stays`], [`${q.add.length ? "Chỉ thêm <b>một lần duy nhất</b>." : "Không có số nào mới nhỏ hơn x."} Có <b>${n - q.i}</b> bản sao của ${q.x}.`, `${q.add.length ? "Added <b>only once</b>, ever." : "No new number is below x."} There ${n - q.i === 1 ? "is" : "are"} <b>${n - q.i}</b> cop${n - q.i === 1 ? "y" : "ies"} of ${q.x}.`], { x: q.x, t: q.x - 1, R: q.R, ad: q.add, lines: [1, 2, 3] }); push(2, q.ok ? [`x = ${q.x}: được`, `x = ${q.x}: yes`] : [`x = ${q.x}: không được`, `x = ${q.x}: no`], q.ok ? [`Dùng ${q.hj} bản sao: ${num(k)} − ${q.hj} · ${q.x} = <b>${num(k - q.hj * q.x)}</b>, có trong bảng.`, `Use ${q.hj} cop${q.hj === 1 ? "y" : "ies"}: ${numE(k)} − ${q.hj} · ${q.x} = <b>${numE(k - q.hj * q.x)}</b>, which is in the table.`] : [`Thử ${num(k)} trừ dần ${q.x}: <b>${q.T.slice(0, 7).join(", ")}</b>, không số nào có trong bảng.`, `${numE(k)} minus copies of ${q.x}: <b>${q.T.slice(0, 7).join(", ")}</b>, none in the table.`], { x: q.x, t: q.x, R: q.R, T: q.T, ok: q.ok, lines: [4] }); });
    end([`<b>[${answer.slice(0, 8).map((v) => yn(v)).join(", ")}${n > 8 ? ", …" : ""}]</b>`, `<b>[${answer.slice(0, 8).map((v) => yn(v, 1)).join(", ")}${n > 8 ? ", …" : ""}]</b>`], ["Mỗi số vào bảng một lần: <b>O(n · k)</b>.", "Each number enters the table once: <b>O(n · k)</b>."], ["Tham số tăng dần mà tập chỉ thêm, không bớt? <b>Dùng chung một bảng</b>.", "A growing parameter that only adds items? <b>Share one table</b>."], { x: n, t: n, lines: [5] });
    return { answer, steps, A, k, n };
  },

  draw(st, g, { A, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const x = st.x, c = Math.min(46, (W - 10) / n), mx = Math.max(...A), H = 62, X = (i) => W / 2 + (i - (n - 1) / 2) * c, bs = y + H + 4, h = (v) => (H * v) / mx; A.forEach((v, i) => { const m = Math.min(v, x), cp = v >= x; if (v > x) g.box("o" + i, X(i), bs - (h(v) + h(x)) / 2, c - 9, h(v) - h(x), { r: 3, ...look("red~") }); g.box("b" + i, X(i), bs - h(m) / 2, c - 9, h(m), { r: 3, ...look(cp ? "g1" : "g0") }); g.text("v" + i, X(i), bs + 14, m, { size: 16, bold: true, c: cp ? "g1" : "ink" }); }); g.line("cl", X(0) - c / 2, bs - h(x), X(n - 1) + c / 2, bs - h(x), { c: "g1", w: 2, dash: true, layer: 2 }); y = bs + 28;
    chips("k", [`x = ${x}`, [`cần tổng ${k}`, `target ${k}`]], (v, i) => (i ? "g3" : "g1"), { size: 14, h: 26 });
    if (st.R) { note("rn", ["tổng tới được từ các số xanh", "sums reachable from the blue numbers"], { size: 13 }); const S = new Set(st.R), T = st.T || [], hit = st.ok ? T.at(-1) : null, w = Math.min(32, (W - 6) / (k + 1)); for (let v = 0; v <= k; v++) g.box("r" + v, W / 2 + (v - k / 2) * w, y + 14, w - 3, 26, { t: v, size: Math.min(14, w * 0.52), bold: S.has(v), r: 4, ...look(v === hit ? "g2#" : T.includes(v) ? "red!" : S.has(v) ? "g0" : "-") }); y += 36; }
    if (st.t) { note("an", ["câu trả lời cho x = 1, 2, …", "answers for x = 1, 2, …"], { size: 13 }); chips("z", answer.map((v, i) => (i < st.t ? (v ? "✓" : "✗") : "?")), (v, i) => (i >= st.t ? "~" : (answer[i] ? "g2" : "red") + (!st.done && i === st.x - 1 ? "!" : "")), { size: 15, min: 34, h: 28 }); }
    if (st.done) ans("[" + answer.map((v) => (v ? "true" : "false")).join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
