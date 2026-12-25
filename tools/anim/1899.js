const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1899, Merge Triplets to Form Target Triplet. Merging only makes numbers larger, so a triplet that exceeds the target anywhere is useless. Merge all the others and see whether every position reaches its target. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of triplets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 5, 3], [1, 8, 4], [1, 7, 5], [2, 6, 1]], [2, 7, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 5, 3], [2, 3, 4], [1, 2, 5], [5, 2, 3]], [5, 5, 5]] },
    ex1: { name: ["Không ghép được", "Impossible"], input: [[[3, 4, 5], [4, 5, 6]], [3, 2, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => arr(3, () => r(1, 4))), arr(3, () => r(2, 4))];
  },
  code: [
    ["đạt = [sai, sai, sai]", "found = [false, false, false]"],
    ["với mỗi bộ ba t:", "for each triplet t:"],
    ["    có vị trí nào lớn hơn đích:     bỏ qua t", "    any position exceeds the target:     skip t"],
    ["    vị trí nào của t bằng đích:     đạt[vị trí] = đúng", "    each position of t equal to the target:     found[position] = true"],
    ["trả về cả ba vị trí đều đạt", "return whether all three are found"],
  ],

  record([A, D]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, f = [false, false, false], cur = [0, 0, 0], T = []; A.forEach((t, i) => { const bad = t.map((v, k) => v > D[k]), skip = bad.some(Boolean), nw = []; if (!skip) t.forEach((v, k) => { if (v === D[k] && !f[k]) nw.push(k); if (v === D[k]) f[k] = true; cur[k] = Math.max(cur[k], v); }); if (n <= 8) T.push({ i, bad, skip, nw, cur: cur.slice(), f: f.slice() }); }); const answer = f.every(Boolean), sm = n <= 8, all = [0, 1, 2].map((k) => A.reduce((a, t) => Math.max(a, t[k]), 0)), aw = all.some((v, k) => v > D[k]), pn = (a) => a.map((k) => k + 1).join(", ");
    push(0, ["Gộp các bộ ba để ra đúng đích", "Merge triplets to hit the target"], ["Gộp hai bộ thì mỗi vị trí lấy <b>số lớn hơn</b>. Có thể thu được đúng bộ đích không?", "Merging two keeps <b>the larger number</b> at every position. Can we get exactly the target?"], {});
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? ["Chỉ gộp các bộ màu xanh lá.", "Merge only the green ones."] : ["Có vị trí không bao giờ đạt đúng số cần.", "Some position can never reach its number."], { k: n, cur });
    push(1, ["Gộp hết tất cả?", "Merge everything?"], aw ? [`Được (${all.join(", ")}), <b>vượt quá đích</b>. Đã lớn rồi thì không cách nào giảm xuống.`, `That gives (${all.join(", ")}), <b>beyond the target</b>. A number that got too large never comes back down.`] : ["Ở đây không bộ nào vượt đích. Nhưng nếu có thì gộp vào là hỏng, vì số <b>không bao giờ giảm xuống</b>.", "Nothing exceeds the target here. If something did, merging it would ruin the result, as numbers <b>never go down</b>."], { cur: all, ab: true });
    push(2, ["Bỏ các bộ vượt đích", "Drop triplets beyond the target"], ["Các bộ còn lại đều <b>an toàn</b>: gộp thêm chỉ có lợi. Nên cứ gộp hết chúng.", "The rest are all <b>safe</b>: merging more can only help. So merge every one of them."], { k: 0, cur: [0, 0, 0], lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.skip ? [`Bộ ${t.i + 1}: bỏ`, `Triplet ${t.i + 1}: drop`] : [`Bộ ${t.i + 1}: gộp`, `Triplet ${t.i + 1}: merge`], t.skip ? [`Vượt đích ở vị trí ${pn([0, 1, 2].filter((k) => t.bad[k]))}.`, `It exceeds the target at position ${pn([0, 1, 2].filter((k) => t.bad[k]))}.`] : t.nw.length ? [`Vị trí ${pn(t.nw)} <b>đạt đúng đích</b>.`, `Position ${pn(t.nw)} <b>hits the target</b>.`] : ["An toàn, nhưng không thêm vị trí nào đạt đích.", "Safe, but no new position is reached."], { k: t.i + 1, now: t.i, cur: t.cur, lines: t.skip ? [2] : [2, 3] })); else push(2, ["Lọc từng bộ", "Filter one by one"], ["Mỗi bộ xem một lần.", "Each is read once."], { k: n, cur, lines: [2, 3] });
    end(answer ? ["Ghép được đúng đích: <b>đúng</b>.", "The target can be formed: <b>true</b>."] : ["Không ghép được: <b>sai</b>.", "It can’t be formed: <b>false</b>."], ["Một lượt: <b>O(n)</b>, thêm <b>O(1)</b> bộ nhớ.", "One pass: <b>O(n)</b>, with <b>O(1)</b> extra memory."], ["Phép toán chỉ làm tăng? <b>Loại thứ vượt đích</b>, rồi dùng hết phần còn lại.", "An operation that only increases? <b>Discard what overshoots</b> and use all the rest."], { k: n, cur, lines: [4] });
    return { answer, steps, A: sm ? A : [], D, sm, sk: sm ? T.map((t) => t.skip) : [], answer };
  },

  draw(st, g, { A, D, sm, sk, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = 52, X = (j) => W / 2 + (j - 1) * u + 16, rh = 35, lb = (key, yy, t, c) => g.text(key, X(0) - u / 2 - 34, yy, t, { size: 14, bold: true, c }); let yy = y + 20; lb("ld", yy, ["đích", "target"], "g3"); D.forEach((v, j) => g.box("d" + j, X(j), yy, u - 7, 32, { t: String(v), size: 17, bold: true, r: 6, c: "g3", fill: "tint" })); yy += 46; if (!sm) { y = yy - 16; note("b", ["(quá nhiều bộ để vẽ)", "(too many triplets to draw)"]); yy = y + 24; } A.forEach((t, i) => { const seen = st.k > i, bad = sk[i], Yi = yy + i * rh; lb("l" + i, Yi, [`bộ ${i + 1}`, `no. ${i + 1}`], st.now === i ? "g1" : "soft"); t.forEach((v, j) => { const over = v > D[j], eq = v === D[j]; g.box(`t${i}_${j}`, X(j), Yi, u - 7, 28, { t: String(v), size: 16, bold: true, r: 5, c: st.ab ? (over ? "red" : "g0") : !seen ? "g0" : bad ? (over ? "red" : "line") : eq ? "g2" : "g0", fill: st.ab ? (over ? "tint" : "pane") : !seen ? "pane" : bad ? (over ? "tint" : "pane") : "tint", on: st.now === i && (bad ? over : eq) }); }); }); yy += A.length * rh + 14; if (st.cur) { lb("lc", yy, ["gộp", "merged"], "ink"); st.cur.forEach((v, j) => { const c = v > D[j] ? "red" : v === D[j] ? "g2" : "line"; g.box("m" + j, X(j), yy, u - 7, 34, { t: v ? String(v) : "", size: 18, bold: true, r: 6, c, fill: v && c !== "line" ? "solid" : "pane" }); }); } y = yy + 26;
    if (st.done) ans(answer ? ["được", "true"] : ["không được", "false"]);
    g.text("floor", 0, y, "");
  },
};
