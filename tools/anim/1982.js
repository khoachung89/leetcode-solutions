const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1982, Find Array Given Subset Sums. The gap between the two smallest sums reveals one number, and the sums split into two halves, one with it and one without. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a subset sum peeling visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, [-3, -2, -1, 0, 0, 1, 2, 3]] },
    pos: { name: ["Toàn số dương", "All positive"], input: [3, [0, 1, 2, 3, 5, 6, 7, 8]] },
    zero: { name: ["Có số 0", "With a zero"], input: [2, [0, 0, 4, 4]] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() { const a = Array.from({ length: 2 + (Math.random() < 0.75 ? 1 : 0) }, () => Math.floor(Math.random() * 13) - 5), S = [0]; for (const x of a) S.push(...S.map((s) => s + x)); return [a.length, S.sort(() => Math.random() - 0.5)]; },
  code: [
    ["xếp các tổng từ nhỏ tới lớn", "sort the sums"],
    ["lặp n lần:", "repeat n times:"],
    ["    d = tổng nhỏ thứ hai − tổng nhỏ nhất", "    d = second smallest sum − smallest sum"],
    ["    từ nhỏ tới lớn, ghép mỗi s với một s + d", "    from the smallest, pair each s with an s + d"],
    ["    nửa trên có số 0: ghi d, giữ nửa trên", "    the s half holds 0: record d, keep that half"],
    ["    không thì: ghi −d, giữ nửa dưới", "    otherwise: record −d, keep the s + d half"],
    ["return các số đã ghi", "return the recorded numbers"],
  ],

  record([n, sums]) {
    const small = n <= 3 && sums.every((x) => Math.abs(x) < 100), ans = [], log = []; let S = [...sums].sort((a, b) => a - b); const S0 = S; for (let t = 0; t < n; t++) { const d = S[1] - S[0], P = new Map(), A = [], B = []; for (const s of S) { const c = P.get(s) || 0; if (c) { P.set(s, c - 1); B.push(s); } else { A.push(s); P.set(s + d, (P.get(s + d) || 0) + 1); } } const z = A.includes(0), x = z ? d : d ? -d : 0; ans.push(x); if (small) log.push({ S, d, A, B, z, x, before: ans.slice(0, -1) }); S = z ? A : B; }
    if (n <= 13) { let Q = [0]; for (const x of ans) Q = Q.concat(Q.map((s) => s + x)); Q.sort((a, b) => a - b); if (Q.some((v, i) => v !== S0[i])) throw new Error("the sums of the found numbers disagree"); }
    const m = (x) => String(x).replace("-", "−"), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), I = small ? { S: S0, ans: [] } : {};
    push(0, ["Biết mọi tổng, tìm lại các số", "From all sums back to the numbers"], [`Có <b>${n} số</b> bị giấu. Ta được xem tổng của <b>mọi cách chọn</b> trong chúng, kể cả không chọn gì (tổng 0). Tìm lại các số.`, `<b>${n} ${n === 1 ? "number is" : "numbers are"}</b> hidden. We see the sum of <b>every possible choice</b> of them, including none (sum 0). Recover the numbers.`], I);
    push(1, ["Đoán từng số?", "Guess the numbers?"], ["Có số âm nên <b>tổng nhỏ nhất không phải là 0</b>, và không biết tổng nào ứng với cách chọn nào.", "Some may be negative, so <b>the smallest sum is not 0</b>, and nothing tells which choice made which sum."], I);
    push(2, ["Hai tổng nhỏ nhất", "The two smallest sums"], ["Tổng nhỏ nhất là lấy <b>hết số âm</b>. Tổng nhỏ thứ hai khác nó <b>đúng một số</b>: bỏ số âm nhẹ nhất, hoặc thêm số dương nhỏ nhất. Hiệu của chúng là một số, <b>chưa biết dấu</b>.", "The smallest sum takes <b>all negatives</b>. The next differs by <b>exactly one number</b>: drop the mildest negative or add the smallest positive. Their gap is one of the numbers, <b>sign unknown</b>."], { ...I, lines: [0, 1, 2] });
    if (small) log.forEach((l) => { push(2, [`Hiệu ${l.d}: ghép cặp`, `Gap ${l.d}: make pairs`], [`Mỗi tổng <b>không có</b> số này đi với một tổng <b>có</b> số này, cách nhau ${l.d}. Ghép từ nhỏ lên thì chỉ có một cách.`, `Each sum <b>without</b> this number pairs with one <b>having</b> it, ${l.d} apart. From the smallest up, there is only one way to pair.`], { S: l.S, A: l.A, B: l.B, d: l.d, ans: l.before, calc: [{ t: `${m(l.S[1])} − ${l.S[0] < 0 ? `(${m(l.S[0])})` : l.S[0]} = ${l.d}`, c: "g1" }], lines: [2, 3] }); push(2, [`Tìm được số ${m(l.x)}`, `Found the number ${m(l.x)}`], l.z ? [`Tổng 0 (không chọn gì) phải nằm ở nửa <b>không có</b> số này. Nó ở <b>nửa trên</b>, nên số này là <b>${m(l.x)}</b>. Giữ nửa trên làm tiếp.`, `The sum 0 (nothing chosen) must be in the half <b>without</b> the number. It is in the <b>upper half</b>, so the number is <b>${m(l.x)}</b>. Keep the upper half.`] : [`Tổng 0 (không chọn gì) phải nằm ở nửa <b>không có</b> số này. Nó ở <b>nửa dưới</b>, nên số này âm: <b>${m(l.x)}</b>. Giữ nửa dưới làm tiếp.`, `The sum 0 (nothing chosen) must be in the half <b>without</b> the number. It is in the <b>lower half</b>, so the number is negative: <b>${m(l.x)}</b>. Keep the lower half.`], { S: l.S, A: l.A, B: l.B, d: l.d, keep: l.z ? "A" : "B", ans: [...l.before, l.x], lines: l.z ? [4] : [5] }); });
    else push(2, ["Tách đôi, giữ một nửa", "Split and keep one half"], ["Ghép mỗi tổng s với s + d. <b>Nửa chứa số 0</b> là nửa không có số này: giữ nửa đó, làm tiếp với các số còn lại.", "Pair each sum s with s + d. <b>The half holding 0</b> is the one without the number: keep it and go on with the rest."], { lines: [2, 3, 4, 5] });
    const F = small ? { S: S0, ans: [...ans], end: true } : {}; push(3, ["Kết quả", "Result"], n <= 6 ? [`${n === 1 ? "Số đã giấu" : "Các số đã giấu"}: <b>${ans.map(m).join(", ")}</b>. Đáp án nào cho đúng các tổng cũng được nhận.`, `The hidden ${n === 1 ? "number" : "numbers"}: <b>${ans.map(m).join(", ")}</b>. Any answer giving the same sums is accepted.`] : [`Đã tìm lại <b>${n} số</b>.`, `All <b>${n} numbers</b> are recovered.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần còn <b>một nửa</b>: ngoài lần xếp thứ tự đầu tiên, tổng cộng chỉ khoảng hai lượt đi qua các tổng.", "Each round leaves <b>one half</b>: after the first sort, all rounds together are about two passes over the sums."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dữ liệu trộn lẫn? Tìm ở <b>hai giá trị nhỏ nhất</b>, nơi ít khả năng nhất, rồi <b>bóc từng lớp</b>.", "Is the data all mixed up? Look at <b>the two smallest values</b>, where few options exist, and <b>peel off layers</b>."], F);
    return { answer: ans, steps, n, S0, small };
  },

  draw(st, g, { n, S0, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${S0.length} tổng`, `${S0.length} sums`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const m = (x) => String(x).replace("-", "−"), u = Math.min(56, (W - 8) / S0.length), k = st.S.length; g.text("ls", W / 2, 12, st.A ? ["các tổng còn lại", "sums still in play"] : ["mọi tổng, đã xếp", "all sums, sorted"], { size: 14 }); st.S.forEach((x, i) => g.box("s" + i, W / 2 + (i - (k - 1) / 2) * u, 44, u - 6, 36, { t: m(x), size: 17, bold: true, c: st.A && !st.keep && i < 2 ? "g1" : "g0", fill: st.A && !st.keep && i < 2 ? "tint" : "pane", on: st.A && !st.keep && i < 2, r: 6 })); const lab = side ? 110 : 82, h = S0.length / 2, v = Math.min(64, (W - lab - 6) / h), x0 = W / 2 - (lab + h * v) / 2 + lab;
    if (st.A) { [["A", 104, ["tổng s", "sum s"]], ["B", 158, [`s + ${st.d}`, `s + ${st.d}`]]].forEach(([q, y, nm]) => { const kp = st.keep === q; g.text("l" + q, x0 - 8, y, nm, { size: 14, a: "end", bold: kp, c: kp ? "g2" : "ink" }); st[q].forEach((x, i) => g.box(q + i, x0 + (i + 0.5) * v, y, v - 10, 34, { t: m(x), size: 17, bold: true, c: kp ? "g2" : "g0", fill: kp ? "tint" : "pane", on: kp && x === 0, dim: !!st.keep && !kp, r: 6 })); }); st.A.forEach((_, i) => g.line("p" + i, x0 + (i + 0.5) * v, 122, x0 + (i + 0.5) * v, 140, { c: st.keep ? "line" : "g1", w: 2 })); }
    g.text("la", x0 - 8, 220, ["số tìm được", "found"], { size: 14, a: "end" }); for (let i = 0; i < n; i++) { const d = i < st.ans.length; g.box("r" + i, x0 + (i + 0.5) * v, 220, v - 10, 38, { t: d ? m(st.ans[i]) : "?", size: 19, bold: true, c: d ? "g2" : "soft", fill: d ? "tint" : "pane", on: !!st.keep && i === st.ans.length - 1, dash: !d, r: 6 }); } g.text("floor", 0, 244, "");
  },
};
