const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2318, Number of Distinct Roll Sequences. Neighbouring rolls share no common factor and equal rolls stay at least three apart, so the last two rolls are all that must be remembered. Viewers play, pause, step or scrub, switch language, change speed and try random lengths. It reads like a dynamic programming table visualizer.",
  samples: {
    main: { name: ["Bốn lần gieo", "Four rolls"], input: [4] },
    six: { name: ["Sáu lần gieo", "Six rolls"], input: [6] },
    one: { name: ["Một lần gieo", "One roll"], input: [1] },
  },
  random() { return [1 + Math.floor(Math.random() * 8)]; },
  code: [
    ["n = 1: return 6", "n = 1: return 6"],
    ["đếm[a][b] = 1 nếu a ≠ b và ƯCLN(a, b) = 1", "count[a][b] = 1 if a ≠ b and gcd(a, b) = 1"],
    ["thêm từng lần gieo:", "add one roll at a time:"],
    ["    mới[a][b] = tổng đếm[z][a], với z ≠ b", "    new[a][b] = sum of count[z][a], over z ≠ b"],
    ["kết quả = tổng cả bảng, chia dư 1 000 000 007", "result = whole table, modulo 1,000,000,007"],
  ],

  record([n]) {
    const M = 1000000007, gcd = (a, b) => (b ? gcd(b, a % b) : a), ok = (a, b) => a !== b && gcd(a, b) === 1, D = [1, 2, 3, 4, 5, 6], small = n <= 8; let T = D.map((a) => D.map((b) => (ok(a, b) ? 1 : 0))); const sum = (t) => t.flat().reduce((x, y) => (x + y) % M, 0), log = [{ len: 2, T, s: sum(T) }]; for (let k = 3; k <= n; k++) { const N = D.map((a) => D.map((b) => { if (!ok(a, b)) return 0; let v = 0; for (const z of D) if (z !== b) v += T[z - 1][a - 1]; return v % M; })); if (small) { let at = [1, 2]; const src = D.filter((z) => z !== at[1] && ok(z, at[0])).map((z) => [z, T[z - 1][at[0] - 1]]); log.push({ len: k, T: N, s: sum(N), at, src }); } T = N; } const ans = n === 1 ? 6 : sum(T);
    if (n <= 6) { let z = 0; const go = (r) => { if (r.length === n) return z++; for (const x of D) { const l = r.length; if (l && !ok(r[l - 1], x)) continue; if (l > 1 && r[l - 2] === x) continue; go([...r, x]); } }; go([]); if (z !== ans) throw new Error("rolling every sequence disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), rolls = `${e(n)} ${n === 1 ? "roll" : "rolls"}`;
    push(0, ["Đếm dãy gieo xúc xắc", "Count the dice sequences"], [`Gieo <b>${f(n)} lần</b>. Hai lần liền nhau phải có <b>ước chung lớn nhất bằng 1</b>. Hai lần ra cùng số phải <b>cách nhau ít nhất hai lần khác</b>. Có bao nhiêu dãy?`, `Make <b>${rolls}</b>. Neighbouring rolls must have <b>greatest common divisor 1</b>. Equal rolls need <b>at least two others between them</b>. How many sequences are there?`], {});
    push(1, ["Liệt kê hết?", "List them all?"], ["Mỗi lần gieo có 6 mặt nên có <b>6ⁿ dãy</b>. Với n = 10\u00a0000 thì không thể nào.", "Six faces per roll give <b>6ⁿ sequences</b>. At n = 10,000 that is hopeless."], {});
    push(2, ["Chỉ cần nhớ hai lần cuối", "The last two rolls are enough"], ["Số mới chỉ bị cấm bởi <b>hai lần ngay trước nó</b>. Vậy gom mọi dãy theo cặp <b>(áp chót a, chót b)</b>: chỉ 36 ô, trong đó <b>22 cặp</b> hợp lệ.", "A new roll is limited only by <b>the two before it</b>. So group the sequences by <b>(second-last a, last b)</b>: just 36 cells, <b>22 of them</b> valid."], n > 1 ? { T: log[0].T, s: 22, len: 2, lines: [1] } : { lines: [0, 1] });
    if (small) log.slice(1).forEach((l) => push(2, [`Dài ${l.len} lần gieo`, `Length ${l.len}`], [`Ô (1, 2) gom các dãy cũ kết thúc bằng <b>z rồi 1</b>, với z khác 2: z là ${l.src.map((x) => x[0]).join(", ")}. Các ô khác tương tự.`, `Cell (1, 2) gathers old sequences ending in <b>z then 1</b>, with z not 2: z is ${l.src.map((x) => x[0]).join(", ")}. Other cells work the same way.`], { ...l, calc: [{ t: `${l.src.map((x) => x[1]).join(" + ")} = ${l.T[0][1]}`, c: "g2" }], lines: [2, 3] }));
    else push(2, ["Thêm từng lần gieo", "Add one roll at a time"], ["Mỗi lần gieo chỉ <b>tính lại 36 ô</b> từ 36 ô cũ.", "Each roll just <b>recomputes 36 cells</b> from the old 36."], { T: null, lines: [2, 3] });
    const Z = log.at(-1), F = small && n > 1 ? { T: Z.T, s: Z.s, len: Z.len, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], n === 1 ? ["Một lần gieo thì <b>mặt nào cũng được</b>.", "With one roll, <b>any face will do</b>."] : small ? ["Cộng <b>cả bảng</b> lại.", "Add up <b>the whole table</b>."] : ["Cộng cả bảng, lấy <b>số dư cho 1\u00a0000\u00a0000\u00a0007</b>.", "Add up the table, <b>modulo 1,000,000,007</b>."], { ...F, lines: n === 1 ? [0] : [4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần gieo tốn <b>một lượng việc cố định</b> (6 × 6 × 6), nên tổng cộng O(n).", "Each roll takes <b>a fixed amount of work</b> (6 × 6 × 6), so O(n) in total."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Luật chỉ nhìn lại <b>vài bước gần nhất</b> thì trạng thái cũng chỉ cần <b>đúng vài bước đó</b>.", "When the rules look back only <b>a few steps</b>, the state needs only <b>those few steps</b>."], F);
    return { answer: ans, steps, n, small };
  },

  draw(st, g, { n }) {
    const { W } = g, u = Math.min(74, (W - 40) / 6), h = 34, x0 = W / 2 - 3 * u + 16, X = (c) => x0 + (c + 0.5) * u, Y = (r) => 66 + r * h; if (!st.T) { const q = Math.min(58, (W - 6) / 6); [1, 2, 3, 4, 5, 6].forEach((d, i) => g.box("d" + i, W / 2 + (i - 2.5) * q, 50, q - 10, q - 10, { t: String(d), size: 22, bold: true, c: ["g0", "g1", "g2", "g3", "g4", "red"][i], fill: "tint", r: 10 })); g.text("dn", W / 2, 112, [`gieo ${n} lần`, n === 1 ? "one roll" : `${n} rolls`], { size: 17, bold: true }); g.text("dx", W / 2, 146, ["1 5 1: cấm, hai số 1 quá gần", "1 5 1: banned, the 1s are too close"], { size: 14, c: "red" }); g.text("dy", W / 2, 172, ["2 4: cấm, cùng chia hết cho 2", "2 4: banned, both divide by 2"], { size: 14, c: "red" }); g.text("floor", 0, 200, ""); return; }
    g.text("ht", W / 2 + 16, 14, ["lần cuối b", "last roll b"], { size: 14, c: "g1" }); g.text("hl", x0 - 34, 40, "a", { size: 14, c: "g0", bold: true, a: "start" }); for (let i = 0; i < 6; i++) { g.text("c" + i, X(i), 38, String(i + 1), { size: 15, bold: true, c: "g1" }); g.text("r" + i, x0 - 16, Y(i), String(i + 1), { size: 15, bold: true, c: "g0" }); } st.T.forEach((r, a) => r.forEach((v, b) => { const me = st.at && st.at[0] === a + 1 && st.at[1] === b + 1; g.box(`t${a}-${b}`, X(b), Y(a), u - 4, h - 4, { t: v ? String(v) : "", size: v > 999 ? 14 : 16, bold: true, c: me ? "g2" : v ? "g0" : "line", fill: v ? "tint" : "pane", on: me, r: 5 }); })); g.text("s", W / 2, Y(5) + 40, [`dài ${st.len}: tất cả ${st.s} dãy`, `length ${st.len}: ${st.s} in total`], { size: 17, bold: true, c: "g2" }); g.text("floor", 0, Y(5) + 58, "");
  },
};
