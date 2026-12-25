const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3572, Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values. Two items with the same x can never go together, so each x keeps only its largest y. The awkward rule is gone, and the answer is the three largest that remain. Viewers play, pause, step or scrub, switch language, change speed and try random paired arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 3, 4, 2, 3, 4], [9, 4, 8, 5, 3, 7, 2, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 3, 2], [5, 3, 4, 6, 2]] },
    ex1: { name: ["Không đủ ba giá trị x", "Fewer than three x values"], input: [[1, 2, 1, 2], [4, 5, 6, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9); return [arr(n, () => r(1, 5)), arr(n, () => r(1, 12))];
  },
  code: [
    ["tốt = bảng rỗng      (x → y lớn nhất)", "best = empty map      (x → largest y)"],
    ["với mỗi cặp (x, y):", "for each pair (x, y):"],
    ["    nếu y > tốt[x]:   tốt[x] = y", "    if y > best[x]:   best[x] = y"],
    ["nếu có ít hơn ba x khác nhau:   return −1", "if there are fewer than three different x:   return −1"],
    ["return tổng ba giá trị lớn nhất trong tốt", "return the sum of the three largest values in best"],
  ],

  record([X, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = X.length, B = new Map(), T = []; X.forEach((x, i) => { const o = B.get(x), up = o === undefined || V[i] > V[o]; if (up) B.set(x, i); if (T.length < 14) T.push({ i, x, v: V[i], up, o: o === undefined ? null : V[o], b: [...B] }); }); const L = [...B].sort((a, b) => V[b[1]] - V[a[1]]), ok = L.length >= 3, tp = ok ? L.slice(0, 3).map((q) => q[1]) : [], answer = ok ? tp.reduce((a, i) => a + V[i], 0) : -1, s3 = [...V.keys()].sort((a, b) => V[b] - V[a]).slice(0, 3), dup = new Set(s3.map((i) => X[i])).size < 3;
    push(0, ["Chọn ba cột có x khác nhau", "Pick three columns with different x"], ["Màu và số bên dưới là <b>x</b>, chiều cao là <b>y</b>. Muốn tổng y lớn nhất.", "Color and the label below are <b>x</b>, the height is <b>y</b>. Make the sum of y largest."], {});
    push(0, ok ? [`Tổng lớn nhất: ${num(answer)}`, `The largest sum: ${numE(answer)}`] : ["Ở đây không chọn được", "Here it is impossible"], ok ? [`${tp.map((i) => num(V[i])).join(" + ")} = <b>${num(answer)}</b>.`, `${tp.map((i) => numE(V[i])).join(" + ")} = <b>${numE(answer)}</b>.`] : [`Chỉ có ${L.length} giá trị x khác nhau: trả về <b>−1</b>.`, `There ${L.length === 1 ? "is" : "are"} only ${L.length} different x: return <b>−1</b>.`], ok ? { tp } : {});
    push(1, ["Lấy ba y lớn nhất?", "Take the three largest y?"], dup ? [`Là ${s3.map((i) => num(V[i])).join(", ")}, nhưng trong đó có <b>x trùng nhau</b>.`, `Those are ${s3.map((i) => numE(V[i])).join(", ")}, but some <b>share the same x</b>.`] : ["Ở đây may mắn được, nhưng thường chúng <b>trùng x</b>.", "It works here by luck, but often they <b>share an x</b>."], { bad: s3 });
    push(1, ["Thử mọi bộ ba?", "Try every three?"], ["Số bộ ba tăng theo <b>n³</b>.", "Triples grow as <b>n³</b>."], {});
    push(2, ["Mỗi x chỉ cần một đại diện", "Each x needs just one candidate"], ["Hai cột cùng x không bao giờ đi chung. Vậy chỉ giữ cột <b>cao nhất</b> của mỗi x.", "Two columns with the same x never go together. So keep only the <b>tallest</b> for each x."], { b: [], i: -1, lines: [0] });
    T.forEach((t) => push(2, [`x = ${num(t.x)}, y = ${num(t.v)}: ${t.up ? "giữ lại" : "bỏ"}`, `x = ${numE(t.x)}, y = ${numE(t.v)}: ${t.up ? "keep" : "drop"}`], t.o == null ? ["x này <b>mới gặp lần đầu</b>.", "This x is <b>seen for the first time</b>."] : t.up ? [`Cao hơn ${num(t.o)}, <b>thay thế</b>.`, `Taller than ${numE(t.o)}, so it <b>replaces</b> it.`] : [`Không cao hơn ${num(t.o)} đã có.`, `Not taller than the ${numE(t.o)} we have.`], { b: t.b, i: t.i, lines: t.up ? [1, 2] : [1] }));
    push(2, ok ? ["Lấy ba đại diện cao nhất", "Take the three tallest candidates"] : ["Không đủ ba đại diện", "Not enough candidates"], ok ? ["Luật x khác nhau giờ <b>tự đúng</b>.", "The different-x rule now <b>holds by itself</b>."] : [`Chỉ có <b>${L.length}</b>.`, `Only <b>${L.length}</b>.`], { b: [...B], i: n, tp, lines: [ok ? 4 : 3] });
    end(ok ? [`Tổng: <b>${num(answer)}</b>.`, `Sum: <b>${numE(answer)}</b>.`] : ["Không đủ ba x: <b>−1</b>.", "Fewer than three x: <b>−1</b>."], ["Một lượt duyệt với bảng băm: gần <b>O(n)</b>.", "One pass with a hash map: about <b>O(n)</b>."], ["Luật cấm trùng khóa? <b>Gom theo khóa</b>, giữ đại diện tốt nhất.", "No repeated keys allowed? <b>Group by key</b> and keep the best of each."], { b: [...B], i: n, tp, lines: [ok ? 4 : 3] });
    return { answer, steps, X, V, n };
  },

  draw(st, g, { X, V, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 14) note("b", ["(quá nhiều cột để vẽ)", "(too many columns to draw)"]); else { const ux = [...new Set(X)], co = (x) => "g" + (ux.indexOf(x) % 5), kp = st.b ? new Set(st.b.map((q) => q[1])) : null, tp = st.tp || [], mc = Math.min(52, (W - 10) / n), big = Math.max(...V) > 9999; y += 20; const q = bars("b", V, 130, (v, i) => (st.bad ? (st.bad.includes(i) ? co(X[i]) + "!" : "-") : st.tp && tp.length ? (tp.includes(i) ? co(X[i]) + "!" : "-") : kp ? (i > st.i ? "" : kp.has(i) ? co(X[i]) + (i === st.i ? "!" : "") : i === st.i ? "red~" : "-") : co(X[i])), { max: mc, size: big ? 8 : undefined }); X.forEach((x, i) => g.text("x" + i, q.X(i), y + 4, big ? x : `x=${x}`, { size: 13, bold: true, c: co(x) })); y += 18; tp.forEach((i) => g.text("s" + i, q.X(i), q.Y(V[i]) - 11, "★", { size: 15, c: co(X[i]) }));
    if (st.b) { note("n", ["y lớn nhất của mỗi x", "largest y for each x"], { size: 13 }); chips("z", st.b.length ? st.b.map(([x, i]) => `x=${x}: ${V[i]}`) : [["trống", "empty"]], (_, j) => (st.b.length ? co(st.b[j][0]) + (tp.includes(st.b[j][1]) || st.b[j][1] === st.i ? "!" : "") : "-"), { size: 14 }); } }
    if (st.done) ans(answer < 0 ? "−1" : [`tổng ${answer}`, `sum ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
