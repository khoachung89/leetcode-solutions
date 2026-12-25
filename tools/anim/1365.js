const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1365, How Many Numbers Are Smaller Than the Current Number. Count each value, then running totals answer every number at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a counting sort prefix sum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 1, 2, 2, 3]] },
    same: { name: ["Bằng nhau hết", "All equal"], input: [[7, 7, 7, 7]] },
    twice: { name: ["Có số lặp", "With repeats"], input: [[100, 0, 100, 50]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(4) }, () => f(10))]; },
  code: [
    "count = [0] * 101",
    "for x in nums: count[x] += 1",
    "smaller, total = {}, 0",
    "for v in range(101):",
    "    smaller[v] = total",
    "    total += count[v]",
    "return [smaller[x] for x in nums]",
  ],

  record([A]) {
    const n = A.length, steps = [], U = [...new Set(A)].sort((a, b) => a - b), cnt = U.map((v) => A.filter((x) => x === v).length), sm = [];
    // Reference answer: compare every pair.
    const plain = A.map((v) => A.filter((x) => x < v).length);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, table: false, sm: [...sm], out: false, ...extra }), full = plain.length > 14 ? plain.slice(0, 12).join(", ") + ", …" : plain.join(", ");

    push(0, ["Có bao nhiêu số nhỏ hơn mỗi số?", "How many numbers are smaller than each?"], ["Với từng số, đếm các số <b>nhỏ hơn hẳn</b> nó trong mảng.", "For every number, count those <b>strictly smaller</b> in the array."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${full}]</b>`, `<b>[${full}]</b>`], { out: true });
    push(1, ["Mỗi số lại quét cả mảng?", "Scan the array for every number?"], [`${n} × ${n} = <b>${n * n} phép so</b>: O(n²).`, `${n} × ${n} = <b>${n * n} comparison${n === 1 ? "" : "s"}</b>: O(n²).`]);
    push(1, ["Giá trị chỉ từ 0 đến 100", "Values only run from 0 to 100"], ["Đếm mỗi giá trị có mấy số, rồi <b>cộng dồn từ nhỏ lên</b>. Tổng ngay trước v chính là số lượng nhỏ hơn v.", "Count each value, then <b>add up from the smallest</b>. The total just before v is how many are smaller than v."]);

    push(2, ["Đếm từng giá trị", "Count each value"], ["Hình chỉ vẽ các giá trị có mặt, số ô nhỏ là số lần.", "Only the values present are drawn, with how often each occurs."], { table: true, lines: [0, 1, 2] });
    let total = 0;
    U.forEach((v, k) => { sm.push(total); const old = total; total += cnt[k]; push(2, [`Nhỏ hơn ${v}: ${old} số`, `Smaller than ${v}: ${old}`], [`Rồi cộng ${cnt[k]} số ${v} vào tổng: ${old} + ${cnt[k]} = <b>${total}</b>.`, `Then add the ${cnt[k]} × ${v} to the total: ${old} + ${cnt[k]} = <b>${total}</b>.`], { table: true, k, lines: [3, 4, 5] }); });
    const answer = A.map((v) => sm[U.indexOf(v)]);
    push(2, ["Tra kết quả cho từng số", "Look up each number"], ["Số bằng nhau cho kết quả bằng nhau.", "Equal numbers get equal answers."], { table: true, out: true, lines: [6] });
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from every pair");

    const end = { table: true, out: true };
    push(3, ["Xong", "Done"], [`Trả về <b>[${full}]</b>.`, `Return <b>[${full}]</b>.`], { ...end, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Thời gian <b>O(n + 101)</b>, bộ nhớ là 101 ô đếm.", "Time <b>O(n + 101)</b>; memory is 101 counters."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Đếm + tổng dồn</b> trả lời câu “có bao nhiêu số nhỏ hơn”. Đây cũng là lõi của counting sort.", "<b>Counting + running totals</b> answers “how many are smaller”. It is also the heart of counting sort."], end);
    return { A, U, cnt, plain, answer, steps };
  },

  draw(st, g, { A, U, cnt, plain }) {
    const { W } = g, n = A.length, m = U.length, p = Math.min(60, (W - 12) / Math.max(n, 5)), s = p - Math.min(8, p * .16), y1 = 14 + s / 2, y2 = y1 + s + 34, y3 = y2 + s + 56, X = (i, k) => W / 2 + (i - (k - 1) / 2) * p, C = ["g0", "g1", "g3", "g4"], tone = (v) => C[U.indexOf(v) % 4], fit = (t) => Math.min(23, s * .48, (s - 4) / t.length * 1.7);
    A.forEach((v, i) => { const now = st.k !== undefined && U[st.k] === v, low = st.k !== undefined && v < U[st.k]; g.box("a" + i, X(i, n), y1, s, s, { t: String(v), size: fit(String(v)), c: tone(v), fill: now || low ? "tint" : "pane", on: now, dim: st.k !== undefined && v > U[st.k] && .4 }); if (st.out) g.box("o" + i, X(i, n), y2, s, s, { t: String(plain[i]), size: s * .5, bold: true, c: "g2", fill: "tint" }); });
    if (st.table) {
      U.forEach((v, k) => { const now = st.k === k; g.box("u" + k, X(k, m), y3, s, s, { t: String(v), size: fit(String(v)), c: tone(v), fill: "tint", on: now, from: [X(A.indexOf(v), n), y1] }); g.text("n" + k, X(k, m), y3 - s / 2 - 13, "×" + cnt[k], { size: 15, c: "soft" }); if (k < st.sm.length) g.text("s" + k, X(k, m), y3 + s / 2 + 18, String(st.sm[k]), { size: 21, bold: true, c: now ? "g2" : "ink" }); });
      if (st.sm.length) g.text("sl", W / 2, y3 + s / 2 + 42, ["số lượng nhỏ hơn", "how many are smaller"], { size: 14, c: "soft" });
    }
    g.text("floor", 0, y3 + s / 2 + 58, "");
  },
};
