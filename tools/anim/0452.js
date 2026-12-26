const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 452, Minimum Number of Arrows to Burst Balloons. The balloon that ends first must be hit somewhere, and its very end is the best place, since nothing is lost there and later balloons may be caught too. Then repeat with whatever is still whole. Viewers play, pause, step or scrub, switch language, change speed and try random three to seven balloons.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 9], [1, 3], [6, 10], [2, 6], [9, 11], [3, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[10, 16], [2, 8], [1, 6], [7, 12]]] },
    ex1: { name: ["Chạm nhau ở đầu mút", "Touching at the ends"], input: [[[1, 2], [2, 3], [3, 4], [4, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => { const a = r(0, 11); return [a, a + r(1, 5)]; })];
  },
  code: [
    ["xếp bóng theo điểm kết thúc", "sort the balloons by where they end"],
    ["với mỗi bóng [đầu, cuối]:", "for each balloon [start, end]:"],
    ["    chưa bắn, hoặc đầu > mũi tên gần nhất:", "    no arrow yet, or start > last arrow:"],
    ["        bắn mũi mới ở cuối,     số mũi += 1", "        shoot a new one at end,     arrows += 1"],
    ["trả về số mũi", "return arrows"],
  ],

  record([Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const K = [...Q].sort((a, b) => a[1] - b[1] || a[0] - b[0]), n = K.length, S = [], X = []; let at = null; K.forEach(([a, b], i) => { const nw = at === null || a > at; const pv = at; if (nw) { at = b; X.push(b); } if (n <= 9) S.push({ i, nw, pv, at, k: X.length }); }); const answer = X.length, lo = Math.min(...K.map((q) => q[0])), hi = Math.max(...K.map((q) => q[1])), sm = n <= 9 && hi - lo <= 20; let gr = 0; { let L = [...K]; while (L.length && gr <= n) { let bx = 0, bc = -1; for (const [, e] of L) { const c = L.filter(([a, b]) => a <= e && e <= b).length; if (c > bc) { bc = c; bx = e; } } for (const [s0] of L) { const c = L.filter(([a, b]) => a <= s0 && s0 <= b).length; if (c > bc) { bc = c; bx = s0; } } L = L.filter(([a, b]) => !(a <= bx && bx <= b)); gr++; if (n > 60) break; } }
    push(0, ["Ít mũi tên nhất để nổ hết bóng", "Fewest arrows to burst all balloons"], ["Mỗi bóng là một đoạn trên trục ngang. Mũi tên bắn thẳng đứng ở x làm nổ mọi bóng <b>chứa x</b>, kể cả ở đầu mút.", "Each balloon is a stretch on the line. An arrow shot straight up at x bursts every balloon <b>containing x</b>, ends included."], { u: 0 });
    push(0, [`${num(answer)} mũi`, `${numE(answer)} arrow${es(answer)}`], [X.length <= 6 ? `Bắn ở x = ${X.map(num).join(", ")}.` : "Mỗi mũi nổ nhiều bóng nhất có thể.", X.length <= 6 ? `Shoot at x = ${X.map(numE).join(", ")}.` : "Each bursts as many as it can."], { u: n, all: 1 });
    push(1, ["Bắn chỗ đông bóng nhất trước?", "Shoot where most balloons overlap?"], n <= 60 && gr > answer ? [`Tốn <b>${num(gr)}</b> mũi, <b>thừa</b>: phát đầu nổ nhiều, nhưng để lại các bóng lẻ ở hai bên, mỗi bên một mũi nữa.`, `That takes <b>${numE(gr)}</b> arrows, <b>too many</b>: the first bursts a lot but leaves single balloons on both sides, one more arrow each.`] : ["Ở đây tình cờ cũng đủ. Nhưng phát đầu nổ nhiều có thể <b>để lại các bóng lẻ</b> ở hai bên, tốn thêm mũi.", "Enough here by luck. But a rich first shot may <b>leave single balloons</b> on both sides that cost extra arrows."], { u: 0 });
    push(2, ["Nhìn quả bóng kết thúc sớm nhất", "Look at the balloon that ends first"], ["Kiểu gì cũng phải có một mũi trúng nó. Bắn đúng <b>điểm cuối</b> của nó là tốt nhất: không mất bóng nào, mà còn trúng thêm bóng bắt đầu muộn hơn. Nên <b>xếp theo điểm cuối</b>.", "Some arrow must hit it. Its very <b>end</b> is the best spot: nothing is lost and later balloons may be caught too. So <b>sort by the end</b>."], { u: 0, lines: [0] });
    if (sm) S.forEach((t) => { const [a, b] = K[t.i]; push(2, t.nw ? [`[${num(a)}, ${num(b)}]: bắn mũi ${t.k} ở ${num(b)}`, `[${numE(a)}, ${numE(b)}]: arrow ${t.k} at ${numE(b)}`] : [`[${num(a)}, ${num(b)}]: đã nổ`, `[${numE(a)}, ${numE(b)}]: burst already`], t.nw ? [t.pv === null ? "Chưa có mũi nào." : `Bắt đầu ở ${num(a)}, <b>sau</b> mũi gần nhất ở ${num(t.pv)}: chưa bị trúng.`, t.pv === null ? "There is no arrow yet." : `It starts at ${numE(a)}, <b>after</b> the last arrow at ${numE(t.pv)}: not hit.`] : [`Bắt đầu ở ${num(a)}, không muộn hơn mũi ở ${num(t.at)}, và kết thúc không sớm hơn: <b>mũi đó đã trúng</b>.`, `It starts at ${numE(a)}, no later than the arrow at ${numE(t.at)}, and ends no earlier: <b>that arrow hit it</b>.`], { u: t.i + 1, cur: t.i, nw: t.nw, lines: t.nw ? [1, 2, 3] : [1, 2] }); }); else push(2, ["Quét một lượt", "One sweep"], [`Bắn ${num(answer)} mũi.`, `${numE(answer)} arrow${es(answer)} shot.`], { u: n, lines: [1, 2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> mũi.`, `At least <b>${numE(answer)}</b> arrow${es(answer)}.`], ["Sắp xếp <b>O(n log n)</b>, rồi quét một lượt O(n).", "Sorting <b>O(n log n)</b>, then one O(n) sweep."], ["Bài về các đoạn: thử <b>xếp theo điểm kết thúc</b> và lấy cái xong sớm nhất trước.", "For intervals try <b>sorting by the end</b> and serve the earliest finisher first."], { u: n, all: 1 });
    return { answer, steps, K: sm ? K : [], X: sm ? X : [], S, n, lo, hi, sm, as: num(answer), answer };
  },

  draw(st, g, { K, X, S, n, lo, hi, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(khoảng quá rộng để vẽ)", "(range too wide to draw)"]); else { const rg = Math.max(1, hi - lo), u = Math.min(40, (W - 36) / rg), x0 = (W - rg * u) / 2, P = (v) => x0 + (v - lo) * u, rh = 28, y0 = y + 36, pal = ["g1", "g2", "g3", "g4"], ya = y0 + n * rh, ci = (i) => S[i].k - 1, shot = st.u ? S[st.u - 1].k : 0; K.forEach(([a, b], i) => { const yy = y0 + (i + 0.5) * rh, hit = i < st.u, w = Math.max(14, (b - a) * u + 10), c = hit ? pal[ci(i) % 4] : "g0"; g.box("b" + i, (P(a) + P(b)) / 2, yy, w, 20, { t: "", r: 10, c, fill: "tint", on: i === st.cur, layer: 0 }); if (hit && !(i === st.cur && st.nw && false)) g.box("d" + i, P(X[ci(i)]), yy, 9, 9, { t: "", r: 4.5, c, fill: "solid" }); }); for (let q = 0; q < shot; q++) { const c = pal[q % 4]; g.line("a" + q, P(X[q]), ya + 2, P(X[q]), y0 - 14, { c, w: 2.4, arrow: true, layer: 0 }); g.text("n" + q, P(X[q]), y0 - 25, String(q + 1), { size: 13, bold: true, c }); } g.line("ax", P(lo) - 6, ya + 4, P(hi) + 6, ya + 4, { c: "line", w: 1.4 }); const sk = u < 17 ? 2 : 1; for (let v = lo; v <= hi; v++) if ((v - lo) % sk === 0) g.text("k" + v, P(v), ya + 17, mi(v), { size: 11.5, c: "soft" }); y = ya + 34; }
    if (st.done) ans([as + " mũi", as.replace(/\./g, ",") + (as === "1" ? " arrow" : " arrows")]);
    g.text("floor", 0, y, "");
  },
};
