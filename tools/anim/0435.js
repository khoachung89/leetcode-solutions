const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 435, Non-overlapping Intervals. Removing as few as possible means keeping as many as possible. Always keep the interval that ends first, because it leaves the most room for all the others. Viewers play, pause, step or scrub, switch language, change speed and try random three to seven intervals within 0 to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 9], [2, 4], [6, 9], [3, 6], [5, 7], [8, 10]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 3], [3, 4], [1, 3]]] },
    ex1: { name: ["Ba khoảng giống hệt", "Three identical ones"], input: [[[1, 2], [1, 2], [1, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => { const s = r(0, 9); return [s, r(s + 1, Math.min(12, s + 6))]; })];
  },
  code: [
    ["xếp các khoảng theo điểm CUỐI tăng dần", "sort the intervals by END, ascending"],
    ["giữ = 0,     cuối = −∞", "kept = 0,     last = −∞"],
    ["với mỗi [a, b]:", "for each [a, b]:"],
    ["    a ≥ cuối:     giữ nó,     giữ += 1,     cuối = b", "    a ≥ last:     keep it,     kept += 1,     last = b"],
    ["    không thì:     xóa nó", "    otherwise:     remove it"],
    ["trả về n − giữ", "return n − kept"],
  ],

  record([V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = V.length, id = V.map((_, i) => i), E = [...id].sort((x, z) => V[x][1] - V[z][1]), B = [...id].sort((x, z) => V[x][0] - V[z][0]), S = [], sm = n <= 8 && Math.max(...V.map((v) => v[1])) - Math.min(...V.map((v) => v[0])) <= 14, run = (O) => { const kp = []; let e = -Infinity; O.forEach((i) => { const [a, b] = V[i], ok = a >= e, was = e; if (ok) { kp.push(i); e = b; } if (O === E && sm) S.push({ i, ok, was, kp: [...kp] }); }); return kp; }, K = run(E), KB = run(B), answer = n - K.length, iv = (i) => `[${num(V[i][0])}, ${num(V[i][1])}]`, ie = (i) => `[${numE(V[i][0])}, ${numE(V[i][1])}]`, worse = KB.length < K.length;
    push(0, ["Xóa ít khoảng nhất cho hết chồng nhau", "Remove the fewest until none overlap"], [`Có ${num(n)} khoảng. Chỉ <b>chạm nhau ở đầu mút</b> thì không tính là chồng.`, `There ${n === 1 ? "is" : "are"} ${numE(n)} interval${es(n)}. <b>Touching at an end point</b> does not count as overlapping.`], { o: id, k: -1 });
    push(0, answer ? [`Xóa ${num(answer)}, giữ ${num(K.length)}`, `Remove ${numE(answer)}, keep ${numE(K.length)}`] : ["Không phải xóa gì", "Nothing to remove"], ["Xóa <b>ít nhất</b> cũng là giữ được <b>nhiều nhất</b> các khoảng rời nhau.", "Removing <b>the fewest</b> is the same as keeping <b>the most</b> separate intervals."], { o: id, k: -1, kp: K, fi: 1 });
    push(1, ["Giữ khoảng bắt đầu sớm nhất?", "Keep the one that starts first?"], worse ? [`Khoảng bắt đầu sớm có thể <b>rất dài</b> và nuốt các khoảng ngắn. Ở đây chỉ giữ được <b>${num(KB.length)}</b>, phải xóa ${num(n - KB.length)}.`, `One that starts early may be <b>very long</b> and swallow the short ones. Here only <b>${numE(KB.length)}</b> ${KB.length === 1 ? "is" : "are"} kept and ${numE(n - KB.length)} go.`] : ["Ở đây cũng ra đúng, nhưng một khoảng bắt đầu sớm mà <b>rất dài</b> sẽ nuốt hết các khoảng ngắn.", "It works here, but one that starts early and is <b>very long</b> would swallow all the short ones."], { o: B, k: -1, kp: KB, fi: 1, bad: worse });
    push(2, ["Giữ khoảng kết thúc sớm nhất", "Keep the one that ends first"], ["Nó <b>chừa nhiều chỗ nhất</b> cho phần sau. Trong lời giải tốt nhất nào cũng vậy, đổi khoảng đầu tiên thành nó thì vẫn không chồng. Vậy <b>xếp theo điểm cuối</b>.", "It <b>leaves the most room</b> for the rest. In any best solution the first interval can be swapped for it with no overlap. So <b>sort by end</b>."], { o: E, k: -1, lines: [0, 1] });
    if (sm) S.forEach((t, k) => push(2, t.ok ? [`Giữ ${iv(t.i)}`, `Keep ${ie(t.i)}`] : [`Xóa ${iv(t.i)}`, `Remove ${ie(t.i)}`], t.ok ? [t.was === -Infinity ? "Kết thúc sớm nhất trong tất cả." : `Bắt đầu ở ${num(V[t.i][0])} <b>≥ ${num(t.was)}</b>: không chồng.`, t.was === -Infinity ? "It ends first of all." : `It starts at ${numE(V[t.i][0])} <b>≥ ${numE(t.was)}</b>: no overlap.`] : [`Bắt đầu ở ${num(V[t.i][0])} <b>&lt; ${num(t.was)}</b>: chồng lên khoảng vừa giữ, mà lại kết thúc không sớm hơn.`, `It starts at ${numE(V[t.i][0])} <b>&lt; ${numE(t.was)}</b>: it overlaps the one just kept and ends no earlier.`], { o: E, k, kp: t.kp, lines: t.ok ? [2, 3] : [2, 4] })); else push(2, ["Đi qua từng khoảng", "Go through the intervals"], [`Giữ được ${num(K.length)}.`, `${numE(K.length)} kept.`], { o: E, k: -1, lines: [2, 3, 4] });
    end([`${num(n)} − ${num(K.length)} = <b>${num(answer)}</b>.`, `${numE(n)} − ${numE(K.length)} = <b>${numE(answer)}</b>.`], ["Xếp là phần nặng nhất: <b>O(n log n)</b>.", "Sorting is the heaviest part: <b>O(n log n)</b>."], ["Chọn nhiều khoảng rời nhau nhất: <b>xếp theo điểm cuối</b>, thấy vừa thì lấy.", "To pick the most separate intervals: <b>sort by end</b>, take whatever fits."], { o: E, k: -1, kp: K, fi: 1 });
    return { answer, steps, V: sm ? V : [], S, n, sm, as: num(answer), answer };
  },

  draw(st, g, { V, S, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(quá nhiều khoảng để vẽ)", "(too many intervals to draw)"]); else { const lo = Math.min(...V.map((v) => v[0])), hi = Math.max(...V.map((v) => v[1])), x0 = 22, x1 = W - 22, X = (v) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0), rh = 29, t = S[st.k], top = y + 16, bot = top + (n - 1) * rh, kp = st.kp || []; if (t && t.was > -Infinity) g.line("cut", X(t.was), top - 13, X(t.was), bot + 16, { c: "g1", w: 1.8, dash: true }); st.o.forEach((i, q) => { const [a, b] = V[i], yy = top + q * rh, k = kp.includes(i), seen = st.fi || (t && q <= st.k), me = t && t.i === i, c = k ? (st.bad ? "red" : "g2") : seen ? (me ? "red" : "soft") : "g0"; g.box("v" + i, (X(a) + X(b)) / 2, yy, Math.max(20, X(b) - X(a) - 2), 22, { t: X(b) - X(a) > 44 ? `${mi(a)}–${mi(b)}` : "", size: 12.5, bold: true, r: 5, c, fill: k ? "solid" : seen ? "none" : "tint", dash: seen && !k, on: me }); }); const ax = bot + 24; g.line("ax", x0 - 6, ax, x1 + 6, ax, { c: "soft", w: 1.2 }); for (let v = lo; v <= hi; v++) { const h = t && t.was === v; g.line("tk" + v, X(v), ax - 3, X(v), ax + 3, { c: "soft", w: 1.2 }); g.text("tl" + v, X(v), ax + 13, mi(v), { size: 11.5, c: h ? "g1" : "soft", bold: !!h }); } y = ax + 34; note("kp", st.kp ? [`giữ ${kp.length}, xóa ${st.fi ? n - kp.length : st.k + 1 - kp.length}`, `kept ${kp.length}, removed ${st.fi ? n - kp.length : st.k + 1 - kp.length}`] : [" ", " "], { size: 14, bold: true, c: st.bad ? "red" : "g2" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
