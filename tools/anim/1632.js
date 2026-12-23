const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1632, Rank Transform of a Matrix. It shows the rules on a number grid, why ranking cells one by one fails, and how union-find over rows and columns fixes it. Viewers play, pause, step or scrub, switch language, change speed and try a random grid. It reads like an algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[30, 40, 60, 20], [10, 50, 30, 60], [50, 50, 30, 30]]] },
    book: { name: ["Ví dụ trong sách", "Example in the book"], input: [[[1, 1, 2], [3, 1, 1], [2, 9, 1]]] },
  },
  random() {
    const size = () => 3 + Math.floor(Math.random() * 2), m = size(), n = size();
    return [Array.from({ length: m }, () => Array.from({ length: n }, () => 10 * (1 + Math.floor(Math.random() * 6))))];
  },
  code: [
    "for value in sorted(by_value):",
    "    cells = by_value[value]",
    ["    parent = {}                       # Union-Find mới cho mỗi giá trị", "    parent = {}                       # a new Union-Find for each value"],
    "    for r, c in cells:",
    ["        union(r, m + c)               # nối hàng r với cột c", "        union(r, m + c)               # link row r with column c"],
    "    for r, c in cells:",
    "        root = find(r)",
    "        group_rank[root] = max(group_rank[root], row_max[r], col_max[c])",
    "    for r, c in cells:",
    "        answer[r][c] = group_rank[find(r)] + 1",
    "    for r, c in cells:",
    "        row_max[r] = col_max[c] = answer[r][c]",
  ],

  record([M]) {
    const m = M.length, n = M[0].length, key = (r, c) => r + "," + c, copy = (x) => JSON.parse(JSON.stringify(x));
    const cellsOf = new Map();
    M.forEach((row, r) => row.forEach((v, c) => { if (!cellsOf.has(v)) cellsOf.set(v, []); cellsOf.get(v).push([r, c]); }));
    const values = [...cellsOf.keys()].sort((a, b) => a - b);

    // Groups of one value: Union-Find over rows 0..m-1 and columns m..m+n-1, using the first `count` cells.
    const groups = (cells, count = cells.length) => {
      const parent = Array.from({ length: m + n }, (_, i) => i);
      const find = (x) => { while (parent[x] !== x) x = parent[x] = parent[parent[x]]; return x; };
      for (const [r, c] of cells.slice(0, count)) { const a = find(r), b = find(m + c); if (a !== b) parent[a] = b; }
      const byRoot = new Map();
      for (const cell of cells.slice(0, count)) { const k = find(cell[0]); if (!byRoot.has(k)) byRoot.set(k, []); byRoot.get(k).push(cell); }
      return [...byRoot.values()];
    };
    const nodesOf = (g) => [...new Set(g.map(([r]) => r)), ...new Set(g.map(([, c]) => m + c))];
    const name = (x) => x < m ? ["H" + x, "R" + x] : ["C" + (x - m), "C" + (x - m)];

    // Plain run first: the answer, used by the introduction and to check the recorded run.
    const answer = M.map((row) => row.map(() => 0));
    {
      const rm = Array(m).fill(0), cm = Array(n).fill(0);
      for (const v of values) {
        const gs = groups(cellsOf.get(v)).map((g) => [g, 1 + Math.max(...g.map(([r, c]) => Math.max(rm[r], cm[c])))]);
        for (const [g, k] of gs) for (const [r, c] of g) answer[r][c] = k;
        for (const [r, c] of cellsOf.get(v)) rm[r] = cm[c] = answer[r][c];
      }
    }

    const steps = [], now = { rank: M.map((row) => row.map(() => 0)), rm: Array(m).fill(0), cm: Array(n).fill(0), done: 0 };
    const push = (part, title, text, extra = {}) => steps.push({ ...copy(now), part, title, text, on: {}, bad: {}, nodes: {}, edges: {}, tops: {}, at: -1, ...copy(extra) });
    const mark = (cells, color = 0) => Object.fromEntries(cells.map(([r, c]) => [key(r, c), color]));

    /* 1. the problem */
    push(0, ["Đổi số thành hạng", "Turn numbers into ranks"], [`Cho một ma trận ${m} × ${n}. Hãy thay mỗi số bằng một <b>hạng</b> nguyên dương 1, 2, 3… sao cho hạng càng nhỏ càng tốt mà vẫn giữ đúng thứ tự.`, `Here is a ${m} × ${n} matrix. Replace each number with a <b>rank</b> 1, 2, 3… Ranks must be as small as possible and still keep the order.`]);
    const lineOf = (i) => i < m ? M[i].map((_, c) => [i, c]) : M.map((_, r) => [r, i - m]);
    const best = Array.from({ length: m + n }, (_, i) => [new Set(lineOf(i).map(([r, c]) => M[r][c])).size, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1])[0];
    if (best[0] > 1) {
      const cells = lineOf(best[1]), sorted = [...new Set(cells.map(([r, c]) => M[r][c]))].sort((a, b) => a - b).join(" &lt; "), id = name(best[1]), row = best[1] < m;
      push(0, ["Luật 1: lớn hơn thì hạng lớn hơn", "Rule 1: larger number, larger rank"], [`Chỉ so các ô trong <b>cùng một hàng</b> hoặc <b>cùng một cột</b>. Ở ${row ? "hàng" : "cột"} ${id[0]}: ${sorted}, nên hạng của chúng cũng phải tăng theo đúng thứ tự này.`, `Only cells in the <b>same row</b> or the <b>same column</b> are compared. In ${row ? "row" : "column"} ${id[1]}: ${sorted}, so their ranks must rise in this order too.`], { on: mark(cells), dim: true });
    }
    const all = M.flatMap((row, r) => row.map((_, c) => [r, c])), pairs = all.flatMap((a, i) => all.slice(i + 1).map((b) => [a, b]));
    const val = ([r, c]) => M[r][c], ans = ([r, c]) => answer[r][c], touch = (a, b) => a[0] === b[0] || a[1] === b[1];
    const twin = pairs.find(([a, b]) => touch(a, b) && val(a) === val(b));
    if (twin) push(0, ["Luật 2: bằng nhau thì cùng hạng", "Rule 2: equal numbers, equal rank"], [`Hai số ${val(twin[0])} này nằm cùng ${twin[0][0] === twin[1][0] ? "hàng" : "cột"}, nên bắt buộc phải nhận <b>cùng một hạng</b>.`, `These two ${val(twin[0])}s share a ${twin[0][0] === twin[1][0] ? "row" : "column"}, so they must get <b>the same rank</b>.`], { on: mark(twin, 1), dim: true });
    const free = pairs.filter(([a, b]) => !touch(a, b) && val(a) !== val(b) && ans(a) === ans(b)).sort((p, q) => ans(q[0]) - ans(p[0]))[0];
    if (free) push(0, ["Khác hàng, khác cột: không so trực tiếp", "Different row and column: not compared directly"], [`Số ${val(free[0])} và số ${val(free[1])} không chung hàng, không chung cột. Giá trị khác nhau nhưng <b>vẫn có thể cùng hạng</b>.`, `${val(free[0])} and ${val(free[1])} share no row and no column. Their values differ, yet they <b>may have the same rank</b>.`], { on: mark(free, 2), dim: true });
    push(0, ["Đây là đáp án cần tìm", "This is the answer we want"], ["Số to là hạng, số nhỏ ở góc là giá trị ban đầu. Không thể hạ thêm hạng nào. Làm sao tính ra được bảng này?", "The big number is the rank, the small one in the corner is the original value. No rank can go any lower. How do we compute this table?"], { rank: answer });

    /* 2. the trap: ranking equal cells one by one */
    {
      const rm = Array(m).fill(0), cm = Array(n).fill(0), rank = M.map((row) => row.map(() => 0));
      let i = 0, clash = null, trial = null;
      for (; i < values.length; i++) {
        const cells = cellsOf.get(values[i]);
        trial = Object.fromEntries(cells.map(([r, c]) => [key(r, c), 1 + Math.max(rm[r], cm[c])]));
        clash = cells.flatMap((a, k) => cells.slice(k + 1).map((b) => [a, b])).find(([a, b]) => touch(a, b) && trial[key(...a)] !== trial[key(...b)]);
        if (clash) break;
        for (const [r, c] of cells) rank[r][c] = trial[key(r, c)];
        for (const [r, c] of cells) rm[r] = cm[c] = rank[r][c];
      }
      push(1, ["Ý tưởng đầu tiên: đi từ số nhỏ tới số lớn", "First idea: go from small to large"], ["Hạng của ô = <b>1 + hạng lớn nhất</b> đã đặt trong hàng và cột của nó. Vì thế mỗi hàng, mỗi cột chỉ cần nhớ một số “max”.", "A cell's rank = <b>1 + the largest rank</b> already placed in its row and column. So each row and each column only has to remember one number, its “max”."], { at: 0, on: mark(cellsOf.get(values[0])), dim: true });
      if (clash) {
        const cells = cellsOf.get(values[i]), v = values[i], bad = copy(rank), state = { rm, cm, done: i, at: i, dim: true, on: mark(cells) };
        push(1, [`Thử tính riêng từng ô có giá trị ${v}`, `Try each ${v} on its own`], [`Các số nhỏ hơn ${v} đã xong. Giờ mỗi ô ${v} tự nhìn “max” của hàng và cột mình.`, `Everything below ${v} is done. Now each ${v} looks only at the “max” of its own row and column.`], { ...state, rank });
        for (const [r, c] of cells) bad[r][c] = trial[key(r, c)];
        const [a, b] = clash, row = a[0] === b[0], id = name(row ? a[0] : m + a[1]), two = [trial[key(...a)], trial[key(...b)]];
        push(1, ["Sai: bằng nhau mà khác hạng", "Wrong: equal numbers, different ranks"], [`Hai số ${v} cùng ${row ? "hàng" : "cột"} ${id[0]} lại nhận hạng ${two[0]} và ${two[1]}. Phạm luật 2, vì ô này không biết ô kia bị ép lên cao hơn.`, `Two ${v}s in ${row ? "row" : "column"} ${id[1]} get ranks ${two[0]} and ${two[1]}. That breaks rule 2: one cell does not know the other was pushed higher.`], { ...state, rank: bad, bad: mark([a, b]) });
      }
      push(1, ["Phải tính cả nhóm một lượt", "Rank the whole group at once"], ["Mẹo: coi <b>mỗi hàng, mỗi cột là một điểm</b>, <b>mỗi ô là một sợi dây</b> nối điểm hàng với điểm cột. Các ô bằng nhau mà dây nối liền nhau thì cùng một nhóm.", "The trick: <b>each row and each column is a point</b>, and <b>each cell is a string</b> tying its row to its column. Equal cells whose strings connect form one group."], { net: true });
    }

    /* 3. the solution */
    values.forEach((v, i) => {
      const cells = cellsOf.get(v), base = { net: true, at: i, dim: true };
      now.done = i;
      push(2, [`Giá trị ${v}`, `Value ${v}`], [`${i ? "Gỡ hết dây cũ. " : ""}${cells.length === 1 ? "Có một ô" : `Có ${cells.length} ô`} mang giá trị ${v}.`, `${i ? "Take down the old strings. " : ""}${cells.length === 1 ? "One cell holds" : `${cells.length} cells hold`} the value ${v}.`], { ...base, on: mark(cells), lines: [0, 1, 2], call: true });
      const paint = (gs) => {
        const out = { on: mark(cells), nodes: {}, edges: {} };
        gs.forEach((g, k) => {
          for (const [r, c] of g) out.on[key(r, c)] = out.edges[key(r, c)] = k % 5;
          for (const x of nodesOf(g)) out.nodes[x] = k % 5;
        });
        return out;
      };
      cells.forEach(([r, c], k) => {
        const hit = groups(cells, k).filter((g) => nodesOf(g).includes(r) || nodesOf(g).includes(m + c)).length;
        const more = hit === 2 ? ["Sợi dây này gộp hai nhóm thành <b>một</b>.", "This string merges two groups into <b>one</b>."] : hit === 1 ? ["Nó dính vào nhóm đã có.", "It joins a group that is already there."] : k ? ["Chưa dính với dây nào, nên là một nhóm mới.", "It touches no other string, so it starts a new group."] : ["Đây là nhóm đầu tiên của giá trị này.", "This is the first group for this value."];
        push(2, [`Nối H${r} với C${c}`, `Link R${r} with C${c}`], [`Ô (H${r}, C${c}) là một sợi dây. ${more[0]}`, `Cell (R${r}, C${c}) is a string. ${more[1]}`], { ...base, ...paint(groups(cells, k + 1)), pop: key(r, c), lines: [3, 4] });
      });
      const gs = groups(cells), many = gs.length > 1, tops = {};
      const sums = gs.map((g, k) => {
        const terms = nodesOf(g).map((x) => [x, x < m ? now.rm[x] : now.cm[x - m]]), top = Math.max(...terms.map((t) => t[1]));
        tops[terms.find((t) => t[1] === top)[0]] = k % 5;
        return { terms, rank: top + 1 };
      });
      const calc = sums.map((s, k) => ({ c: "g" + k % 5, t: [0, 1].map((l) => `1 + max(${s.terms.map(([x, max]) => `${name(x)[l]}: ${max}`).join(", ")}) = <strong>${s.rank}</strong>`) }));
      const look = { ...base, ...paint(gs), calc };
      push(2, many ? [`${gs.length} nhóm, tính riêng từng nhóm`, `${gs.length} groups, each on its own`] : ["Hạng của cả nhóm", "The rank of the whole group"], [`Lấy “max” lớn nhất trong mọi hàng và cột của nhóm, rồi <b>cộng 1</b>. ${many ? "Các nhóm không ảnh hưởng nhau." : "Cả nhóm dùng chung kết quả này."}`, `Take the largest “max” among all rows and columns of the group, then <b>add 1</b>. ${many ? "Groups do not affect each other." : "The whole group shares this result."}`], { ...look, tops, lines: [5, 6, 7] });
      const source = {};
      gs.forEach((g, k) => { for (const [r, c] of g) { now.rank[r][c] = sums[k].rank; source[key(r, c)] = sums[k].terms.find((t) => t[1] === sums[k].rank - 1)[0]; } });
      for (const [r, c] of cells) now.rm[r] = now.cm[c] = now.rank[r][c];
      now.done = i + 1;
      const ranks = sums.map((s) => s.rank).join(", ");
      push(2, ["Ghi hạng, cập nhật max", "Write the ranks, update max"], [`${many ? "Mỗi nhóm nhận hạng của mình: " + ranks : `Cả nhóm nhận hạng <b>${ranks}</b>`}. Sau đó “max” của các hàng và cột liên quan mới được nâng lên.`, `${many ? "Each group gets its own rank: " + ranks : `The whole group gets rank <b>${ranks}</b>`}. Only then is the “max” of the rows and columns involved raised.`], { ...look, source, lines: [8, 9, 10, 11] });
    });

    /* 4. the result */
    if (JSON.stringify(now.rank) !== JSON.stringify(answer)) throw new Error("recorded run differs from the answer");
    push(3, ["Xong: mọi ô đã có hạng", "Done: every cell has a rank"], ["Hàng nào, cột nào cũng giữ đúng thứ tự, số bằng nhau cùng hạng, và không hạng nào hạ thấp hơn được nữa.", "Every row and column keeps its order, equal numbers in a line share a rank, and no rank can go any lower."]);
    push(3, ["Chi phí", "Cost"], ["Sắp xếp các giá trị tốn <b>O(m·n·log(m·n))</b>, là phần nặng nhất. Phần nối dây Union-Find gần như tuyến tính. Bộ nhớ O(m·n).", "Sorting the values takes <b>O(m·n·log(m·n))</b>, the heaviest part. The Union-Find work is nearly linear. O(m·n) memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đi từ nhỏ tới lớn thì mỗi hàng, mỗi cột chỉ cần nhớ một số “max”. Khi các phần tử <b>bằng nhau kéo theo nhau</b>, hãy nghĩ tới Union-Find.", "Going from small to large, each row and column only has to remember one “max”. When <b>equal items pull each other along</b>, think of Union-Find."]);
    return { M, m, n, values, high: Math.max(...answer.flat()), answer, steps };
  },

  draw(st, g, { M, m, n, values, high }) {
    const { W } = g, side = W >= 640, gap = side ? 6 : 4, netW = 280, space = side ? Math.min(90, W * .07) : 0;
    const c = Math.min(side ? 74 : 42, ((side ? W - netW - space : W) - gap * n) / (n + .85)), hw = c * .85, hh = side ? 50 : 34, gridW = hw + n * (c + gap), gridH = hh + m * (c + gap);
    const node = side ? 46 : 31, netH = 24 + Math.max(m, n) * node, x0 = side ? (W - gridW - space - netW) / 2 : (W - gridW) / 2, top = side ? 48 : 42;
    const tall = side ? Math.max(gridH, netH) : gridH, gy = top + (tall - gridH) / 2, nx = side ? x0 + gridW + space : (W - netW) / 2, ny = side ? top + (tall - netH) / 2 : top + gridH + 12;
    const X = (k) => x0 + hw + gap + k * (c + gap) + c / 2, Y = (r) => gy + hh + gap + r * (c + gap) + c / 2;

    // The order in which values are handled.
    const chip = side ? 44 : 36, label = side ? 116 : 56, ox = side ? x0 : (W - label - values.length * (chip + 4)) / 2, chipX = (k) => ox + label + k * (chip + 4) + chip / 2;
    g.text("ol", ox, 18, side ? ["Thứ tự xử lý:", "Processing order:"] : ["Thứ tự:", "Order:"], { a: "start", size: side ? 15 : 14 });
    values.forEach((v, k) => {
      const now = k === st.at, done = k < st.done && !now;
      g.box("o" + k, chipX(k), 18, chip, 28, { t: v, size: 15, r: 14, c: now ? "red" : "line", fill: now ? "solid" : done ? "pane" : "none", ink: done ? "soft" : undefined });
      if (done) g.line("ox" + k, chipX(k) - 11, 18, chipX(k) + 11, 18, { c: "soft", w: 1.5, layer: 2 });
    });

    // Row and column heads, each with its max.
    const names = (x) => x < m ? ["H" + x, "R" + x] : "C" + (x - m), max = (x) => x < m ? st.rm[x] : st.cm[x - m];
    const headAt = (x) => x < m ? [x0 + hw / 2, Y(x)] : [X(x - m), gy + hh / 2];
    g.text("corner", x0 + hw / 2, gy + hh / 2, "max", { size: 14 });
    for (let x = 0; x < m + n; x++) {
      const [hx, hy] = headAt(x), on = x in st.nodes, solid = x in st.tops, k = "g" + st.nodes[x];
      g.box("h" + x, hx, hy, x < m ? hw : c, x < m ? Math.min(c, 50) : hh, { c: on ? k : "line", fill: solid ? "solid" : "none", edge: on ? 2 : 0 });
      g.text("hn" + x, hx, hy - (side ? 11 : 9), names(x), { size: 13, c: solid ? "bg" : "soft" });
      g.text("hm" + x, hx, hy + (side ? 10 : 8), max(x), { size: side ? 18 : 16, c: solid ? "bg" : "ink", bold: solid });
    }

    // The matrix: the value sits in the middle until the rank arrives, then moves to the corner.
    M.forEach((row, r) => row.forEach((v, q) => {
      const k = r + "," + q, rank = st.rank[r][q], on = k in st.on, bad = k in st.bad, faded = st.dim && !on && !rank, x = X(q), y = Y(r), color = bad ? "red" : on ? "g" + st.on[k] : "line";
      g.box("b" + k, x, y, c, c, { c: rank ? "g0" : "line", fill: rank ? "solid" : "pane", edge: 0, layer: 0, dim: rank ? .06 + rank / high * .3 : faded });
      g.box("c" + k, x, y, c, c, { c: color, fill: "none", on: on || bad, dim: faded, pop: st.pop === k });
      const called = st.call && on;
      g.text((called ? "w" : "v") + k, rank ? x - c * .26 : x, rank ? y - c * .29 : y, v, { size: c * (rank ? .27 : .38), c: called ? "red" : rank ? "soft" : "ink", bold: called, dim: faded, from: called ? [chipX(st.at), 18] : undefined });
      if (rank) g.text("r" + k, x + c * .06, y + c * .08, rank, { size: c * .5, c: bad ? "red" : "ink", bold: true, from: st.source && k in st.source ? headAt(st.source[k]) : undefined });
    }));

    // The graph: rows on the left, columns on the right, one string per cell of the current value.
    const spot = (x) => { const count = x < m ? m : n, i = x < m ? x : x - m; return [nx + (x < m ? 80 : 200), ny + 24 + (netH - 24) * (i + .5) / count]; }, off = !st.net && .4;
    g.text("nr", nx + 80, ny + 10, ["Hàng", "Rows"], { size: 13, dim: off });
    g.text("nc", nx + 200, ny + 10, ["Cột", "Columns"], { size: 13, dim: off });
    for (const k in st.edges) {
      const [r, q] = k.split(",").map(Number);
      g.line("e" + k, ...spot(r), ...spot(m + q), { c: "g" + st.edges[k], w: 5 });
    }
    for (let x = 0; x < m + n; x++) {
      const [cx, cy] = spot(x), on = x in st.nodes, d = side ? 36 : 28;
      g.box("n" + x, cx, cy, d, d, { t: names(x), size: 14, r: d / 2, c: on ? "g" + st.nodes[x] : "line", fill: x in st.tops ? "solid" : "pane", on, edge: 2, dim: off });
      g.text("nm" + x, cx + (x < m ? -48 : 48), cy, "max " + max(x), { size: 13, dim: off });
    }
    g.text("floor", 0, ny + netH - 6, "");
  },
};
