const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3047, Find the Largest Area of Square Inside Two Rectangles. A square inside two rectangles lies in their overlap, which is again a rectangle. Take the larger left and lower edges and the smaller right and upper edges; the best square there has the shorter side. Viewers play, pause, step or scrub, switch language, change speed and try random a few rectangles on a plane.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1], [3, 2], [4, 3]], [[5, 5], [9, 6], [8, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1], [2, 2], [3, 1]], [[3, 3], [4, 4], [6, 6]]] },
    ex1: { name: ["Chỉ chạm cạnh nhau", "Only touching edges"], input: [[[1, 1], [3, 1]], [[3, 3], [5, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 4), A = arr(n, () => [r(1, 5), r(1, 4)]); return [A, A.map(([x, y]) => [x + r(1, 5), y + r(1, 4)])];
  },
  code: [
    ["cạnh = 0", "side = 0"],
    ["với mỗi cặp hình chữ nhật i, j:", "for each pair of rectangles i, j:"],
    ["    rộng = min(phải) − max(trái)", "    w = min(right) − max(left)"],
    ["    cao = min(trên) − max(dưới)", "    h = min(top) − max(bottom)"],
    ["    cạnh = max(cạnh, min(rộng, cao))          (âm hoặc 0: không có phần chung)", "    side = max(side, min(w, h))          (0 or below: no overlap)"],
    ["trả về cạnh × cạnh", "return side × side"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 5 && B.flat().every((v) => v <= 24), T = []; let best = 0, W0 = null; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const l = Math.max(A[i][0], A[j][0]), b = Math.max(A[i][1], A[j][1]), w = Math.min(B[i][0], B[j][0]) - l, h = Math.min(B[i][1], B[j][1]) - b, q = Math.min(w, h), up = q > best; if (up) { best = q; W0 = { i, j, l, b, w, h, q }; } if (sm) T.push({ i, j, l, b, w, h, q, up, s: best }); } const answer = best * best, nm = (i) => "ABCDE"[i];
    push(0, ["Hình vuông nằm trong hai hình", "A square inside two rectangles"], ["Tìm hình vuông <b>lớn nhất</b> nằm trọn trong phần chung của ít nhất hai hình chữ nhật.", "Find the <b>largest</b> square lying in the overlap of at least two rectangles."], {});
    push(0, answer ? [`Cạnh lớn nhất là ${num(best)}`, `The largest side is ${numE(best)}`] : ["Không có hai hình nào chồng nhau", "No two rectangles overlap"], answer ? [`Diện tích là <b>${num(answer)}</b>.`, `The area is <b>${numE(answer)}</b>.`] : ["Đáp án là <b>0</b>.", "The answer is <b>0</b>."], sm ? { W: W0, sq: true } : {});
    push(1, ["Phải xét cả ba, bốn hình cùng lúc?", "Must we check three or four at once?"], ["Không: phần chung của ba hình <b>nằm trong</b> phần chung của hai hình. Xét từng cặp là đủ.", "No: the overlap of three <b>lies inside</b> the overlap of two. Pairs are enough."], {});
    push(2, ["Phần chung cũng là hình chữ nhật", "The overlap is a rectangle too"], ["Trái và dưới lấy <b>số lớn hơn</b>, phải và trên lấy <b>số nhỏ hơn</b>.", "Take the <b>larger</b> left and bottom, the <b>smaller</b> right and top."], { s: 0, lines: [0, 1] });
    T.forEach((t) => push(2, t.q > 0 ? [`${nm(t.i)} và ${nm(t.j)}: chung ${t.w} × ${t.h}`, `${nm(t.i)} and ${nm(t.j)}: overlap ${t.w} × ${t.h}`] : [`${nm(t.i)} và ${nm(t.j)}: không chồng nhau`, `${nm(t.i)} and ${nm(t.j)}: no overlap`], t.q > 0 ? [`Hình vuông lớn nhất có cạnh min(${t.w}, ${t.h}) = <b>${t.q}</b>${t.up ? ", tốt hơn" : ", không hơn"}.`, `The largest square has side min(${t.w}, ${t.h}) = <b>${t.q}</b>${t.up ? ", better" : ", no better"}.`] : [`Rộng ${num(t.w)}, cao ${num(t.h)}: có số <b>không dương</b>.`, `Width ${numE(t.w)}, height ${numE(t.h)}: one is <b>not positive</b>.`], { i: t.i, j: t.j, W: t.q > 0 ? t : null, sq: true, eq: [t.w, t.h].map((v) => num(v)), pos: t.q > 0, s: t.s, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Xét mọi cặp", "Check all pairs"], ["Mỗi cặp chỉ tốn vài phép tính.", "Each pair takes a few operations."], { lines: [1, 2, 3, 4] });
    end([`Diện tích lớn nhất: <b>${num(answer)}</b>.`, `The largest area: <b>${numE(answer)}</b>.`], ["Xét mọi cặp: <b>O(n²)</b>.", "All pairs: <b>O(n²)</b>."], ["Phần chung của các khoảng: <b>max</b> các đầu trái, <b>min</b> các đầu phải.", "Overlap of ranges: <b>max</b> of the starts, <b>min</b> of the ends."], sm ? { W: W0, sq: true, s: best, lines: [5] } : { lines: [5] });
    return { answer, steps, A, B, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, B, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(tọa độ quá lớn để vẽ)", "(coordinates too large to draw)"]); else { const mx = Math.max(...B.map((p) => p[0])) + 0.5, my = Math.max(...B.map((p) => p[1])) + 0.5, u = Math.min(32, (W - 40) / mx, 210 / my), x0 = W / 2 - mx * u / 2 + 6, yb = y + my * u + 2, X = (v) => x0 + v * u, Y = (v) => yb - v * u, co = ["g0", "g3", "g4", "g1", "ink"], rc = (k, l, b, w, h, o) => g.box(k, X(l + w / 2), Y(b + h / 2), w * u, h * u, { t: "", r: 2, ...o }); g.line("ax", X(0), yb, X(mx), yb, { c: "soft", w: 1.4 }); g.line("ay", X(0), yb, X(0), Y(my), { c: "soft", w: 1.4 }); for (let v = 1; v <= mx; v++) g.text("tx" + v, X(v), yb + 11, v, { size: 11.5 }); for (let v = 1; v <= my; v++) g.text("ty" + v, X(0) - 10, Y(v), v, { size: 11.5 }); const w = st.W, pair = st.i != null ? [st.i, st.j] : w ? [w.i, w.j] : null; A.forEach(([a, b], i) => { const on = !pair || pair.includes(i); rc("r" + i, a, b, B[i][0] - a, B[i][1] - b, { ...look(co[i % 5] + (on ? "" : "-")), fill: "none", on: !!pair && on }); }); if (w) { rc("ov", w.l, w.b, w.w, w.h, { ...look("g1") }); rc("sq", w.l, w.b, w.q, w.q, { ...look("g2#") }); } A.forEach(([a, b], i) => g.text("nm" + i, X(a) + 10 + 13 * A.filter((q, z) => z < i && q[0] === a && B[z][1] === B[i][1]).length, Y(B[i][1]) + 10, "ABCDE"[i], { size: 14, bold: true, c: !pair || pair.includes(i) ? co[i % 5] : "soft", layer: 2 })); y = yb + 24; if (st.eq) chips("e", [[`rộng: ${st.eq[0]}`, `width: ${st.eq[0]}`], [`cao: ${st.eq[1]}`, `height: ${st.eq[1]}`]], () => (st.pos ? "g1" : "red"), { size: 14 }); if (st.s != null) chips("z", [[`cạnh lớn nhất: ${st.s}`, `largest side: ${st.s}`]], () => "g2", { size: 14 }); }
    if (st.done) ans([`diện tích ${out}`, `area ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
