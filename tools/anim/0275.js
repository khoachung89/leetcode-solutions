const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 275, H-Index II. From index i on there are n − i papers and the weakest of them has citations[i]. The bars rise while the needed number falls, so they cross once, and binary search finds that crossing. Viewers play, pause, step or scrub, switch language, change speed and try random sorted lists of 3 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 2, 4, 4, 5, 7, 9, 10]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 3, 5, 6]] },
    ex1: { name: ["Không ai trích dẫn", "Never cited"], input: [[0, 0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(0, 12)).sort((a, b) => a - b)];
  },
  code: [
    ["thấp = 0,     cao = n          (n nghĩa là không có bài nào đạt)", "low = 0,     high = n          (n means no paper qualifies)"],
    ["khi thấp < cao:", "while low < high:"],
    ["    giữa = (thấp + cao) / 2", "    mid = (low + high) / 2"],
    ["    nếu trích_dẫn[giữa] ≥ n − giữa:     cao = giữa          (đạt, thử nhóm đông hơn)", "    if citations[mid] ≥ n − mid:     high = mid          (works, try a larger group)"],
    ["    không thì:     thấp = giữa + 1", "    else:     low = mid + 1"],
    ["trả về h = n − thấp", "return h = n − low"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], kn = {}; let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1, ok = A[m] >= n - m, a = lo, b = hi; if (ok) { for (let i = m; i < b; i++) kn[i] = 1; hi = m; } else { for (let i = a; i <= m; i++) kn[i] = 0; lo = m + 1; } S.push({ m, ok, lo, hi, a, b, kn: { ...kn } }); } const answer = n - lo, all = Object.fromEntries(A.map((v, i) => [i, v >= n - i ? 1 : 0])), sm = n <= 10, up = A.filter((v) => v >= answer).length;
    push(0, ["Chỉ số h của một nhà nghiên cứu", "The h-index of a researcher"], [`${num(n)} bài, số lần trích dẫn đã <b>xếp tăng dần</b>. Tìm h lớn nhất sao cho có <b>ít nhất h bài</b>, mỗi bài được trích dẫn <b>ít nhất h lần</b>.`, `${numE(n)} paper${es(n)}, citations <b>sorted upwards</b>. Find the largest h such that <b>at least h papers</b> have <b>at least h citations</b> each.`], {});
    push(0, [`h = ${num(answer)}`, `h = ${numE(answer)}`], answer ? [`${num(answer)} bài cuối đều có từ ${num(answer)} lần trích dẫn trở lên, còn ${num(answer + 1)} bài thì không đạt.`, `The last ${numE(answer)} paper${es(answer)} ha${answer === 1 ? "s" : "ve"} ${numE(answer)} or more citations each; ${numE(answer + 1)} would not work.`] : ["Bài nào cũng chưa được trích dẫn.", "No paper was ever cited."], { h: 1 });
    push(1, ["Thử từng h một?", "Try every h in turn?"], ["Đi dọc mảng thì đúng nhưng tốn <b>O(n)</b>. Mảng đã xếp sẵn, đề đòi <b>O(log n)</b>.", "Walking along the array works but costs <b>O(n)</b>. The array is sorted and <b>O(log n)</b> is asked for."], {});
    push(2, ["Từ chỉ số i trở đi có n − i bài", "From index i on there are n − i papers"], ["Bài yếu nhất trong nhóm là bài i. Nhóm đạt khi <b>cột i cao từ vạch n − i trở lên</b>. Cột cao dần, vạch thấp dần, nên chỉ <b>đổi từ hụt sang đạt một lần</b>.", "The weakest of the group is paper i. The group works when <b>bar i reaches the mark n − i</b>. Bars rise and marks fall, so it <b>switches from short to enough only once</b>."], { mk: 1, lo: 0, hi: n, lines: [0] });
    if (sm) S.forEach((s) => push(2, s.ok ? [`Giữa = ${s.m}: ${num(A[s.m])} ≥ ${n - s.m}, đạt`, `mid = ${s.m}: ${numE(A[s.m])} ≥ ${n - s.m}, enough`] : [`Giữa = ${s.m}: ${num(A[s.m])} < ${n - s.m}, hụt`, `mid = ${s.m}: ${numE(A[s.m])} < ${n - s.m}, short`], s.ok ? ["Mọi cột bên phải cũng đạt. Tìm tiếp <b>bên trái</b> để có nhóm đông hơn.", "All bars to the right work too. Look <b>left</b> for a larger group."] : ["Mọi cột bên trái cũng hụt. Tìm tiếp <b>bên phải</b>.", "All bars to the left fall short too. Look <b>right</b>."], { mk: 1, m: s.m, kn: s.kn, lo: s.lo, hi: s.hi, lines: s.ok ? [1, 2, 3] : [1, 2, 4] })); else push(2, ["Chia đôi liên tục", "Keep halving"], [`${num(S.length)} lần so sánh cho ${num(n)} bài.`, `${numE(S.length)} comparisons for ${numE(n)} papers.`], { lines: [1, 2, 3, 4] });
    push(2, answer ? [`Cột đạt đầu tiên ở chỉ số ${num(lo)}`, `The first bar that works: index ${numE(lo)}`] : ["Không cột nào đạt", "No bar works"], [`h = ${num(n)} − ${num(lo)} = <b>${num(answer)}</b>.`, `h = ${numE(n)} − ${numE(lo)} = <b>${numE(answer)}</b>.`], { mk: 1, kn: all, h: 1, lines: [5] });
    end([`h = <b>${num(answer)}</b>.`, `h = <b>${numE(answer)}</b>.`], ["Mỗi lần bỏ một nửa: <b>O(log n)</b>.", "Half is dropped each time: <b>O(log n)</b>."], ["Điều kiện chỉ đổi <b>một lần</b> từ sai sang đúng? Tìm nhị phân chỗ đổi đó.", "Does a condition flip <b>only once</b> from false to true? Binary search for the flip."], { mk: 1, kn: all, h: 1 });
    return { answer, steps, A, n, sm, as: num(answer), answer };
  },

  draw(st, g, { A, n, sm, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều bài để vẽ)", "(too many papers to draw)"]); else { const sw = 66, u = Math.min(46, (W - sw - 4) / n), x0 = (W - sw - n * u) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, cap = Math.max(n + 1, Math.min(n + 3, Math.max(...A))), H = 132, h = (v) => (Math.min(v, cap) / cap) * H, yb = y + H + 24, kn = st.kn || {}; if (st.lo != null && st.lo < st.hi) g.box("fr", (X(st.lo) + X(st.hi - 1)) / 2, yb - H / 2 + 4, (st.hi - st.lo) * u, H + 46, { t: "", r: 7, c: "g0", fill: "none", dash: true, layer: 0 }); A.forEach((v, i) => { const c = st.h && i >= n - answer ? "g2" : kn[i] === 1 ? "g2" : kn[i] === 0 ? "red" : "soft", me = st.m === i; g.box("b" + i, X(i), yb - Math.max(3, h(v)) / 2, u * 0.62, Math.max(3, h(v)), { t: "", r: 3, c, fill: me ? "solid" : "tint" }); g.text("v" + i, X(i), (st.mk && h(n - i) - Math.max(3, h(v)) > -1 && h(n - i) - Math.max(3, h(v)) < 20 ? yb - h(n - i) - 11 : yb - Math.max(3, h(v)) - 10), String(v), { size: 13.5, bold: true, c: c === "soft" ? "ink" : c }); if (st.mk) g.line("m" + i, X(i) - u / 2 + 2, yb - h(n - i), X(i) + u / 2 - 2, yb - h(n - i), { c: "g1", w: 2.6, layer: 2 }); g.text("i" + i, X(i), yb + 14, String(i), { size: 12, c: me ? "ink" : "soft", bold: me }); g.text("n" + i, X(i), yb + 36, st.mk ? String(n - i) : " ", { size: 13.5, c: "g1", bold: true }); }); g.text("li", x0 - 6, yb + 14, g.t(["chỉ số", "index"]), { size: 12, c: "soft", a: "end" }); if (st.mk) g.text("ln", x0 - 6, yb + 36, g.t(["cần n − i", "need n − i"]), { size: 12, c: "g1", a: "end" }); y = yb + 50; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
