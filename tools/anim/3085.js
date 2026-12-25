const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3085, Minimum Deletions to Make String K-Special. Only the letter counts matter. Fix the smallest count that is kept and everything is forced: rarer letters vanish, commoner ones are trimmed to that count plus k. Try each existing count. Viewers play, pause, step or scrub, switch language, change speed and try random short words over few letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aaaaaabcccbdcced", 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["dabdcbdcdcd", 2] },
    ex1: { name: ["Không phải xoá gì", "Nothing to delete"], input: ["abc", 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const q = r(2, 5), w = []; for (let i = 0; i < q; i++) w.push(..."abcde"[i].repeat(r(1, 6))); for (let i = w.length - 1; i > 0; i--) { const j = r(0, i); [w[i], w[j]] = [w[j], w[i]]; } return [w.join(""), r(0, 3)];
  },
  code: [
    ["đếm số lần xuất hiện của mỗi chữ", "count each letter"],
    ["với mỗi số đếm có sẵn,   coi là mức thấp nhất được giữ:", "for each existing count,   taken as the lowest kept:"],
    ["    chữ ít hơn mức thấp:   xoá hết", "    letter below low:   delete all of it"],
    ["    chữ nhiều hơn mức thấp + k:   cắt bớt xuống mức thấp + k", "    letter above low + k:   trim it to low + k"],
    ["    ít nhất = min(ít nhất,   số chữ đã xoá)", "    best = min(best,   letters deleted)"],
    ["trả về ít nhất", "return best"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = {}; for (const c of s) C[c] = (C[c] || 0) + 1; const L = Object.keys(C).sort((a, b) => C[a] - C[b] || (a < b ? -1 : 1)), F = L.map((c) => C[c]), sm = L.length <= 7 && Math.max(...F) <= 10, T = [], kp = (lo) => F.map((f) => (f < lo ? 0 : Math.min(f, lo + k))); let answer = s.length, bl = F[0]; for (const lo of [...new Set(F)]) { const K = kp(lo), d = F.reduce((a, f, i) => a + f - K[i], 0); if (d < answer) { answer = d; bl = lo; } if (sm) T.push({ lo, d, K, b: answer }); } const Z = sm ? kp(bl) : [];
    push(0, [`Số lần xuất hiện lệch nhau tối đa ${num(k)}`, `Letter counts at most ${numE(k)} apart`], ["Xoá <b>ít chữ nhất</b> để mọi chữ còn lại xuất hiện gần bằng nhau.", "Delete <b>as few as possible</b> so all remaining letters appear about equally often."], { w: true });
    push(0, [`Xoá ít nhất ${num(answer)} chữ`, `Delete at least ${numE(answer)} letter${es(answer)}`], [answer ? "Các ô đỏ là chữ bị xoá." : "Đã đạt sẵn rồi.", answer ? "Red squares are deleted letters." : "It is fine already."], { K: Z });
    push(1, ["Thử mọi cách giữ lại?", "Try every way to keep letters?"], ["Mỗi chữ giữ mấy bản? Số cách ghép lại là <b>khổng lồ</b>.", "How many of each letter? The combinations are <b>enormous</b>."], { K: F });
    push(2, ["Đoán mức thấp nhất được giữ", "Guess the lowest count kept"], ["Biết mức thấp rồi thì mọi thứ <b>bị ép</b>. Chỉ cần thử các số đếm <b>có sẵn</b>, nhiều nhất 26 giá trị.", "With the lowest known, all else <b>is forced</b>. Only <b>existing</b> counts need a try, at most 26."], { K: F, lines: [0] });
    T.forEach((t) => { const g = L.filter((_, i) => F[i] < t.lo), h = L.filter((_, i) => F[i] > t.lo + k); push(2, [`Mức thấp ${t.lo}: xoá ${num(t.d)} chữ`, `Lowest ${t.lo}: delete ${numE(t.d)}`], [g.length || h.length ? `${g.length ? `Xoá hết ${g.join(", ")}.` : ""}${g.length && h.length ? " " : ""}${h.length ? `Cắt ${h.join(", ")} xuống <b>${t.lo + k}</b>.` : ""}` : "Mọi chữ đều <b>nằm trong khoảng</b>.", g.length || h.length ? `${g.length ? `Remove all ${g.join(", ")}.` : ""}${g.length && h.length ? " " : ""}${h.length ? `Trim ${h.join(", ")} to <b>${t.lo + k}</b>.` : ""}` : "Every letter <b>is within range</b>."], { K: t.K, lo: t.lo, d: t.d, b: t.b, lines: [1, 2, 3, 4] }); }); if (!sm) push(2, ["Thử từng số đếm", "Try each count"], ["Mỗi lần xét tối đa 26 chữ.", "Each try looks at 26 letters at most."], { lines: [1, 2, 3, 4] });
    end([`Xoá ít nhất <b>${num(answer)}</b> chữ.`, `At least <b>${numE(answer)}</b> deletion${es(answer)}.`], ["Đếm một lượt, rồi 26 × 26 phép so: <b>O(n + 26²)</b>.", "One count, then 26 × 26 comparisons: <b>O(n + 26²)</b>."], ["<b>Cố định một tham số</b> (ở đây là mức thấp nhất) thì phần còn lại tự lộ ra.", "<b>Fix one parameter</b> (here the lowest count) and the rest settles itself."], { K: Z, lo: bl, b: answer, lines: [5] });
    return { answer, steps, s, k, sm, L, F };
  },

  draw(st, g, { s, k, sm, L, F, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { if (st.w && s.length <= 27) { const pr = Math.min(9, s.length), rows = []; for (let a = 0; a < s.length; a += pr) rows.push(Array.from({ length: pr }, (_, i) => (a + i < s.length ? s[a + i] : null))); table("w", rows, () => "", { max: 34, h: 28 }); note("wk", [`k = ${k}`, `k = ${k}`], { size: 14, bold: true }); } if (st.K) { const mx = Math.max(...F), h = Math.min(20, 130 / mx), u = Math.min(44, (W - 50) / L.length), X = (i) => W / 2 - 10 + (i - (L.length - 1) / 2) * u, yb = y + mx * h + 10; L.forEach((c, i) => { for (let j = 0; j < F[i]; j++) g.box(`s${i}_${j}`, X(i), yb - (j + 0.5) * h, 26, h - 2.5, { t: "", r: 3, ...look(j < st.K[i] ? (st.lo != null ? "g2" : "g0") : "red-") }); g.text("c" + i, X(i), yb + 11, c, { size: 15, bold: true, c: "ink" }); }); if (st.lo != null) { const x1 = X(0) - u / 2, x2 = X(L.length - 1) + u / 2 + 4; [[st.lo, "a"], [st.lo + k, "b"]].forEach(([v, q]) => { if (q === "b" && (!k || v > mx)) return; g.line("l" + q, x1, yb - v * h, x2, yb - v * h, { c: "g1", w: 2, dash: true, layer: 2 }); g.text("t" + q, x2 + 12, yb - v * h, v, { size: 13, bold: true, c: "g1" }); }); } y = yb + 24; if (st.b != null) chips("z", [...(st.d != null ? [[`xoá: ${st.d}`, `delete: ${st.d}`]] : []), [`ít nhất: ${st.b}`, `best: ${st.b}`]], (_, i) => (st.d != null && !i ? "red" : "g4"), { size: 13 }); } }
    if (st.done) ans([`${answer} chữ`, `${answer} letter${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
