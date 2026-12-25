const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1438, Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit. All pairs are close enough exactly when the largest and the smallest are. Slide a window and keep two lines of candidates: one whose front is always the largest, one whose front is always the smallest. Viewers play, pause, step or scrub, switch language, change speed and try random arrays with a limit.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 7, 9, 11, 8, 6, 10], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 2, 4, 7], 4] },
    ex1: { name: ["Giới hạn bằng 0", "A limit of 0"], input: [[4, 2, 2, 2, 4, 4, 2, 2], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 12)), r(0, 8)];
  },
  code: [
    ["hàng lớn, hàng nhỏ = rỗng,     trái = 0", "max line, min line = empty,     left = 0"],
    ["với mỗi số x ở bên phải:", "for each number x on the right:"],
    ["    bỏ khỏi cuối hàng lớn các số < x,     thêm x", "    drop numbers < x from the end of the max line,     add x"],
    ["    bỏ khỏi cuối hàng nhỏ các số > x,     thêm x", "    drop numbers > x from the end of the min line,     add x"],
    ["    khi đầu hàng lớn − đầu hàng nhỏ > limit:     bỏ số bên trái, trái + 1", "    while front of max − front of min > limit:     drop the left number, left + 1"],
    ["    tốt nhất = max(tốt nhất, độ dài cửa sổ)", "    best = max(best, window length)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A, lim]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, X1 = [], N1 = [], T = [], sm = n <= 9 && Math.max(...A) <= 99; let l = 0, answer = 0, bw = [0, 0], hx = 0, hn = 0; for (let i = 0; i < n; i++) { while (X1.length > hx && A[X1[X1.length - 1]] < A[i]) X1.pop(); X1.push(i); while (N1.length > hn && A[N1[N1.length - 1]] > A[i]) N1.pop(); N1.push(i); const l0 = l, d0 = A[X1[hx]] - A[N1[hn]]; while (A[X1[hx]] - A[N1[hn]] > lim) { if (X1[hx] === l) hx++; if (N1[hn] === l) hn++; l++; } const up = i - l + 1 > answer; if (up) { answer = i - l + 1; bw = [l, i]; } if (sm) T.push({ i, l0, l, d0, d: A[X1[hx]] - A[N1[hn]], mx: A[X1[hx]], mn: A[N1[hn]], up, b: answer, X1: X1.slice(hx), N1: N1.slice(hn) }); } let run = 1, adj = 1; for (let i = 1; i < n; i++) { run = Math.abs(A[i] - A[i - 1]) <= lim ? run + 1 : 1; adj = Math.max(adj, run); } const sl = sm ? A.slice(bw[0], bw[1] + 1).join(", ") : "";
    push(0, [`Hai số bất kỳ lệch nhau không quá ${num(lim)}`, `Any two numbers at most ${numE(lim)} apart`], [`Tìm đoạn liền <b>dài nhất</b> mà hai số bất kỳ trong đó lệch nhau không quá <b>${num(lim)}</b>.`, `Find the <b>longest</b> consecutive stretch in which any two numbers differ by at most <b>${numE(lim)}</b>.`], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], [sm ? `Đoạn ${sl}.` : "Đoạn tốt nhất.", sm ? `The stretch ${sl}.` : "The best stretch."], { l: bw[0], i: bw[1], ok: 1 });
    push(1, ["Chỉ so hai số cạnh nhau?", "Compare only neighbors?"], adj > answer ? [`Sẽ ra ${num(adj)}. Nhưng đi từng bậc nhỏ vẫn có thể leo rất cao: <b>mọi cặp</b> đều phải gần nhau.`, `That would give ${numE(adj)}. But small steps can still climb high: <b>every pair</b> must be close.`] : ["Không đủ: đi từng bậc nhỏ vẫn có thể leo rất cao. <b>Mọi cặp</b> đều phải gần nhau.", "Not enough: small steps can still climb high. <b>Every pair</b> must be close."], {});
    push(2, ["Chỉ cần số lớn nhất và nhỏ nhất", "Only the largest and smallest matter"], ["Mọi cặp đều gần nhau khi <b>lớn nhất − nhỏ nhất ≤ giới hạn</b>. Trượt cửa sổ, và giữ hai hàng để biết ngay hai số đó.", "Every pair is close when <b>largest − smallest ≤ limit</b>. Slide a window and keep two lines that show those two at once."], { X1: [], N1: [], b: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.l > t.l0 ? [`Thêm ${A[t.i]}: chênh ${t.d0} > ${lim}, bỏ bên trái`, `Add ${A[t.i]}: range ${t.d0} > ${lim}, drop left`] : [`Thêm ${A[t.i]}: ${t.mx} − ${t.mn} = ${t.d} ≤ ${lim}`, `Add ${A[t.i]}: ${t.mx} − ${t.mn} = ${t.d} ≤ ${lim}`], t.l > t.l0 ? [`Bỏ ${A.slice(t.l0, t.l).join(", ")} thì còn ${t.mx} − ${t.mn} = ${t.d}. Cửa sổ dài ${t.i - t.l + 1}.`, `Without ${A.slice(t.l0, t.l).join(", ")} it is ${t.mx} − ${t.mn} = ${t.d}. Window of ${t.i - t.l + 1}.`] : [`Cửa sổ dài <b>${t.i - t.l + 1}</b>${t.up ? ", tốt nhất tới giờ" : `, không hơn ${t.b}`}.`, `Window of <b>${t.i - t.l + 1}</b>${t.up ? ", the best so far" : `, no better than ${t.b}`}.`], { l: t.l, i: t.i, X1: t.X1, N1: t.N1, mx: t.mx, mn: t.mn, b: t.b, up: t.up, lines: [1, 2, 3, ...(t.l > t.l0 ? [4] : []), 5] })); else push(2, ["Hai hàng ứng viên", "Two lines of candidates"], ["Số nhỏ hơn mà tới trước thì không bao giờ còn là lớn nhất nữa: bỏ luôn.", "A smaller number that came earlier can never be the largest again: drop it."], { lines: [1, 2, 3, 4, 5] });
    end([`<b>${num(answer)}</b>`, `<b>${numE(answer)}</b>`], ["Mỗi số vào và ra mỗi hàng một lần: <b>O(n)</b>.", "Each number enters and leaves each line once: <b>O(n)</b>."], ["Cần lớn nhất của cửa sổ trượt? Dùng <b>hàng đợi đơn điệu</b>: bỏ những số đã bị số mới hơn vượt qua.", "Need the maximum of a sliding window? Use a <b>monotonic queue</b>: drop whatever a newer number beats."], { l: bw[0], i: bw[1], ok: 1, lines: [6] });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(46, (W - 20) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, H = 86, M = Math.max(...A), yb = y + H + 26, hh = (v) => 8 + (v / M) * (H - 8), w = st.l != null, c = st.ok || st.up ? "g2" : "g1"; if (w) g.box("win", (X(st.l) + X(st.i)) / 2, yb - H / 2 - 2, (st.i - st.l + 1) * u, H + 44, { t: "", r: 10, c, fill: "none", layer: 0, edge: 2.4 }); A.forEach((v, i) => { const inn = w && i >= st.l && i <= st.i; g.box("a" + i, X(i), yb - hh(v) / 2, u - 14, hh(v), { t: "", r: 4, c: inn ? c : "g0", fill: "tint", dim: st.X1 && w && !inn, on: st.X1 && st.i === i }); g.text("t" + i, X(i), yb - hh(v) - 10, String(v), { size: 14.5, bold: inn, c: inn ? c : "soft", dim: st.X1 && w && !inn }); }); y = yb + 28; if (st.X1) { [["mx", ["lớn nhất", "largest"], st.X1, "g1"], ["mn", ["nhỏ nhất", "smallest"], st.N1, "g3"]].forEach(([k, nm, L, cl], z) => { const yy = y + 14 + z * 33, xs = W / 2 - 60; g.text(k + "l", xs - 10, yy, nm, { size: 13.5, c: "soft", a: "end" }); g.line(k + "b", xs, yy + 15, xs + 150, yy + 15, { c: "line", w: 1.5 }); L.forEach((q, p) => g.box(k + q, xs + 17 + p * 36, yy, 31, 25, { t: String(A[q]), size: 14.5, bold: p === 0, r: 6, c: p === 0 ? cl : "line", fill: p === 0 ? "tint" : "pane", on: p === 0 })); }); y += 68; chips("sc", [g.t(["tốt nhất: ", "best: "]) + st.b], () => (st.up ? "g2!" : "g2"), { size: 15, h: 30 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
