const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2541, Minimum Operations to Make Array Equal II. Look at the gaps, not the numbers. Each step moves one block of size k from a place with too much to a place with too little. Every gap must be whole blocks, and blocks above and below the line must balance. Viewers play, pause, step or scrub, switch language, change speed and try random two short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 2, 7, 4], [3, 8, 9, 2], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 1, 4], [1, 3, 7, 1], 3] },
    ex1: { name: ["Lệch không chia hết cho k", "A gap that k does not divide"], input: [[0, 7], [7, 0], 2] },
    ex2: { name: ["k bằng 0", "k is 0"], input: [[1, 2], [2, 1], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 6), k = r(1, 3), B = arr(n, () => r(4, 9)), A = [...B]; for (let q = r(0, 4); q--;) { const i = r(0, n - 1), j = r(0, n - 1); if (A[j] >= k) { A[i] += k; A[j] -= k; } } if (!r(0, 3)) A[r(0, n - 1)] += r(1, 3); return [A, B, k];
  },
  code: [
    ["k = 0:   0 nếu hai mảng giống nhau,   ngược lại −1", "k = 0:   0 if the arrays are equal,   else −1"],
    ["với mỗi vị trí:   lệch = A[i] − B[i]", "for each position:   gap = A[i] − B[i]"],
    ["    lệch không chia hết cho k:   trả về −1", "    gap not divisible by k:   return −1"],
    ["    cộng vào phần dư (lệch > 0) hoặc phần thiếu (lệch < 0)", "    add it to the surplus (gap > 0) or the shortage (gap < 0)"],
    ["dư ≠ thiếu:   trả về −1", "surplus ≠ shortage:   return −1"],
    ["trả về dư / k", "return surplus / k"],
  ],

  record([A, B, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = A.map((v, i) => v - B[i]), same = D.every((v) => v === 0); let up = 0, dn = 0; D.forEach((d) => { if (d > 0) dn += d; else up -= d; }); const bi = k ? D.findIndex((d) => d % k !== 0) : -1, answer = !k ? (same ? 0 : -1) : bi >= 0 || up !== dn ? -1 : dn / k, sm = n <= 8 && D.every((d) => Math.abs(d) <= 999) && A.concat(B).every((v) => v < 10000), bl = sm && k > 0 && bi < 0 && D.every((d) => Math.abs(d / k) <= 7), U0 = bl ? D.map((d) => d / k) : null, T = []; if (bl && answer > 0 && answer <= 8) { let u = [...U0]; for (let q = 0; q < answer; q++) { const a = u.findIndex((v) => v > 0), b = u.findIndex((v) => v < 0); u = u.map((v, i) => (i === a ? v - 1 : i === b ? v + 1 : v)); T.push({ a, b, u: [...u], q: q + 1 }); } }
    push(0, ["Biến mảng trên thành mảng dưới", "Turn the top array into the bottom one"], [`Mỗi thao tác <b>cộng ${num(k)}</b> vào một vị trí và <b>trừ ${num(k)}</b> ở một vị trí khác.`, `Each step <b>adds ${numE(k)}</b> at one position and <b>subtracts ${numE(k)}</b> at another.`], {});
    push(0, answer < 0 ? ["Không thể: −1", "Impossible: −1"] : [`Cần ${num(answer)} thao tác`, `${numE(answer)} step${es(answer)} needed`], !k ? [same ? "k = 0 nhưng hai mảng đã giống nhau." : "k = 0 nên không đổi được gì.", same ? "k = 0, but the arrays are equal already." : "k = 0, so nothing can change."] : answer < 0 ? (bi >= 0 ? [`Có chỗ lệch ${num(D[bi])}, không chia hết cho ${num(k)}.`, `One gap is ${numE(D[bi])}, not divisible by ${numE(k)}.`] : [`Dư ${num(dn)} nhưng thiếu ${num(up)}.`, `Surplus ${numE(dn)} but shortage ${numE(up)}.`]) : ["Dư bao nhiêu thì thiếu bấy nhiêu.", "The surplus equals the shortage."], { D: true });
    push(1, ["Thử từng dãy thao tác?", "Try sequences of steps?"], ["Mỗi thao tác có <b>n × (n − 1)</b> lựa chọn. Quá nhiều.", "Each step has <b>n × (n − 1)</b> choices. Far too many."], {});
    push(2, ["Chỉ nhìn phần lệch", "Look only at the gaps"], ["Lệch = A − B. Dương là <b>dư</b>, âm là <b>thiếu</b>. Cần đưa mọi chỗ về 0.", "Gap = A − B. Positive is <b>surplus</b>, negative is <b>shortage</b>. All must become 0."], { D: true, lines: k ? [1] : [0, 1] });
    if (!k) push(2, ["k = 0 không làm được gì", "k = 0 changes nothing"], [same ? "Hai mảng giống nhau: <b>0</b> thao tác." : "Hai mảng khác nhau: <b>−1</b>.", same ? "The arrays are equal: <b>0</b> steps." : "The arrays differ: <b>−1</b>."], { D: true, lines: [0] }); else if (bi >= 0) push(2, [`Lệch ${num(D[bi])} không chia hết cho ${num(k)}`, `Gap ${numE(D[bi])} is not a multiple of ${numE(k)}`], ["Mỗi thao tác chỉ đổi đúng k, nên <b>không bao giờ</b> về 0.", "Each step changes it by exactly k, so it <b>never</b> becomes 0."], { D: true, bi, lines: [2] }); else { push(2, ["Chia thành từng khối k", "Split into blocks of k"], up === dn ? [`Có ${num(dn / k)} khối dư và ${num(up / k)} khối thiếu: <b>vừa khớp</b>.`, `${numE(dn / k)} surplus block${es(dn / k)} and ${numE(up / k)} missing: <b>a perfect match</b>.`] : [`Có ${num(dn / k)} khối dư mà ${num(up / k)} khối thiếu. Tổng không đổi nên <b>không thể</b>.`, `${numE(dn / k)} surplus block${es(dn / k)} but ${numE(up / k)} missing. The total never changes: <b>impossible</b>.`], { D: true, u: U0, lines: up === dn ? [2, 3] : [3, 4] }); T.forEach((t) => push(2, [`Thao tác ${t.q}: ${t.a} → ${t.b}`, `Step ${t.q}: ${t.a} → ${t.b}`], ["Một khối dư lấp một chỗ thiếu.", "One surplus block fills a missing one."], { D: true, ...t, lines: [5] })); if (!T.length && up === dn) push(2, answer ? ["Mỗi thao tác chuyển một khối", "Each step moves one block"] : ["Không lệch chỗ nào", "No gaps at all"], answer ? [`Cần <b>${num(answer)}</b> lần.`, `It takes <b>${numE(answer)}</b>.`] : ["Hai mảng đã giống nhau.", "The arrays are already equal."], { D: true, lines: [5] }); }
    end(answer < 0 ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất: <b>${num(answer)}</b> thao tác.`, `Fewest: <b>${numE(answer)}</b> step${es(answer)}.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Đừng mô phỏng. Tìm <b>điều không đổi</b>: tổng phần lệch và số dư cho k.", "Do not simulate. Find <b>what stays fixed</b>: the total gap and the remainder mod k."], { D: true, u: T.length ? U0 : null, bi: bi >= 0 ? bi : null, lines: !k ? [0] : bi >= 0 ? [2] : up !== dn ? [4] : [5] });
    return { answer, steps, A, B, D, U0, sm, n, answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, B, D, U0, sm, n, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const f = (v) => (v > 0 ? "+" : "") + String(v).replace("-", "−"), R = [A, B]; if (st.D) R.push(D.map(f)); const C = table("t", R, (v, i, j) => (i < 2 ? "" : j === st.bi ? "red!" : D[j] > 0 ? "g1" : D[j] < 0 ? "g3" : "-"), { side: [["trên", "top"], ["dưới", "bottom"], ["lệch", "gap"]].slice(0, R.length).map((q) => g.t(q)), sw: 50, max: 48, h: 30, size: 14.5 }); if (st.u) { let hi = 0, lo = 0; U0.forEach((z) => { hi = Math.max(hi, z); lo = Math.min(lo, z); }); const zy = y + 14 * Math.max(1, hi) + 6; st.u.forEach((v, i) => { for (let q = 0; q < Math.abs(v); q++) g.box(`u${i}_${v > 0 ? "p" : "m"}${q}`, C.X(i), v > 0 ? zy - 8 - q * 14 : zy + 8 + q * 14, C.c - 10, 12, { r: 2, c: v > 0 ? "g1" : "g3", fill: v > 0 ? "tint" : "pane", dash: v < 0 }); }); g.line("zz", C.X(0) - C.c / 2, zy, C.X(n - 1) + C.c / 2, zy, { c: "ink", w: 1.6, layer: 2 }); if (st.a != null) g.line("mv", C.X(st.a), zy - 6, C.X(st.b), zy + 6, { c: "g2", w: 3, arrow: true, layer: 2 }); y = zy + 14 * Math.max(1, -lo) + 10; } }
    if (st.done) ans(answer < 0 ? "−1" : [`${out} thao tác`, `${outE} step${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
