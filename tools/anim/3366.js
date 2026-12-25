const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3366, Minimum Array Sum. Every number has four possible fates: leave it, halve it, subtract from it, or both. The only thing the numbers share is the two budgets, so keep the smallest sum for every pair of amounts spent. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and budgets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 6, 13, 4], 4, 1, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 8, 3, 19, 3], 3, 1, 1] },
    ex1: { name: ["Đủ lượt cho mọi số", "Enough for every number"], input: [[5, 5, 5], 2, 3, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 5); return [arr(n, () => r(1, 20)), r(2, 6), r(1, 2), r(1, 2)];
  },
  code: [
    ["bảng[a][b] = tổng nhỏ nhất khi đã dùng a lần chia và b lần trừ", "table[a][b] = smallest sum using a halvings and b subtractions"],
    ["với mỗi số x,   tính bốn số phận:", "for each number x,   find its four fates:"],
    ["    giữ: x        chia: ⌈x÷2⌉        trừ: x−k   (nếu x ≥ k)", "    keep: x        halve: ⌈x÷2⌉        subtract: x−k   (if x ≥ k)"],
    ["    cả hai:   số nhỏ hơn trong   ⌈x÷2⌉−k   và   ⌈(x−k)÷2⌉", "    both:   the smaller of   ⌈x÷2⌉−k   and   ⌈(x−k)÷2⌉"],
    ["    bảng mới[a][b] = nhỏ nhất của", "    new table[a][b] = the least of"],
    ["        cũ[a][b] + giữ        cũ[a−1][b] + chia", "        old[a][b] + keep        old[a−1][b] + halve"],
    ["        cũ[a][b−1] + trừ        cũ[a−1][b−1] + cả hai", "        old[a][b−1] + subtract        old[a−1][b−1] + both"],
    ["trả về số nhỏ nhất trong bảng", "return the smallest in the table"],
  ],

  record([A, k, p, q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const I = Infinity, n = A.length, mk = () => Array.from({ length: p + 1 }, () => Array(q + 1).fill(I)); let D = mk(); D[0][0] = 0; const H = [D], F = A.map((x) => { const h = Math.ceil(x / 2), s = x >= k ? x - k : I; return [x, h, s, Math.min(h >= k ? h - k : I, x >= k ? Math.ceil((x - k) / 2) : I)]; }), CH = []; F.forEach((f) => { const N = mk(), c = mk(); for (let a = 0; a <= p; a++) for (let b = 0; b <= q; b++) for (let z = 0; z < 4; z++) { const u = a - (z & 1), v = b - (z >> 1); if (u >= 0 && v >= 0 && D[u][v] + f[z] < N[a][b]) { N[a][b] = D[u][v] + f[z]; c[a][b] = z; } } CH.push(c); D = N; H.push(D); });
    let answer = I, a = 0, b = 0; D.forEach((w, i) => w.forEach((v, j) => { if (v < answer) { answer = v; a = i; b = j; } })); const ea = a, eb = b, W1 = []; for (let i = n - 1; i >= 0; i--) { const z = CH[i][a][b]; W1.unshift([a, b, z]); a -= z & 1; b -= z >> 1; } const R = W1.map(([, , z], i) => F[i][z]), Z = W1.map((w) => w[2]), sm = n <= 7 && p <= 3 && q <= 4 && A.every((v) => v < 100), sh = (t) => t.map((w) => w.map((v) => (v === I ? "∞" : v))), nv = ["giữ", "chia", "trừ", "cả hai"], ne = ["keep", "halve", "subtract", "both"], sum = A.reduce((x, z) => x + z, 0);
    push(0, ["Làm tổng mảng nhỏ nhất", "Make the array's sum as small as possible"], [`<b>${num(p)}</b> lần chia đôi (làm tròn lên) và <b>${num(q)}</b> lần trừ ${num(k)}. Mỗi số nhận mỗi loại nhiều nhất một lần.`, `<b>${numE(p)}</b> halving${es(p)} (rounding up) and <b>${numE(q)}</b> subtraction${es(q)} of ${numE(k)}. Each number takes each kind at most once.`], {});
    push(0, [`Từ ${num(sum)} xuống ${num(answer)}`, `From ${numE(sum)} down to ${numE(answer)}`], ["Đây là một cách chia lượt tốt nhất.", "Here is one best way to spend the operations."], { R });
    push(1, ["Chia đôi các số lớn nhất trước?", "Halve the largest first?"], ["Hai loại thao tác <b>tranh nhau</b> cùng một số, nên tham lam dễ sai.", "The two kinds <b>compete</b> for the same numbers, so greedy choices can fail."], {});
    push(2, ["Bảng theo số lượt đã dùng", "A table by operations spent"], ["Các số chỉ chung nhau <b>hai loại ngân sách</b>. Chưa xét số nào: tổng 0, chưa dùng lượt nào.", "The numbers share only <b>two budgets</b>. Before any number: sum 0, nothing spent."], { T: sm ? sh(H[0]) : null, i: 0, lines: [0] });
    if (sm) A.forEach((x, i) => { const [u, v, z] = W1[i], o = H[i][u - (z & 1)][v - (z >> 1)]; push(2, [`Số ${num(x)}: bốn số phận`, `Number ${numE(x)}: four fates`], [`Ví dụ ô tô xanh lá: ${num(o)} + ${num(F[i][z])} = <b>${num(o + F[i][z])}</b> (${nv[z]}).`, `Take the green cell: ${numE(o)} + ${numE(F[i][z])} = <b>${numE(o + F[i][z])}</b> (${ne[z]}).`], { i: i + 1, cur: i, f: F[i].map((e) => (e === I ? "–" : e)), z, O: sh(H[i]), T: sh(H[i + 1]), from: [u - (z & 1), v - (z >> 1)], to: [u, v], lines: [1, 2, 3, 4, 5, 6] }); }); else push(2, ["Xét từng số", "Take the numbers one by one"], ["Mỗi ô lấy nhỏ nhất trong bốn số phận.", "Each cell takes the least of the four fates."], { lines: [1, 2, 3, 4, 5, 6] });
    end([`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest sum: <b>${numE(answer)}</b>.`], ["n bảng, mỗi ô 4 phép: <b>O(n × op1 × op2)</b>.", "n tables, 4 steps per cell: <b>O(n × op1 × op2)</b>."], ["Mỗi món có vài lựa chọn tiêu tốn ngân sách? Đó là <b>cái túi</b>, ở đây có hai ngân sách.", "Items with choices that spend a budget? That is <b>a knapsack</b>, here with two budgets."], { R, T: sm ? sh(D) : null, to: [ea, eb], i: n, lines: [7] });
    return { answer, steps, A, Z, k, p, q, sm };
  },

  draw(st, g, { A, Z, k, p, q, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const nm = [["giữ", "keep"], ["chia", "halve"], ["trừ", "subtract"], ["cả hai", "both"]], co = ["", "g0", "g1", "g3"]; cells("a", A, (_, i) => (i === st.cur ? "g1!" : st.cur != null && i > st.cur ? "-" : ""), { idx: false, max: 44, h: 34 }); if (st.R) { const X = cells("r", st.R, (_, i) => co[Z[i]] + (Z[i] ? "!" : ""), { idx: false, max: 44, h: 34 }); A.forEach((_, i) => { if (Z[i]) g.text("z" + i, X.X(i), y + 4, ["", "÷2", "−" + k, "÷2, −" + k][Z[i]], { size: 12.5, bold: true }); }); y += 16; }
    if (st.f) chips("f", st.f.map((v, z) => g.t(nm[z]) + ": " + v), (_, z) => (z === st.z ? "g2!" : st.f[z] === "–" ? "-" : ""), { size: 13, h: 27 });
    const big = q >= 4, tb = (k, T, x, hi, lk) => { const c = Math.min(40, (W / 2 - 40) / (q + 1) - 3), x0 = x - (q * (c + 3)) / 2 + 9; T.forEach((w, a) => { g.text(k + "s" + a, x0 - c / 2 - 12, y + 34 + a * 30, a, { size: 12.5 }); w.forEach((v, b) => { if (!a) g.text(k + "h" + b, x0 + b * (c + 3), y + 12, b, { size: 12.5 }); g.box(k + a + "_" + b, x0 + b * (c + 3), y + 34 + a * 30, c, 27, { t: v, size: 13.5, bold: true, r: 5, ...look(hi && a === hi[0] && b === hi[1] ? lk : v === "∞" ? "-" : "g4") }); }); }); }; if (st.T) { y += 2; if (st.O) { g.text("o1", W / 4, y + 6, ["bảng cũ", "old table"], { size: 13 }); g.text("o2", 3 * W / 4, y + 6, ["bảng mới", "new table"], { size: 13 }); y += 12; tb("o", st.O, W / 4, st.from, "g1!"); tb("t", st.T, 3 * W / 4, st.to, "g2!"); } else { note("tn", ["bảng hiện tại:", "the table now:"], { size: 13 }); tb("t", st.T, W / 2, st.to, "g2#"); } y += 34 + (p + 1) * 30 - 8; note("n", ["hàng: số lần chia; cột: số lần trừ", "rows: halvings; columns: subtractions"], { size: 13 }); } }
    if (st.done) ans([`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
