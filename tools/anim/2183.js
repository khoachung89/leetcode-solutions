const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2183, Count Array Pairs Divisible by K. Only the part a number shares with k matters, so numbers fall into a few groups and pairs of groups are counted. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a number theory counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 4, 10, 9, 8, 3], 12] },
    lc: { name: ["k = 2", "k = 2"], input: [[1, 2, 3, 4, 5], 2] },
    none: { name: ["Không cặp nào", "No pair"], input: [[1, 2, 3, 4], 5] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), k = [4, 6, 8, 9, 10, 12][R(0, 5)]; return [Array.from({ length: R(5, 8) }, () => R(1, 20)), k]; },
  code: [
    ["với mỗi x: g = gcd(x, k);  đếm[g] += 1", "for each x: g = gcd(x, k);  count[g] += 1"],
    ["với mỗi cặp nhóm (a, b), a trước hoặc bằng b:", "for each pair of groups (a, b), a up to b:"],
    ["    a × b chia hết cho k:", "    a × b divisible by k:"],
    ["        khác nhóm: tổng += đếm[a] × đếm[b]", "        different: total += count[a] × count[b]"],
    ["        cùng nhóm: tổng += c × (c − 1) / 2", "        same: total += c × (c − 1) / 2"],
    ["return tổng", "return total"],
  ],

  record([A, k]) {
    const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }, M = new Map(); A.forEach((x) => { const g = gcd(x, k); M.set(g, (M.get(g) || 0) + 1); }); const K = [...M.keys()].sort((a, b) => a - b), C = K.map((g) => M.get(g)), q = K.length, small = A.length <= 8 && q <= 5; let tot = 0; const ok = K.map(() => []), row = []; for (let a = 0; a < q; a++) { let add = 0; const its = []; for (let b = 0; b < q; b++) { ok[a][b] = (K[a] * K[b]) % k === 0; if (b < a || !ok[a][b]) continue; const v = a === b ? (C[a] * (C[a] - 1)) / 2 : C[a] * C[b]; add += v; its.push({ b, v }); } row.push({ a, its, o: tot, tot: (tot += add) }); }
    if (A.length <= 800) { let z = 0; for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) if ((A[i] * A[j]) % k === 0) z++; if (z !== tot) throw new Error("trying every pair disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), n = A.length;
    push(0, [`Cặp có tích chia hết cho ${f(k)}`, `Pairs whose product is divisible by ${e(k)}`], [`Có ${f(n)} số. Đếm số cặp mà <b>nhân với nhau chia hết cho ${f(k)}</b>.`, `There ${n === 1 ? "is 1 number" : `are ${e(n)} numbers`}. Count the pairs whose <b>product is divisible by ${e(k)}</b>.`]);
    push(1, ["Nhân thử mọi cặp?", "Multiply every pair?"], ["100\u00a0000 số có <b>5 tỉ cặp</b>. Quá chậm.", "100,000 numbers make <b>5 billion pairs</b>. Too slow."]);
    push(2, ["Chỉ phần chung với k là đáng kể", "Only what is shared with k matters"], [`Thừa số nào của x mà ${f(k)} không có thì <b>chẳng giúp gì</b>. Nên thay mỗi x bằng <b>gcd(x, ${f(k)})</b>: chỉ còn vài giá trị khác nhau.`, `Factors of x that ${e(k)} lacks <b>do not help</b>. So replace each x by <b>gcd(x, ${e(k)})</b>: only a few distinct values remain.`], { gs: true, lines: [0] });
    if (small) row.forEach((r) => { const c = C[r.a], g = K[r.a]; push(2, [`Nhóm ${g}`, `Group ${g}`], r.its.length ? [`Cần nhân với bội của ${k / g}. Thêm <b>${r.tot - r.o} cặp</b>.` + (r.its.some((x) => x.b === r.a) ? ` Trong cùng nhóm: ${c} số ghép đôi được ${(c * (c - 1)) / 2} cặp.` : ""), `It needs a multiple of ${k / g}. That adds <b>${r.tot - r.o} ${r.tot - r.o === 1 ? "pair" : "pairs"}</b>.` + (r.its.some((x) => x.b === r.a) ? ` Within the group, ${c} ${c === 1 ? "number makes" : "numbers make"} ${(c * (c - 1)) / 2}.` : "")] : [`Cần nhân với bội của ${k / g}: ${r.a < q - 1 ? "không nhóm nào từ đây trở đi có" : "chính nó cũng không phải"}.`, `It needs a multiple of ${k / g}: ${r.a < q - 1 ? "no group from here on is one" : "it is not one itself"}.`], { gs: true, row: r.a, upto: r.a, tot: r.tot, calc: r.tot > r.o ? [{ t: r.its.map((x) => x.v).join(" + ") + (r.its.length > 1 ? ` = ${r.tot - r.o}` : ""), c: "g2" }, { t: [`tổng: ${r.o} → ${r.tot}`, `total: ${r.o} → ${r.tot}`], c: "g3" }].filter((x) => typeof x.t !== "string" || /\D/.test(x.t)) : undefined, lines: r.its.length ? [1, 2, ...(r.its.some((x) => x.b > r.a) ? [3] : []), ...(r.its.some((x) => x.b === r.a) ? [4] : [])] : [1, 2] }); });
    else push(2, ["Ghép từng cặp nhóm", "Combine the groups"], [`Chỉ còn <b>${q} nhóm</b> để ghép với nhau.`, `Only <b>${q} ${q === 1 ? "group is" : "groups are"}</b> left to combine.`], { lines: [1, 2, 3, 4] });
    const F = { gs: true, upto: 99, tot, end: true }; push(3, [`Kết quả: ${f(tot)}`, `Result: ${e(tot)}`], [tot ? `Có <b>${f(tot)} cặp</b>.` : "<b>Không có cặp nào</b>.", tot ? `<b>${e(tot)} ${tot === 1 ? "pair" : "pairs"}</b> in all.` : "<b>No pair</b> works."], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Số có tới 100\u00a0000 cũng chỉ có <b>nhiều nhất 128 ước</b>, nên ghép nhóm rất ít.", "A number up to 100,000 has <b>at most 128 divisors</b>, so there are few groups to combine."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi chia hết cho k thì <b>gcd với k</b> giữ đủ thông tin. Gộp những thứ <b>cư xử giống nhau</b> rồi đếm.", "For divisibility by k, <b>the gcd with k</b> keeps all you need. Group things that <b>behave alike</b>, then count."], F);
    return { answer: tot, steps, A, k, K, C, ok, gcds: small ? A.map((x) => gcd(x, k)) : [], small, q };
  },

  draw(st, g, { A, k, K, C, ok, gcds, small, q }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${A.length} số, k = ${k}`, `${A.length} ${A.length === 1 ? "number" : "numbers"}, k = ${k}`], { size: 16 }); g.text("floor", 0, 220, ""); return; }
    const n = A.length, u = Math.min(62, (W - 8) / n), pal = ["g0", "g1", "g3", "g4", "g2"]; A.forEach((x, i) => { const X = W / 2 + (i - (n - 1) / 2) * u, j = K.indexOf(gcds[i]); g.box("a" + i, X, 24, u - 9, 36, { t: String(x), size: 17, bold: true, c: st.gs ? pal[j] : "g0", fill: st.gs ? "tint" : "pane", on: st.row === j, r: 6 }); if (st.gs) g.text("g" + i, X, 58, String(gcds[i]), { size: 15, bold: true, c: pal[j] }); }); g.text("c1", W / 2, 82, st.gs ? [`số dưới: gcd với ${k}`, `below: gcd with ${k}`] : "", { size: 14 });
    const w = Math.min(64, (W - 80) / q), h = 33, x0 = W / 2 - (64 + q * w) / 2 + 64, y0 = 124; if (st.gs) { K.forEach((v, a) => { g.text("t" + a, x0 + (a + 0.5) * w, y0 - 16, String(v), { size: 15, bold: true, c: pal[a] }); g.text("r" + a, x0 - 10, y0 + (a + 0.5) * h, `${v} (×${C[a]})`, { size: 15, bold: true, c: pal[a], a: "end" }); for (let b = a; b < q; b++) { const dn = st.upto !== undefined && a <= st.upto, y = ok[a][b], v2 = a === b ? (C[a] * (C[a] - 1)) / 2 : C[a] * C[b]; g.box(`m${a}-${b}`, x0 + (b + 0.5) * w, y0 + (a + 0.5) * h, w - 6, h - 6, { t: dn ? (y ? String(v2) : "×") : "", size: 16, bold: true, c: dn ? (y ? "g2" : "soft") : "line", fill: dn && y ? "tint" : "pane", on: st.row === a, r: 5 }); } }); } const y = y0 + q * h + 20; g.text("cap", W / 2, y, st.tot !== undefined ? [`tổng: ${st.tot}`, `total: ${st.tot}`] : "", { size: 18, bold: true, c: "g2" }); g.text("floor", 0, y + 16, "");
  },
};
