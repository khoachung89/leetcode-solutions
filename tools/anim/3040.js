const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3040, Maximum Number of Operations With the Same Score II. The first removal fixes the score, so only three scores are possible. For each one, what remains is always a block, and a block's best comes from blocks two shorter. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 1, 2, 3, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 6, 1, 4]] },
    ex1: { name: ["Mọi số bằng nhau", "All numbers equal"], input: [[1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 4))];
  },
  code: [
    ["điểm chỉ có thể là:   hai số đầu,   hai số cuối,   hoặc đầu + cuối", "the score can only be:   first two,   last two,   or first + last"],
    ["với mỗi điểm s,     với độ dài đoạn tăng dần 2 mỗi lần:", "for each score s,     for block lengths growing by 2:"],
    ["    với mỗi đoạn l..r:", "    for each block l..r:"],
    ["        hai số đầu có tổng s:   thử 1 + tốt[l + 2..r]", "        first two add to s:   try 1 + best[l + 2..r]"],
    ["        hai số cuối có tổng s:   thử 1 + tốt[l..r − 2]", "        last two add to s:   try 1 + best[l..r − 2]"],
    ["        đầu + cuối = s:   thử 1 + tốt[l + 1..r − 1]", "        first + last = s:   try 1 + best[l + 1..r − 1]"],
    ["trả về max của tốt[cả dãy] trên ba điểm", "return the max of best[whole array] over the scores"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9, SC = [...new Set([A[0] + A[1], A[n - 2] + A[n - 1], A[0] + A[n - 1]])], T = [], RS = []; let answer = 0, bs = SC[0]; const solve = (s, keep) => { let pv = Array(n + 1).fill(0); const D = []; for (let L = n % 2 + 2; L <= n; L += 2) { const cu = Array(n - L + 1).fill(0), H = []; for (let l = 0; l + L <= n; l++) { const q = l + L - 1; let v = 0, h = null; if (A[l] + A[l + 1] === s) { v = 1 + pv[l + 2]; h = [l, l + 1]; } if (A[q - 1] + A[q] === s && 1 + pv[l] > v) { v = 1 + pv[l]; h = [q - 1, q]; } if (A[l] + A[q] === s && 1 + pv[l + 1] > v) { v = 1 + pv[l + 1]; h = [l, q]; } cu[l] = v; H.push(h); } if (keep) D.push({ L, cu, H }); pv = cu; } return [pv[0], D]; }; let BD = null; for (const s of SC) { const [v, D] = solve(s, sm); if (sm) D.forEach((d, i) => T.push({ s, D: D.slice(0, i + 1).map((e) => ({ L: e.L, cu: e.cu })), L: d.L, R: [...RS], last: i === D.length - 1, v })); RS.push([s, v]); if (v > answer) { answer = v; bs = s; BD = D; } }
    const op = Array(n).fill(0); if (BD && sm) { let l = 0, q = n - 1, c = 0; for (let i = BD.length - 1; i >= 0; i--) { const h = BD[i].H[l]; if (!h) break; c++; op[h[0]] = op[h[1]] = c; if (h[0] === l && h[1] === l + 1) l += 2; else if (h[0] === q - 1) q -= 2; else { l++; q--; } } }
    push(0, ["Xóa hai số ở đầu mút, cùng một tổng", "Remove two end numbers, same sum"], ["Mỗi lần xóa <b>hai số đầu</b>, <b>hai số cuối</b> hoặc <b>đầu và cuối</b>. Mọi lần phải có tổng bằng nhau.", "Each time remove the <b>first two</b>, the <b>last two</b> or the <b>first and last</b>. All sums must match."], {});
    push(0, [`Nhiều nhất ${num(answer)} lần`, `At most ${numE(answer)} time${es(answer)}`], [`Với tổng <b>${bs}</b>. Số bên dưới là thứ tự xóa.`, `With the sum <b>${bs}</b>. The numbers below give the order.`], { op: sm ? op : null });
    push(1, ["Thử mọi cách xóa?", "Try every way to remove?"], ["Ba cách mỗi bước, n/2 bước: <b>3 mũ (n/2)</b>.", "Three ways per step for n/2 steps: <b>3 to the n/2</b>."], {});
    push(2, ["Lần đầu quyết định tổng", "The first removal fixes the sum"], [`Chỉ có ${SC.length} tổng khác nhau: <b>${SC.join(", ")}</b>. Thử từng tổng.`, `Only ${SC.length} different sum${es(SC.length)}: <b>${SC.join(", ")}</b>. Try each one.`], { R: [], lines: [0] });
    push(2, ["Phần còn lại luôn là một đoạn", "What is left is always a block"], ["Đoạn dài L sau khi xóa thành đoạn dài <b>L − 2</b>. Tính từ đoạn ngắn lên dài.", "A block of length L becomes one of length <b>L − 2</b>. Go from short to long."], { R: [], lines: [1, 2] });
    T.forEach((t) => push(2, [`Tổng ${t.s}: các đoạn dài ${t.L}`, `Sum ${t.s}: blocks of length ${t.L}`], t.last ? [`Cả dãy: <b>${t.v}</b> lần xóa với tổng ${t.s}.`, `The whole array: <b>${t.v}</b> removal${es(t.v)} with sum ${t.s}.`] : [`Đoạn có cặp đầu mút tổng ${t.s} được <b>1 + đoạn còn lại</b>.`, `A block whose end pair adds to ${t.s} gets <b>1 + what remains</b>.`], { D: t.D, L: t.L, s: t.s, R: t.last ? [...t.R, [t.s, t.v]] : t.R, lines: [2, 3, 4, 5] })); if (!sm) push(2, ["Tính mọi đoạn cho từng tổng", "Compute all blocks for each sum"], ["Chỉ cần giữ hai độ dài gần nhất.", "Only the last two lengths are kept."], { lines: [1, 2, 3, 4, 5] });
    end([`Nhiều nhất <b>${num(answer)}</b> lần xóa.`, `At most <b>${numE(answer)}</b> removal${es(answer)}.`], ["Ba tổng, mỗi tổng mọi đoạn: <b>O(n²)</b>.", "Three sums, all blocks each: <b>O(n²)</b>."], ["Chỉ lấy ở <b>hai đầu</b>? Trạng thái là một <b>đoạn</b>.", "Taking only from the <b>ends</b>? The state is a <b>block</b>."], { op: sm ? op : null, R: RS, lines: [6] });
    return { answer, steps, A, sm, n, bs, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, sm, n, bs, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(array too long to draw)"]); else { const co = ["g2", "g0", "g3", "g1"]; cells("a", A, (_, i) => (st.op ? (st.op[i] ? co[(st.op[i] - 1) % 4] + "!" : "-") : ""), { idx: st.op ? false : undefined, max: 46 }); if (st.op) { const c = Math.min(46, (W - 14) / n); y += 2; st.op.forEach((o, i) => o && g.text("op" + i, W / 2 + (i - (n - 1) / 2) * c, y + 4, o, { size: 14, bold: true, c: co[(o - 1) % 4] })); y += 20; } if (st.D) { note("dn", ["số lần xóa của đoạn bắt đầu ở mỗi vị trí:", "removals in the block starting at each place:"], { size: 12.5 }); table("t", st.D.map((d) => Array.from({ length: n }, (_, l) => (l < d.cu.length ? d.cu[l] : null))), (v, i) => (v === null ? "" : (v ? "g2" : "") + (st.D[i].L === st.L ? "!" : "")), { side: st.D.map((d) => [`dài ${d.L}`, `len ${d.L}`]), sw: 52, top: A.map((_, i) => i), max: 38, h: 28, size: 15 }); } if (st.R && st.R.length) chips("r", st.R.map(([s, v]) => [`tổng ${s}: ${v} lần`, `sum ${s}: ${v}`]), (_, i) => (st.done && st.R[i][0] === bs ? "g2!" : "g4"), { size: 13 }); }
    if (st.done) ans([`${out} lần`, `${outE} ${one ? "time" : "times"}`]);
    g.text("floor", 0, y, "");
  },
};
