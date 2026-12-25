const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 944, Delete Columns to Make Sorted. Read each column from top to bottom and count those where a letter goes back. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a grid column visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cbad", "dafe", "ghif"]] },
    all: { name: ["Xóa hết", "All go"], input: [["zyx", "wvu", "tsr"]] },
    none: { name: ["Không cần xóa", "None to delete"], input: [["ace", "bdf", "bdz"]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 3 + f(2), n = 3 + f(3), cols = Array.from({ length: n }, () => { const c = Array.from({ length: m }, () => "abcdefghkm"[f(10)]); return f(5) < 3 ? c.sort() : c; }); return [Array.from({ length: m }, (_, r) => cols.map((c) => c[r]).join(""))]; },
  code: [
    "deleted = 0",
    "for c in range(len(strs[0])):",
    "    for r in range(1, len(strs)):",
    "        if strs[r][c] < strs[r - 1][c]:",
    "            deleted += 1",
    "            break",
    "return deleted",
  ],

  record([strs]) {
    const m = strs.length, n = strs[0].length, steps = [], state = {};
    // Reference answer: compare each column with its sorted copy.
    const bad = [...Array(n).keys()].filter((c) => { const col = strs.map((s) => s[c]); return col.join("") !== [...col].sort().join(""); }), plain = bad.length;
    let deleted = 0;
    const calc = () => [{ c: "red", t: [`cột bị xóa <strong>${deleted}</strong>`, `deleted <strong>${deleted}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, state: { ...state }, ...extra });

    push(0, ["Xóa cột nào chưa theo thứ tự", "Delete the unsorted columns"], ["Các từ xếp chồng lên nhau thành bảng. Cột nào đọc từ trên xuống <b>không theo thứ tự chữ cái</b> thì phải xóa. Bao nhiêu cột?", "The words are stacked into a table. A column that is <b>not in alphabetical order</b> from top to bottom must go. How many?"]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], plain ? ["Các cột màu đỏ.", "The red columns."] : ["Mọi cột đều theo thứ tự.", "Every column is in order."], { state: Object.fromEntries([...Array(n).keys()].map((c) => [c, bad.includes(c) ? "bad" : "ok"])) });
    push(1, ["Sắp xếp từng cột rồi so?", "Sort each column and compare?"], ["Đúng, nhưng sắp xếp tốn <b>thêm thời gian và bộ nhớ</b>.", "Right, but sorting costs <b>extra time and memory</b>."]);
    push(1, ["Chỉ cần tìm một chỗ đi lùi", "Look for one step back"], ["So mỗi chữ với <b>chữ ngay trên nó</b>. Có một chữ nhỏ hơn là hỏng cả cột. Bằng nhau thì không sao.", "Compare each letter with <b>the one just above</b>. A single smaller letter spoils the column. Equal is fine."]);

    push(2, ["Bắt đầu đếm từ 0", "Start counting from 0"], [`Có ${n} cột, mỗi cột xét riêng.`, `${n} column${n === 1 ? "" : "s"}, each on its own.`], { calc: calc(), lines: [0] });
    for (let c = 0; c < n; c++) {
      let r = 1;
      while (r < m && strs[r][c] >= strs[r - 1][c]) r++;
      const hit = r < m;
      if (hit) deleted++;
      state[c] = hit ? "bad" : "ok";
      push(2, hit ? [`Cột ${c}: ${strs[r - 1][c]} rồi ${strs[r][c]}`, `Column ${c}: ${strs[r - 1][c]}, then ${strs[r][c]}`] : [`Cột ${c}: đúng thứ tự`, `Column ${c}: in order`], hit ? [`${strs[r][c]} đứng trước ${strs[r - 1][c]} trong bảng chữ cái. <b>Xóa cột này</b>, khỏi xem tiếp.`, `${strs[r][c]} comes before ${strs[r - 1][c]} in the alphabet. <b>Delete it</b> and look no further.`] : [`${strs.map((s) => s[c]).join(" ≤ ")}. Giữ lại.`, `${strs.map((s) => s[c]).join(" ≤ ")}. Keep it.`], { now: c, row: hit ? r : m, hit, calc: calc(), lines: hit ? [1, 2, 3, 4, 5] : [1, 2, 3] });
    }
    if (deleted !== plain) throw new Error("recorded run differs from sorting the columns");

    push(3, ["Xong", "Done"], [`Trả về <b>${deleted}</b>.`, `Return <b>${deleted}</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Xấu nhất đọc mọi ô: thời gian <b>O(m · n)</b>, bộ nhớ <b>O(1)</b>.", "At worst every cell is read: <b>O(m · n)</b> time, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Kiểm tra “đã sắp xếp chưa” chỉ cần so <b>các cặp kề nhau</b>. Bài 955 khó hơn vì các cột ảnh hưởng lẫn nhau.", "To test “is it sorted”, comparing <b>neighbours</b> is enough. 955 is harder, since its columns affect each other."]);
    return { strs, answer: deleted, steps };
  },

  draw(st, g, { strs }) {
    const { W } = g, m = strs.length, n = strs[0].length, p = Math.min(62, (W - 14) / Math.max(n, 3), 280 / m), s = p - Math.min(9, p * .16), X = (c) => W / 2 + (c - (n - 1) / 2) * p, Y = (r) => 12 + s / 2 + r * p;
    strs.forEach((w, r) => [...w].forEach((ch, c) => { const q = st.state[c], now = st.now === c, pair = now && st.hit && (r === st.row || r === st.row - 1), read = now && r <= st.row; g.box(`c${r}_${c}`, X(c), Y(r), s, s, { t: ch, size: s * .5, c: q === "bad" ? "red" : q === "ok" ? "g2" : "g0", fill: q ? "tint" : "pane", on: pair || read && !st.hit, dim: st.now !== undefined && !now && .45 }); }));
    Object.entries(st.state).forEach(([c, q]) => g.text("m" + c, X(+c), Y(m - 1) + s / 2 + 18, q === "bad" ? "✕" : "✓", { size: 18, bold: true, c: q === "bad" ? "red" : "g2" }));
    g.text("floor", 0, Y(m - 1) + s / 2 + 34, "");
  },
};
