const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1187, Make Array Strictly Increasing. Each column of a grid keeps the fewest replacements for every possible last value, and the answer is a path that always climbs. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 2, 5, 9], [3, 8, 1, 6]] },
    ready: { name: ["Đã tăng sẵn", "Already increasing"], input: [[2, 5, 8], [4, 9]] },
    fail: { name: ["Không làm được", "Impossible"], input: [[6, 3, 3, 1], [5, 7]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 4 + R(2) }, () => 1 + R(9)), Array.from({ length: 3 + R(2) }, () => 1 + R(9))]; },
  code: [
    "pool = sorted(set(arr2))",
    ["dp = {-1: 0}       # số cuối -> ít lần thay nhất", "dp = {-1: 0}       # last value -> fewest changes"],
    "for a in arr1:",
    "    nxt = {}",
    "    for last, cost in dp.items():",
    "        if a > last: relax(nxt, a, cost)",
    "        k = bisect_right(pool, last)",
    "        if k < len(pool):",
    "            relax(nxt, pool[k], cost + 1)",
    "    if not nxt: return -1",
    "    dp = nxt",
    "return min(dp.values())",
  ],

  record([A, B]) {
    const n = A.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const pool = [...new Set(B)].sort((a, b) => a - b), rows = [...new Set([...A, ...pool])].sort((a, b) => a - b), cols = [new Map([[-1, { c: 0 }]])]; let dead = -1;
    for (let q = 0; q < n; q++) { const nxt = new Map(), relax = (v, c, from, keep) => { if (!nxt.has(v) || c < nxt.get(v).c) nxt.set(v, { c, from, keep }); }; for (const [last, { c }] of cols[q]) { if (A[q] > last) relax(A[q], c, last, true); const b = pool.find((x) => x > last); if (b !== undefined) relax(b, c + 1, last, false); } if (!nxt.size) { dead = q; break; } cols.push(nxt); }
    let answer = -1, path = null; if (dead < 0) { let v = null; for (const [k, o] of cols[n]) if (v === null || o.c < cols[n].get(v).c) v = k; answer = cols[n].get(v).c; path = []; for (let q = n; q > 0; q--) { const o = cols[q].get(v); path.unshift({ v, keep: o.keep }); v = o.from; } path.forEach((p, i) => { if (i && p.v <= path[i - 1].v || (p.keep ? p.v !== A[i] : !pool.includes(p.v))) throw new Error("the traced array breaks a rule"); }); }
    if (n <= 6 && pool.length <= 6) { let best = Infinity; (function go(i, last, c) { if (i === n) { best = Math.min(best, c); return; } if (A[i] > last) go(i + 1, A[i], c); for (const b of pool) if (b > last) go(i + 1, b, c + 1); })(0, -1, 0); if ((best === Infinity ? -1 : best) !== answer) throw new Error("trying every array gives " + best); }
    const orig = A.map((v) => ({ v, keep: true })), bad = A.findIndex((v, i) => i && v <= A[i - 1]), final = path ? path.map((p) => p.v).join(", ") : "", big = (pool.length + 1) ** n, end = path ? { upto: n, path } : { upto: cols.length - 1, dead };

    push(0, ["Làm cho dãy tăng dần", "Make the row increase"], [bad < 0 ? "Mỗi số phải <b>lớn hơn hẳn</b> số trước nó. Dãy này đã đạt sẵn." : `Mỗi số phải <b>lớn hơn hẳn</b> số trước nó. Ở đây ${A[bad]} đứng sau ${A[bad - 1]} là <b>chưa đạt</b>.`, bad < 0 ? "Each number must be <b>strictly larger</b> than the one before. This row already is." : `Each number must be <b>strictly larger</b> than the one before. Here ${A[bad]} after ${A[bad - 1]} <b>breaks the rule</b>.`], { path: orig, raw: true });
    push(0, ["Được thay bằng số ở mảng hai", "Replace using the second array"], path ? [answer ? `Thay thành <b>${final}</b> chỉ mất <b>${answer} lần</b>, ít nhất có thể.` : "Không cần thay gì: <b>0 lần</b>.", answer ? `Changing it to <b>${final}</b> takes only <b>${s(answer, "change", "changes")}</b>, the fewest possible.` : "Nothing needs changing: <b>0 changes</b>."] : ["Mỗi lần thay tính một. Ở đây <b>không cách nào</b> làm được, phải trả về −1.", "Each replacement counts one. Here <b>nothing works</b>, so we return −1."], path ? { path } : { path: orig, raw: true });
    push(1, ["Thử mọi cách thay?", "Try every replacement?"], [`Mỗi số có thể giữ hoặc đổi thành ${pool.length} số khác: tới <b>${big < 1e6 ? big : "hàng triệu"} cách</b>. Mảng dài 2000 số thì không thể thử hết.`, `Each number may stay or become one of ${pool.length}: up to <b>${big < 1e6 ? big : "millions of"} ways</b>. With 2000 numbers that is hopeless.`], { path: orig, raw: true });
    push(2, ["Chỉ cần nhớ số cuối", "Only the last value matters"], ["Phần sau chỉ phụ thuộc <b>số vừa đặt</b>. Với mỗi số cuối, nhớ <b>số lần thay ít nhất</b>. Hàng là giá trị, cột là vị trí.", "What follows depends only on <b>the value just placed</b>. For each last value keep the <b>fewest changes</b>. Rows are values, columns positions."], { upto: 0, lines: [0, 1] });
    push(2, ["Thay thì chọn số nhỏ nhất vừa đủ", "Replace with the smallest that fits"], ["Khi thay, lấy số <b>nhỏ nhất còn lớn hơn</b> số trước. Lấy số lớn hơn nữa chỉ làm phần sau <b>khó hơn</b>.", "When replacing, take the <b>smallest value above</b> the previous one. A larger one only makes the rest <b>harder</b>."], { upto: 0, lines: [6, 7, 8] });
    for (let q = 1; q < cols.length && q <= 8; q++) { const a = A[q - 1], all = [...cols[q]], kept = all.find(([, o]) => o.keep), rep = all.filter(([, o]) => !o.keep), list = rep.slice(0, 4).map(([v, o]) => `${v} (${o.c})`).join(", ") + (rep.length > 4 ? ", …" : ""), lost = [...cols[q - 1].keys()].filter((v) => !all.some(([, o]) => o.from === v)).length;
      push(2, kept ? [`Vị trí ${q}: giữ ${a} hoặc thay`, `Position ${q}: keep ${a} or replace`] : [`Vị trí ${q}: ${a} phải thay`, `Position ${q}: ${a} must go`], [`${kept ? `Giữ ${a}, đã thay <b>${kept[1].c} lần</b>. ` : `${a} không lớn hơn số cuối nào${rep.length ? ". " : ""}`}${rep.length ? `Thay thành: <b>${list}</b>, trong ngoặc là số lần.` : kept ? "Không còn số nào để thay." : ""}`, `${kept ? `Keep ${a}, with <b>${s(kept[1].c, "change", "changes")}</b> so far. ` : `${a} is above no last value${rep.length ? ". " : ""}`}${rep.length ? `Replace it by: <b>${list}</b>, changes in brackets.` : kept ? "No value is left to replace it." : ""}`], { upto: q, cur: q, lines: [...(kept ? [5] : []), ...(rep.length ? [6, 7, 8] : []), 10] }); }
    if (cols.length > 9) push(2, ["Làm tiếp các vị trí còn lại", "Do the remaining positions"], ["Phần còn lại làm <b>y như vậy</b>.", "The rest works <b>the same way</b>."], { upto: cols.length - 1, lines: [2] });
    if (path) push(2, ["Lấy số nhỏ nhất ở cột cuối", "Take the smallest in the last column"], [`Ít nhất là <b>${answer} lần thay</b>. Đường đi luôn <b>hướng lên</b>, tức dãy tăng dần.`, `The fewest is <b>${s(answer, "change", "changes")}</b>. The path always <b>climbs</b>, so the row increases.`], { ...end, lines: [11] });
    else push(2, [`Vị trí ${dead + 1}: hết cách`, `Position ${dead + 1}: stuck`], [`Từ mọi số cuối, ${A[dead]} không đủ lớn và mảng hai <b>không còn số lớn hơn</b>.`, `From every last value, ${A[dead]} is too small and the second array <b>has nothing larger</b>.`], { ...end, lines: [9] });
    push(3, [`Kết quả: ${answer < 0 ? "−1" : answer}`, `Result: ${answer < 0 ? "−1" : answer}`], path ? [`Dãy sau khi thay: <b>${final}</b>.`, `The row afterwards: <b>${final}</b>.`] : ["Không có dãy tăng nào làm được.", "No increasing row can be made."], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi cột có tối đa m + 1 ô, mỗi ô tìm nhị phân một lần: <b>O(n · m log m)</b>. Bộ nhớ <b>O(m)</b>.", "Each column has at most m + 1 cells, each with one binary search: <b>O(n · m log m)</b>. Memory is <b>O(m)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi: phần sau cần biết <b>điều gì</b> về phần trước? Ở đây chỉ là số cuối, nên các cách có cùng số cuối <b>gộp làm một</b>.", "Ask <b>what the rest needs to know</b> about the past. Here it is only the last value, so ways that share it <b>merge into one</b>."], end);
    return { answer, steps, A, B, pool, rows, cols };
  },

  draw(st, g, { A, B, pool, rows, cols }) {
    const { W } = g, side = W > 640, n = A.length, cx = W / 2, lab = 34, cw = Math.min(side ? 100 : 60, (W - lab - 6) / (n + 1)), x0 = cx - (cw * (n + 1)) / 2 + lab / 2 + cw / 2, X = (q) => x0 + q * cw, rh = Math.min(28, 232 / rows.length), top = 58, Y = (v) => v === -1 ? top + rows.length * rh + rh / 2 : top + (rows.length - 1 - rows.indexOf(v)) * rh + rh / 2, bot = top + (rows.length + 1) * rh, bw = Math.min(44, cw - 8), on = new Set((st.path || []).map((p, i) => `${i + 1}:${p.v}`));
    g.text("floor", 0, bot + 50, "");
    A.forEach((v, i) => g.box("a" + i, X(i + 1), 26, bw, 34, { t: String(v), size: 18, bold: true, c: st.cur === i + 1 ? "g0" : st.dead === i ? "red" : "ink", fill: st.cur === i + 1 || st.dead === i ? "tint" : "pane", on: st.cur === i + 1 || st.dead === i }));
    rows.forEach((v) => { g.line("r" + v, X(0) - cw / 2, Y(v), X(n) + cw / 2, Y(v), { c: "line", w: 1, layer: 0 }); g.text("v" + v, X(0) - cw / 2 - 8, Y(v), String(v), { size: 14, bold: pool.includes(v), c: pool.includes(v) ? "g1" : "soft", a: "end" }); });
    const L = Math.min(9, pool.length), pw = Math.min(42, (W - 100) / L); g.text("pl", cx - (L * pw) / 2 + 24, bot + 28, ["Mảng hai:", "Second array:"], { size: 14, a: "end" }); pool.slice(0, L).forEach((v, i) => g.box("p" + i, cx - (L * pw) / 2 + 36 + (i + 0.5) * pw, bot + 28, pw - 6, 30, { t: String(v), size: 16, bold: true, c: "g1", fill: "tint" }));
    if (st.upto !== undefined) for (let q = 0; q <= st.upto; q++) for (const [v, o] of cols[q]) { const win = on.has(`${q}:${v}`), c = win ? "g2" : !q ? "ink" : o.keep ? "g0" : "g1", dim = !!(st.path && q && !win); if (q) g.line(`e${q}:${v}`, X(q - 1) + bw / 2 - 4, Y(o.from), X(q) - bw / 2 + 2, Y(v), { c, w: win ? 3 : 1.5, dim: dim || (st.cur !== undefined && st.cur !== q) }); g.box(`n${q}:${v}`, X(q), Y(v), bw, Math.min(24, rh - 3), { t: String(o.c), size: 15, bold: true, c, fill: "tint", on: win || st.cur === q, dim }); }
    else st.path.forEach((p, i) => { const down = i && p.v <= st.path[i - 1].v, c = p.keep ? "g0" : "g1"; if (i) g.line("o" + i, X(i) + 8, Y(st.path[i - 1].v), X(i + 1) - 8, Y(p.v), { c: down ? "red" : "g2", w: 2.5 }); g.box("d" + i, X(i + 1), Y(p.v), bw, Math.min(24, rh - 3), { t: String(p.v), size: 15, bold: true, c, fill: "tint", on: !p.keep }); });
  },
};
