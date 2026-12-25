const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1943, Describe the Painting. Add a colour where its stretch starts and subtract it where it ends, then sweep with a running sum. Every endpoint is a cut, even when the sum happens to stay the same there. Viewers play, pause, step or scrub, switch language, change speed and try random painted stretches.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 5, 7], [3, 9, 10], [5, 9, 3], [5, 12, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 4, 5], [4, 7, 7], [1, 7, 9]]] },
    ex1: { name: ["Có khoảng trống", "With a gap"], input: [[[1, 3, 5], [5, 8, 2], [6, 10, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5), c = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5); return [arr(n, () => 0).map((_, i) => { const a = r(1, 10); return [a, a + r(1, 12 - a), c[i]]; })];
  },
  code: [
    ["với mỗi đoạn (đầu, cuối, màu):     hiệu[đầu] + màu,     hiệu[cuối] − màu", "for each stretch (start, end, colour):     delta[start] + colour,     delta[end] − colour"],
    ["tổng = 0,     trước = 0", "total = 0,     previous = 0"],
    ["với mỗi điểm p trong hiệu, tăng dần          (kể cả khi hiệu[p] = 0):", "for each point p in delta, increasing          (even when delta[p] = 0):"],
    ["    tổng > 0:     thêm mảnh [trước, p, tổng]", "    total > 0:     add the piece [previous, p, total]"],
    ["    tổng + hiệu[p],     trước = p", "    total + delta[p],     previous = p"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = new Map(); G.forEach(([a, b, c]) => { m.set(a, (m.get(a) || 0) + c); m.set(b, (m.get(b) || 0) - c); }); const P = [...m.keys()].sort((a, b) => a - b), answer = [], T = []; let t = 0, pr = 0; P.forEach((p) => { if (t > 0) answer.push([pr, p, t]); t += m.get(p); pr = p; T.push({ p, t, k: answer.length }); }); const lo = P[0], hi = P[P.length - 1], n = G.length, sm = n <= 6 && hi - lo <= 16 && Math.max(...G.map((g) => g[2])) <= 99, zero = P.find((p) => m.get(p) === 0 && p !== lo && p !== hi), mg = []; answer.forEach(([a, b, s]) => { const l = mg[mg.length - 1]; if (l && l[1] === a && l[2] === s) l[1] = b; else mg.push([a, b, s]); }); const s = (v) => (v > 0 ? "+" : "") + String(v).replace("-", "−"), D = P.map((p) => [p, s(m.get(p)), m.get(p)]);
    push(0, ["Mô tả bức tranh theo từng mảnh", "Describe the painting piece by piece"], ["Mỗi đoạn tô một màu mang một giá trị. Chỗ chồng nhau thì cộng lại. Cắt thành các mảnh, mỗi mảnh có <b>một tập màu cố định</b>.", "Each stretch adds a colour with a value; overlaps add up. Cut into pieces with <b>one fixed set of colours</b> each."], { k: 0 });
    push(0, [`Có ${num(answer.length)} mảnh`, `${numE(answer.length)} piece${es(answer.length)}`], ["Số trong mỗi mảnh là tổng các màu phủ lên nó.", "The number in each piece is the sum of the colours over it."], { k: answer.length });
    push(1, ["Chỉ cắt khi tổng thay đổi?", "Cut only when the sum changes?"], zero != null ? [`Ở điểm <b>${num(zero)}</b> tổng không đổi, nhưng <b>màu đã khác</b>. Gộp lại là sai.`, `At <b>${numE(zero)}</b> the sum stays the same, but <b>the colours differ</b>. Merging is wrong.`] : ["Ở đây tổng luôn đổi. Nhưng một màu kết thúc đúng lúc màu khác bắt đầu có thể làm <b>tổng y nguyên</b> mà vẫn phải cắt.", "Here it always changes. But one colour ending as another starts may leave <b>the same sum</b>, and we must still cut."], { k: mg.length, R: mg, bad: zero });
    push(2, ["Ghi thay đổi ở hai đầu mút", "Note the change at both ends"], ["Cộng giá trị màu ở điểm đầu, trừ ở điểm cuối. <b>Mọi đầu mút</b> đều được ghi, kể cả khi cộng trừ ra 0.", "Add the colour at the start, subtract it at the end. <b>Every endpoint</b> is kept, even if it nets to 0."], { d: true, k: 0, lines: [0] });
    if (sm) T.forEach((x, i) => { const v = m.get(x.p), nw = i && T[i - 1].t > 0; push(2, [`Tới điểm ${x.p}`, `Reach ${x.p}`], [`${nw ? `Đóng mảnh [${P[i - 1]}, ${x.p}) có tổng <b>${T[i - 1].t}</b>. ` : i ? "Khoảng trước đó không tô. " : ""}Tổng ${s(v)} thành ${x.t}.`, `${nw ? `Close the piece [${P[i - 1]}, ${x.p}) with sum <b>${T[i - 1].t}</b>. ` : i ? "Nothing was painted before it. " : ""}Total ${s(v)} makes ${x.t}.`], { d: true, p: x.p, k: x.k, t: x.t, lines: nw ? [2, 3, 4] : [2, 4] }); }); else push(2, ["Quét từ trái sang", "Sweep left to right"], [`Qua ${num(P.length)} điểm.`, `Over ${numE(P.length)} points.`], { d: true, k: answer.length, lines: [2, 3, 4] });
    end([`Bức tranh có <b>${num(answer.length)}</b> mảnh.`, `The painting has <b>${numE(answer.length)}</b> piece${es(answer.length)}.`], ["Sắp xếp các đầu mút: <b>O(n log n)</b>.", "Sorting the endpoints: <b>O(n log n)</b>."], ["Cộng lên cả đoạn rồi đọc từng khúc? <b>Mảng hiệu</b>. Ở đây nhớ giữ cả các hiệu bằng 0.", "Add over ranges, read piece by piece? <b>Difference array</b>. Here keep the zero entries too."], { k: answer.length, lines: [3] });
    return { answer, steps, G: sm ? G : [], D: sm ? D : [], lo, hi, sm, out: num(answer.length), answer };
  },

  draw(st, g, { G, D, lo, hi, sm, out, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều đoạn để vẽ)", "(too many stretches to draw)"]); else { const X = (t) => 20 + ((t - lo) / (hi - lo)) * (W - 40), rh = 28, y0 = y + 6, ya = y0 + G.length * rh + 8, C = ["g0", "g1", "g3", "g4", "g2", "g0"]; D.forEach(([p]) => { const o = { c: st.bad === p ? "red" : st.p === p ? "g1" : "line", w: st.bad === p || st.p === p ? 2.6 : 1.2, layer: 0 }; g.line("v" + p, X(p), y0, X(p), ya, o); g.line("u" + p, X(p), ya + 44, X(p), ya + 86, o); }); G.forEach(([a, b, c], i) => g.box("s" + i, (X(a) + X(b)) / 2, y0 + (i + 0.5) * rh, X(b) - X(a) - 2, rh - 7, { t: String(c), size: 14, bold: true, r: 5, c: C[i], fill: "tint", on: st.p != null && a <= st.p && st.p < b })); g.line("ax", 12, ya, W - 12, ya, { c: "soft", w: 1.6 }); D.forEach(([p, s, v], i) => { const near = (i && X(p) - X(D[i - 1][0]) < 20); g.text("t" + p, X(p), ya + 13, String(p), { size: 13, bold: st.p === p, c: st.p === p ? "g1" : "soft" }); if (st.d) g.text("d" + p, X(p), ya + 33 , s, { size: 13, bold: true, c: v > 0 ? "g2" : v < 0 ? "red" : "g3" }); }); const yr = ya + 64; (st.R || answer).slice(0, st.k).forEach(([a, b, s], i) => { const bd = st.bad != null && a < st.bad && st.bad < b; g.box("r" + a, (X(a) + X(b)) / 2, yr, X(b) - X(a) - 2, 32, { t: String(s), size: 15, bold: true, r: 4, c: bd ? "red" : "g2", fill: "tint", on: bd || (st.p === b && st.part === 2) }); }); y = yr + 26; if (st.t != null) chips("t", [[`tổng: ${st.t}`, `total: ${st.t}`]], () => "g1", { size: 14, h: 27 }); }
    if (st.done) ans([`${out} mảnh`, `${out} piece${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
