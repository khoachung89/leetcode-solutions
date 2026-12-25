const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3429, Paint House IV. The mirror rule ties a house to the far end of the street, so walk from both ends toward the middle, one mirrored pair at a time. Then every rule involves only this pair and the previous one. Viewers play, pause, step or scrub, switch language, change speed and try random painting costs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[2, 4, 6], [5, 3, 8], [7, 1, 9], [4, 6, 2], [3, 5, 7], [8, 2, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[3, 5, 7], [6, 2, 9], [4, 8, 1], [7, 3, 5]]] },
    ex1: { name: ["Hai nhà", "Two houses"], input: [2, [[0, 5, 5], [0, 5, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = 2 * r(2, 3); return [n, arr(n, () => arr(3, () => r(1, 9)))];
  },
  code: [
    ["f = bảng 3 × 3:   f[a][b] khi nhà trái màu a, nhà đối xứng màu b", "f = 3 × 3 table:   f[a][b] with the left house a and its mirror b"],
    ["với mỗi cặp (i, n − 1 − i),   từ hai đầu vào giữa:", "for each pair (i, n − 1 − i),   from the ends to the middle:"],
    ["    với mọi a ≠ b:", "    for every a ≠ b:"],
    ["        trước = f[p][q] nhỏ nhất với p ≠ a,   q ≠ b     (cặp đầu: 0)", "        prev = smallest f[p][q] with p ≠ a,   q ≠ b     (first pair: 0)"],
    ["        mới[a][b] = trước + giá[i][a] + giá[n − 1 − i][b]", "        new[a][b] = prev + cost[i][a] + cost[n − 1 − i][b]"],
    ["đáp án = số nhỏ nhất trong f", "answer = the smallest number in f"],
  ],

  record([n, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const X = Infinity, sm = n <= 8; let f = null; const L = [], fr = []; for (let i = 0; i < n / 2; i++) { const j = n - 1 - i, nw = Array.from({ length: 3 }, () => [X, X, X]), fq = Array.from({ length: 3 }, () => [null, null, null]); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { if (a === b) continue; let p0 = i ? X : 0, w = null; if (i) for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) if (p !== a && q !== b && f[p][q] < p0) { p0 = f[p][q]; w = [p, q]; } nw[a][b] = p0 + C[i][a] + C[j][b]; fq[a][b] = w; } if (sm) { L.push(nw.map((q) => q.map((v) => (v === X ? null : v)))); fr.push(fq); } f = nw; } const answer = Math.min(...f.flat()); let ba = 0, bb = 0; f.forEach((q, a) => q.forEach((v, b) => { if (v === answer && f[ba][bb] !== answer) { ba = a; bb = b; } })); const col = Array(n).fill(-1); if (sm) { let a = ba, b = bb; for (let i = n / 2 - 1; i >= 0; i--) { col[i] = a; col[n - 1 - i] = b; const w = fr[i][a][b]; if (w) [a, b] = w; } } const cv = ["xanh", "cam", "tím"], ce = ["blue", "orange", "purple"], sg = C.reduce((s, q) => s + Math.min(...q), 0);
    push(0, [`Sơn ${num(n)} nhà bằng ba màu`, `Paint ${numE(n)} houses in three colors`], ["Hai nhà <b>cạnh nhau</b> khác màu. Hai nhà <b>đối xứng</b> qua giữa dãy cũng khác màu.", "<b>Neighbors</b> differ in color. Houses that <b>mirror each other</b> differ too."], { arc: true });
    push(0, [`Rẻ nhất: ${num(answer)}`, `Cheapest: ${numE(answer)}`], ["Mỗi cột chọn đúng một màu.", "Each column picks exactly one color."], { col: sm ? col : null, arc: true });
    push(1, ["Nhà nào cũng lấy màu rẻ nhất?", "Give every house its cheapest color?"], sg < answer ? [`Tổng chỉ ${num(sg)}, nhưng <b>vi phạm luật khác màu</b>.`, `That totals ${numE(sg)}, but it <b>breaks the color rules</b>.`] : ["Lần này may mắn đúng, nhưng thường sẽ <b>vi phạm luật khác màu</b>.", "Lucky this time, but usually it <b>breaks the color rules</b>."], { arc: true });
    push(1, ["Đi từ trái sang phải?", "Go from left to right?"], ["Tới nửa sau phải <b>nhớ màu của cả nửa đầu</b>, quá nhiều trạng thái.", "The second half would need <b>all colors of the first half</b>: far too many states."], { arc: true });
    push(2, ["Đi từ hai đầu vào giữa", "Walk from both ends inward"], ["Mỗi bước sơn <b>một cặp đối xứng</b>. Luật nào cũng chỉ liên quan tới cặp này và cặp trước.", "Each step paints <b>one mirrored pair</b>. Every rule involves just this pair and the previous."], { arc: true, i: 0, lines: [0, 1] });
    if (sm) for (let i = 0; i < n / 2; i++) { const j = n - 1 - i, t = L[i]; push(2, [`Cặp nhà ${i} và ${j}: sáu cách`, `Houses ${i} and ${j}: six ways`], i ? [`Mỗi ô: giá của hai nhà cộng ô <b>rẻ nhất trước đó khác hàng và khác cột</b>.`, `Each cell: both costs plus the <b>cheapest earlier cell in another row and column</b>.`] : ["Hai màu phải khác nhau nên đường chéo bị cấm. Mỗi ô là <b>tổng hai giá</b>.", "The two colors must differ, so the diagonal is out. Each cell is <b>the sum of two costs</b>."], { i, cu: t, pv: i ? L[i - 1] : null, lines: [1, 2, 3, 4] }); if (i) { let a = 0, b = 1; t.forEach((q, x) => q.forEach((v, y) => { if (v != null && v < t[a][b]) { a = x; b = y; } })); const w = fr[i][a][b]; push(2, [`Ví dụ ô ${cv[a]}, ${cv[b]}: ${num(t[a][b])}`, `For example ${ce[a]}, ${ce[b]}: ${numE(t[a][b])}`], [`Trước đó rẻ nhất là ${num(L[i - 1][w[0]][w[1]])}. Thêm ${num(C[i][a])} + ${num(C[j][b])} = <b>${num(t[a][b])}</b>.`, `The cheapest before is ${numE(L[i - 1][w[0]][w[1]])}. Add ${numE(C[i][a])} + ${numE(C[j][b])} = <b>${numE(t[a][b])}</b>.`], { i, cu: t, pv: L[i - 1], me: [a, b], w, lines: [3, 4] }); } } else push(2, ["Làm lần lượt từng cặp", "Do the pairs one by one"], ["Mỗi cặp chỉ có 6 cách tô hợp lệ.", "Each pair has just 6 valid colorings."], { lines: [1, 2, 3, 4] });
    end([`Rẻ nhất: <b>${num(answer)}</b>.`, `Cheapest: <b>${numE(answer)}</b>.`], ["Mỗi cặp nhiều nhất 9 × 9 phép thử: <b>O(n)</b>.", "At most 9 × 9 checks per pair: <b>O(n)</b>."], ["Luật nối hai đầu dãy? Hãy <b>đi từ hai đầu vào giữa</b> cùng lúc.", "A rule links both ends? <b>Walk inward from both ends</b> at once."], { col: sm ? col : null, arc: true, lines: [5] });
    return { answer, steps, n, C, sm };
  },

  draw(st, g, { n, C, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều nhà để vẽ)", "(too many houses to draw)"]); else { const co = ["g0", "g1", "g3"], nm = [["xanh", "blue"], ["cam", "orange"], ["tím", "purple"]], c = Math.min(44, (W - 62) / n), x0 = W / 2 - (n * c + 54) / 2 + 54, X = (i) => x0 + (i + .5) * c, i = st.i, inP = (h) => i != null && (h === i || h === n - 1 - i), v0 = y + 62; if (st.arc || i != null) for (let q = 0; q < n / 2; q++) { const on = i == null || i === q; g.line("m" + q, X(q), v0 - 11, X(n - 1 - q), v0 - 11, { c: on && i != null ? "red" : "soft", w: on && i != null ? 3 : 1.5, bend: 10 + (n - 1 - 2 * q) * 8, dim: !on }); }
    for (let h = 0; h < n; h++) g.text("h" + h, X(h), v0, h, { size: 13, bold: inP(h) }); for (let a = 0; a < 3; a++) { const v = v0 + 24 + a * 32; g.text("n" + a, x0 - 7, v, nm[a], { size: 13, a: "end", bold: true, c: co[a] }); for (let h = 0; h < n; h++) g.box(`c${h}_${a}`, X(h), v, c - 5, 27, { t: C[h][a], size: 15, bold: true, r: 6, ...look(st.col ? (st.col[h] === a ? co[a] + "!" : "-") : st.me ? ((h === i && a === st.me[0]) || (h === n - 1 - i && a === st.me[1]) ? co[a] + "!" : "-") : inP(h) ? co[a] : i != null ? "-" : co[a]) }); }
    y = v0 + 24 + 3 * 32 - 4; if (st.cu) { const k = 34, gap = W / 4, mk = (key, cx, T, ti, f) => { const x1 = cx - 1.5 * k + 8; g.text(key + "t", cx + 8, y + 8, ti, { size: 13 }); for (let b = 0; b < 3; b++) g.box(key + "u" + b, x1 + (b + .5) * k, y + 27, 14, 14, { t: "", r: 4, ...look(co[b] + "#") }); for (let a = 0; a < 3; a++) { g.box(key + "s" + a, x1 - 12, y + 50 + a * 30, 14, 14, { t: "", r: 4, ...look(co[a] + "#") }); for (let b = 0; b < 3; b++) g.box(`${key}${a}_${b}`, x1 + (b + .5) * k, y + 50 + a * 30, k - 4, 26, { t: T && T[a][b] != null ? T[a][b] : a === b ? "✗" : "", size: 14, bold: true, r: 6, ...look(a === b ? "-" : f(a, b)) }); } }, y1 = y; mk("p", W / 2 - gap, st.pv, ["cặp trước", "previous pair"], (a, b) => (!st.pv ? "~" : st.me ? (a === st.w[0] && b === st.w[1] ? "g4!" : a !== st.me[0] && b !== st.me[1] ? "g4" : "-") : "g4")); mk("q", W / 2 + gap, st.cu, ["cặp này", "this pair"], (a, b) => (st.me && a === st.me[0] && b === st.me[1] ? "g2!" : st.me ? "-" : "g2")); y = y1 + 130; note("n", ["hàng: màu nhà trái; cột: màu nhà phải", "row: left house; column: right house"], { size: 13 }); } else note("n2", ["cung nối: hai nhà đối xứng", "arcs join mirrored houses"], { size: 13 }); }
    if (st.done) ans([`tổng ${answer}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
