const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 118, Pascal's Triangle. Each inner number is the sum of the two numbers right above it, so every row is built from the previous one. Viewers play, pause, step or scrub, switch language, change speed and try other sizes. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    six: { name: ["Sáu hàng", "Six rows"], input: [6] },
    one: { name: ["Một hàng", "One row"], input: [1] },
  },
  random() { return [1 + Math.floor(Math.random() * 7)]; },
  code: [
    "rows = [[1]]",
    "for _ in range(1, numRows):",
    "    prev = rows[-1]",
    "    row = [1] * (len(prev) + 1)",
    "    for j in range(1, len(prev)):",
    "        row[j] = prev[j - 1] + prev[j]",
    "    rows.append(row)",
    "return rows",
  ],

  record([n]) {
    const steps = [], rows = [], goal = [];
    for (let i = 0; i < n; i++) { let v = 1; goal.push(Array.from({ length: i + 1 }, (_, j) => { const now = v; v = v * (i - j) / (j + 1); return now; })); }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rows: rows.map((r) => [...r]), ...extra });

    push(0, [`Dựng ${n} hàng của tam giác Pascal`, `Build ${n} row${n === 1 ? "" : "s"} of Pascal's triangle`], ["Hai mép luôn là số 1. Mỗi số bên trong bằng <b>tổng hai số ngay phía trên</b> nó.", "Both edges are always 1. Each number inside is <b>the sum of the two right above it</b>."], { ghost: true });
    push(0, ["Kết quả mong muốn", "What we want"], [`Danh sách ${n} hàng. Hàng cuối là <b>${goal[n - 1].length > 9 ? goal[n - 1].slice(0, 6).join(", ") + ", …" : goal[n - 1].join(", ")}</b>.`, `A list of ${n} row${n === 1 ? "" : "s"}. The last one is <b>${goal[n - 1].length > 9 ? goal[n - 1].slice(0, 6).join(", ") + ", …" : goal[n - 1].join(", ")}</b>.`], { goal: true });
    push(1, ["Tính riêng từng số bằng giai thừa?", "Work out each number with factorials?"], ["Có công thức n! / (k! (n − k)!), nhưng giai thừa <b>lớn rất nhanh</b>, dễ tràn số và phải tính lại nhiều lần.", "There is a formula, n! / (k! (n − k)!), but factorials <b>explode in size</b>, overflow easily and repeat a lot of work."], { goal: true });
    push(1, ["Hàng trên đã có sẵn mọi thứ", "The row above already has it all"], ["Muốn có hàng mới chỉ cần <b>nhìn hàng ngay trên</b> và làm các phép cộng.", "A new row only needs <b>the row right above</b> and a few additions."], { ghost: true });

    rows.push([1]);
    push(2, ["Hàng đầu tiên là 1", "The first row is 1"], ["Đây là điểm xuất phát.", "This is the starting point."], { fresh: [[0, 0]], lines: [0] });
    for (let i = 1; i < n; i++) {
      const prev = rows[i - 1], row = Array(i + 1).fill(1);
      rows.push(row.map((_, j) => j === 0 || j === i ? 1 : null));
      push(2, [`Hàng ${i + 1}: hai mép là 1`, `Row ${i + 1}: both edges are 1`], i === 1 ? ["Hàng này chỉ có hai mép, <b>không có số bên trong</b>.", "This row is only edges, with <b>nothing inside</b>."] : [`Còn ${i - 1} ô bên trong cần tính.`, `${i - 1} cell${i === 2 ? "" : "s"} inside still need${i === 2 ? "s" : ""} a value.`], { fresh: [[i, 0], [i, i]], lines: i === 1 ? [1, 2, 3, 6] : [1, 2, 3] });
      const each = i <= 4;
      for (let j = 1; j < i; j++) {
        row[j] = prev[j - 1] + prev[j];
        rows[i][j] = row[j];
        if (each) push(2, [`${prev[j - 1]} + ${prev[j]} = ${row[j]}`, `${prev[j - 1]} + ${prev[j]} = ${row[j]}`], ["Cộng hai số ngay phía trên.", "Add the two numbers right above."], { fresh: [[i, j]], from: [[i - 1, j - 1], [i - 1, j]], lines: j === i - 1 ? [4, 5, 6] : [4, 5] });
      }
      if (!each && i < 9) push(2, [`Hàng ${i + 1}: cộng từng cặp`, `Row ${i + 1}: add each pair`], [`Làm y như trước: <b>${rows[i].join(", ")}</b>.`, `Same as before: <b>${rows[i].join(", ")}</b>.`], { fresh: rows[i].map((_, j) => [i, j]).slice(1, -1), lines: [4, 5, 6] });
    }
    const answer = rows.map((r) => [...r]);
    if (JSON.stringify(answer) !== JSON.stringify(goal)) throw new Error("recorded run differs from the formula");

    const cells = n * (n + 1) / 2, end = { end: true };
    push(3, ["Xong", "Done"], [`Đủ ${n} hàng, tất cả ${cells} số.`, `All ${n} row${n === 1 ? "" : "s"}, ${cells} number${cells === 1 ? "" : "s"} in total.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số tốn một phép cộng: thời gian <b>O(n²)</b>. Kết quả cũng chứa chừng ấy số: bộ nhớ <b>O(n²)</b>.", "One addition per number: <b>O(n²)</b> time. The result holds that many numbers too: <b>O(n²)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi kết quả mới dựng được từ kết quả vừa có, hãy <b>đi từ nhỏ tới lớn</b>. Đó là quy hoạch động.", "When a new result can be built from the last one, <b>go from small to large</b>. That is dynamic programming."], end);
    return { n, goal, answer, steps };
  },

  draw(st, g, { n, goal }) {
    const { W } = g, pitch = Math.min(70, (W - 4) / Math.max(4, n)), c = Math.min(50, pitch - 5), lh = c + 12, top = c / 2 + 12, X = (i, j) => W / 2 + (j - i / 2) * pitch, Y = (i) => top + i * lh, has = (list, i, j) => list?.some(([a, b]) => a === i && b === j);
    goal.forEach((r, i) => r.forEach((want, j) => {
      const v = st.goal ? want : st.rows[i]?.[j], edge = j === 0 || j === i;
      if (v === undefined && !st.ghost) return;
      const fresh = has(st.fresh, i, j), src = has(st.from, i, j), t = v == null ? st.ghost && edge ? "1" : "" : String(v), empty = v == null;
      g.box(`c${i}-${j}`, X(i, j), Y(i), c, c, { t, size: Math.min(c * .44, (c - 5) / Math.max(1, t.length) * 1.7), c: fresh ? "red" : src ? "g0" : empty ? "line" : st.end ? "g2" : edge ? "line" : "g2", fill: empty ? "none" : fresh || src || st.end || !edge ? "tint" : "pane", dash: empty, on: fresh || src, pop: fresh, ink: empty ? "soft" : undefined });
    }));
    if (st.from) { const [[i, j]] = st.fresh; st.from.forEach(([a, b], k) => g.line("s" + k, X(a, b), Y(a) + c / 2, X(i, j) + (k ? 6 : -6), Y(i) - c / 2, { c: "g0", w: 3 })); }
    g.text("floor", 0, Y(n - 1) + c / 2 + 10, "");
  },
};
