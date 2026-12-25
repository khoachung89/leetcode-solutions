const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 463, Island Perimeter. Every land cell adds four sides, and every border shared by two land cells takes two away. Viewers play, pause, step or scrub, switch language, change speed and try random islands. It reads like a grid counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 0, 0], [1, 1, 1, 0], [0, 1, 0, 0], [1, 1, 0, 0]]] },
    square: { name: ["Hình vuông", "A square"], input: [[[1, 1], [1, 1]]] },
    bend: { name: ["Chữ L", "An L shape"], input: [[[1, 1, 1], [1, 0, 0], [1, 0, 0]]] },
  },
  random() {
    // Grow one connected island without lakes.
    const R = 2 + Math.floor(Math.random() * 3), C = 2 + Math.floor(Math.random() * 3), side = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    const lake = (G) => { const seen = new Set(), stack = []; const go = (r, c) => { if (r < -1 || c < -1 || r > R || c > C || G[r]?.[c] || seen.has(r + "," + c)) return; seen.add(r + "," + c); stack.push([r, c]); }; go(-1, -1); while (stack.length) { const [r, c] = stack.pop(); side.forEach(([a, b]) => go(r + a, c + b)); } return G.some((row, r) => row.some((v, c) => !v && !seen.has(r + "," + c))); };
    const G = Array.from({ length: R }, () => Array(C).fill(0));
    G[Math.floor(Math.random() * R)][Math.floor(Math.random() * C)] = 1;
    for (let t = 0; t < 14; t++) { const r = Math.floor(Math.random() * R), c = Math.floor(Math.random() * C); if (!G[r][c] && side.some(([a, b]) => G[r + a]?.[c + b])) { G[r][c] = 1; if (lake(G)) G[r][c] = 0; } }
    return [G];
  },
  code: [
    "perimeter = 0",
    "for each cell (r, c) that is land:",
    "    perimeter += 4",
    "    if the cell above is land: perimeter -= 2",
    "    if the cell to the left is land: perimeter -= 2",
    "return perimeter",
  ],

  record([grid]) {
    const land = (r, c) => Boolean(grid[r]?.[c]), steps = [], done = [];
    let plain = 0, total = 0;
    grid.forEach((row, r) => row.forEach((v, c) => { if (v) plain += [[0, 1], [1, 0], [0, -1], [-1, 0]].filter(([a, b]) => !land(r + a, c + b)).length; }));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: [...done], ...extra }), sum = () => [{ c: "g2", t: [`chu vi <strong>${total}</strong>`, `perimeter <strong>${total}</strong>`] }], cells = grid.flat().filter(Boolean).length;

    push(0, ["Chu vi hòn đảo là bao nhiêu?", "What is the island's perimeter?"], ["Mỗi ô đất là một hình vuông cạnh 1. Đảo liền một khối, bên trong <b>không có hồ</b>.", "Each land cell is a square of side 1. The island is one piece with <b>no lakes</b> inside."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], ["Đếm các cạnh tiếp giáp với nước hoặc mép lưới.", "Count the sides that touch water or the edge of the grid."], { coast: true });
    push(1, ["Đi men theo bờ?", "Walk along the shore?"], ["Phải nhớ hướng, rẽ ở mỗi góc: dễ sai.", "You would have to track direction and turn at each corner: easy to get wrong."], { coast: true });
    push(1, ["Đếm cạnh rồi trừ chỗ dính nhau", "Count sides, take off the shared ones"], [`${cells} ô có 4 × ${cells} = <b>${cells * 4}</b> cạnh. Mỗi chỗ hai ô dính nhau giấu đi <b>2 cạnh</b>, mỗi ô một cạnh.`, `${cells} cell${cells === 1 ? " has" : "s have"} 4 × ${cells} = <b>${cells * 4}</b> sides. Each place where two cells touch hides <b>2 sides</b>, one from each.`]);

    push(2, ["Bắt đầu với 0", "Start at 0"], ["Đi từng hàng. Chỉ nhìn <b>ô trên</b> và <b>ô trái</b>, để mỗi chỗ dính nhau chỉ bị đếm một lần.", "Go row by row. Look only <b>up</b> and <b>left</b>, so each shared side is seen once."], { calc: sum(), lines: [0] });
    grid.forEach((row, r) => row.forEach((v, c) => {
      if (!v) return;
      const up = land(r - 1, c), left = land(r, c - 1), was = total;
      total += 4 - (up ? 2 : 0) - (left ? 2 : 0);
      done.push(r + "," + c);
      const minus = `${up ? " − 2" : ""}${left ? " − 2" : ""}`;
      push(2, [`Ô hàng ${r}, cột ${c}: +4${minus}`, `Cell row ${r}, column ${c}: +4${minus}`], [up && left ? "Dính cả ô trên lẫn ô trái." : up ? "Dính ô <b>bên trên</b>." : left ? "Dính ô <b>bên trái</b>." : "Trên và trái đều không phải đất.", up && left ? "It touches both the cell above and the one on the left." : up ? "It touches the cell <b>above</b>." : left ? "It touches the cell on the <b>left</b>." : "Neither above nor left is land."].map((t) => `${was} + 4${minus} = <b>${total}</b>. ${t}`), { r, c, up, left, calc: sum(), lines: [1, 2, ...(up ? [3] : []), ...(left ? [4] : [])] });
    }));
    if (total !== plain) throw new Error("recorded run differs from counting the coast");

    push(3, ["Xong", "Done"], [`Trả về <b>${total}</b>.`, `Return <b>${total}</b>.`], { coast: true, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô xem một lần: thời gian <b>O(m·n)</b>. Bộ nhớ <b>O(1)</b>.", "Each cell is seen once: <b>O(m·n)</b> time. <b>O(1)</b> memory."], { coast: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Đếm hết rồi trừ phần trùng</b> thường dễ hơn đếm thẳng phần cần tìm. Chỉ nhìn trên và trái để không trừ hai lần.", "<b>Count everything, then take off the overlap</b> is often easier than counting directly. Look only up and left to avoid subtracting twice."], { coast: true });
    return { grid, answer: total, steps };
  },

  draw(st, g, { grid }) {
    const { W } = g, R = grid.length, C = grid[0].length, s = Math.min(64, (W - 24) / C, 300 / R), x0 = W / 2 - C * s / 2, y0 = 12, X = (c) => x0 + (c + .5) * s, Y = (r) => y0 + (r + .5) * s, land = (r, c) => Boolean(grid[r]?.[c]);
    grid.forEach((row, r) => row.forEach((v, c) => {
      const now = st.r === r && st.c === c, near = st.up && r === st.r - 1 && c === st.c || st.left && r === st.r && c === st.c - 1, seen = st.done.includes(r + "," + c);
      g.box(`c${r}-${c}`, X(c), Y(r), s - 2, s - 2, { t: "", c: v ? now ? "g1" : near || seen ? "g2" : "g4" : "g0", fill: v ? "tint" : "none", r: 3, layer: 0, edge: v ? undefined : "line", dim: !v && .45 });
    }));
    const side = (key, r, c, d, tone, w) => { const x = X(c) - s / 2, y = Y(r) - s / 2, p = d === "u" ? [x, y, x + s, y] : d === "d" ? [x, y + s, x + s, y + s] : d === "l" ? [x, y, x, y + s] : [x + s, y, x + s, y + s]; g.line(key, ...p, { c: tone, w, layer: 2 }); };
    const all = [["u", -1, 0], ["d", 1, 0], ["l", 0, -1], ["r", 0, 1]];
    if (st.coast) grid.forEach((row, r) => row.forEach((v, c) => { if (v) all.forEach(([d, a, b]) => { if (!land(r + a, c + b)) side(`s${r}-${c}${d}`, r, c, d, "g2", 5); }); }));
    // Sides counted so far: the ones hidden by a neighbour already visited are gone.
    if (st.part === 2) grid.forEach((row, r) => row.forEach((v, c) => {
      if (!v || !st.done.includes(r + "," + c)) return;
      const now = st.r === r && st.c === c;
      all.forEach(([d, a, b]) => { if (!st.done.includes(r + a + "," + (c + b))) side(`s${r}-${c}${d}`, r, c, d, now ? "g1" : "g2", now ? 6 : 4); });
    }));
    if (st.up) side("hu", st.r, st.c, "u", "red", 5);
    if (st.left) side("hl", st.r, st.c, "l", "red", 5);
    g.text("cap", W / 2, y0 + R * s + 24, st.up || st.left ? ["đỏ: cạnh dính nhau, trừ 2", "red: a shared side, minus 2"] : "", { size: 15, c: "red" });
    g.text("floor", 0, y0 + R * s + 36, "");
  },
};
