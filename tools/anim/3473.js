const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3473, Sum of K Subarrays With Length at Least M. Either the last number is skipped, or a piece ends right there. The best start for that piece is one running maximum, so each layer of the table is a single pass. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, -4, 3, -1, 4], 2, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, -1, 3, 3, 4], 2, 2] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-3, -2, -1], 1, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 6), m = r(1, 3); return [arr(n, () => r(-5, 6)), r(1, Math.min(2, Math.floor(n / m))), m];
  },
  code: [
    ["P[i] = tổng của i số đầu", "P[i] = sum of the first i numbers"],
    ["tầng 0:   cũ[i] = 0 với mọi i", "layer 0:   old[i] = 0 for every i"],
    ["với t = 1 … k:   tốt nhất = −∞", "for t = 1 … k:   best = −∞"],
    ["    với i = 1 … n:", "    for i = 1 … n:"],
    ["        nếu i ≥ m:   tốt nhất = max(tốt nhất, cũ[i − m] − P[i − m])", "        if i ≥ m:   best = max(best, old[i − m] − P[i − m])"],
    ["        mới[i] = max(mới[i − 1],   tốt nhất + P[i])", "        new[i] = max(new[i − 1],   best + P[i])"],
    ["    cũ = mới", "    old = new"],
    ["trả về cũ[n]", "return old[n]"],
  ],

  record([A, k, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [0]; A.forEach((v) => P.push(P.at(-1) + v)); const sm = n <= 7 && k <= 3, X = -Infinity; let old = Array(n + 1).fill(0), sg = Array(n + 1).fill([]); const D = [old.slice()], T = []; for (let t = 1; t <= k; t++) { const nw = Array(n + 1).fill(X), ns = Array(n + 1).fill(null); let b = X, bj = -1; for (let i = 1; i <= n; i++) { if (i >= m && old[i - m] > X && old[i - m] - P[i - m] > b) { b = old[i - m] - P[i - m]; bj = i - m; } const tk = b > X ? b + P[i] : X, sk = nw[i - 1], take = tk > sk; nw[i] = take ? tk : sk; if (sm) { ns[i] = take ? [...sg[bj], [bj, i]] : ns[i - 1]; if (nw[i] > X) T.push({ t, i, tk, sk, take, j: bj, v: nw[i], s: ns[i], pv: old[bj] }); } } old = nw; if (sm) { sg = ns; D.push(nw.slice()); } } const answer = old[n], fs = sm ? sg[n] : [], nn = (v) => num(v), z = (v) => (v === X ? null : v);
    push(0, [`Chọn đúng ${num(k)} đoạn không chồng nhau`, `Choose exactly ${numE(k)} separate piece${es(k)}`], [`Mỗi đoạn dài <b>ít nhất ${num(m)}</b>. Tổng các số được chọn phải lớn nhất.`, `Each has <b>at least ${numE(m)}</b> number${es(m)}. The total must be as large as possible.`], { u: 0 });
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `Largest total: ${numE(answer)}`], ["Phải đủ số đoạn, <b>kể cả khi tổng âm</b>.", "All pieces are required, <b>even if the total is negative</b>."], { u: 0, s: fs });
    push(1, ["Thử mọi chỗ bắt đầu của đoạn cuối?", "Try every start for the last piece?"], ["Đúng, nhưng tốn <b>O(k · n²)</b>: 667 · 2.000² là gần 3 tỉ.", "Correct, but <b>O(k · n²)</b>: 667 · 2,000² is nearly 3 billion."], { u: 0 });
    push(1, ["Chọn các đoạn tổng lớn nhất trước?", "Grab the best piece first?"], ["Đoạn tốt nhất có thể <b>chắn mất chỗ</b> của các đoạn còn lại.", "The best piece may <b>block the room</b> the others need."], { u: 0 });
    push(2, ["Bảng tại các vạch ngăn", "A table at the borders"], ["Ô (t, i): tổng tốt nhất của <b>t đoạn</b> nằm trong <b>i số đầu</b>. Với 0 đoạn thì bằng 0.", "Cell (t, i): the best total of <b>t pieces</b> within <b>the first i numbers</b>. Zero pieces give 0."], { u: 0, z: true, lines: [0, 1] });
    T.forEach((c, q) => push(2, [`${num(c.t)} đoạn trong ${num(c.i)} số đầu: ${nn(c.v)}`, `${numE(c.t)} piece${es(c.t)} in the first ${numE(c.i)}: ${numE(c.v)}`], c.take ? [`Đoạn cuối bắt đầu tốt nhất ở vạch ${c.j}: ${num(c.pv)} + ${num(P[c.i] - P[c.j])} = <b>${num(c.tk)}</b>${c.sk > X ? `, hơn ${num(c.sk)}` : ""}.`, `The last piece best starts at border ${c.j}: ${numE(c.pv)} + ${numE(P[c.i] - P[c.j])} = <b>${numE(c.tk)}</b>${c.sk > X ? `, above ${numE(c.sk)}` : ""}.`] : [`Kết thúc ở đây chỉ được ${num(c.tk)}. Bỏ số cuối, giữ <b>${num(c.sk)}</b>.`, `Ending here gives only ${numE(c.tk)}. Skip the last number and keep <b>${numE(c.sk)}</b>.`], { u: (c.t - 1) * (n + 1) + c.i + 1, z: true, cl: [c.t, c.i], fr: c.take ? [c.t - 1, c.j] : [c.t, c.i - 1], s: c.s, lines: c.i >= m ? [4, 5] : [5] })); if (!sm) push(2, ["Lập từng tầng một", "Fill layer by layer"], ["Mỗi tầng chỉ một lượt quét, giữ <b>một số tốt nhất</b>.", "Each layer is one pass keeping <b>one best value</b>."], { u: 0, lines: [2, 3, 4, 5, 6] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `Largest total: <b>${numE(answer)}</b>.`], ["Mỗi tầng một lượt quét: <b>O(k · n)</b>.", "One pass per layer: <b>O(k · n)</b>."], ["Tổng một đoạn là <b>P[i] − P[j]</b>. Tách riêng phần của j rồi giữ số tốt nhất.", "A piece's sum is <b>P[i] − P[j]</b>. Split off the j part and keep its best."], { u: 99, z: true, s: fs, cl: [k, n], lines: [7] });
    return { answer, steps, A, k, n, sm, D: sm ? D.map((q) => q.map(z)) : [] };
  },

  draw(st, g, { A, k, n, sm, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const L = 58, c = Math.min(46, (W - L - 6) / (n + 1)), x0 = W / 2 - ((n + 1) * c + L) / 2 + L + c / 2, X = (i) => x0 + i * c, co = ["g0", "g1", "g3"], v0 = y + 22, M = (v) => String(v).replace("-", "−"), sg = st.s || []; A.forEach((v, i) => { const w = sg.findIndex(([a, b]) => i >= a && i < b); g.box("a" + i, X(i + .5), v0, c - 5, 34, { t: M(v), size: 17, bold: true, r: 7, ...look(w >= 0 ? co[w % 3] + "!" : sg.length ? "-" : "") }); }); g.text("al", x0 - c / 2 - 6, v0, "nums", { size: 14, a: "end" });
    const y1 = v0 + 34; for (let i = 0; i <= n; i++) g.text("b" + i, X(i), y1, i, { size: 13, bold: !!st.cl && st.cl[1] === i }); g.text("bl", x0 - c / 2 - 6, y1, ["vạch", "border"], { size: 13, a: "end" });
    for (let t = 0; t <= k; t++) { const v = y1 + 28 + t * 36; g.text("t" + t, x0 - c / 2 - 6, v, [`${t} đoạn`, `${t} piece${t === 1 ? "" : "s"}`], { size: 13, a: "end", bold: !!st.cl && st.cl[0] === t }); for (let i = 0; i <= n; i++) { const kn = t ? (t - 1) * (n + 1) + i < st.u : st.z, d = D[t][i], me = st.cl && st.cl[0] === t && st.cl[1] === i, fr = st.fr && st.fr[0] === t && st.fr[1] === i; g.box(`d${t}_${i}`, X(i), v, c - 5, 30, { t: !kn ? "" : d == null ? "✗" : M(d), size: 15, bold: true, r: 6, ...look(!kn ? "~" : me ? "g2!" : fr ? "g4!" : d == null ? "-" : t ? "g2" : "") }); } }
    if (st.fr) { const [t, j] = st.fr, [t2, i] = st.cl, Y = (q) => y1 + 28 + q * 36; if (t !== t2) g.line("fl", X(j) + 6, Y(t) + 15, X(i) - 6, Y(t2) - 15, { c: "g4", w: 3, arrow: true, layer: 2 }); }
    y = y1 + 28 + k * 36 + 26; note("n", ["✗: không đủ chỗ", "✗: not enough room"], { size: 13 }); }
    if (st.done) ans([String(answer).replace("-", "−"), String(answer).replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
