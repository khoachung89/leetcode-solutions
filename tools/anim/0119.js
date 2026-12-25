const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 119, Pascal's Triangle II. One single row is updated in place from right to left, so every addition still sees the old value. Viewers play, pause, step or scrub, switch language, change speed and try other rows. It reads like an in place dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4] },
    five: { name: ["Hàng 5", "Row 5"], input: [5] },
    one: { name: ["Hàng 1", "Row 1"], input: [1] },
  },
  random() { return [Math.floor(Math.random() * 7)]; },
  code: [
    "row = [1] * (rowIndex + 1)",
    "for i in range(2, rowIndex + 1):",
    "    for j in range(i - 1, 0, -1):",
    "        row[j] += row[j - 1]",
    "return row",
  ],

  record([n]) {
    const steps = [], goal = [], few = (a) => a.length > 9 ? a.slice(0, 6).join(", ") + ", …" : a.join(", ");
    for (let j = 0, v = 1; j <= n; j++) { goal.push(v); v = v * (n - j) / (j + 1); }
    let row = Array(n + 1).fill(1);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, row: [...row], ...extra });

    push(0, [`Hàng số ${n} của tam giác Pascal`, `Row ${n} of Pascal's triangle`], ["Hàng được đếm <b>từ 0</b>. Mỗi số bằng tổng hai số ngay phía trên, hai mép luôn là 1.", "Rows are counted <b>from 0</b>. Each number is the sum of the two right above it, and the edges are 1."], { blank: true });
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${few(goal)}</b>. Đề thách thức chỉ dùng bộ nhớ cho <b>một hàng</b>.`, `<b>${few(goal)}</b>. The challenge: use memory for just <b>one row</b>.`], { row: goal, end: true });
    push(1, ["Dựng cả tam giác?", "Build the whole triangle?"], ["Được, nhưng giữ lại <b>O(n²)</b> số trong khi chỉ cần một hàng. Hãy sửa hàng đó <b>ngay tại chỗ</b>.", "It works but keeps <b>O(n²)</b> numbers when one row is enough. Let us update that row <b>in place</b>."], { blank: true });
    push(1, ["Từ trái sang thì hỏng", "Left to right breaks it"], ["Từ hàng 1, 2, 1 mà cộng từ trái: 1 + 2 = 3, rồi 3 + 1 = <b>4</b>, trong khi phải là 3. Ô bên trái <b>đã bị sửa mất rồi</b>.", "From row 1, 2, 1 going left to right: 1 + 2 = 3, then 3 + 1 = <b>4</b>, but it should be 3. The cell on the left <b>had already changed</b>."], { demo: true });
    push(1, ["Hãy đi từ phải sang trái", "So go right to left"], ["Mỗi ô cần giá trị <b>cũ</b> của ô bên trái. Đi từ phải sang thì ô bên trái luôn <b>chưa bị sửa</b>.", "Each cell needs the <b>old</b> value on its left. Going right to left, that cell is always <b>still untouched</b>."], { blank: true, way: true });

    push(2, ["Điền toàn số 1", "Fill everything with 1"], n < 2 ? [`Hàng ${n} chỉ có số 1, nên <b>xong luôn</b>.`, `Row ${n} is nothing but ones, so <b>that is it</b>.`] : ["Hai ô đầu <b>1, 1</b> chính là hàng 1. Phần còn lại để dành cho các hàng sau.", "The first two cells, <b>1, 1</b>, are row 1. The rest waits for later rows."], { size: Math.min(2, n + 1), lines: [0] });
    for (let i = 2; i <= n; i++) {
      const was = [...row], calc = [{ c: "g2", t: [`đang làm hàng <strong>${i}</strong>`, `building row <strong>${i}</strong>`] }], each = i <= 5;
      if (each) push(2, [`Làm hàng ${i}`, `Build row ${i}`], [`Dùng ${i + 1} ô đầu. Số 1 ở ô ${i} là mép phải. Bắt đầu cộng từ ô <b>${i - 1}</b>.`, `Use the first ${i + 1} cells. The 1 in cell ${i} is the right edge. Start adding at cell <b>${i - 1}</b>.`], { size: i + 1, calc, lines: [1] });
      for (let j = i - 1; j > 0; j--) {
        const old = row[j];
        row[j] += row[j - 1];
        if (each) push(2, [`Ô ${j}: ${old} + ${row[j - 1]} = ${row[j]}`, `Cell ${j}: ${old} + ${row[j - 1]} = ${row[j]}`], [`Giá trị cũ cộng với ô bên trái, <b>chưa bị sửa</b>.`, "The old value plus the cell on its left, <b>still untouched</b>."], { size: i + 1, j, calc, lines: [2, 3] });
      }
      if (!each && i < 9) push(2, [`Làm hàng ${i}`, `Build row ${i}`], [`Làm y như trước, từ phải sang trái: <b>${few(row.slice(0, i + 1))}</b>.`, `Same as before, right to left: <b>${few(row.slice(0, i + 1))}</b>.`], { size: i + 1, calc, lines: [1, 2, 3] });
    }
    if (row.join() !== goal.join()) throw new Error("recorded run differs from the formula");
    const answer = [...row], end = { end: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${few(answer)}</b>.`, `Return <b>${few(answer)}</b>.`], { ...end, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Vẫn làm mọi phép cộng: thời gian <b>O(n²)</b>. Nhưng chỉ giữ một hàng: bộ nhớ <b>O(n)</b>.", "All the additions still happen: <b>O(n²)</b> time. But only one row is kept: <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Sửa tại chỗ? Hãy chọn <b>chiều đi</b> sao cho giá trị cũ được <b>đọc trước khi bị ghi đè</b>. Bài ba lô 0/1 dùng đúng mẹo này.", "Updating in place? Pick the <b>direction</b> that <b>reads old values before they are overwritten</b>. The 0/1 knapsack uses the same trick."], end);
    return { n, answer, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, y = 92, demo = st.demo, cells = demo ? [1, 3, 4, 1] : st.row, N = cells.length, pitch = Math.min(82, (W - 4) / Math.max(4, N)), c = Math.min(60, pitch - 5), X = (k) => W / 2 + (k - (N - 1) / 2) * pitch;
    cells.forEach((v, k) => {
      const t = st.blank ? "" : String(v), used = st.size === undefined || k < st.size, now = st.j === k, src = st.j !== undefined && k === st.j - 1, bad = demo && k === 2, done = st.end || demo && k === 1 || st.j !== undefined && k > st.j && k < st.size - 1;
      g.box("c" + k, X(k), y, c, c, { t, size: Math.min(c * .44, (c - 6) / Math.max(1, t.length) * 1.7), c: bad || now ? "red" : src ? "g0" : done ? "g2" : "line", fill: bad || now || src || done ? "tint" : st.blank ? "none" : "pane", dash: st.blank || !used, on: now || src || bad, pop: now, dim: !used && .35 });
      g.text("i" + k, X(k), y + c / 2 + 18, String(k), { size: 14 });
    });
    if (st.j !== undefined) g.line("add", X(st.j - 1), y - c / 2 - 6, X(st.j) - 4, y - c / 2 - 8, { bend: 18, arrow: true, c: "g0", w: 3 });
    if (demo) g.line("add", X(1), y - c / 2 - 6, X(2) - 4, y - c / 2 - 8, { bend: 18, arrow: true, c: "red", w: 3 });
    if (st.way && N > 1) g.line("way", X(N - 1), y - c / 2 - 22, X(0), y - c / 2 - 22, { arrow: true, c: "g2", w: 3 });
    g.text("floor", 0, y + c / 2 + 32, "");
  },
};
