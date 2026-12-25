const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2295, Replace Elements in an Array. All values differ, so a table can tell where each value stands. Every replacement looks up the old value, writes the new one at that place, and moves one line of the table. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a few replacements.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 8, 3], [[8, 6], [5, 9], [2, 5], [9, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 4, 6], [[1, 3], [4, 7], [6, 1]]] },
    ex1: { name: ["Đi một vòng về chỗ cũ", "Around and back again"], input: [[5], [[5, 9], [9, 1], [1, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 6), v = Array.from({ length: 12 }, (_, i) => i + 1); for (let i = 11; i > 0; i--) { const j = r(0, i); [v[i], v[j]] = [v[j], v[i]]; } const a = v.slice(0, n), c = [...a], o = []; for (let q = r(1, 6); q--;) { const i = r(0, n - 1); let b = r(1, 12); while (c.includes(b)) b = r(1, 12); o.push([c[i], b]); c[i] = b; } return [a, o];
  },
  code: [
    ["ở_đâu[giá trị] = vị trí của nó", "where[value] = its position"],
    ["với mỗi thao tác (a → b):", "for each operation (a → b):"],
    ["    i = ở_đâu[a],     xoá dòng a", "    i = where[a],     delete line a"],
    ["    nums[i] = b,     ở_đâu[b] = i", "    nums[i] = b,     where[b] = i"],
    ["trả về nums", "return nums"],
  ],

  record([A, O]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [...A], W1 = new Map(A.map((v, i) => [v, i])), T = [], sm = n <= 8 && O.length <= 12, fm = (q) => q.map((v) => [num(v), numE(v)]), mp = () => (sm ? [...W1].map(([v, i]) => [num(v), numE(v), i, v]) : []); const M0 = mp(); O.forEach(([a, b], z) => { const i = W1.get(a); W1.delete(a); V[i] = b; W1.set(b, i); if (sm) T.push({ z, a, b, i, V: fm(V), M: mp() }); }); const answer = V;
    push(0, ["Thay số này bằng số kia", "Replace one value by another"], ["Mỗi thao tác a → b: số a <b>đang có</b> trong mảng, số b <b>chưa có</b>. Mảng cuối cùng ra sao?", "Each operation a → b: a <b>is</b> in the array, b <b>is not</b>. What is the final array?"], { V: sm ? fm(A) : [], z: 0 });
    push(0, n <= 8 ? [`Kết quả: ${answer.map((v) => num(v)).join(", ")}`, `Result: ${answer.map((v) => numE(v)).join(", ")}`] : [`Xong ${num(O.length)} thao tác`, `All ${numE(O.length)} operations done`], ["Lúc nào các số trong mảng cũng <b>khác nhau</b>.", "At every moment the values are <b>all different</b>."], { V: sm ? fm(answer) : [], z: O.length });
    push(1, ["Mỗi lần dò cả mảng để tìm a?", "Scan the array for a each time?"], ["Mảng 100.000 số và 100.000 thao tác thì tới <b>10 tỉ</b> lượt dò.", "An array of 100,000 and 100,000 operations mean up to <b>10 billion</b> looks."], { V: sm ? fm(A) : [], z: 0 });
    push(2, ["Bảng: giá trị này đang ở đâu?", "A table: where is this value?"], ["Các số khác nhau nên mỗi giá trị có <b>đúng một vị trí</b>.", "Values differ, so each has <b>exactly one position</b>."], { V: sm ? fm(A) : [], z: 0, M: M0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${num(t.a)} → ${num(t.b)}: ở vị trí ${t.i}`, `${numE(t.a)} → ${numE(t.b)}: at position ${t.i}`], [`Tra bảng thấy ngay. Ghi ${num(t.b)} vào, rồi đổi dòng của ${num(t.a)} thành <b>${num(t.b)}: vị trí ${t.i}</b>.`, `The table tells at once. Write ${numE(t.b)}, then turn the line of ${numE(t.a)} into <b>${numE(t.b)}: position ${t.i}</b>.`], { V: t.V, z: t.z + 1, i: t.i, nb: t.b, cur: t.z, M: t.M, lines: [1, 2, 3] })); else push(2, ["Mỗi thao tác một lần tra", "One lookup per operation"], ["Tra vị trí, ghi số mới, đổi một dòng.", "Look up, write, change one line."], { lines: [1, 2, 3] });
    end([n <= 8 ? `Mảng cuối: <b>${answer.map((v) => num(v)).join(", ")}</b>.` : "Đã thay xong.", n <= 8 ? `The final array: <b>${answer.map((v) => numE(v)).join(", ")}</b>.` : "All replaced."], ["Mỗi thao tác O(1): <b>O(n + m)</b>.", "O(1) per operation: <b>O(n + m)</b>."], ["Hay phải hỏi “số này <b>ở đâu</b>”? Lưu bảng giá trị → vị trí.", "Often asking “<b>where</b> is this value”? Keep a value → position table."], { V: sm ? fm(answer) : [], z: O.length, lines: [4] });
    return { answer, steps, A: sm ? fm(A) : [], O: sm ? O.map(([a, b]) => [`${num(a)} → ${num(b)}`, `${numE(a)} → ${numE(b)}`]) : [], n, sm, fin: n <= 5 ? [answer.map((v) => num(v)).join(", "), answer.map((v) => numE(v)).join(", ")] : null };
  },

  draw(st, g, { A, O, n, sm, fin }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const ln = Math.max(...st.V.map((v) => v[1].length)), cw = Math.min(56, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * cw, y1 = y + 18; st.V.forEach((v, i) => { g.box("v" + i, X(i), y1, cw - 6, 34, { t: v, size: ln > 6 ? 11 : ln > 3 ? 13 : 18, bold: true, r: 6, c: st.done ? "g2" : st.i === i ? "g1" : "g0", fill: "tint", on: st.i === i }); g.text("x" + i, X(i), y1 + 27, String(i), { size: 12, c: st.i === i ? "g1" : "soft", bold: st.i === i }); }); y = y1 + 40; note("on", ["các thao tác", "the operations"], { size: 13, c: "soft" }); chips("o", O, (_, i) => (i === st.cur ? "g1!" : i < st.z ? "g2" : ""), { size: 13.5, h: 27 }); if (st.M) { note("mn", ["bảng giá trị: vị trí", "table value: position"], { size: 13, c: "soft" }); chips("m", st.M.map((q) => [`${q[0]}: ${q[2]}`, `${q[1]}: ${q[2]}`]), (_, i) => "g3" + (st.nb != null && st.M[i][3] === st.nb ? "!" : ""), { size: 13.5, h: 27 }); } }
    if (st.done) ans(fin || ["đã thay xong", "all replaced"]);
    g.text("floor", 0, y, "");
  },
};
