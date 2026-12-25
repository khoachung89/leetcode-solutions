const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3075, Maximize Happiness of Selected Children. Whoever is picked in turn i has lost exactly i points, no matter who it is. The penalties 0, 1, 2 are fixed, so the largest values should take the smallest penalties. Viewers play, pause, step or scrub, switch language, change speed and try random a few children and a number of picks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 2, 7, 3, 6], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], 2] },
    ex1: { name: ["Ai cũng chỉ có 1 điểm", "Everyone has one point"], input: [[1, 1, 1, 1], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 8); return [arr(n, () => r(1, 10)), r(1, n)];
  },
  code: [
    ["sắp xếp giảm dần,     tổng = 0", "sort from large to small,     total = 0"],
    ["với i từ 0 tới k − 1:", "for i from 0 to k − 1:"],
    ["    được = h[i] − i          (đã chờ i lượt nên mất i điểm)", "    gain = h[i] − i          (it waited i turns and lost i points)"],
    ["    được ≤ 0:   dừng", "    gain ≤ 0:   stop"],
    ["    tổng += được", "    total += gain"],
    ["trả về tổng", "return total"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => b - a), n = S.length, sm = n <= 9 && S[0] <= 40, T = []; let answer = 0, z = -1; for (let i = 0; i < k; i++) { const v = S[i] - i; if (v <= 0) { z = i; break; } answer += v; if (sm) T.push({ i, v, t: answer }); }
    push(0, [`Chọn ${num(k)} em, mỗi lượt một em`, `Pick ${numE(k)} child${k === 1 ? "" : "ren"}, one per turn`], ["Sau mỗi lượt, các em <b>chưa được chọn mất 1 điểm</b> (không xuống dưới 0). Lấy tổng lớn nhất.", "After each turn everyone <b>not picked loses 1 point</b> (never below 0). Get the largest total."], { L: sm ? A : null, r: -1 });
    push(0, [`Tổng lớn nhất là ${num(answer)}`, `The largest total is ${numE(answer)}`], ["Phần nét đứt là điểm đã mất khi chờ.", "The dashed part was lost while waiting."], { L: sm ? S : null, r: T.length });
    push(1, ["Thử mọi thứ tự chọn?", "Try every order?"], ["Số cách chọn và xếp thứ tự <b>nhiều vô kể</b>.", "The ways to pick and order are <b>countless</b>."], { L: sm ? A : null, r: -1 });
    push(2, ["Lượt thứ i luôn mất đúng i điểm", "Turn i always costs i points"], ["Mức phạt 0, 1, 2, … <b>cố định</b>. Hãy ghép em <b>nhiều điểm nhất</b> với mức phạt <b>nhỏ nhất</b>.", "The penalties 0, 1, 2, … <b>are fixed</b>. Give the <b>largest</b> value the <b>smallest</b> one."], { L: sm ? S : null, r: -1, t: 0, lines: [0] });
    T.forEach((t) => push(2, [`Lượt ${t.i}: ${S[t.i]} − ${t.i} = ${num(t.v)}`, `Turn ${t.i}: ${S[t.i]} − ${t.i} = ${numE(t.v)}`], t.i ? [`Em này đã chờ ${t.i} lượt. Tổng là <b>${num(t.t)}</b>.`, `This child waited ${t.i} turn${es(t.i)}. The total is <b>${numE(t.t)}</b>.`] : ["Em đầu tiên <b>không mất điểm nào</b>.", "The first one <b>loses nothing</b>."], { L: S, r: t.i + 1, i: t.i, t: t.t, lines: [1, 2, 4] })); if (!sm) push(2, ["Chọn từ lớn tới nhỏ", "Pick from large to small"], ["Mỗi lượt trừ thêm 1.", "Each turn loses one more."], { lines: [1, 2, 3, 4] });
    if (sm && z >= 0) push(2, [`Lượt ${z}: ${S[z]} − ${z} không còn gì`, `Turn ${z}: ${S[z]} − ${z} leaves nothing`], ["Các em sau còn ít hơn nữa, <b>dừng sớm</b>.", "Those after it have even less, <b>so stop</b>."], { L: S, r: z, z, t: answer, lines: [2, 3] });
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest total is <b>${numE(answer)}</b>.`], ["Chủ yếu là sắp xếp: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Phạt theo lượt là cố định? <b>Lớn nhất đi trước</b>.", "Is the penalty fixed by turn? Let <b>the largest go first</b>."], { L: sm ? S : null, r: T.length, t: answer, lines: [5] });
    return { answer, steps, A, k, n, sm, mx: sm ? S[0] : 1, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, k, n, sm, mx, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const L = st.L, H = 130, u = Math.min(42, (W - 20) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + H + 6, h = (v) => (v / mx) * H, cur = st.i != null; L.forEach((v, i) => { const lost = st.r < 0 ? 0 : i < st.r ? i : cur ? Math.min(v, st.i) : st.z != null ? Math.min(v, st.z) : 0, w = v - lost, pk = i < st.r, k = pk ? (i === st.i ? "g2!" : "g2") : st.r < 0 || cur || st.z != null ? (i === st.z ? "red!" : "g0") : "-"; if (lost) g.box("gh" + i, X(i), yb - h(v) + h(lost) / 2, u - 6, h(lost), { t: "", r: 4, ...look("red~") }); if (w) g.box("b" + i, X(i), yb - h(w) / 2, u - 6, h(w), { t: "", r: 4, ...look(k) }); g.text("v" + i, X(i), yb + 12, pk || cur || st.z != null ? w : v, { size: 16, bold: true, c: k === "-" ? "soft" : "ink" }); }); y = yb + 24; if (st.t != null) chips("t", [[`tổng: ${st.t}`, `total: ${st.t}`]], () => "g4"); }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
