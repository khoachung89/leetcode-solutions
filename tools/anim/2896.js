const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2896, Apply Operations to Make Two Strings Equal. Only the mismatched places matter. Each one either pays half of x, since a far flip always serves two, or pairs with the previous mismatch by walking the distance. That leaves a small chain of choices. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings of equal length and a small x.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1010110100", "0011010101", 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1100011000", "0101001010", 2] },
    ex1: { name: ["Số chỗ lệch lẻ", "Odd number of mismatches"], input: ["10110", "00011", 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 11), a = arr(n, () => r(0, 1)), b = a.map((v) => (r(0, 9) < 5 ? 1 - v : v)); if (r(0, 5) && a.filter((v, i) => v !== b[i]).length % 2) b[0] = 1 - b[0]; return [a.join(""), b.join(""), r(1, 7)];
  },
  code: [
    ["p = các vị trí s1 khác s2;     số chỗ lệch lẻ:   trả về −1", "p = places where s1 and s2 differ;     an odd count:   return −1"],
    ["phí[0] = 0,     phí[1] = x / 2", "cost[0] = 0,     cost[1] = x / 2"],
    ["với i = 2, 3, …:", "for i = 2, 3, …:"],
    ["    phí[i] = min(phí[i − 1] + x / 2,   phí[i − 2] + khoảng cách từ p[i − 1] tới p[i])", "    cost[i] = min(cost[i − 1] + x / 2,   cost[i − 2] + distance from p[i − 1] to p[i])"],
    ["trả về phí cuối cùng", "return the last cost"],
  ],

  record([s, t, x]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, p = []; for (let i = 0; i < n; i++) if (s[i] !== t[i]) p.push(i); const m = p.length, D = [0], C = []; for (let i = 1; i <= m; i++) { const a = D[i - 1] + x / 2, b = i > 1 ? D[i - 2] + p[i - 1] - p[i - 2] : Infinity; D.push(Math.min(a, b)); C.push({ i, a, b, pair: b < a }); } const answer = m % 2 ? -1 : D[m], hv = (v) => String(v).replace(".", ","), he = (v) => String(v), L = []; if (m % 2 === 0) for (let i = m; i > 0;) { if (C[i - 1].pair) { L.push([p[i - 2], p[i - 1]]); i -= 2; } else i--; }
    push(0, ["Lật bit để hai chuỗi bằng nhau", "Flip bits to make the strings equal"], [`Lật <b>hai chỗ bất kỳ</b> tốn ${x}; lật <b>hai chỗ kề nhau</b> tốn 1.`, `Flipping <b>any two places</b> costs ${x}; flipping <b>two neighbours</b> costs 1.`], {});
    push(0, [`Có ${m} chỗ lệch`, `There ${m === 1 ? "is" : "are"} ${m} mismatch${m === 1 ? "" : "es"}`], m % 2 ? ["Mỗi thao tác lật <b>đúng hai</b> bit, nên số lẻ không bao giờ hết: <b>−1</b>.", "Each operation flips <b>exactly two</b> bits, so an odd count never vanishes: <b>−1</b>."] : [`Chi phí nhỏ nhất là <b>${answer}</b>.`, `The smallest cost is <b>${answer}</b>.`], { F: true });
    push(1, ["Thử mọi cách ghép đôi?", "Try every pairing?"], ["Số cách ghép tăng <b>rất nhanh</b>. Lấy ngay cặp gần nhất cũng có thể sai.", "Pairings grow <b>very fast</b>. Taking the closest pair first can also go wrong."], { F: true });
    push(2, ["Lật xa: mỗi chỗ trả một nửa", "A far flip: each place pays half"], [`Ghép với ai cũng được, nên tính mỗi chỗ <b>${x} / 2 = ${hv(x / 2)}</b>. Lật kề liên tiếp thì tốn bằng <b>khoảng cách</b>.`, `Any partner will do, so charge each place <b>${x} / 2 = ${he(x / 2)}</b>. A walk of neighbour flips costs the <b>distance</b>.`], { F: true, half: true, lines: [0, 1] });
    if (m % 2) push(2, ["Số lẻ: dừng ngay", "Odd: stop at once"], [`${m} chỗ lệch, không ghép đôi hết được.`, `${m} mismatch${m === 1 ? "" : "es"} cannot all be paired.`], { F: true, lines: [0] }); else { if (sm) C.forEach((c) => push(2, [`Tới vị trí ${p[c.i - 1]}: phí ${hv(D[c.i])}`, `Up to place ${p[c.i - 1]}: cost ${he(D[c.i])}`], c.i === 1 ? [`Chỗ đầu tiên: chỉ trả nửa phí, <b>${hv(x / 2)}</b>.`, `The first one: half price only, <b>${he(x / 2)}</b>.`] : [`Trả nửa: ${hv(D[c.i - 1])} + ${hv(x / 2)} = ${hv(c.a)}. Ghép với chỗ trước: ${hv(D[c.i - 2])} + ${p[c.i - 1] - p[c.i - 2]} = ${hv(c.b)}. Lấy <b>${hv(D[c.i])}</b>.`, `Half price: ${he(D[c.i - 1])} + ${he(x / 2)} = ${he(c.a)}. Pair with the one before: ${he(D[c.i - 2])} + ${p[c.i - 1] - p[c.i - 2]} = ${he(c.b)}. Keep <b>${he(D[c.i])}</b>.`], { F: true, i: c.i, pair: c.pair, D: D.slice(0, c.i + 1), lines: c.i === 1 ? [1] : [2, 3] })); if (!sm || !m) push(2, m ? ["Đi qua từng chỗ lệch", "Go through the mismatches"] : ["Không có chỗ lệch", "No mismatches"], m ? ["Mỗi chỗ chọn cách rẻ hơn trong hai.", "Each takes the cheaper of two choices."] : ["Hai chuỗi đã bằng nhau: tốn 0.", "The strings are already equal: cost 0."], { F: true, lines: [2, 3] }); }
    end(answer < 0 ? ["Không làm được: <b>−1</b>.", "It cannot be done: <b>−1</b>."] : [`Chi phí nhỏ nhất: <b>${answer}</b>.`, `The smallest cost: <b>${answer}</b>.`], ["Đi một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Một khoản chi phục vụ hai bên? <b>Chia đôi</b> cho mỗi bên, mỗi bên tự quyết được.", "One payment serves two? <b>Split it in half</b> and each side can decide alone."], { F: true, L, D: answer < 0 ? null : D, lines: [answer < 0 ? 0 : 4] });
    return { answer, steps, s, t, x, p, sm, bad: answer < 0, answer };
  },

  draw(st, g, { s, t, x, p, sm, bad, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { y += 34; const top = y, n = s.length, cur = st.i ? p[st.i - 1] : -1, lk = (_, i) => (st.F && p.includes(i) ? (i === cur ? "g1!" : st.i && i > cur ? "g3-" : "g3") : st.F ? "-" : ""), C = cells("a", [...s], lk, { max: 42, h: 30, idx: false }); y -= 4; cells("c", [...t], lk, { max: 42, h: 30 }); const arc = (k, a, b, w, c) => { g.line(k, C.X(a), top - 1, C.X(b), top - 1, { c, w: 2.6, bend: 20 }); g.text(k + "t", (C.X(a) + C.X(b)) / 2, top - 28, w, { size: 13, bold: true, c }); }; if (st.i > 1) arc("ar", p[st.i - 2], cur, `${cur - p[st.i - 2]}`, st.pair ? "g2" : "soft"); if (st.L) st.L.forEach((e, i) => arc("l" + i, e[0], e[1], `${e[1] - e[0]}`, "g2")); if (st.D && st.D.length > 1) { note("dn", ["chi phí tới từng chỗ lệch:", "cost up to each mismatch:"], { size: 13 }); cells("d", st.D, (_, i) => (i === st.i ? "g2!" : st.i && (st.pair ? i === st.i - 2 : i === st.i - 1) ? "g0!" : ""), { max: 42, h: 30, base: 0 }); } }
    chips("z", [[`bất kỳ: ${x}`, `any two: ${x}`], ["kề nhau: 1", "neighbours: 1"]], () => "soft", { size: 13 });
    if (st.done) ans(bad ? "−1" : [`tốn ${answer}`, `cost ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
