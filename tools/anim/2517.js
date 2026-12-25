const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2517, Maximum Tastiness of Candy Basket. Prices as dots on a line. Guess a distance d, then hop from the cheapest dot to the first one at least d away. Enough hops means d works, so try a larger d; this is a binary search on the answer. Viewers play, pause, step or scrub, switch language, change speed and try random price lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[13, 3, 29, 6, 1, 22, 15], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[13, 5, 1, 8, 21, 2], 3] },
    ex1: { name: ["Giá giống hệt nhau", "All the same price"], input: [[7, 7, 7, 7], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 9); return [arr(n, () => r(1, 40)), r(2, Math.min(n, 5))];
  },
  code: [
    ["sắp xếp giá tăng dần", "sort the prices"],
    ["chọn được(d):   lấy viên rẻ nhất,   rồi luôn lấy viên đầu tiên cách viên vừa lấy ≥ d", "works(d):   take the cheapest,   then always the first one ≥ d above the last taken"],
    ["                    đủ k viên thì được", "              reaching k candies means yes"],
    ["thấp = 0,     cao = (đắt nhất − rẻ nhất) chia nguyên (k − 1)", "low = 0,     high = (max − min) div (k − 1)"],
    ["chừng nào thấp < cao:   giữa = (thấp + cao + 1) chia nguyên 2", "while low < high:   mid = (low + high + 1) div 2"],
    ["    được:   thấp = giữa", "    works:   low = mid"],
    ["    không:   cao = giữa − 1", "    fails:   high = mid − 1"],
    ["trả về thấp", "return low"],
  ],

  record([A0, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [...A0].sort((a, b) => a - b), n = A.length, can = (d) => { const S = [0]; for (let i = 1; i < n; i++) if (A[i] - A[S[S.length - 1]] >= d) S.push(i); return S; }; let lo = 0, hi = Math.floor((A[n - 1] - A[0]) / (k - 1)); const h0 = hi, T = []; while (lo < hi) { const m = lo + Math.floor((hi - lo + 1) / 2), S = can(m), ok = S.length >= k; T.push({ m, lo, hi, S: ok ? S.slice(0, k) : S, ok }); if (ok) lo = m; else hi = m - 1; } const answer = lo, sm = n <= 9, top = A[n - 1] <= 60, best = can(answer).slice(0, k);
    const ev = Array.from({ length: k }, (_, j) => Math.round((j * (n - 1)) / (k - 1))), evm = ev.slice(1).reduce((m, i, j) => Math.min(m, A[i] - A[ev[j]]), Infinity);
    push(0, [`Chọn ${num(k)} viên có giá cách xa nhau`, `Pick ${numE(k)} candies far apart in price`], ["Độ ngon là <b>hiệu giá nhỏ nhất</b> giữa hai viên trong giỏ. Làm cho nó lớn nhất.", "Tastiness is the <b>smallest price difference</b> inside the basket. Make it as large as possible."], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The best is ${numE(answer)}`], sm ? [`Chọn <b>${best.map((i) => num(A[i])).join(", ")}</b>.`, `Pick <b>${best.map((i) => numE(A[i])).join(", ")}</b>.`] : ["Chỉ có hiệu giữa hai viên kề nhau là đáng kể.", "Only neighbouring picks matter."], { S: best, ok: true });
    push(1, ["Chọn cách đều theo thứ tự?", "Pick evenly by position?"], evm < answer ? [`Hiệu nhỏ nhất chỉ là <b>${num(evm)}</b>. Vị trí đều chưa chắc giá đều. Còn thử mọi bộ thì quá nhiều.`, `The smallest gap is just <b>${numE(evm)}</b>. Even positions are not even prices. And trying every set is far too much.`] : ["Vị trí đều chưa chắc giá đều. Còn thử mọi bộ k viên thì quá nhiều.", "Even positions need not mean even prices. And trying every set of k is far too much."], { S: ev, bad: true });
    push(2, ["Đoán trước khoảng cách d", "Guess the distance d first"], ["Lấy viên rẻ nhất, rồi nhảy tới viên <b>đầu tiên cách ít nhất d</b>. Lấy sớm chừa nhiều chỗ nhất cho sau.", "Take the cheapest, then hop to the <b>first one at least d away</b>. Early picks leave the most room."], { lines: [0, 1, 2] });
    push(2, [`d nằm từ 0 tới ${num(h0)}`, `d lies from 0 to ${numE(h0)}`], ["d được thì mọi d nhỏ hơn cũng được. Vậy <b>tìm nhị phân</b>.", "If d works, so does any smaller d. So <b>binary search</b>."], { lo: 0, hi: h0, lines: [3] });
    (T.length > 7 ? [...T.slice(0, 4), ...T.slice(-3)] : T).forEach((t) => push(2, t.ok ? [`d = ${num(t.m)}: được`, `d = ${numE(t.m)}: works`] : [`d = ${num(t.m)}: không được`, `d = ${numE(t.m)}: fails`], t.ok ? [`Đủ ${num(k)} viên. Thử d <b>lớn hơn</b>.`, `All ${numE(k)} candies found. Try a <b>larger</b> d.`] : [`Chỉ lấy được ${num(t.S.length)} viên, cần ${num(k)}. Phải <b>nhỏ hơn</b>.`, `Only ${numE(t.S.length)} of ${numE(k)} fit. d must be <b>smaller</b>.`], { S: t.S, ok: t.ok, bad: !t.ok, d: t.m, lo: t.ok ? t.m : t.lo, hi: t.ok ? t.hi : t.m - 1, lines: [1, 2, 4, t.ok ? 5 : 6] }));
    if (!T.length) push(2, ["Chỉ còn d = 0", "Only d = 0 is left"], ["Không có gì để tìm.", "Nothing to search."], { S: best, ok: true, lines: [4] });
    end([`Độ ngon lớn nhất: <b>${num(answer)}</b>.`, `Best tastiness: <b>${numE(answer)}</b>.`], ["Sắp xếp, rồi mỗi lần thử O(n): <b>O(n log n + n log R)</b>.", "Sort, then O(n) per guess: <b>O(n log n + n log R)</b>."], ["\"Nhỏ nhất mà lớn nhất\"? <b>Tìm nhị phân trên đáp án</b>, kiểm tra bằng tham lam.", "\"Maximise the minimum\"? <b>Binary search the answer</b>, check greedily."], { S: best, ok: true, lines: [7] });
    return { answer, steps, A, n, k0: k, sm, top, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, n, k0, sm, top, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều viên để vẽ)", "(too many candies to draw)"]); else { y += 62; const lo = A[0], hi = Math.max(A[n - 1], lo + 1), X = (v) => 20 + ((v - lo) / (hi - lo)) * (W - 40), ly = y, S = st.S || [], c = st.bad ? "red" : "g2"; g.line("ax", 10, ly, W - 10, ly, { c: "soft", w: 1.6 }); A.forEach((v, i) => { const same = A.slice(0, i).filter((u) => u === v).length, on = S.includes(i); g.box("p" + i, X(v), ly - same * 15, 14, 14, { r: 7, c: on ? c : "g0", fill: on ? "solid" : "tint" }); }); let last = -99; A.forEach((v, i) => { if (i && A[i - 1] === v) return; const x = X(v), w = String(v).length * 6 + 4, low = x - last < w; if (!low) last = x; if (String(v).length < 6 || i === 0 || i === n - 1) g.text("v" + i, Math.min(W - w / 2 - 2, Math.max(w / 2 + 2, x)), ly + (low ? 35 : 20), String(v), { size: 12.5, bold: S.includes(i), c: S.includes(i) ? c : "soft" }); }); for (let j = 1; j < S.length; j++) { const a = A[S[j - 1]], b = A[S[j]]; if (a === b) continue; const xa = X(a), xb = X(b), bd = Math.min(34, 10 + (xb - xa) * 0.2); g.line("h" + j, xa, ly - 9, xb, ly - 9, { c, w: 2.4, bend: bd }); if (xb - xa > 13) g.text("g" + j, (xa + xb) / 2, ly - 18 - bd, String(b - a), { size: 13, bold: true, c }); } y = ly + 46; if (st.lo != null) chips("z", [...(st.d != null ? [`d = ${st.d}`] : []), [st.hi > st.lo ? `còn tìm: ${st.lo} tới ${st.hi}` : `chốt d = ${st.lo}`, st.hi > st.lo ? `search: ${st.lo} to ${st.hi}` : `settled: d = ${st.lo}`]], (_, i) => (st.d != null && !i ? c + "!" : "g3"), { size: 13 }); }
    if (st.done) ans([`độ ngon ${out}`, `tastiness ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
