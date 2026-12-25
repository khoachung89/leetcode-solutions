const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1802, Maximum Value at a Given Index in a Bounded Array. For a chosen peak the cheapest array drops by one per step and then stays at 1. Its cost grows with the peak, so binary search the peak and add each slope by formula. Viewers play, pause, step or scrub, switch language, change speed and try random length, index and budget.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 2, 24] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6, 1, 10] },
    ex1: { name: ["Đỉnh nằm ở mép", "The peak at the edge"], input: [3, 2, 18] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9); return [n, r(0, n - 1), n + r(0, 40)];
  },
  code: [
    ["sườn(v, c) = tổng c số v − 1, v − 2, …     (không thấp hơn 1)", "slope(v, c) = sum of c numbers v − 1, v − 2, …     (never below 1)"],
    ["thấp = 1,     cao = tổng tối đa", "low = 1,     high = the maximum sum"],
    ["khi thấp < cao:     v = ⌈(thấp + cao) / 2⌉", "while low < high:     v = ⌈(low + high) / 2⌉"],
    ["    phí = v + sườn(v, bên trái) + sườn(v, bên phải)", "    cost = v + slope(v, left side) + slope(v, right side)"],
    ["    phí ≤ tổng tối đa:     thấp = v", "    cost ≤ maximum sum:     low = v"],
    ["    ngược lại:     cao = v − 1", "    otherwise:     high = v − 1"],
    ["trả về thấp", "return low"],
  ],

  record([n, p, S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const side = (v, c) => (v - 1 >= c ? ((v - 1 + v - c) * c) / 2 : ((v - 1) * v) / 2 + c - (v - 1)), cost = (v) => v + side(v, p) + side(v, n - p - 1), arrOf = (v) => (n <= 10 ? Array.from({ length: n }, (_, i) => Math.max(1, v - Math.abs(i - p))) : []); let lo = 1, hi = S; const T = []; while (lo < hi) { const v = Math.floor((lo + hi + 1) / 2), c = cost(v), ok = c <= S, a = lo, b = hi; if (ok) lo = v; else hi = v - 1; T.push({ v, c, ok, a, b, lo, hi }); } const answer = lo, sm = n <= 10 && S <= 400, avg = Math.floor(S / n), H = arrOf(answer);
    push(0, ["Một chỗ cao nhất có thể", "One place as high as possible"], [`Dựng ${num(n)} số nguyên dương, hai số kề nhau lệch <b>không quá 1</b>, tổng không quá <b>${num(S)}</b>. Số ở chỗ ${num(p)} lớn nhất là bao nhiêu?`, `Build ${numE(n)} positive integer${es(n)}, neighbours differing <b>by at most 1</b>, sum at most <b>${numE(S)}</b>. How large can place ${numE(p)} be?`], { h: arrOf(1) });
    push(0, [`Lớn nhất là ${num(answer)}`, `At most ${numE(answer)}`], sm ? [`Dãy ${H.join(", ")} có tổng ${cost(answer)}.`, `The array ${H.join(", ")} sums to ${cost(answer)}.`] : ["Dãy quá lớn để viết ra.", "The array is too large to write out."], { h: H, best: true });
    push(1, ["Chia đều cho mọi chỗ?", "Share it out equally?"], avg < answer ? [`Chia đều thì mỗi chỗ chỉ được <b>${num(avg)}</b>. Các chỗ ở xa <b>không cần cao</b>, nên dồn cho đỉnh.`, `An equal share gives only <b>${numE(avg)}</b> each. Far places <b>need not be high</b>, so save it for the peak.`] : ["Ở đây thì vừa đúng, nhưng thường thì các chỗ ở xa <b>không cần cao</b>, nên dồn cho đỉnh.", "Right here, but usually far places <b>need not be high</b>, so save it for the peak."], { h: n <= 10 ? Array(n).fill(avg) : [], bad: avg < answer });
    push(2, ["Chốt đỉnh v thì dãy rẻ nhất là ngọn núi", "Fix a peak v: the cheapest is a hill"], ["Mỗi bước ra xa <b>giảm đúng 1</b>, chạm 1 thì nằm yên. Đỉnh càng cao phí càng lớn, nên <b>tìm nhị phân</b> trên v.", "Each step away <b>drops by exactly 1</b> and then stays at 1. A higher peak costs more, so <b>binary search</b> v."], { h: H, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`Thử v = ${t.v}: phí ${t.c}, được`, `Try v = ${t.v}: cost ${t.c}, fits`] : [`Thử v = ${t.v}: phí ${t.c}, quá`, `Try v = ${t.v}: cost ${t.c}, too much`], [`${t.v} + ${side(t.v, p)} bên trái + ${side(t.v, n - p - 1)} bên phải. ${t.ok ? `Còn chỗ, <b>tăng thấp lên ${t.lo}</b>.` : `Vượt ${S}, <b>hạ cao xuống ${t.hi}</b>.`}`, `${t.v} + ${side(t.v, p)} on the left + ${side(t.v, n - p - 1)} on the right. ${t.ok ? `It fits, <b>raise low to ${t.lo}</b>.` : `Over ${S}, <b>lower high to ${t.hi}</b>.`}`], { h: arrOf(t.v), v: t.v, c: t.c, ok: t.ok, r: [t.lo, t.hi], lines: t.ok ? [2, 3, 4] : [2, 3, 5] })); else push(2, ["Tìm nhị phân trên đỉnh", "Binary search on the peak"], [`Chỉ ${T.length} lần thử, mỗi lần tính phí bằng công thức.`, `Only ${T.length} tr${T.length === 1 ? "y" : "ies"}, each costed by formula.`], { lines: [2, 3, 4, 5] });
    end([`Số ở chỗ ${num(p)} lớn nhất là <b>${num(answer)}</b>.`, `Place ${numE(p)} can be at most <b>${numE(answer)}</b>.`], ["Mỗi lần thử O(1): <b>O(log S)</b>, S là tổng tối đa.", "O(1) per try: <b>O(log S)</b>, with S the maximum sum."], ["Phí <b>chỉ tăng theo đáp án</b>? Đoán đáp án rồi tìm nhị phân.", "Cost <b>only grows with the answer</b>? Guess the answer and binary search it."], { h: H, best: true, lines: [6] });
    return { answer, steps, n, p, S, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, p, S, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(48, (W - 20) / n), H = 128, y0 = y + 22, yb = y0 + H, X = (i) => W / 2 + (i - (n - 1) / 2) * u, mx = Math.max(6, ...st.h), k = H / mx, c = st.bad || st.ok === false ? "red" : "g2"; st.h.forEach((v, i) => { const hh = Math.max(3, v * k), pk = i === p; g.box("h" + i, X(i), yb - hh / 2, u - 5, hh, { t: "", r: 4, c: pk ? "g1" : c, fill: "tint", on: pk }); g.text("v" + i, X(i), yb - hh - 10, String(v), { size: 15, bold: true, c: pk ? "g1" : c }); g.text("i" + i, X(i), yb + 13, String(i), { size: 13, c: pk ? "g1" : "soft", bold: pk }); }); g.line("ax", X(0) - u / 2, yb, X(n - 1) + u / 2, yb, { c: "soft", w: 1.6 }); y = yb + 30; const sum = st.h.reduce((a, b) => a + b, 0); if (!st.done) chips("c", [[`tổng: ${sum} / ${S}`, `sum: ${sum} / ${S}`], ...(st.r ? [[`v từ ${st.r[0]} tới ${st.r[1]}`, `v from ${st.r[0]} to ${st.r[1]}`]] : [])], (v, i) => (i ? "g3" : sum > S ? "red" : "g2"), { size: 14, h: 28 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
