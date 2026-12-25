const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3409, Longest Subsequence With Decreasing Adjacent Difference. Only two things about a subsequence matter for its future, the last value and the last difference. Values are small, so keep a table over those two and let every new number extend it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 6, 2, 5, 3, 6, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 5, 3, 4, 2, 1]] },
    ex1: { name: ["Bằng nhau hết", "All equal"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 8), () => r(1, 6))];
  },
  code: [
    ["dài[v][d] = dãy dài nhất kết thúc ở giá trị v,   hiệu cuối ≥ d", "len[v][d] = longest subsequence ending with value v,   last difference ≥ d"],
    ["với mỗi số x:", "for each number x:"],
    ["    với mọi v đã gặp:   d = |x − v|,   mới[d] = max(mới[d],   dài[v][d] + 1)", "    for every v seen:   d = |x − v|,   new[d] = max(new[d],   len[v][d] + 1)"],
    ["    với d từ lớn về 0:   lan max của mới sang các d nhỏ hơn     (ít nhất 1)", "    for d from large to 0:   carry the max of new to smaller d     (at least 1)"],
    ["    dài[x][d] = max(dài[x][d], mới[d])", "    len[x][d] = max(len[x][d], new[d])"],
    ["trả về số lớn nhất trong bảng", "return the largest number in the table"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = Math.max(...A), F = Array.from({ length: V + 1 }, () => new Uint16Array(V + 1)), sm = V <= 7 && n <= 10, Sq = sm ? Array.from({ length: V + 1 }, () => Array(V + 1).fill(null)) : null, T = []; let answer = 1, bs = sm ? [0] : []; A.forEach((x, i) => { const e = new Uint16Array(V + 1), eq = sm ? Array(V + 1).fill(null) : null; let tp = null; for (let v = 1; v <= V; v++) if (F[v][0]) { const d = Math.abs(x - v), l = F[v][d] + 1; if (l > e[d] && F[v][d]) { e[d] = l; if (sm) { eq[d] = [...Sq[v][d], i]; } if (!tp || l > tp.l) tp = { v, d, l }; } } let b = 1, q = sm ? [i] : null; for (let d = V; d >= 0; d--) { if (e[d] > b) { b = e[d]; if (sm) q = eq[d]; } if (b > F[x][d]) { F[x][d] = b; if (sm) Sq[x][d] = q; } } if (F[x][0] > answer) { answer = F[x][0]; if (sm) bs = Sq[x][0]; } if (sm) T.push({ i, x, tp, F: F.slice(1).map((r) => [...r].slice(0, V)), s: tp ? eq[tp.d] : [i], a: answer }); }); const df = bs.slice(1).map((q, z) => Math.abs(A[q] - A[bs[z]]));
    push(0, ["Hiệu giữa hai số liền nhau không được tăng", "Neighboring differences must never grow"], ["Chọn một số phần tử, giữ thứ tự. Các hiệu (bỏ dấu) phải <b>nhỏ dần hoặc bằng</b>.", "Keep some elements in order. The absolute differences must be <b>non-increasing</b>."], {});
    push(0, [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`], df.length ? [`Các hiệu: <b>${df.map((v) => num(v)).join("; ")}</b>.`, `The differences: <b>${df.map((v) => numE(v)).join("; ")}</b>.`] : ["Một số đứng riêng luôn hợp lệ.", "A single number is always valid."], { s: bs });
    push(1, ["Nhớ hai phần tử cuối?", "Remember the last two elements?"], ["Hai chỉ số cuối rồi thử mọi cái trước đó: <b>O(n³)</b>.", "The last two indexes, trying every one before: <b>O(n³)</b>."], {});
    push(1, ["Chỉ nhớ dãy dài nhất tới mỗi số?", "Only the longest ending at each number?"], ["Không đủ: dãy ngắn hơn nhưng có <b>hiệu cuối lớn hơn</b> có thể nối được xa hơn.", "Not enough: a shorter one with a <b>larger last difference</b> may grow further."], {});
    push(2, ["Trạng thái: giá trị cuối và hiệu cuối", "State: last value and last difference"], ["Giá trị nhỏ (tới 300) nên lập được bảng. Cột d: hiệu cuối <b>ít nhất là d</b>.", "Values are small (up to 300), so a table fits. Column d: last difference <b>at least d</b>."], { F: sm ? F.slice(1).map((r) => Array(V).fill(0)) : null, lines: [0] });
    T.forEach((t) => push(2, [`x = ${num(t.x)}: ${t.tp ? `nối thành dài ${num(t.tp.l)}` : "đứng một mình"}`, `x = ${numE(t.x)}: ${t.tp ? `extends to ${numE(t.tp.l)}` : "stands alone"}`], t.tp ? [`Tốt nhất là nối sau ${num(t.tp.v)}, hiệu ${num(t.tp.d)}: ${num(t.tp.l - 1)} + 1 = <b>${num(t.tp.l)}</b>. Ghi vào hàng ${num(t.x)}.`, `Best is after ${numE(t.tp.v)}, difference ${numE(t.tp.d)}: ${numE(t.tp.l - 1)} + 1 = <b>${numE(t.tp.l)}</b>. Written in row ${numE(t.x)}.`] : ["Chưa có hiệu nào, nên hợp với <b>mọi d</b>.", "No difference yet, so it suits <b>every d</b>."], { F: t.F, cur: t.i, x: t.x, sr: t.tp && [t.tp.v, t.tp.d], s: t.s, a: t.a, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Mỗi số cập nhật một hàng", "Each number updates one row"], ["Thử nối sau mọi giá trị đã gặp.", "Try to follow every value seen."], { lines: [1, 2, 3, 4] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Mỗi số thử nhiều nhất 300 giá trị: <b>O(n · 300)</b>.", "Each number tries at most 300 values: <b>O(n · 300)</b>."], ["Giá trị nhỏ, n lớn? Đặt trạng thái theo <b>giá trị</b> thay vì chỉ số.", "Small values, large n? Index the state by <b>value</b>, not position."], { F: T.length ? T.at(-1).F : null, s: bs, lines: [5] });
    return { answer, steps, A, V, sm };
  },

  draw(st, g, { A, V, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const s = new Set(st.s || []), S = st.s || []; y += 10; const P = bars("a", A, 74, (v, i) => (i === st.cur ? "g1!" : s.has(i) ? "g2!" : st.cur != null && i > st.cur ? "-" : st.s ? "-" : ""), { idx: false, max: 40, top: 7 }); for (let q = 1; q < S.length; q++) g.line("l" + q, P.X(S[q - 1]), P.Y(A[S[q - 1]]), P.X(S[q]), P.Y(A[S[q]]), { c: "g2", w: 3, layer: 2 }); y += 4;
    if (st.F) { table("t", st.F, (v, i, j) => (st.sr && i + 1 === st.sr[0] && j === st.sr[1] ? "g4!" : i + 1 === st.x ? (v ? "g1!" : "") : v ? "g2" : "-"), { top: st.F[0].map((_, j) => (j ? `≥${j}` : "≥0")), side: st.F.map((_, i) => [`cuối ${i + 1}`, `ends ${i + 1}`]), sw: 58, max: 38, h: 25, size: 14 }); note("n", ["cột: hiệu cuối ít nhất là bao nhiêu", "column: last difference at least this"], { size: 13 }); } else note("n2", ["chiều cao là giá trị", "height is the value"], { size: 13 }); if (st.a != null && !st.done) chips("z", [[`dài nhất: ${st.a}`, `longest: ${st.a}`]], () => "g4"); }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
