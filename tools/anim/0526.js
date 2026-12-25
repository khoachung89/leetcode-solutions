const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 526, Beautiful Arrangement. What is still possible depends only on which numbers are used up, not on their order. So orders that use the same numbers are merged into one set with a count, and the sets grow by one number per position. Viewers play, pause, step or scrub, switch language, change speed and try random n from 1 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["n bằng 6", "n is six"], input: [6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 9)];
  },
  code: [
    ["cách[∅] = 1", "ways[∅] = 1"],
    ["với mỗi tập đã dùng, từ nhỏ tới lớn:", "for each used set, from small to large:"],
    ["    p = số phần tử của tập + 1          (vị trí cần điền)", "    p = size of the set + 1          (position to fill)"],
    ["    với mỗi số k chưa dùng,     k chia hết cho p hoặc p chia hết cho k:", "    for each unused k,     k divisible by p or p divisible by k:"],
    ["        cách[tập + k] += cách[tập]", "        ways[set + k] += ways[set]"],
    ["trả về cách[mọi số]", "return ways[all numbers]"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const F = 1 << n, D = Array(F).fill(0), pc = (x) => { let c = 0; while (x) { x &= x - 1; c++; } return c; }, fit = (k, p) => k % p === 0 || p % k === 0, E = []; D[0] = 1; for (let s = 0; s < F; s++) if (D[s]) { const p = pc(s) + 1; for (let k = 1; k <= n; k++) if (!((s >> (k - 1)) & 1) && fit(k, p)) { D[s | (1 << (k - 1))] += D[s]; if (n <= 4) E.push([s, s | (1 << (k - 1)), p]); } } const answer = D[F - 1], sm = n <= 4, all = Array.from({ length: n }, (_, i) => i + 1), ok = (p) => all.filter((k) => fit(k, p)); let fc = 1; for (let i = 2; i <= n; i++) fc *= i; const used = D.filter((v) => v).length, nm = (s) => all.filter((k) => (s >> (k - 1)) & 1);
    push(0, [`Xếp 1 tới ${n} sao cho chỗ nào cũng chia hết`, `Arrange 1 to ${n} so that every place divides`], ["Số k đứng ở vị trí p được khi <b>k chia hết cho p</b> hoặc <b>p chia hết cho k</b>. Bảng cho thấy số nào đứng được ở đâu.", "The number k may stand at position p when <b>k is divisible by p</b> or <b>p by k</b>. The table shows which number fits where."], { v: 0 });
    push(0, [`Có ${num(answer)} cách xếp`, answer === 1 ? "There is 1 way" : `There are ${numE(answer)} ways`], [n > 1 ? `Trong ${num(fc)} hoán vị.` : "Chỉ có một số.", n > 1 ? `Out of ${numE(fc)} permutations.` : "There is just one number."], { v: 0 });
    push(1, ["Thử mọi hoán vị?", "Try every permutation?"], [`${n} số là ${num(fc)} hoán vị, 15 số là <b>1.307 tỉ</b>. Quay lui bỏ sớm nhánh sai thì đỡ, nhưng ${n > 2 ? "1, 2 và 2, 1 ở hai chỗ đầu vẫn bị" : "nhiều nhánh vẫn bị"} <b>giải tiếp riêng</b> dù phần còn lại y hệt.`, `${n} number${es(n)} give${n === 1 ? "s" : ""} ${numE(fc)}, 15 numbers <b>1,307 billion</b>. Backtracking drops bad branches early, yet ${n > 2 ? "1, 2 and 2, 1 in the first two places are" : "many branches are"} <b>solved separately</b> though the rest is identical.`], { v: 0 });
    push(2, ["Chỉ cần nhớ đã dùng những số nào", "Just remember which numbers are used"], ["Phần còn lại không quan tâm <b>thứ tự</b> đã xếp. Gộp mọi thứ tự có cùng tập số vào <b>một ô</b> và nhớ số cách. Số phần tử của tập cho biết đang ở vị trí nào.", "The rest does not care about the <b>order</b> so far. Merge all orders using the same numbers into <b>one box</b> with a count. The size of the set tells the position."], { v: 1, u: 0, lines: [0] });
    for (let p = 1; p <= n; p++) { const Q = []; if (n <= 9) for (let s = 0; s < F; s++) if (D[s] && pc(s) === p) Q.push(s); const top = Q.reduce((a, b) => (D[b] > D[a] ? b : a), Q[0]), o = ok(p); if (sm) push(2, [`Vị trí ${p}: ${o.length > 1 ? "các số" : "số"} ${o.join(", ")} đứng được`, `Position ${p}: ${o.join(", ")} fit${o.length === 1 ? "s" : ""}`], [D[top] > 1 && p > 1 ? `Vào tập {${nm(top).join(", ")}} bằng nhiều đường, cộng lại được <b>${D[top]}</b> cách.` : `Mỗi mũi tên thêm một số đứng được ở vị trí ${p}.`, D[top] > 1 && p > 1 ? `The set {${nm(top).join(", ")}} is reached in several ways; they add up to <b>${D[top]}</b>.` : `Each arrow adds one number that fits at position ${p}.`], { v: 1, u: p, lines: [1, 2, 3, 4] }); }
    if (!sm) push(2, ["Đi từ tập nhỏ tới tập lớn", "Go from small sets to large ones"], [`Mỗi vị trí thêm một số đứng được. Chỉ ${num(used)} tập có cách xếp, thay cho ${num(fc)} hoán vị.`, `Each position adds a number that fits. Only ${numE(used)} sets can be reached, instead of ${numE(fc)} permutations.`], { v: 0, lines: [1, 2, 3, 4] });
    push(2, [`Tập đủ ${n} số: ${num(answer)} cách`, `The full set: ${numE(answer)} way${es(answer)}`], ["Đó là câu trả lời.", "That is the answer."], { v: sm ? 1 : 0, u: n, lines: [5] });
    end([`Có <b>${num(answer)}</b> cách xếp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> way${es(answer)}.`], ["2ⁿ tập, mỗi tập thử n số: <b>O(2ⁿ · n)</b>. Với n = 15 là 32.768 tập.", "2ⁿ sets, n numbers tried in each: <b>O(2ⁿ · n)</b>. For n = 15 that is 32,768 sets."], ["Phần sau chỉ phụ thuộc <b>tập đã dùng</b>: quy hoạch động trên tập con.", "If the rest depends only on <b>the set used</b>: dynamic programming over subsets."], { v: sm ? 1 : 0, u: n });
    return { answer, steps, n, D: sm ? D : [], E, L: sm ? Array.from({ length: n + 1 }, (_, p) => Array.from({ length: F }, (_, s) => s).filter((s) => pc(s) === p)) : [], sm, as: num(answer), answer };
  },

  draw(st, g, { n, D, E, L, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!st.v || !sm) { const all = Array.from({ length: n }, (_, i) => i + 1); table("t", all.map((k) => all.map((p) => (k % p === 0 || p % k === 0 ? "✓" : ""))), (v) => (v ? "g2" : "line"), { top: all.map(String), side: all.map(String), sw: 20, max: 44, h: Math.min(36, Math.max(20, 260 / n)), size: 14 }); note("lg", ["cột: vị trí, hàng: số", "columns: positions, rows: numbers"], { size: 13, c: "soft" }); } else { const rh = 62, y0 = y + 22, m = Math.max(...L.map((q) => q.length)), cw = Math.min(62, (W - 8) / m), pos = {}; L.forEach((q, p) => q.forEach((s, i) => { pos[s] = [W / 2 + (i - (q.length - 1) / 2) * cw, y0 + p * rh]; })); E.forEach(([a, b, p]) => { if (p <= st.u) g.line("e" + a + "_" + b, pos[a][0], pos[a][1] + 19, pos[b][0], pos[b][1] - 18, { c: p === st.u && !st.done ? "g1" : "soft", w: p === st.u && !st.done ? 2.4 : 1.4, arrow: p === st.u && !st.done }); }); L.forEach((q, p) => q.forEach((s) => { const see = p <= st.u, d = D[s], nm = Array.from({ length: n }, (_, i) => i + 1).filter((k) => (s >> (k - 1)) & 1).join(" ") || "∅", w = cw - 6; g.box("n" + s, pos[s][0], pos[s][1], w, 36, { t: "", r: 7, c: !see ? "line" : d ? (s === (1 << n) - 1 ? "g2" : p === st.u ? "g1" : "g0") : "soft", fill: see && d ? "tint" : "none", on: see && d > 0 && p === st.u && !st.done, dim: see && !d }); g.text("s" + s, pos[s][0], pos[s][1] - 8, nm, { size: nm.length > 5 ? 11.5 : 12.5, c: "soft" }); g.text("v" + s, pos[s][0], pos[s][1] + 8, see ? String(d) : "", { size: 15, bold: true, c: see && d ? "ink" : "soft" }); })); y = y0 + n * rh + 28; note("lg", ["trên: các số đã dùng, dưới: số cách", "top: numbers used, bottom: ways"], { size: 13, c: "soft" }); }
    if (st.done) ans([as + " cách", as.replace(/\./g, ",") + (as === "1" ? " way" : " ways")]);
    g.text("floor", 0, y, "");
  },
};
