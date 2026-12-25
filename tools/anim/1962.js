const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1962, Remove Stones to Minimize the Total. Halving takes more from a bigger pile, so always halve the largest one, even if it was halved before. Sizes only go down, so counting piles by size and walking downward replaces a heap. Viewers play, pause, step or scrub, switch language, change speed and try random piles and values of k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[16, 4, 7, 3], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 9], 2] },
    ex1: { name: ["Dư thao tác", "More operations than needed"], input: [[3, 6, 2], 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(1, 30)), r(1, 8)];
  },
  code: [
    ["đếm[v] = số đống có v viên", "count[v] = how many piles hold v stones"],
    ["với v từ lớn nhất xuống 2,     khi k > 0:", "for v from the largest down to 2,     while k > 0:"],
    ["    t = nhỏ hơn giữa đếm[v] và k          (chia t đống cỡ v)", "    t = the smaller of count[v] and k          (halve t piles of size v)"],
    ["    chuyển t đống sang cỡ v − ⌊v/2⌋,     k giảm t", "    move t piles to size v − ⌊v/2⌋,     k drops by t"],
    ["trả về tổng số viên còn lại", "return the total of what is left"],
  ],

  record([P, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, mx = Math.max(...P), sm = n <= 9 && mx <= 999, C = new Map(); P.forEach((v) => C.set(v, (C.get(v) || 0) + 1)); let left = k; for (let v = mx; v > 1 && left > 0; v--) { const c = C.get(v) || 0; if (!c) continue; const t = Math.min(c, left); left -= t; C.set(v, c - t); const u = v - Math.floor(v / 2); C.set(u, (C.get(u) || 0) + t); } let answer = 0; C.forEach((c, v) => { answer += c * v; });
    const a = P.slice(), T = []; if (sm) { let q = k; while (q > 0) { const v = Math.max(...a); if (v < 2) break; const i = a.indexOf(v), u = v - Math.floor(v / 2); a[i] = u; q--; T.push({ i, v, u, q, a: a.slice() }); if (T.length > 60) break; } } const L = T.length, once = (() => { const b = P.slice(), o = b.map((v, i) => i).sort((x, y) => b[y] - b[x]).slice(0, k); o.forEach((i) => { b[i] -= Math.floor(b[i] / 2); }); return { b, s: b.reduce((x, y) => x + y, 0), o }; })(), s0 = P.reduce((x, y) => x + y, 0);
    push(0, ["Mỗi lần bỏ nửa đống đá", "Each time, remove half a pile"], [`Làm <b>${num(k)}</b> lần: chọn một đống, bỏ đi một nửa số viên (làm tròn xuống). Còn lại ít nhất bao nhiêu viên?`, `Do this <b>${numE(k)}</b> time${es(k)}: pick a pile and remove half of its stones (rounded down). How few stones can remain?`], { a: P, q: k });
    push(0, [`Còn lại ít nhất ${num(answer)} viên`, `At least ${numE(answer)} stone${es(answer)} remain`], [`Lúc đầu có ${num(s0)} viên. Một đống <b>được chọn nhiều lần</b>.`, `We start with ${numE(s0)}. A pile <b>may be picked again</b>.`], { a: sm ? a.slice() : [], q: 0 });
    push(1, ["Mỗi đống lớn chia một lần?", "Halve each big pile once?"], once.s > answer ? [`Còn <b>${num(once.s)}</b> viên, chưa ít nhất. Đống vừa chia xong có khi <b>vẫn là đống lớn nhất</b>.`, `<b>${numE(once.s)}</b> stones remain, not the fewest. A pile just halved may <b>still be the largest</b>.`] : [`Ở đây cũng được ${num(once.s)}, nhưng nói chung thì không: đống vừa chia có khi <b>vẫn là đống lớn nhất</b>.`, `Here it also gives ${numE(once.s)}, but not in general: a pile just halved may <b>still be the largest</b>.`], { a: sm ? once.b : [], was: P, red: once.o, tot: once.s });
    push(2, ["Luôn chia đống lớn nhất", "Always halve the largest pile"], ["Đống càng lớn thì <b>bỏ được càng nhiều</b>. Vậy lần nào cũng lấy đống lớn nhất hiện tại.", "The bigger the pile, <b>the more it loses</b>. So take the current largest every time."], { a: P, q: k, v: mx, lines: [0, 1] });
    if (sm) T.slice(0, 9).forEach((t, x) => push(2, [`${t.v} viên còn ${t.u}`, `${t.v} stones become ${t.u}`], [`Bỏ được ${t.v - t.u} viên. ${t.q ? `Còn <b>${t.q}</b> lần.` : "Hết lượt."}`, `${t.v - t.u} removed. ${t.q ? `<b>${t.q}</b> ${t.q === 1 ? "turn" : "turns"} left.` : "No turns left."}`], { a: t.a, was: x ? T[x - 1].a : P, i: t.i, q: t.q, v: t.v, lines: [2, 3] }));
    if (sm && L > 9) push(2, [`Cứ thế thêm ${L - 9} lần`, `${L - 9} more like that`], ["Lần nào cũng chia đống lớn nhất.", "The largest pile is halved every time."], { a: a.slice(), q: T[L - 1].q, lines: [2, 3] });
    push(2, ["Không cần hàng đợi ưu tiên", "No heap needed"], ["Đống lớn nhất <b>không bao giờ tăng</b>. Đếm số đống theo cỡ rồi đi từ cỡ lớn xuống là đủ. Đống 1 viên thì không bớt được nữa.", "The largest size <b>never goes up</b>. Count piles by size and walk downward. A pile of 1 loses nothing."], { a: sm ? a.slice() : [], q: sm && L ? T[L - 1].q : left, lines: [1] });
    end([`Còn lại <b>${num(answer)}</b> viên.`, `<b>${numE(answer)}</b> stone${es(answer)} remain.`], ["Với M là đống lớn nhất: <b>O(n + M)</b>.", "With M the largest pile: <b>O(n + M)</b>."], ["Giá trị nhỏ và chỉ giảm dần? <b>Mảng đếm</b> thay được hàng đợi ưu tiên.", "Small values that only shrink? <b>A counting array</b> can replace a heap."], { a: sm ? a.slice() : [], lines: [4] });
    return { answer, steps, n, sm, mx, k, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, sm, mx, k, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều hoặc quá lớn để vẽ)", "(too many or too large to draw)"]); else { const H = 118, s = Math.min(52, (W - 40) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, yb = y + 22 + H, hh = (v) => (v / mx) * H; g.line("ax", X(0) - s / 2, yb, X(n - 1) + s / 2, yb, { c: "soft", w: 1.6 }); if (st.v) g.line("v", X(0) - s / 2, yb - hh(st.v), X(n - 1) + s / 2, yb - hh(st.v), { c: "g3", w: 1.8, dash: true, layer: 0 }); st.a.forEach((v, i) => { const hit = st.i === i, rd = st.red && st.red.includes(i), w = s - 14, was = st.was ? st.was[i] : v; g.box("b" + i, X(i), yb - hh(v) / 2, w, hh(v), { t: "", r: 3, c: hit ? "g1" : rd ? "red" : "g0", fill: "tint", on: hit }); if (was > v && (hit || rd)) g.box("w" + i, X(i), yb - (hh(v) + hh(was)) / 2, w, hh(was) - hh(v), { t: hh(was) - hh(v) > 17 ? `−${was - v}` : "", size: 13, bold: true, r: 3, c: hit ? "g1" : "red", fill: "none", dash: true, layer: 0 }); g.text("t" + i, X(i), yb + 15, String(v), { size: 16, bold: true, c: hit ? "g1" : rd ? "red" : "ink" }); }); y = yb + 32; const sum = st.a.reduce((p, q) => p + q, 0); if (!st.done) chips("k", st.q != null ? [[`tổng: ${sum}`, `total: ${sum}`], [`còn ${st.q} lần`, `turns left: ${st.q}`]] : [[`tổng: ${sum}`, `total: ${sum}`]], (v, i) => (i ? "g3" : st.red ? "red" : "g0"), { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
