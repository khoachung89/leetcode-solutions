const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3654, Minimum Sum After Divisible Sum Deletions. A block sums to a multiple of k exactly when the prefix remainders at its two borders match. So per remainder remember only the smallest sum that could be left there. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 4, 1, 6, 7, 3], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 4, 1, 5], 3] },
    ex1: { name: ["Không xóa được gì", "Nothing to delete"], input: [[1, 2, 3, 4, 5], 100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 9)), r(2, 7)];
  },
  code: [
    ["nhỏ nhất[dư 0] = 0,   còn = 0,   dư = 0", "best[rem 0] = 0,   left = 0,   rem = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    dư = (dư + x) mod k", "    rem = (rem + x) mod k"],
    ["    còn = còn + x      (giữ x lại)", "    left = left + x      (keep x)"],
    ["    còn = min(còn,   nhỏ nhất[dư])      (xóa cả đoạn từ chỗ cùng dư)", "    left = min(left,   best[rem])      (delete back to the same remainder)"],
    ["    nhỏ nhất[dư] = min(nhỏ nhất[dư],   còn)", "    best[rem] = min(best[rem],   left)"],
    ["return còn", "return left"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, R = [0], D = [0], F = [null], best = new Map([[0, [0, 0]]]), T = []; A.forEach((x, q) => { const i = q + 1, rm = (R[q] + x) % k; let d = D[q] + x, f = null; const old = best.get(rm); if (old && old[0] < d) { d = old[0]; f = old[1]; } R.push(rm); D.push(d); F.push(f); if (!old || d < old[0]) best.set(rm, [d, i]); T.push({ i, x, rm, keep: D[q] + x, old: old ? old[0] : null, f, d, best: [...best].map(([a, b]) => [a, b[0]]) }); }); const answer = D[n], dl = (i) => { const o = []; while (i > 0) if (F[i] != null) { for (let q = F[i]; q < i; q++) o.push(q); i = F[i]; } else i--; return o; }, all = dl(n), tot = A.reduce((a, b) => a + b, 0), sg = []; for (let i = n; i > 0;) if (F[i] != null) { sg.push([F[i], i]); i = F[i]; } else i--;
    push(0, [`Xóa đoạn có tổng chia hết cho ${num(k)}`, `Delete blocks summing to a multiple of ${numE(k)}`], ["Xóa bao nhiêu lần cũng được, phần còn lại nối liền. Muốn <b>tổng còn lại nhỏ nhất</b>.", "As often as you like; the rest closes up. Make the <b>remaining sum smallest</b>."], {});
    push(0, all.length ? ["Cách xóa tốt nhất", "The best deletions"] : ["Ở đây không xóa được gì", "Nothing can be deleted here"], [`Tổng ban đầu ${num(tot)}, còn lại <b>${num(answer)}</b>.`, `The sum starts at ${numE(tot)} and ends at <b>${numE(answer)}</b>.`], { del: all });
    push(1, ["Còn lại đúng bằng tổng mod k?", "Is it just the total mod k?"], tot % k === answer ? [`Ở đây may mắn đúng: ${num(tot)} mod ${num(k)} = ${num(tot % k)}. Nhưng <b>không phải lúc nào cũng xóa được</b> tới đó.`, `It happens to match here: ${numE(tot)} mod ${numE(k)} = ${numE(tot % k)}. But that is <b>not always reachable</b>.`] : [`${num(tot)} mod ${num(k)} = ${num(tot % k)}, nhưng đáp án là <b>${num(answer)}</b>: không có đoạn phù hợp để xóa tới đó.`, `${numE(tot)} mod ${numE(k)} = ${numE(tot % k)}, yet the answer is <b>${numE(answer)}</b>: no block gets that far.`], { del: all });
    push(1, ["Thử mọi thứ tự xóa?", "Try every order of deleting?"], ["Không cần. Xóa theo thứ tự nào thì phần mất đi vẫn là <b>các đoạn rời nhau</b> của mảng gốc, mỗi đoạn chia hết cho k.", "No need. In any order, what disappears is a set of <b>separate blocks</b> of the original array, each a multiple of k."], { del: all });
    push(2, ["Khi nào một đoạn chia hết?", "When is a block divisible?"], ["Khi tổng tính từ đầu tới hai mép của nó có <b>cùng số dư</b>.", "When the sums from the start to its two borders have the <b>same remainder</b>."], { t: 0, bs: [[0, 0]], lines: [0] });
    T.slice(0, 14).forEach((q) => push(2, [q.f != null ? `Tới số ${num(q.x)}: xóa một đoạn` : `Tới số ${num(q.x)}: giữ lại`, q.f != null ? `At ${numE(q.x)}: delete a block` : `At ${numE(q.x)}: keep it`], q.f != null ? [`Dư ${q.rm} đã gặp, khi đó còn <b>${num(q.d)}</b>, ít hơn giữ lại (${num(q.keep)}).`, `Remainder ${q.rm} was seen with <b>${numE(q.d)}</b> left, less than keeping (${numE(q.keep)}).`] : q.old == null ? [`Dư ${q.rm} chưa gặp bao giờ. Còn ${num(q.d)}.`, `Remainder ${q.rm} is new. Left: ${numE(q.d)}.`] : [`Dư ${q.rm} đã gặp nhưng không lợi hơn. Còn ${num(q.d)}.`, `Remainder ${q.rm} was seen but is no better. Left: ${numE(q.d)}.`], { t: q.i, f: q.f, del: dl(q.i), bs: q.best, rm: q.rm, lines: q.f != null ? [1, 2, 3, 4] : [1, 2, 3, 5] }));
    end([`Còn lại nhỏ nhất: <b>${num(answer)}</b>.`, `Smallest sum left: <b>${numE(answer)}</b>.`], ["Mỗi số tra bảng một lần: <b>O(n)</b>.", "One table lookup per number: <b>O(n)</b>."], ["Đoạn chia hết cho k? Tìm hai mép <b>cùng số dư</b>, nhớ giá trị tốt nhất cho mỗi số dư.", "Blocks divisible by k? Match borders with the <b>same remainder</b>, keeping the best value for each."], { t: n, del: all, bs: T[n - 1].best, lines: [6] });
    return { answer, steps, A, k, n, R, D };
  },

  draw(st, g, { A, k, n, R, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(46, (W - 6) / (n + 1)), X = (i) => W / 2 + (i - n / 2) * c, del = new Set(st.del || []), t = st.t, big = Math.max(...A) > 9999 ? 11 : 17; if (t != null) y += 34; const y1 = y + 20; A.forEach((v, i) => g.box("a" + i, (X(i) + X(i + 1)) / 2, y1, c - 5, 38, { t: v, size: big, bold: true, r: 6, ...look(t != null && i >= t ? "" : del.has(i) ? "red~" : st.del ? "g2" : "") })); y = y1 + 26; if (st.f != null) g.line("ar", X(t), y1 - 22, X(st.f), y1 - 22, { c: "red", w: 3, arrow: true, bend: -24, layer: 2 });
    if (t != null) { const row = (key, L, words, f) => { const yy = y + 12; for (let i = 0; i <= n; i++) g.box(key + i, X(i), yy, c - 5, 26, { t: i <= t ? L[i] : "", size: Math.min(15, c * (Math.max(...L) > 9999 ? .26 : .45)), bold: true, r: 5, ...look(i <= t ? f(i) : "-") }); y = yy + 18; note(key + "n", words, { size: 13 }); y += 4; }; row("r", R, [`tổng từ đầu mod ${k}, tại mỗi mép`, `sum so far mod ${k}, at each border`], (i) => (i === t ? "g0!" : i === st.f ? "g0!" : "g0")); row("d", D, ["còn lại ít nhất", "smallest left"], (i) => (i === t ? "g2!" : i === st.f ? "g2!" : "g2"));
    note("bh", ["ít nhất đã gặp cho mỗi số dư", "best seen for each remainder"], { size: 13 }); chips("z", st.bs.map(([a, b]) => [`dư ${a}: ${b}`, `rem ${a}: ${b}`]), (i) => (st.rm != null && st.bs[typeof i === "number" ? i : 0] && st.bs[i] && st.bs[i][0] === st.rm ? "g4!" : ""), { size: 13, h: 26 }); }
    else if (st.del) note("dn", ["đỏ: đã xóa", "red: deleted"], { size: 13 });
    if (st.done) ans([`còn ${answer}`, `${answer} left`]);
    g.text("floor", 0, y, "");
  },
};
