const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2426, Number of Pairs Satisfying Inequality. Subtract the two arrays, and the question becomes how many earlier numbers are small enough. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a Fenwick tree counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 6, 2, 5], [1, 4, 2, 3, 1], 1] },
    lc: { name: ["Ba số", "Three numbers"], input: [[3, 2, 5], [2, 2, 1], 1] },
    none: { name: ["Không có cặp nào", "No pair at all"], input: [[3, -1], [-2, 2], -1] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = R(4, 6), A = () => Array.from({ length: n }, () => R(-5, 9)); return [A(), A(), R(-3, 4)]; },
  code: [
    ["d[i] = nums1[i] − nums2[i]", "d[i] = nums1[i] − nums2[i]"],
    ["với mỗi j từ trái sang:", "for each j from the left:"],
    ["    kết quả += số các d đứng trước ≤ d[j] + diff", "    result += earlier d with d ≤ d[j] + diff"],
    ["    ghi d[j] vào cây đếm", "    add d[j] to the counting tree"],
  ],

  record([A, B, df]) {
    const n = A.length, d = A.map((x, i) => x - B[i]), off = 20001, sz = 40002, t = new Array(sz + 1).fill(0), small = n <= 7 && d.every((x) => Math.abs(x) < 100), log = []; let ans = 0; const seen = []; d.forEach((x, j) => { let c = 0; const q = Math.min(x + df, 20000); if (q >= -20000) for (let i = q + off; i > 0; i -= i & -i) c += t[i]; ans += c; if (small) log.push({ j, x, q: x + df, c, tot: ans, S: [...seen].sort((a, b) => a - b) }); for (let i = x + off; i <= sz; i += i & -i) t[i]++; seen.push(x); });
    if (n <= 300) { let z = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i] - A[j] <= B[i] - B[j] + df) z++; if (z !== ans) throw new Error("testing every pair disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), I = (x) => (x < 0 ? "−" + -x : String(x)), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), sg = (x) => (x < 0 ? `− ${-x}` : `+ ${x}`);
    push(0, ["Đếm cặp thỏa bất đẳng thức", "Count pairs meeting the inequality"], [`Đếm các cặp i đứng trước j sao cho <b>nums1[i] − nums1[j] ≤ nums2[i] − nums2[j] ${sg(df)}</b>.`, `Count pairs with i before j such that <b>nums1[i] − nums1[j] ≤ nums2[i] − nums2[j] ${sg(df)}</b>.`], {});
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`${f(n)} vị trí có ${f((n * (n - 1)) / 2)} cặp. Với 100\u00a0000 vị trí thì gần <b>5 tỉ cặp</b>.`, `${n === 1 ? "One position has" : `${e(n)} positions have`} ${e((n * (n - 1)) / 2)} ${n === 2 ? "pair" : "pairs"}. With 100,000 there are nearly <b>5 billion</b>.`], {});
    push(2, ["Chuyển vế", "Move terms across"], [`Đưa mọi thứ của i sang trái, của j sang phải. Đặt <b>d = nums1 − nums2</b> thì điều kiện chỉ còn <b>d[i] ≤ d[j] ${sg(df)}</b>.`, `Put everything about i on the left and j on the right. With <b>d = nums1 − nums2</b>, the condition is just <b>d[i] ≤ d[j] ${sg(df)}</b>.`], { dd: true, lines: [0] });
    if (small) log.forEach((l) => push(2, [`Xét d = ${I(l.x)}`, `Look at d = ${I(l.x)}`], l.j ? [`Trong các d đứng trước, đếm những số <b>không quá ${I(l.q)}</b>: có <b>${l.c}</b>.`, `Among the earlier d, count those <b>at most ${I(l.q)}</b>: there ${l.c === 1 ? "is" : "are"} <b>${l.c}</b>.`] : ["Chưa có số nào đứng trước. Chỉ <b>ghi lại</b>.", "Nothing comes before it. Just <b>write it down</b>."], { dd: true, ...l, on: true, calc: l.j ? [{ t: `${I(l.x)} ${sg(df)} = ${I(l.q)}`, c: "g1" }] : undefined, lines: l.j ? [1, 2, 3] : [1, 3] }));
    else push(2, ["Quét từ trái sang", "Sweep from the left"], ["<b>Cây Fenwick</b> trả lời \"có bao nhiêu số không quá q\" chỉ trong vài bước.", "A <b>Fenwick tree</b> answers \"how many are at most q\" in a few steps."], { lines: [1, 2, 3] });
    const F = small ? { dd: true, tot: ans, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], small && n > 1 ? [`Cộng theo từng j: <b>${log.slice(1).map((l) => l.c).join(" + ")}</b>.`, `Adding over j: <b>${log.slice(1).map((l) => l.c).join(" + ")}</b>.`] : [`Có <b>${f(ans)} cặp</b>.`, `There ${ans === 1 ? "is" : "are"} <b>${e(ans)} ${ans === 1 ? "pair" : "pairs"}</b>.`], F);
    push(3, ["Chi phí", "Cost"], ["Mỗi số một lần hỏi và một lần ghi, khoảng <b>16 bước</b> mỗi lần.", "One query and one update per number, about <b>16 steps</b> each."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bất đẳng thức có cả i và j thì <b>tách riêng hai vế</b>. Còn lại là đếm số nhỏ hơn đứng trước: dùng <b>cây Fenwick</b>.", "When a condition mixes i and j, <b>separate the two sides</b>. What is left is counting smaller earlier numbers: use a <b>Fenwick tree</b>."], F);
    return { answer: ans, steps, A, B, d, n, small };
  },

  draw(st, g, { A, B, d, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} vị trí`, `${n} ${n === 1 ? "position" : "positions"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const I = (x) => (x < 0 ? "−" + -x : String(x)), lab = 58, u = Math.min(74, (W - lab - 6) / n), x0 = W / 2 - (lab + n * u) / 2 + lab, X = (i) => x0 + (i + 0.5) * u; [[A, "nums1", 24, "g0"], [B, "nums2", 64, "g3"]].forEach(([R, nm, y, c]) => { g.text("l" + nm, x0 - 8, y, nm, { size: 14, a: "end", c }); R.forEach((v, i) => g.box(nm + i, X(i), y, u - 10, 34, { t: I(v), size: 17, bold: true, c, fill: st.dd ? "pane" : "tint", r: 6 })); }); if (st.dd) { g.text("ld", x0 - 8, 112, "d", { size: 16, bold: true, a: "end", c: "g1" }); d.forEach((v, i) => { const me = st.on && i === st.j, ok = st.on && i < st.j && v <= st.q, past = st.on && i < st.j; g.box("d" + i, X(i), 112, u - 10, 38, { t: I(v), size: 18, bold: true, c: me ? "g1" : ok ? "g2" : past ? "red" : "g0", fill: me || ok || !st.on ? "tint" : "pane", on: me, r: 6 }); }); }
    if (st.on) { g.text("ts", W / 2, 150, st.S.length ? ["các d đứng trước, xếp tăng dần", "the earlier d, in ascending order"] : ["chưa có số nào đứng trước", "nothing before it yet"], { size: 14 }); const w = Math.min(62, (W - 6) / Math.max(1, st.S.length)); st.S.forEach((v, i) => g.box("s" + i, W / 2 + (i - (st.S.length - 1) / 2) * w, 180, w - 8, 36, { t: I(v), size: 17, bold: true, c: v <= st.q ? "g2" : "line", ink: v <= st.q ? undefined : "soft", fill: v <= st.q ? "tint" : "pane", on: v <= st.q, r: 6 })); } g.text("tot", W / 2, st.on ? 222 : 152, st.tot !== undefined ? [`đã đếm: ${st.tot}`, `counted: ${st.tot}`] : "", { size: 18, bold: true, c: "g2" }); g.text("floor", 0, 240, "");
  },
};
