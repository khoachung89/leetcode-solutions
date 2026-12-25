const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3825, Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND. An AND is non-zero exactly when one bit is set in every chosen number. So for each bit keep only the numbers that have it and run the usual increasing-subsequence search. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 6, 3, 7, 8, 11]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 7]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(0, 15))];
  },
  code: [
    ["tốt nhất = 0", "best = 0"],
    ["với mỗi bit b:", "for each bit b:"],
    ["    đuôi = rỗng     (đuôi[L] = số cuối nhỏ nhất của dãy tăng dài L + 1)", "    tails = empty     (tails[L] = smallest end of an increasing run of length L + 1)"],
    ["    với mỗi x của nums có bit b:", "    for each x of nums having bit b:"],
    ["        thay số đầu tiên ≥ x trong đuôi bằng x,   không có thì nối x vào cuối", "        replace the first tail ≥ x by x,   or append x if there is none"],
    ["    tốt nhất = max(tốt nhất, độ dài đuôi)", "    best = max(best, length of tails)"],
    ["return tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, top = Math.max(1, Math.max(...A).toString(2).length), LIS = (ix) => { const T = [], I = [], pv = {}, st1 = []; ix.forEach((i) => { let a = 0, b = T.length; while (a < b) { const m = (a + b) >> 1; if (T[m] >= A[i]) b = m; else a = m + 1; } const app = a === T.length, old = T[a]; T[a] = A[i]; I[a] = i; pv[i] = a ? I[a - 1] : -1; st1.push({ i, a, app, old, T: [...T] }); }); const S = []; let q = T.length ? I[T.length - 1] : -1; while (q >= 0) { S.unshift(q); q = pv[q]; } return { len: T.length, S, T, st1 }; };
    const runs = []; let best = 0, w = null; for (let b = 0; b < top; b++) { const ix = []; for (let i = 0; i < n; i++) if (Math.floor(A[i] / 2 ** b) % 2) ix.push(i); const q = { b, ix, ...LIS(ix) }; if (q.len > best) { best = q.len; w = q; } runs.push({ ...q, best }); } const answer = best, pl = LIS(A.map((_, i) => i)), pa = pl.S.map((i) => A[i]), pand = pa.reduce((x, y) => x & y), sv = (S) => S.slice(0, 9).map((i) => A[i]).join(", ");
    push(0, ["Dãy con tăng, AND khác 0", "Increasing, with a non-zero AND"], ["Chọn các số theo thứ tự từ trái sang, <b>tăng dần</b>, và phép AND của tất cả phải <b>khác 0</b>.", "Pick numbers from left to right, <b>strictly increasing</b>, whose AND is <b>not 0</b>."], {});
    push(0, [`Dài nhất là ${answer}`, `The longest is ${answer}`], w ? [`Dãy <b>${sv(w.S)}</b>: số nào cũng có bit ${2 ** w.b}.`, `The numbers <b>${sv(w.S)}</b> all have bit ${2 ** w.b}.`] : ["Toàn số 0, không chọn được số nào.", "All zeros: nothing can be chosen."], w ? { S: w.S } : {});
    push(1, ["Tìm dãy tăng dài nhất rồi kiểm tra?", "Find the longest run, then check?"], pand ? ["Dãy tăng dài nhất có thể có AND <b>bằng 0</b>, như 1, 2, 4.", "The longest increasing run may have AND <b>equal to 0</b>, like 1, 2, 4."] : [`Dãy tăng dài nhất là ${pa.slice(0, 9).join(", ")}, nhưng AND của nó <b>bằng 0</b>.`, `The longest increasing run is ${pa.slice(0, 9).join(", ")}, but its AND <b>is 0</b>.`], { S: pl.S, bad: !pand });
    push(1, ["Nhớ mọi giá trị AND có thể?", "Track every possible AND?"], ["Quá nhiều trạng thái. Hãy hỏi: <b>khi nào AND khác 0</b>?", "Too many states. Ask instead: <b>when is an AND non-zero</b>?"], {});
    push(2, ["Phải có một bit chung", "They must share a bit"], ["AND khác 0 đúng khi có <b>một bit bật ở mọi số</b>. Vậy thử từng bit, chỉ giữ các số có bit đó.", "An AND is non-zero exactly when <b>some bit is set in all of them</b>. So try each bit and keep only numbers having it."], { tb: true, lines: [0, 1] });
    runs.slice(0, 8).forEach((q) => { if (w && q.b === w.b) q.st1.slice(0, 9).forEach((z, j) => push(2, [`Bit ${2 ** q.b}: xét ${A[z.i]}`, `Bit ${2 ** q.b}: take ${A[z.i]}`], z.app ? [`Lớn hơn mọi số trong đuôi: <b>nối vào cuối</b>, dài ${z.T.length}.`, `Larger than every tail: <b>append</b>, length ${z.T.length}.`] : z.old === A[z.i] ? ["Đã có sẵn trong đuôi, <b>không đổi</b>.", "It is in the tails already: <b>no change</b>."] : [`Thay ${z.old} bằng ${A[z.i]}: cùng độ dài nhưng <b>kết thúc nhỏ hơn</b>.`, `Replace ${z.old} by ${A[z.i]}: same length but <b>a smaller end</b>.`], { tb: true, b: q.b, at: z.i, T: z.T, ta: z.a, best: runs[q.b - 1]?.best || 0, lines: [3, 4] }));
    push(2, [`Bit ${2 ** q.b}: dài ${q.len}`, `Bit ${2 ** q.b}: length ${q.len}`], q.ix.length ? [`Các số còn lại: ${q.ix.slice(0, 9).map((i) => A[i]).join(", ")}. Dãy tăng dài nhất: <b>${sv(q.S)}</b>.`, `Numbers kept: ${q.ix.slice(0, 9).map((i) => A[i]).join(", ")}. Longest increasing: <b>${sv(q.S)}</b>.`] : ["Không số nào có bit này.", "No number has this bit."], { tb: true, b: q.b, S: q.S, T: q.T, best: q.best, lines: [2, 5] }); });
    end([`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`], ["30 bit, mỗi bit một lần tìm dãy tăng: <b>O(30 · n log n)</b>.", "30 bits, one search each: <b>O(30 · n log n)</b>."], ["Điều kiện AND khác 0? <b>Cố định một bit chung</b> rồi giải bài quen thuộc.", "A non-zero AND? <b>Fix one shared bit</b> and solve the familiar problem."], { tb: true, b: w ? w.b : null, S: w ? w.S : [], best: answer, lines: [6] });
    return { answer, steps, A, top };
  },

  draw(st, g, { A, top, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const h = (i) => st.S && st.S.includes(i), has = (i, b) => Math.floor(A[i] / 2 ** b) % 2; const L = [A], S = [["nums", "nums"]]; if (st.tb) for (let b = Math.min(top, 5) - 1; b >= 0; b--) { L.push(A.map((_, i) => has(i, b))); S.push([`bit ${2 ** b}`, `bit ${2 ** b}`]); }
    const rb = st.tb && st.b != null ? Math.min(top, 5) - st.b : -1; table("t", L, (v, i, j) => { const kp = st.b == null || has(j, st.b); if (!i) return h(j) ? (st.bad ? "red!" : "g2!") : j === st.at ? "g1!" : kp ? (st.b != null ? "g0" : "") : "-"; if (i === rb) return v ? "g1" + (j === st.at ? "!" : "") : "-"; return v ? "" : "-"; }, { side: S, sw: 46, max: 44, h: 28 });
    if (st.T) { note("tn", ["đuôi: số cuối nhỏ nhất cho mỗi độ dài", "tails: the smallest end for each length"], { size: 13 }); if (st.T.length) cells("d", st.T, (v, i) => (i === st.ta ? "g3!" : "g3"), { max: 46, h: 34, idx: false }); else chips("de", [["trống", "empty"]], () => "-"); }
    if (st.best != null) chips("b", [[`tốt nhất: ${st.best}`, `best: ${st.best}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
