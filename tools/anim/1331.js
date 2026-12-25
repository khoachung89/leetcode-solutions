const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1331, Rank Transform of an Array. Sort the distinct values once, then look every rank up. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a sorting and hash map visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[40, 10, 20, 30, 20]] },
    same: { name: ["Bằng nhau hết", "All equal"], input: [[100, 100, 100]] },
    long: { name: ["Dài hơn", "Longer"], input: [[37, 12, 28, 9, 100, 56, 80, 5, 12]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(4) }, () => f(12) * 5 - 10)]; },
  code: [
    "rank = {}",
    "for i, v in enumerate(sorted(set(arr))):",
    "    rank[v] = i + 1",
    "return [rank[v] for v in arr]",
  ],

  record([A]) {
    const n = A.length, steps = [], show = (v) => String(v).replace("-", "−"), U = [...new Set(A)].sort((a, b) => a - b);
    // Reference answer: count the distinct smaller values of each number.
    const plain = A.map((v) => new Set(A.filter((x) => x < v)).size + 1);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ranked: 0, out: 0, ...extra });

    push(0, ["Thay mỗi số bằng thứ hạng", "Replace each number by its rank"], ["Số nhỏ nhất hạng <b>1</b>. Số bằng nhau thì <b>cùng hạng</b>, và hạng <b>không nhảy cóc</b>.", "The smallest has rank <b>1</b>. Equal numbers <b>share a rank</b>, and ranks <b>never skip</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${plain.join(", ")}]</b>`, `<b>[${plain.join(", ")}]</b>`], { ranked: U.length, out: n });
    push(1, ["Với mỗi số, đếm các số nhỏ hơn?", "For each number, count the smaller ones?"], ["Tốn <b>O(n²)</b>, và phải coi chừng <b>đếm trùng</b> các số bằng nhau.", "That costs <b>O(n²)</b>, and <b>repeats</b> must not be counted twice."]);
    push(1, ["Bỏ trùng, sắp xếp, đánh số", "Drop repeats, sort, number them"], ["Sau khi <b>bỏ trùng và sắp tăng dần</b>, thứ tự chính là hạng. Lưu vào bảng tra để dùng lại.", "Once <b>distinct and sorted</b>, the position is the rank. Keep it in a table to look up."]);

    push(2, [`${U.length} giá trị khác nhau`, `${U.length} distinct value${U.length === 1 ? "" : "s"}`], ["Xếp từ nhỏ tới lớn.", "From small to large."], { sorted: true, lines: [0, 1] });
    U.forEach((v, i) => push(2, [`${show(v)} hạng ${i + 1}`, `${show(v)} has rank ${i + 1}`], ["Ghi vào bảng tra.", "Write it in the table."], { sorted: true, ranked: i + 1, now: i, lines: [1, 2] }));
    const answer = A.map((v) => U.indexOf(v) + 1);
    if (n) push(2, ["Tra hạng cho cả mảng", "Look up the whole array"], ["Mỗi số một lần tra, <b>O(1)</b>.", "One lookup per number, <b>O(1)</b>."], { sorted: true, ranked: U.length, out: n, lines: [3] });
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from counting smaller values");

    const end = { ranked: U.length, out: n };
    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { ...end, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>. Bảng tra tốn <b>O(n)</b>.", "Sorting dominates: <b>O(n log n)</b>. The table takes <b>O(n)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đây là <b>nén tọa độ</b>: giữ thứ tự, bỏ khoảng cách. Rất hay dùng trước cây Fenwick, như bài 315.", "This is <b>coordinate compression</b>: keep the order, drop the gaps. It often precedes a Fenwick tree, as in 315."], end);
    return { A, U, show, answer, steps };
  },

  draw(st, g, { A, U, show }) {
    const { W } = g, n = A.length, m = U.length, p = Math.min(64, (W - 12) / Math.max(n, 5)), s = p - Math.min(8, p * .16), y1 = 14 + s / 2, y2 = y1 + s + 36, y3 = y2 + s + 48, X = (i, k) => W / 2 + (i - (k - 1) / 2) * p, C = ["g0", "g1", "g3", "g4"], tone = (v) => C[U.indexOf(v) % 4], fit = (t) => Math.min(23, s * .48, (s - 4) / t.length * 1.7);
    A.forEach((v, i) => { const now = st.now !== undefined && U[st.now] === v; g.box("a" + i, X(i, n), y1, s, s, { t: show(v), size: fit(show(v)), c: tone(v), fill: now ? "tint" : "pane", on: now }); if (i < st.out) g.box("o" + i, X(i, n), y2, s, s, { t: String(U.indexOf(v) + 1), size: s * .5, bold: true, c: "g2", fill: "tint" }); });
    if (st.sorted) U.forEach((v, k) => { const i = A.indexOf(v); g.box("u" + k, X(k, m), y3, s, s, { t: show(v), size: fit(show(v)), c: tone(v), fill: "tint", on: st.now === k, from: [X(i, n), y1] }); if (k < st.ranked) g.text("r" + k, X(k, m), y3 + s / 2 + 18, [`hạng ${k + 1}`, `rank ${k + 1}`], { size: Math.min(17, (p - 2) / 6 * 1.7), bold: true, c: "g2" }); });
    g.text("floor", 0, y3 + s / 2 + 34, "");
  },
};
