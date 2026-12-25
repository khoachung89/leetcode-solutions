const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2542, Maximum Subsequence Score. Fix the smaller side first: go through the pairs by second number, from large to small, so the current one is always the minimum. Among those seen, keep the k largest first numbers in a small heap. Viewers play, pause, step or scrub, switch language, change speed and try random two short rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 8, 5, 2, 9], [7, 2, 6, 8, 4], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 3, 2], [2, 1, 3, 4], 3] },
    ex1: { name: ["Chỉ chọn một", "Pick just one"], input: [[4, 2, 3, 1, 1], [7, 5, 10, 9, 6], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 7); return [arr(n, () => r(0, 9)), arr(n, () => r(1, 9)), r(1, n)];
  },
  code: [
    ["xếp các vị trí theo B giảm dần", "order positions by B, decreasing"],
    ["giỏ = heap nhỏ nhất ở đỉnh,     tổng = 0,     tốt = 0", "basket = min-heap,     sum = 0,     best = 0"],
    ["với mỗi vị trí i theo thứ tự đó:", "for each position i in that order:"],
    ["    bỏ A[i] vào giỏ,     tổng += A[i]", "    put A[i] in the basket,     sum += A[i]"],
    ["    giỏ có hơn k số:   lấy số nhỏ nhất ra,   trừ khỏi tổng", "    more than k:   take the smallest out,   subtract it"],
    ["    giỏ đủ k số:   tốt = max(tốt,   tổng × B[i])", "    exactly k:   best = max(best,   sum × B[i])"],
    ["trả về tốt", "return best"],
  ],

  record([A, B, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, od = A.map((_, i) => i).sort((a, b) => B[b] - B[a] || a - b), sm = n <= 9 && A.every((v) => v < 1000) && B.every((v) => v < 1000), hp = [], up1 = (v) => { hp.push(v); let i = hp.length - 1; while (i) { const p = (i - 1) >> 1; if (hp[p][0] <= hp[i][0]) break; [hp[p], hp[i]] = [hp[i], hp[p]]; i = p; } }, pop1 = () => { const t = hp[0], z = hp.pop(); if (hp.length) { hp[0] = z; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= hp.length) break; if (c + 1 < hp.length && hp[c + 1][0] < hp[c][0]) c++; if (hp[i][0] <= hp[c][0]) break; [hp[c], hp[i]] = [hp[i], hp[c]]; i = c; } } return t; }, T = []; let s = 0, answer = 0, bS = null, bq = 0; od.forEach((i, q) => { up1([A[i], i]); s += A[i]; let out = null; if (hp.length > k) { out = pop1(); s -= out[0]; } const full = hp.length === k, v = full ? s * B[i] : null, up = full && (v > answer || !bS); if (up) { answer = v; if (sm) bS = hp.map((e) => e[1]); else bS = []; bq = q; } if (sm) T.push({ q, i, out: out ? out[1] : null, hv: hp.map((e) => e[1]).sort((a, b) => A[a] - A[b] || a - b), s, v, up, b: answer, full }); }); const tp = A.map((_, i) => i).sort((a, b) => A[b] - A[a] || a - b).slice(0, k), nv = tp.reduce((x, i) => x + A[i], 0) * tp.reduce((x, i) => Math.min(x, B[i]), Infinity);
    push(0, [`Chọn ${num(k)} cột cho điểm cao nhất`, `Pick ${numE(k)} column${es(k)} for the best score`], ["Điểm = <b>tổng các số A</b> được chọn × <b>số B nhỏ nhất</b> trong các cột đó.", "Score = <b>the sum of the chosen A</b> × <b>the smallest B</b> among those columns."], { raw: true });
    push(0, [`Cao nhất là ${num(answer)}`, `The best is ${numE(answer)}`], ["Các cột xanh lá là cách chọn đó.", "The green columns give it."], { raw: true, pk: sm ? bS : [] });
    push(1, ["Lấy các số A lớn nhất?", "Take the largest A?"], nv < answer ? [`Được <b>${num(nv)}</b>, thua ${num(answer)}: một số B quá nhỏ kéo cả tích xuống.`, `That scores <b>${numE(nv)}</b>, less than ${numE(answer)}: one small B drags the product down.`] : [`Ở đây cũng được ${num(nv)}, nhưng một số B nhỏ có thể <b>kéo cả tích xuống</b>.`, `It also scores ${numE(nv)} here, but one small B can <b>drag it down</b>.`], { raw: true, pk: sm ? tp : [], bad: true });
    push(2, ["Cố định số B nhỏ nhất", "Fix the smallest B"], ["Xếp các cột theo <b>B giảm dần</b>. Khi đến một cột, nó chính là số B nhỏ nhất trong những cột <b>đã đi qua</b>.", "Order the columns by <b>B, decreasing</b>. The current one then has the smallest B among those <b>already passed</b>."], { q: -1, hv: [], lines: [0, 1] });
    T.forEach((t) => push(2, t.full ? [`${t.s} × ${B[t.i]} = ${t.v}`, `${t.s} × ${B[t.i]} = ${t.v}`] : [`Thêm ${A[t.i]}: mới có ${t.hv.length} số`, `Add ${A[t.i]}: only ${t.hv.length} so far`], t.out != null ? [`Thêm ${A[t.i]}, bỏ <b>${A[t.out]}</b> là số A nhỏ nhất.${t.up ? " Tốt nhất đến giờ." : ""}`, `Add ${A[t.i]}, drop <b>${A[t.out]}</b>, the smallest A.${t.up ? " The best so far." : ""}`] : t.full ? [`Vừa đủ ${k} số.${t.up ? " Tốt nhất đến giờ." : ""}`, `Exactly ${k} now.${t.up ? " The best so far." : ""}`] : [`Cần ${k} số mới tính điểm được.`, `A score needs ${k}.`], { ...t, lines: t.full ? (t.out != null ? [2, 3, 4, 5] : [2, 3, 5]) : [2, 3] })); if (!T.length) push(2, ["Đi qua từng cột", "Go through the columns"], ["Giữ k số A lớn nhất trong giỏ.", "Keep the k largest A in the basket."], { lines: [2, 3, 4, 5] });
    end([`Điểm cao nhất: <b>${num(answer)}</b>.`, `The best score: <b>${numE(answer)}</b>.`], ["Sắp xếp và thao tác heap: <b>O(n log n)</b>.", "Sorting and heap steps: <b>O(n log n)</b>."], ["Hai đại lượng kéo nhau? <b>Cố định một bên</b>, tối ưu bên kia.", "Two quantities pulling apart? <b>Fix one</b>, optimise the other."], { raw: true, pk: sm ? bS : [], lines: [6] });
    return { answer, steps, A, B, od, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, B, od, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(too much data to draw)"]); else { const O = st.raw ? A.map((_, i) => i) : od, cw = Math.min(44, (W - 50) / n), x0 = W / 2 - cw * n / 2 + 12, y1 = y + 20, y2 = y1 + 36; O.forEach((o, p) => { const x = x0 + cw * (p + 0.5), pk = st.raw ? (st.pk || []).includes(o) : st.hv.includes(o), cur = !st.raw && p === st.q, seen = !st.raw && p < st.q, c = pk ? (st.bad ? "red" : "g2") : o === st.out ? "red" : "soft"; g.box("a" + o, x, y1, cw - 5, 31, { t: String(A[o]), size: 15, bold: true, r: 6, c, fill: pk || o === st.out ? "tint" : "pane", on: cur || o === st.out, dim: (seen && !pk && o !== st.out) || (st.raw && st.pk && !pk) }); g.box("b" + o, x, y2, cw - 5, 31, { t: String(B[o]), size: 15, bold: true, r: 6, c: cur ? "g1" : "g3", fill: "tint", on: cur, dim: seen || (st.raw && st.pk && !pk) }); }); g.text("la", x0 - 9, y1, "A", { size: 14, bold: true, c: "soft", a: "end" }); g.text("lb", x0 - 9, y2, "B", { size: 14, bold: true, c: "soft", a: "end" }); y = y2 + 22; if (!st.raw) { note("n", ["giỏ (các số A đang giữ):", "basket (the A kept):"], { size: 12.5 }); if (st.hv.length) chips("h", st.hv.map((i) => A[i]), () => "g2", { size: 14, h: 27, min: 32 }); if (st.b != null && st.full) chips("z", [[`tốt nhất: ${st.b}`, `best: ${st.b}`]], () => (st.up ? "g2!" : ""), { size: 13 }); } }
    if (st.done) ans([`${out} điểm`, `score ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
