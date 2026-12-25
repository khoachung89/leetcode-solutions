const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 59, Spiral Matrix II. Four walls named top, bottom, left and right frame the empty part of the matrix; each lap writes one ring side by side, then the walls move in. Viewers play, pause, step or scrub, switch language, change speed and try other sizes. It reads like a matrix traversal visualizer.",
  samples: {
    main: { name: ["n = 4", "n = 4"], input: [4] },
    three: { name: ["n = 3, có tâm", "n = 3, has a centre"], input: [3] },
    six: { name: ["n = 6, ba lớp", "n = 6, three rings"], input: [6] },
  },
  random() { return [2 + Math.floor(Math.random() * 6)]; },
  code: [
    "top = left = 0; bottom = right = n - 1; value = 1",
    "while top <= bottom:",
    ["    # hàng trên, sang phải", "    # top row, to the right"],
    "    for c in range(left, right + 1): put(top, c)",
    ["    # cột phải, đi xuống", "    # right column, down"],
    "    for r in range(top + 1, bottom + 1): put(r, right)",
    "    if top < bottom:",
    ["        # hàng dưới, sang trái", "        # bottom row, to the left"],
    "        for c in range(right - 1, left - 1, -1): put(bottom, c)",
    ["        # cột trái, đi lên", "        # left column, up"],
    "        for r in range(bottom - 1, top, -1): put(r, left)",
    "    top += 1; bottom -= 1; left += 1; right -= 1",
    "return matrix",
  ],

  record([n]) {
    const N = n * n, steps = [], m = Array.from({ length: n }, () => Array(n).fill(0)), copy = () => m.map((r) => [...r]);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, m: copy(), ...extra });

    // Independent answer: walk cell by cell and turn when the way is blocked.
    const want = m.map((r) => [...r]);
    for (let v = 1, r = 0, c = 0, dr = 0, dc = 1; v <= N; v++) {
      want[r][c] = v;
      if (want[r + dr]?.[c + dc] !== 0) [dr, dc] = [dc, -dr];
      r += dr; c += dc;
    }

    push(0, ["Một bảng trống", "An empty board"], [`Bảng có ${n} × ${n} = <b>${N}</b> ô. Hãy điền các số từ 1 đến ${N}, mỗi ô một số.`, `The board has ${n} × ${n} = <b>${N}</b> cell${N === 1 ? "" : "s"}. Fill in the numbers from 1 to ${N}, one per cell.`]);
    push(0, ["Điền theo hình xoắn ốc", "Fill it as a spiral"], [`Bắt đầu ở góc trên bên trái, đi theo <b>chiều kim đồng hồ</b> và cuộn dần vào giữa. Số ${N} nằm ở cuối đường.`, `Start in the top left corner, go <b>clockwise</b> and wind inwards. The number ${N} sits at the end of the path.`], { m: want, path: true });

    const bad = m.map((r) => [...r]);
    for (let c = 0; c < n; c++) bad[0][c] = c + 1;
    bad[0][n - 1] = n + 1;
    push(1, ["Điền trọn cả bốn cạnh?", "Write all four full sides?"], [`Hàng trên đã ghi ${n} vào ô góc. Nếu cột phải cũng bắt đầu từ ô góc, nó <b>ghi đè ${n} thành ${n + 1}</b>. Bốn cạnh dùng chung ô góc, nên phải chia cho khéo.`, `The top row has put ${n} in the corner. If the right column also starts at the corner, it <b>overwrites ${n} with ${n + 1}</b>. Sides share corners, so they must be split with care.`], { m: bad, hot: [[0, n - 1]] });
    push(1, ["Hay đi từng ô, gặp vật cản thì rẽ?", "Or walk and turn when blocked?"], [`Cách này đúng, nhưng ở <b>mỗi ô trong ${N} ô</b> đều phải nhìn trước: ô kế có ra ngoài bảng không, đã có số chưa? Dễ viết sai.`, `That works, but in <b>each of the ${N} cells</b> we must look ahead: is the next one off the board, is it already filled? Easy to get wrong.`], { m: bad.map((r, i) => r.map((v, j) => i ? 0 : j + 1)), ahead: true });

    const rings = Math.ceil(n / 2);
    push(2, ["Bảng là các lớp vỏ hành", "The board is an onion"], [`Đường xoắn ốc đi hết <b>lớp ngoài</b> rồi mới vào lớp trong. Bảng này có ${rings} lớp, và lớp nào cũng được điền <b>theo cùng một cách</b>.`, `The spiral finishes the <b>outer ring</b> before going in. This board has ${rings} ring${rings === 1 ? "" : "s"}, and every ring is filled <b>in the same way</b>.`], { rings: true });
    let top = 0, bottom = n - 1, left = 0, right = n - 1, value = 1;
    const box = () => ({ frame: [top, bottom, left, right], calc: [{ c: "g1", t: [`số kế tiếp <strong>${value}</strong>`, `next value <strong>${value}</strong>`] }] });
    push(2, ["Bốn bức tường quanh phần trống", "Four walls around the empty part"], [`<b>top, bottom, left, right</b> cho biết hàng và cột ngoài cùng còn trống. Mỗi vòng điền xong lớp vỏ thì cả bốn cùng <b>lùi vào một ô</b>.`, `<b>top, bottom, left, right</b> name the outermost rows and columns still empty. After each lap fills its ring, all four <b>move in by one</b>.`], { ...box(), lines: [0] });
    const pass = (cells, title, why, side, lines) => {
      const first = value;
      cells.forEach(([r, c]) => { m[r][c] = value++; });
      const last = value - 1, nums = first === last ? [`Ghi <b>${first}</b>.`, `Write <b>${first}</b>.`] : [`Ghi <b>${first} đến ${last}</b>.`, `Write <b>${first} to ${last}</b>.`];
      push(2, title, [`${nums[0]} ${why[0]}`, `${nums[1]} ${why[1]}`], { ...box(), fresh: cells, side, lines });
    };
    let lap = 0;
    while (top <= bottom) {
      lap++;
      const row = [], down = [], back = [], up = [];
      for (let c = left; c <= right; c++) row.push([top, c]);
      for (let r = top + 1; r <= bottom; r++) down.push([r, right]);
      for (let c = right - 1; c >= left; c--) back.push([bottom, c]);
      for (let r = bottom - 1; r > top; r--) up.push([r, left]);
      if (top === bottom) pass(row, ["Ô ở chính giữa", "The cell in the centre"], ["Lớp trong cùng chỉ có một ô. Hàng trên điền nó là xong, ba cạnh kia không còn gì.", "The innermost ring is a single cell. The top row fills it, and the other three sides have nothing left."], "top", [1, 2, 3]);
      else {
        pass(row, [`Vòng ${lap}: hàng trên, sang phải`, `Lap ${lap}: top row, to the right`], ["Cạnh này lấy trọn hàng, gồm cả hai góc.", "This side takes the whole row, both corners included."], "top", [1, 2, 3]);
        pass(down, [`Vòng ${lap}: cột phải, đi xuống`, `Lap ${lap}: right column, down`], ["Bắt đầu từ top + 1, vì góc trên đã có số.", "Start at top + 1, because the upper corner is taken."], "right", [4, 5]);
        pass(back, [`Vòng ${lap}: hàng dưới, sang trái`, `Lap ${lap}: bottom row, to the left`], ["Bắt đầu từ right − 1, vì góc dưới đã có số." + (up.length ? "" : " Cột trái không còn ô nào ở giữa, nên vòng này xong."), "Start at right − 1, because the lower corner is taken." + (up.length ? "" : " The left column has no cell in between, so this lap is over.")], "bottom", up.length ? [6, 7, 8] : [6, 7, 8, 9, 10]);
        if (up.length) pass(up, [`Vòng ${lap}: cột trái, đi lên`, `Lap ${lap}: left column, up`], ["Từ bottom − 1 lên tới top + 1: cả hai góc trái đều đã có số.", "From bottom − 1 up to top + 1: both left corners are taken."], "left", [9, 10]);
      }
      top++; bottom--; left++; right--;
      if (top <= bottom) push(2, ["Bốn bức tường lùi vào", "The walls move in"], [`Lớp ${lap} đã kín. Phần còn trống giờ là ô vuông cạnh <b>${bottom - top + 1}</b>, và ta lặp lại y hệt.`, `Ring ${lap} is full. What is left is a square of side <b>${bottom - top + 1}</b>, and we do the same again.`], { ...box(), lines: [11] });
      else push(2, ["Các bức tường vượt qua nhau", "The walls have crossed"], [`top = ${top} &gt; bottom = ${bottom}: không còn ô trống nào, nên dừng.`, `top = ${top} &gt; bottom = ${bottom}: no empty cell is left, so stop.`], { calc: box().calc, lines: [11, 1] });
    }
    if (JSON.stringify(m) !== JSON.stringify(want)) throw new Error("recorded run differs from the cell by cell walk");
    push(3, ["Xong", "Done"], [`Bảng đã đầy các số từ 1 đến ${N} sau <b>${lap} vòng</b>.`, `The board holds 1 to ${N} after <b>${lap} lap${lap === 1 ? "" : "s"}</b>.`], { path: true, lines: [12] });
    push(3, ["Chi phí", "Cost"], [`Mỗi ô được ghi đúng một lần: thời gian <b>O(n²)</b>, ở đây là ${N} lần ghi. Ngoài bảng kết quả chỉ cần vài biến: <b>O(1)</b>.`, `Every cell is written exactly once: <b>O(n²)</b> time, here ${N} write${N === 1 ? "" : "s"}. Beyond the board itself, just a few variables: <b>O(1)</b>.`], { path: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Với bài đi vòng quanh ma trận, hãy giữ <b>bốn bức tường</b> và xử lý từng cạnh. Quyết định rõ góc thuộc về cạnh nào để không ghi hai lần.", "For walks around a matrix, keep <b>four walls</b> and handle one side at a time. Decide which side owns each corner so nothing is written twice."], { path: true });
    return { n, answer: m, steps };
  },

  draw(s, g, { n }) {
    const { W } = g, phone = W < 500, side = phone ? 64 : 90, cell = Math.min((W - 2 * side) / n, (phone ? 262 : 330) / n, 66), c = cell - 7, x0 = (W - cell * n) / 2, y0 = 34, X = (j) => x0 + (j + .5) * cell, Y = (i) => y0 + (i + .5) * cell, size = Math.min(22, c * .5);
    const ring = (i, j) => Math.min(i, j, n - 1 - i, n - 1 - j), e = cell / 2;
    s.m.forEach((row, i) => row.forEach((v, j) => {
      const fresh = s.fresh?.some(([a, b]) => a === i && b === j), hot = s.hot?.some(([a, b]) => a === i && b === j);
      g.box(`c${i}-${j}`, X(j), Y(i), c, c, { t: v || "", size, r: 5, c: hot || fresh ? "red" : v || s.rings ? "g" + [0, 2, 3, 4, 1][ring(i, j) % 5] : "line", fill: v || s.rings ? "tint" : "pane", on: hot || fresh, bold: fresh });
    }));
    // The spiral itself runs in the grid under the numbers, from corner to corner.
    if (s.path) {
      const at = [];
      s.m.forEach((row, i) => row.forEach((v, j) => { at[v] = [i, j]; }));
      for (let v = 1; v < n * n; v++) {
        const [i, j] = at[v], [p, q] = at[v + 1], k = c / 2;
        g.line("p" + v, X(j) + (q - j) * (k - 1), Y(i) + (p - i) * (k - 1), X(q) - (q - j) * (k - 1), Y(p) - (p - i) * (k - 1), { arrow: true, c: "red", w: 3, layer: 2 });
      }
    }
    if (s.rings) for (let k = 0; k < Math.ceil(n / 2); k++) g.text("r" + k, X(k), Y(k), c > 44 ? [`lớp ${k + 1}`, `ring ${k + 1}`] : String(k + 1), { size: c > 44 ? 14 : size, bold: true, c: "ink" });
    if (s.ahead) {
      g.box("walk", X(n - 1), Y(0), c, c, { c: "red", fill: "none", on: true, r: 5 });
      g.line("out", X(n - 1) + e, Y(0), X(n - 1) + e + 24, Y(0), { arrow: true, c: "red", w: 3, layer: 2 });
      g.text("out_", X(n - 1) + e + 38, Y(0), "?", { size: 20, bold: true, c: "red" });
    }
    if (s.hot) g.text("twice", X(n - 1), 14, ["ghi hai lần", "written twice"], { size: 14, bold: true, c: "red" });
    if (s.frame) {
      const [t, b, l, r] = s.frame, L = X(l) - e, R = X(r) + e, T = Y(t) - e, B = Y(b) + e, c = (k) => s.side === k ? "red" : "ink";
      g.box("frame", (L + R) / 2, (T + B) / 2, R - L, B - T, { layer: 1, fill: "none", c: "ink", on: true, dash: true, r: 3 });
      // Names in the margin: rows on the sides, columns above and below.
      const o = (k) => ({ size: 14, bold: true, c: c(k) });
      g.text("top", x0 - 8, Y(t), "top", { ...o("top"), a: "end" });
      g.text("bottom", x0 + n * cell + 8, Y(b), "bottom", { ...o("bottom"), a: "start" });
      g.text("left", X(l), 14, "left", o("left"));
      g.text("right", X(r), y0 + n * cell + 16, "right", o("right"));
      const go = { top: [L + 8, T, R - 8, T], right: [R, T + cell + 4, R, B - 5], bottom: [R - cell - 4, B, L + 5, B], left: [L, B - cell - 4, L, T + cell + 5] }[s.side];
      if (go) g.line("go", ...go, { arrow: true, c: "red", w: 5, layer: 2 });
    }
    g.text("floor", 0, y0 + n * cell + 17, "");
  },
};
