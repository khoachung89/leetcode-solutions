const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2915, Length of the Longest Subsequence That Sums to Target. For every sum keep the most numbers that can make it. A new number x improves sum s through sum s − x, and going from large sums to small keeps x from being used twice. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and a small target.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 1, 3, 4], 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5], 9] },
    ex1: { name: ["Không đạt được tổng", "The sum is out of reach"], input: [[2, 4, 6], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(3, 7), () => r(1, 6)); return [A, r(1, 12)];
  },
  code: [
    ["dài[0] = 0,     dài[s] = chưa đạt với s > 0", "most[0] = 0,     most[s] = none for s > 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    với s từ đích lùi về x:          (lùi để x chỉ dùng một lần)", "    for s from target down to x:          (downward so x is used once)"],
    ["        dài[s − x] đã đạt:   dài[s] = max(dài[s],   dài[s − x] + 1)", "        most[s − x] is reached:   most[s] = max(most[s],   most[s − x] + 1)"],
    ["trả về dài[đích],     hoặc −1 nếu chưa đạt", "return most[target],     or −1 if none"],
  ],

  record([A, G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = G <= 13 && n <= 9, D = Array(G + 1).fill(-1), W1 = Array(G + 1).fill(null), T = []; D[0] = 0; W1[0] = []; for (let i = 0; i < n; i++) { const x = A[i], b = [...D], ch = []; for (let s = G; s >= x; s--) if (D[s - x] >= 0 && D[s - x] + 1 > D[s]) { D[s] = D[s - x] + 1; if (sm) W1[s] = [...W1[s - x], i]; ch.push(s); } if (sm) T.push({ i, x, b, D: [...D], ch }); } const answer = D[G], pk = sm && answer >= 0 ? W1[G] : null;
    push(0, [`Chọn nhiều số nhất có tổng ${num(G)}`, `Pick the most numbers adding to ${numE(G)}`], ["Mỗi số dùng nhiều nhất một lần, tổng phải <b>đúng bằng</b> đích.", "Each number at most once; the sum must be <b>exactly</b> the target."], {});
    push(0, answer < 0 ? ["Không chọn được", "It cannot be done"] : [`Nhiều nhất ${num(answer)} số`, `At most ${numE(answer)} number${es(answer)}`], answer < 0 ? ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."] : pk ? [`${pk.map((i) => A[i]).join(" + ")} = ${G}.`, `${pk.map((i) => A[i]).join(" + ")} = ${G}.`] : ["Đáp án là số lượng số được chọn.", "The answer is how many are picked."], { pk });
    push(1, ["Thử mọi nhóm số?", "Try every group?"], [`Có <b>2 mũ ${num(n)}</b> nhóm.`, `There are <b>2 to the ${numE(n)}</b> groups.`], {});
    push(2, ["Với mỗi tổng, nhớ số lượng lớn nhất", "For each sum keep the largest count"], ["Tổng 0 đạt được với <b>0 số</b>. Các tổng khác <b>chưa đạt</b>, đừng ghi 0.", "Sum 0 is reached with <b>0 numbers</b>. The others are <b>not reached</b> yet, which is not the same as 0."], { D: sm ? Array.from({ length: G + 1 }, (_, i) => (i ? -1 : 0)) : null, lines: [0] });
    T.forEach((t) => push(2, [`Thêm số ${t.x}`, `Add the number ${t.x}`], t.ch.length ? [`Tốt hơn ở tổng <b>${[...t.ch].reverse().join(", ")}</b>: lấy ô cách ${t.x} bên trái, cộng 1.`, `Better at sum <b>${[...t.ch].reverse().join(", ")}</b>: take the cell ${t.x} to the left, plus 1.`] : ["Không tổng nào tốt hơn.", "No sum gets better."], { b: t.b, D: t.D, ch: t.ch, i: t.i, lines: [1, 2, 3] })); if (!sm) push(2, ["Thêm từng số một", "Add the numbers one by one"], [`${num(n)} số, mỗi số một lượt qua ${num(G)} tổng.`, `${numE(n)} numbers, one pass over ${numE(G)} sums each.`], { lines: [1, 2, 3] });
    end(answer < 0 ? ["Không đạt được tổng: <b>−1</b>.", "The sum cannot be made: <b>−1</b>."] : [`Nhiều nhất <b>${num(answer)}</b> số.`, `At most <b>${numE(answer)}</b> number${es(answer)}.`], ["<b>O(n × đích)</b> phép tính, một hàng bộ nhớ.", "<b>O(n × target)</b> steps, one row of memory."], ["Bài cái túi: mỗi món một lần thì duyệt tổng <b>từ lớn xuống nhỏ</b>.", "Knapsack: when each item is used once, go through sums <b>from large to small</b>."], { D: sm ? [...D] : null, pk, fin: true, lines: [4] });
    return { answer, steps, A, G, sm, answer, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, G, sm, answer, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đích quá lớn để vẽ)", "(target too large to draw)"]); else { cells("a", A, (_, i) => (st.pk ? (st.pk.includes(i) ? "g2!" : "-") : st.i != null ? (i === st.i ? "g1!" : i < st.i ? "g0" : "") : ""), { idx: false, max: 46 }); if (st.D) { const f = (L) => L.map((v) => (v < 0 ? "·" : v)), o = { max: 42, h: 30, size: 16 }, top = Array.from({ length: G + 1 }, (_, i) => i); if (st.b) { note("bn", ["trước (cột là tổng):", "before (columns are sums):"], { size: 13 }); table("p", [f(st.b)], (v, _, s) => (v === "·" ? "-" : st.ch.includes(s + A[st.i]) ? "g1" : ""), { ...o, top }); } note("dn", st.b ? ["sau:", "after:"] : ["nhiều số nhất cho mỗi tổng:", "most numbers for each sum:"], { size: 13 }); table("d", [f(st.D)], (v, _, s) => (st.fin && s === G ? (v === "·" ? "red!" : "g2#") : v === "·" ? "-" : st.ch && st.ch.includes(s) ? "g2!" : "g0"), { ...o, top: st.b ? undefined : top }); } chips("z", [[`đích: ${G}`, `target: ${G}`], ["· : chưa đạt", "· : not reached"]].slice(0, st.D ? 2 : 1), () => "soft", { size: 13 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`${out} số`, `${outE} ${one ? "number" : "numbers"}`]);
    g.text("floor", 0, y, "");
  },
};
