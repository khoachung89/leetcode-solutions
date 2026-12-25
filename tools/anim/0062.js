const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 62, Unique Paths. A robot moves right or down on a grid; every cell gets the number of routes from above plus the number from the left, and one rolling row below the grid holds them all. Viewers play, pause, step or scrub, switch language, change speed and try other sizes. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["3 hàng, 7 cột", "3 rows, 7 columns"], input: [3, 7] },
    small: { name: ["3 × 3", "3 × 3"], input: [3, 3] },
    tall: { name: ["5 hàng, 4 cột", "5 rows, 4 columns"], input: [5, 4] },
  },
  random() { return [2 + Math.floor(Math.random() * 4), 2 + Math.floor(Math.random() * 5)]; },
  code: [
    ["row = [1] * n    # hàng đầu: chỉ có một cách", "row = [1] * n    # top row: only one way"],
    "for _ in range(1, m):",
    "    for c in range(1, n):",
    ["        # row[c] cũ là ô bên trên, row[c - 1] là ô bên trái", "        # old row[c] is the cell above, row[c - 1] the left one"],
    "        row[c] += row[c - 1]",
    "return row[-1]",
  ],

  record([m, n]) {
    const steps = [], T = Array.from({ length: m }, () => Array(n).fill(null)), moves = m + n - 2;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, T: T.map((r) => [...r]), ...extra });
    // Independent answer: the closed form C(m + n - 2, m - 1).
    let want = 1;
    for (let i = 1; i < m; i++) want = want * (n - 1 + i) / i;
    want = Math.round(want);
    const routes = (x) => x === 1 ? "1 route" : `${x} routes`;
    const route = (word) => { let r = 0, c = 0; const p = [[0, 0]]; for (const x of word) { if (x === "R") c++; else r++; p.push([r, c]); } return p; };
    const right = "R".repeat(n - 1) + "D".repeat(m - 1), down = "D".repeat(m - 1) + "R".repeat(n - 1);
    let mixed = "";
    for (let r = 0, c = 0; r < m - 1 || c < n - 1;) if (c < n - 1 && (r === m - 1 || c * (m - 1) <= r * (n - 1))) { mixed += "R"; c++; } else { mixed += "D"; r++; }

    push(0, ["Robot đi từ góc này sang góc kia", "A robot goes corner to corner"], [`Lưới có ${m} hàng, ${n} cột. Robot đứng ở góc trên bên trái, chỉ được bước <b>sang phải</b> hoặc <b>xuống dưới</b>, và phải tới góc dưới bên phải.`, `The grid has ${m} row${m === 1 ? "" : "s"} and ${n} column${n === 1 ? "" : "s"}. The robot starts top left, may only step <b>right</b> or <b>down</b>, and must get to the bottom right.`], { ends: true });
    push(0, ["Có bao nhiêu đường khác nhau?", "How many different routes?"], [`Đây là một đường. ${moves ? `Đường nào cũng dài ${moves} bước, chỉ khác nhau ở <b>thứ tự</b> phải và xuống.` : "Đứng yên là đã tới đích."} Ta cần <b>đếm</b> hết.`, `Here is one route. ${moves ? `Every route has ${moves} step${moves === 1 ? "" : "s"}; they differ only in the <b>order</b> of rights and downs.` : "Standing still is already enough."} We need to <b>count</b> them all.`], { ends: true, routes: [route(right)] });
    push(1, ["Đi thử từng đường một?", "Walk every route?"], [`Lưới này có ${want} đường. Nhưng con số tăng rất nhanh: lưới 17 × 17 đã có <b>601.080.390</b> đường, không thể đi hết từng đường.`, `This grid has ${routes(want)}. But the number grows very fast: a 17 × 17 grid already has <b>601,080,390</b>, far too many to walk one by one.`], { ends: true, routes: [route(right), route(down), route(mixed)].filter((x, i, l) => l.findIndex((y) => y.join() === x.join()) === i) });
    push(1, ["Các đường dùng chung nhiều đoạn", "Routes share long stretches"], [m > 1 && n > 1 ? "Nhiều đường cùng đi qua một ô rồi đi tiếp y như nhau. Đếm lại đoạn đó cho từng đường là <b>làm lại việc cũ</b>. Hãy đếm một lần cho mỗi ô." : "Trên lưới lớn, nhiều đường đi chung một đoạn. Đếm lại đoạn đó cho từng đường là <b>làm lại việc cũ</b>. Hãy đếm một lần cho mỗi ô.",
      m > 1 && n > 1 ? "Many routes pass the same cell and go on in the same way. Counting that part again for every route is <b>repeated work</b>. Count once per cell instead." : "On a big grid many routes share a stretch. Counting that part again for every route is <b>repeated work</b>. Count once per cell instead."], { ends: true, routes: [route(mixed)], meet: moves > 1 ? route(mixed)[moves >> 1] : undefined });

    const full = T.map((r) => [...r]);
    for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) full[r][c] = r && c ? full[r - 1][c] + full[r][c - 1] : 1;
    push(2, ["Nhìn vào bước cuối cùng", "Look at the very last step"], m > 1 && n > 1 ? [`Để vào đích, robot phải đến từ ô <b>bên trên</b> hoặc ô <b>bên trái</b>. Hai nhóm đường không trùng nhau, nên chỉ việc <b>cộng</b> số đường của hai ô đó.`, `To enter the goal the robot must come from the cell <b>above</b> or the cell on the <b>left</b>. No route is in both groups, so just <b>add</b> the counts of those two cells.`]
      : ["Vào một ô chỉ có thể từ ô bên trên hoặc bên trái. Lưới chỉ có một hàng hoặc một cột nên mỗi ô chỉ có <b>một lối vào</b>.", "A cell can only be entered from above or from the left. With a single row or column every cell has <b>one way in</b>."], { ends: true, into: m > 1 && n > 1 ? [m - 1, n - 1] : undefined });
    const row = Array(n).fill(1);
    for (let c = 0; c < n; c++) T[0][c] = 1;
    push(2, ["Hàng đầu: chỉ có một cách", "Top row: only one way"], ["Tới các ô hàng đầu chỉ có một cách: đi thẳng sang phải. Ghi toàn số <b>1</b>. Mảng <b>row</b> bên dưới giữ đúng một hàng.", "Cells in the top row have just one route: straight right. Write <b>1</b> everywhere. The array <b>row</b> below holds exactly one row."], { row: [...row], upto: n, lines: [0] });
    const cellwise = (m - 1) * (n - 1) <= 12;
    for (let r = 1; r < m; r++) {
      T[r][0] = 1;
      if (n > 1 && (cellwise || r === 1 && n <= 8)) {
        for (let c = 1; c < n; c++) {
          const up = row[c], left = row[c - 1];
          row[c] += left; T[r][c] = row[c];
          push(2, [`${up} + ${left} = ${row[c]}`, `${up} + ${left} = ${row[c]}`], c === 1 && r === 1 ? [`Cột đầu luôn là 1 vì chỉ đi thẳng xuống. Ô này nhận ${up} đường từ trên và ${left} đường từ trái: <b>${row[c]}</b>.`, `The first column is always 1: straight down. This cell gets ${routes(up)} from above and ${left} from the left: <b>${row[c]}</b>.`]
            : r === 1 && c === 2 ? [`Trong mảng, row[${c}] cũ vẫn là số của <b>hàng trên</b>, còn row[${c - 1}] vừa cập nhật là ô <b>bên trái</b>. Nên một mảng là đủ.`, `In the array, the old row[${c}] still holds the <b>row above</b>, while row[${c - 1}] was just updated to the <b>left cell</b>. So one array is enough.`]
              : [`Từ trên có ${up}, từ trái có ${left}. Cộng lại: <b>${row[c]}</b> đường tới ô này.`, `${up} from above, ${left} from the left. Together: <b>${routes(row[c])}</b> to this cell.`], { cur: [r, c], row: [...row], upto: c + 1, lines: r === 1 && c === 2 ? [3, 4] : [1, 2, 4] });
        }
      } else {
        for (let c = 1; c < n; c++) { row[c] += row[c - 1]; T[r][c] = row[c]; }
        push(2, [`Điền nhanh hàng ${r + 1}`, `Row ${r + 1} in one go`], ["Vẫn phép cộng đó, từ trái sang phải: <b>ô trên + ô trái</b>.", "The same addition, from left to right: <b>above + left</b>."], { rowAt: r, row: [...row], upto: n, lines: [1, 2, 4] });
      }
    }
    const answer = row[n - 1];
    if (answer !== want) throw new Error("recorded run differs from the binomial formula");
    const look = { goal: true, row: [...row], upto: n };
    push(3, ["Xong", "Done"], [`Ô cuối cho đáp án: <b>${answer}</b> đường.`, `The last cell holds the answer: <b>${routes(answer)}</b>.`], { ...look, lines: [5] });
    push(3, ["Chi phí", "Cost"], [`Mỗi ô một phép cộng: thời gian <b>O(m·n)</b>. Chỉ giữ một hàng: bộ nhớ <b>O(n)</b>.`, `One addition per cell: <b>O(m·n)</b> time. Only one row is kept: <b>O(n)</b> memory.`], look);
    push(3, ["Điều nên nhớ", "What to remember"], [`Muốn đếm đường, hãy hỏi <b>bước cuối đến từ đâu</b> rồi cộng lại. Cũng có công thức: chọn ${m - 1} bước xuống trong ${moves} bước, C(${moves}, ${m - 1}) = ${answer}.`, `To count routes, ask <b>where the last step comes from</b>, then add. There is also a formula: choose the ${m - 1} down step${m === 2 ? "" : "s"} among ${moves}, C(${moves}, ${m - 1}) = ${answer}.`], look);
    return { m, n, answer, steps };
  },

  draw(s, g, { m, n }) {
    const { W } = g, phone = W < 500, cell = Math.min((W - 4) / n, (phone ? 236 : 262) / m, 66), c = cell - 5, x0 = (W - cell * n) / 2, X = (j) => x0 + (j + .5) * cell, Y = (i) => 24 + (i + .5) * cell, size = Math.min(22, c * .44), top = 24;
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
      const v = s.T[i][j], cur = s.cur?.[0] === i && s.cur[1] === j, goal = i === m - 1 && j === n - 1, src = s.cur && (i === s.cur[0] - 1 && j === s.cur[1] ? "g0" : i === s.cur[0] && j === s.cur[1] - 1 ? "g2" : null);
      const into = s.into && (i === m - 2 && j === n - 1 ? "g0" : i === m - 1 && j === n - 2 ? "g2" : null), hot = cur || s.goal && goal || s.meet?.[0] === i && s.meet[1] === j;
      const words = into ? into === "g0" ? ["trên", "above"] : ["trái", "left"] : v ?? "";
      g.box(`c${i}-${j}`, X(j), Y(i), c, c, { t: words, size: typeof words === "string" || Array.isArray(words) ? 13 : size, c: hot ? "red" : src || into || (v !== null || s.rowAt === i ? "soft" : "line"), fill: hot || src || into ? "tint" : "pane", on: !!(hot || src || into || s.rowAt === i || s.ends && (goal || !i && !j)), bold: hot, r: 5 });
    }
    if (s.ends) {
      g.text("from", Math.max(32, X(0)), 11, ["xuất phát", "start"], { size: 14, bold: true, c: "ink", a: "middle" });
      g.text("goal", X(n - 1), top + m * cell + 12, ["đích", "goal"], { size: 14, bold: true, c: "ink" });
    }
    (s.routes || []).forEach((p, k, all) => {
      const o = (k - (all.length - 1) / 2) * 6;
      for (let i = 0; i + 1 < p.length; i++) {
        const [a, b] = p[i], [d, e] = p[i + 1], trim = (r, q) => (!r && !q) || (r === m - 1 && q === n - 1) ? 5 : 0, right = e > b;
        g.line(`r${k}-${i}`, X(b) + o + (right ? trim(a, b) : 0), Y(a) + o + (right ? 0 : trim(a, b)), X(e) + o - (right ? trim(d, e) : 0), Y(d) + o - (right ? 0 : trim(d, e)), { c: ["g1", "g3", "g4"][k], w: 4, layer: 2, arrow: i === p.length - 2 });
      }
    });
    const arrows = (i, j) => {
      g.line("up", X(j), Y(i - 1) + c * .3, X(j), Y(i) - c * .28, { arrow: true, c: "g0", w: 3, layer: 2 });
      g.line("lf", X(j - 1) + c * .36, Y(i), X(j) - c * .34, Y(i), { arrow: true, c: "g2", w: 3, layer: 2 });
    };
    if (s.cur) arrows(...s.cur);
    if (s.into) arrows(...s.into);
    const y = top + m * cell + 14;
    if (s.row) {
      g.text("rl", W / 2, y, ["mảng row (viền đậm: đã cập nhật)", "array row (thick edge: updated)"], { size: 14, bold: true });
      s.row.forEach((v, j) => {
        const cur = s.cur && j === s.cur[1], done = j < s.upto;
        g.box("w" + j, X(j), y + 32, c, 34, { t: v, size: Math.min(20, c * .44), c: cur ? "red" : done ? "g2" : "g0", fill: "tint", on: done, r: 5 });
      });
    }
    g.text("floor", 0, y + 42, "");
  },
};
