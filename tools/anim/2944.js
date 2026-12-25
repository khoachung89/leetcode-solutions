const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2944, Minimum Number of Coins for Fruits. Buying fruit i gives the next i for free, so the next purchase is somewhere in i + 1 to 2i + 1. Work from the right: the best from i is its price plus the smallest best inside that window. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 7, 3, 6, 1, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 2]] },
    ex1: { name: ["Càng về sau càng rẻ", "Cheaper and cheaper"], input: [[9, 8, 7, 6, 5, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 9))];
  },
  code: [
    ["tốt[n + 1] = 0          (không còn quả nào)", "best[n + 1] = 0          (no fruit left)"],
    ["với i từ n xuống 1:", "for i from n down to 1:"],
    ["    lần mua kế tiếp j nằm trong i + 1 .. 2i + 1          (xa hơn thì sót quả 2i + 1)", "    the next purchase j is in i + 1 .. 2i + 1          (any farther misses fruit 2i + 1)"],
    ["    tốt[i] = giá[i] + tốt[j] nhỏ nhất trong cửa sổ ấy", "    best[i] = price[i] + smallest best[j] in that window"],
    ["trả về tốt[1]", "return best[1]"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, sm = n <= 11 && P.every((v) => v < 1000), D = Array(n + 2).fill(0), nx = Array(n + 2).fill(0), T = []; for (let i = n; i > 0; i--) { let b = i + 1; const e = Math.min(2 * i + 1, n + 1); for (let j = i + 1; j <= e; j++) if (D[j] < D[b]) b = j; D[i] = P[i - 1] + D[b]; nx[i] = b; if (sm) T.push({ i, e, b, v: D[i], D: Array.from({ length: n + 1 }, (_, q) => (q + 1 >= i ? D[q + 1] : "")) }); } const answer = D[1], BY = []; for (let i = 1; i <= n; i = nx[i]) BY.push(i);
    push(0, ["Mua quả i được tặng i quả sau nó", "Buy fruit i, get the next i free"], ["Đánh số từ 1. Quả được tặng vẫn có thể mua để nhận quà của nó. Có <b>đủ mọi quả</b> với ít xu nhất.", "Numbered from 1. A free fruit can still be bought for its own gift. Own <b>all fruits</b> for the fewest coins."], {});
    push(0, [`Ít nhất ${num(answer)} xu`, `At least ${numE(answer)} coin${es(answer)}`], [`Mua ${BY.length > 1 ? "các quả" : "quả"} <b>${BY.join(", ")}</b> (màu xanh lá), còn lại được tặng.`, `Buy fruit${es(BY.length)} <b>${BY.join(", ")}</b> (green), the rest are gifts.`], { BY });
    push(1, ["Chỉ mua khi hết quà?", "Buy only when gifts run out?"], [(() => { let t = 0, i = 1; const L = []; while (i <= n) { t += P[i - 1]; L.push(i); i = 2 * i + 1; } return t > answer ? `Mua quả ${L.join(", ")} tốn <b>${num(t)}</b>, đắt hơn ${num(answer)}.` : `Lần này tốn ${num(t)}, cũng là tốt nhất, nhưng <b>không phải lúc nào cũng vậy</b>.`; })(), (() => { let t = 0, i = 1; const L = []; while (i <= n) { t += P[i - 1]; L.push(i); i = 2 * i + 1; } return t > answer ? `Buying ${L.join(", ")} costs <b>${numE(t)}</b>, more than ${numE(answer)}.` : `Here it costs ${numE(t)}, which is best, but <b>not always</b>.`; })()], { BY: (() => { const L = []; for (let i = 1; i <= n; i = 2 * i + 1) L.push(i); return L; })(), bad: true });
    push(2, ["Lần mua kế tiếp nằm trong một cửa sổ", "The next purchase lies in a window"], ["Mua quả i thì có tới quả 2i, nên lần sau mua ở <b>i + 1 .. 2i + 1</b>.", "Buying i covers up to 2i, so buy next within <b>i + 1 .. 2i + 1</b>."], { D: sm ? Array.from({ length: n + 1 }, (_, q) => (q === n ? 0 : "")) : null, lines: [0, 1, 2] });
    T.forEach((t) => push(2, [`Mua quả ${t.i}: ít nhất ${t.v}`, `Buy fruit ${t.i}: at least ${t.v}`], t.b > n ? [`Quà đã tới hết hàng: chỉ tốn giá <b>${P[t.i - 1]}</b>.`, `Its gifts reach the end: just its price, <b>${P[t.i - 1]}</b>.`] : [`${P[t.i - 1]} + nhỏ nhất trong cửa sổ (${D[t.b]} ở quả ${t.b}) = <b>${t.v}</b>.`, `${P[t.i - 1]} + smallest in the window (${D[t.b]} at fruit ${t.b}) = <b>${t.v}</b>.`], { ...t, lines: [1, 2, 3] })); if (!sm) push(2, ["Tính từ phải sang trái", "Work from right to left"], ["Hàng đợi đơn điệu giữ số nhỏ nhất của cửa sổ.", "A monotonic queue keeps the window's minimum."], { lines: [1, 2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> xu.`, `At least <b>${numE(answer)}</b> coin${es(answer)}.`], ["Cửa sổ chỉ trượt sang trái, dùng hàng đợi đơn điệu: <b>O(n)</b>.", "The window only slides left; with a monotonic queue: <b>O(n)</b>."], ["Hỏi: <b>lần chọn kế tiếp</b> có thể ở đâu? Trả lời được là có công thức.", "Ask where the <b>next choice</b> can be: that gives the recurrence."], { BY, D: sm ? Array.from({ length: n + 1 }, (_, q) => D[q + 1]) : null, lines: [4] });
    return { answer, steps, P, n, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { P, n, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hàng quá dài để vẽ)", "(row too long to draw)"]); else { const c0 = Math.min(46, (W - 14) / (n + 1)), B = st.BY; note("pn", ["giá của từng quả:", "price of each fruit:"], { size: 13 }); const C = cells("p", [...P, ""], (_, i) => (i === n ? "-" : B ? (B.includes(i + 1) ? (st.bad ? "red!" : "g2!") : "soft") : st.i ? (i + 1 === st.i ? "g1!" : i + 1 > st.i && i + 1 <= 2 * st.i ? "g4" : i + 1 < st.i ? "" : "") : ""), { max: c0, base: 1 }); if (st.D) { note("dn", ["ít xu nhất nếu mua quả này (ô cuối: hết hàng):", "fewest coins if this one is bought (last: the end):"], { size: 12.5 }); cells("d", st.D, (v, i) => (v === "" ? "-" : st.i ? (i + 1 === st.i ? "g1!" : i + 1 === st.b ? "g2#" : i + 1 <= st.e ? "g0!" : "") : st.done && i === 0 ? "g2!" : ""), { max: c0, h: 32, idx: false }); if (st.i) { const a = C.X(st.i) - c0 / 2 + 3, b = C.X(st.e - 1) + c0 / 2 - 3; g.line("w", a, y + 2, b, y + 2, { c: "g0", w: 3.2 }); g.text("wt", Math.max(56, Math.min(W - 56, (a + b) / 2)), y + 17, ["mua kế tiếp", "next purchase"], { size: 13, bold: true, c: "g0" }); y += 30; } } }
    if (st.done) ans([`${out} xu`, `${outE} ${one ? "coin" : "coins"}`]);
    g.text("floor", 0, y, "");
  },
};
