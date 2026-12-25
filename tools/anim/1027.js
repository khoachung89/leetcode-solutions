const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1027, Longest Arithmetic Subsequence. An evenly spaced run is fixed by where it ends and by its step. So every number keeps a small table: for each step, the longest run ending here. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 3, 6, 1, 9, 12, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[20, 1, 15, 3, 10, 5, 8]] },
    ex1: { name: ["Đều nhau hết", "All equal"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(0, 12))];
  },
  code: [
    ["với mỗi i, với mỗi j < i:", "for each i, for each j < i:"],
    ["    d = a[i] − a[j]", "    d = a[i] − a[j]"],
    ["    dài[i][d] = lớn hơn của     (dài[i][d], dài[j][d] + 1),     dài[j][d] chưa có thì coi là 1", "    len[i][d] = the larger of     (len[i][d], len[j][d] + 1),     a missing len[j][d] counts as 1"],
    ["trả về số lớn nhất trong các bảng", "return the largest number in the tables"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = A.map(() => new Map()), F = A.map(() => new Map()); let answer = Math.min(n, 2), be = null; const S = []; for (let i = 0; i < n; i++) { const o = []; for (let j = 0; j < i; j++) { const d = A[i] - A[j], l = (T[j].get(d) || 1) + 1; if (n <= 10) o.push([j, d, l]); if (l > (T[i].get(d) || 0)) { T[i].set(d, l); F[i].set(d, j); if (l > answer || !be) { answer = Math.max(answer, l); be = [i, d]; } } } S.push(o); } const ch = (i, d) => { const c = []; while (i !== undefined) { c.unshift(i); i = F[i].get(d); } return c; }, B = be ? ch(...be) : [0, 1], sm = n <= 9 && Math.max(...A) < 1000, d0 = A[1] - A[0], gd = [0]; A.forEach((v, i) => { if (i && v - A[gd.at(-1)] === d0) gd.push(i); }); const bi = S.map((o, i) => { if (!o.length) return null; const m = o.reduce((a, b) => (b[2] > a[2] ? b : a)); return m; }), sg = (x) => num(x), se = (x) => numE(x), ls = (c) => c.map((i) => A[i]).join(", ");
    push(0, ["Dãy con cách đều dài nhất", "The longest evenly spaced subsequence"], ["Chọn vài số, giữ thứ tự, sao cho hai số liền nhau trong dãy chọn <b>luôn chênh cùng một lượng</b>.", "Choose some numbers, order kept, so that neighbours in the choice <b>always differ by the same amount</b>."], {});
    push(0, [`Dài nhất: ${num(answer)} số`, `The longest: ${numE(answer)} numbers`], sm ? [`${ls(B)}: mỗi bước ${sg(be[1])}.`, `${ls(B)}: each step is ${se(be[1])}.`] : ["Xem các bước sau.", "See the next steps."], { c: B, ok: 1 });
    push(1, ["Lấy hai số đầu để biết bước nhảy?", "Take the step from the first two?"], sm ? [`Bước ${sg(d0)} chỉ cho dãy ${ls(gd)}: <b>${gd.length} số</b>${gd.length < answer ? ". Dãy dài nhất có thể bắt đầu và nhảy khác hẳn." : ", lần này trúng. Nhưng dãy dài nhất có thể bắt đầu ở bất cứ đâu."}`, `A step of ${se(d0)} only gives ${ls(gd)}: <b>${gd.length} numbers</b>${gd.length < answer ? ". The longest may start elsewhere with another step." : ", right this time. But the longest may start anywhere."}`] : ["Dãy dài nhất có thể bắt đầu ở bất cứ đâu, với bất cứ bước nào.", "The longest may start anywhere, with any step."], { c: gd, bad: gd.length < answer });
    push(2, ["Số cuối và bước nhảy là đủ", "The last number and the step suffice"], ["Bỏ số cuối đi, phần còn lại vẫn cách đều <b>cùng bước d</b>. Vậy mỗi số giữ một bảng: với bước d, dãy dài nhất kết thúc ở đây.", "Drop the last number and the rest is still even with <b>the same step d</b>. So each number keeps a table: for step d, the longest run ending here."], {});
    if (sm) for (let i = 1; i < n; i++) { const [j, d, l] = bi[i]; push(2, [`Số ${A[i]}: tốt nhất dài ${l}, bước ${sg(d)}`, `Number ${A[i]}: best length ${l}, step ${se(d)}`], l > 2 ? [`Số ${A[j]} đã có dãy dài ${l - 1} với bước ${sg(d)}, nối thêm ${A[i]}: <b>${ls(ch(i, d))}</b>.`, `${A[j]} already ends a run of ${l - 1} with step ${se(d)}. Add ${A[i]}: <b>${ls(ch(i, d))}</b>.`] : ["Chưa nối được vào dãy nào, chỉ tạo các cặp mới dài 2.", "It extends no run yet, it only forms new pairs of length 2."], { i, c: ch(i, d), o: S[i], lines: [0, 1, 2] }); } else push(2, ["Xét mọi cặp (j, i)", "Go through all pairs (j, i)"], [`${num((n * (n - 1)) / 2)} cặp.`, `${numE((n * (n - 1)) / 2)} pair${es((n * (n - 1)) / 2)}.`], { lines: [0, 1, 2] });
    end([`Dãy cách đều dài nhất có <b>${num(answer)}</b> số.`, `The longest even run has <b>${numE(answer)}</b> numbers.`], ["Mỗi cặp tra bảng một lần: <b>O(n²)</b>.", "One look-up per pair: <b>O(n²)</b>."], ["Trạng thái chưa đủ để nối tiếp? <b>Thêm một thông tin</b> (ở đây là bước nhảy) vào bảng.", "State not enough to go on? <b>Add one more fact</b> to the table, here the step."], { c: B, ok: 1 });
    return { answer, steps, A: sm ? A : [], n, sm, answer };
  },

  draw(st, g, { A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(50, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, cy = y + 74, c = st.bad ? "red" : "g2", on = new Set(st.c || []); (st.c || []).forEach((i, k) => { if (!k) return; const j = st.c[k - 1], last = st.i === i; g.line("a" + j + "." + i, X(j) + 4, cy - 20, X(i) - 4, cy - 20, { c: last ? "g1" : c, w: 3, bend: Math.min(46, 14 + (i - j) * 10), arrow: true }); }); A.forEach((v, i) => { g.box("c" + i, X(i), cy, u - 6, 36, { t: String(v), size: Math.max(11, Math.min(17, ((u - 10) / String(v).length) * 1.6)), bold: true, r: 7, c: st.i === i ? "g1" : on.has(i) ? c : st.i != null && i > st.i ? "line" : "g0", fill: st.i != null && i > st.i ? "pane" : "tint", on: st.i === i || on.has(i) }); }); y = cy + 28; if (st.o) { const mx = Math.max(...st.o.map((q) => q[2])); chips("op", st.o.map(([j, d, l]) => g.t(["từ ", "from "]) + A[j] + ": d = " + String(d).replace("-", "−") + g.t([", dài ", ", len "]) + l), (v, q) => (st.o[q][2] === mx && mx > 2 ? "g2!" : "soft"), { size: 12.5, h: 25 }); } }
    if (st.done) ans([`${answer} số`, `${answer} numbers`]);
    g.text("floor", 0, y, "");
  },
};
