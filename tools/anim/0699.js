const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 699, Falling Squares. Numbered squares drop onto a pile while a segment tree, drawn as stacked bars, answers how high the pile is and then stores the new height. Viewers play, pause, step or scrub, switch language, change speed and try random squares. It reads like a segment tree with lazy assignment visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [2, 3], [8, 1], [7, 2], [3, 4]]] },
    touch: { name: ["Chỉ chạm cạnh", "Only touching"], input: [[[1, 2], [3, 2], [2, 2]]] },
    wide: { name: ["Toạ độ lớn", "Large coordinates"], input: [[[100, 90], [150, 80], [300, 40]]] },
  },
  random() {
    return [Array.from({ length: 4 }, () => [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 3)])];
  },
  code: [
    "coords = sorted({x for left, side in positions for x in (left, left + side - 1)})",
    "for left, side in positions:",
    "    l, r = index[left], index[left + side - 1]",
    ["    h = query(1, 0, m - 1, l, r) + side      # chỗ cao nhất bên dưới + cạnh", "    h = query(1, 0, m - 1, l, r) + side      # highest point below + side"],
    "    assign(1, 0, m - 1, l, r, h)",
    "    best = max(best, h); result.append(best)",
    "def assign(node, lo, hi, l, r, h):",
    "    if r < lo or hi < l: return",
    "    if l <= lo and hi <= r: top[node] = lazy[node] = h; return",
    ["    push(node)                               # báo giá trị ↓ cho hai con", "    push(node)                               # hand the ↓ value to both children"],
    "    mid = (lo + hi) // 2",
    "    assign(2*node, lo, mid, l, r, h); assign(2*node+1, mid+1, hi, l, r, h)",
    "    top[node] = max(top[2*node], top[2*node+1])",
  ],

  record([P]) {
    const n = P.length, steps = [], end = ([l, s]) => l + s - 1, fmt = (x) => x >= 1e4 ? String(x).replace(/\B(?=(\d{3})+$)/g, " ") : String(x);
    // Simple O(n²) heights: used by the introduction and to check the tree.
    const base = P.map(() => 0), tops = [];
    P.forEach((p, i) => { for (let j = 0; j < i; j++) if (P[j][0] <= end(p) && p[0] <= end(P[j])) base[i] = Math.max(base[i], tops[j]); tops[i] = base[i] + p[1]; });
    const answer = tops.map((_, i) => Math.max(...tops.slice(0, i + 1))), high = Math.max(...tops);

    const coords = [...new Set(P.flatMap((p) => [p[0], end(p)]))].sort((a, b) => a - b), m = coords.length;
    const top = Array(4 * m).fill(0), lazy = Array(4 * m).fill(0), nodes = [];
    (function build(node, lo, hi, d) { nodes.push([node, lo, hi, d]); if (lo < hi) { const mid = lo + hi >> 1; build(2 * node, lo, mid, d + 1); build(2 * node + 1, mid + 1, hi, d + 1); } })(1, 0, m - 1, 0);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, down: n, hang: -1, tree: null, hit: [], cols: null, ...extra });
    const tree = () => ({ top: [...top], lazy: [...lazy] });
    const all = `[${answer.slice(0, 8).map(fmt).join(", ")}${n > 8 ? ", …" : ""}]`;

    push(0, ["Thả từng khối vuông xuống", "Drop the squares one by one"], [`${n} khối vuông rơi thẳng xuống theo thứ tự. Mỗi khối cho biết <b>[mép trái, cạnh]</b>. Nó dừng khi chạm đất hoặc chạm nóc một khối nằm dưới.`, `${n} square${n === 1 ? " falls" : "s fall"} straight down in order. Each gives its <b>[left edge, side]</b>. It stops on the ground or on top of a square below.`], { down: 0, hang: 0 });
    push(0, ["Sau mỗi khối: chỗ cao nhất là bao nhiêu?", "After each one: how tall is the tallest?"], [`Ghi lại chiều cao lớn nhất sau <b>mỗi lần thả</b>. Ở đây kết quả là <b>${all}</b>.`, `Write down the greatest height after <b>every drop</b>. Here the result is <b>${all}</b>.`]);
    const pair = P.flatMap((p, i) => P.slice(0, i).map((q, j) => [j, i])).find(([j, i]) => end(P[j]) + 1 === P[i][0] || end(P[i]) + 1 === P[j][0]);
    push(0, ["Chỉ chạm cạnh thì không đỡ được", "Touching sides gives no support"], pair ? [`Khối ${pair[0] + 1} và khối ${pair[1] + 1} chỉ <b>kề mép nhau</b>, không có ô chung, nên khối này không đỡ khối kia.`, `Squares ${pair[0] + 1} and ${pair[1] + 1} merely <b>meet at an edge</b>. They share no column, so neither rests on the other.`] : ["Một khối chỉ nằm lên khối khác khi hai khối có <b>ít nhất một cột chung</b>. Kề mép nhau thì vẫn rơi qua.", "A square rests on another only if they <b>share at least one column</b>. If they merely meet at an edge, it falls past."], { mark: pair || [] });

    const cells = P.reduce((a, p) => a + p[1], 0);
    push(1, ["Ghi chiều cao cho từng cột?", "Store a height for every column?"], [`Mỗi lần thả phải sửa mọi cột bên dưới: ở đây ${fmt(cells)} lượt. Cạnh có thể tới 1 000 000, toạ độ tới 100 000 000: 1000 khối là <b>1 tỉ</b> lượt.`, `Each drop rewrites every column below it: ${fmt(cells)} write${cells === 1 ? "" : "s"} here. Sides reach 1,000,000 and positions 100,000,000: 1000 squares mean <b>1 billion</b> writes.`], { cols: [P[n - 1][0], end(P[n - 1])] });
    push(1, ["So với mọi khối đã thả?", "Compare with every earlier square?"], [`Khối thứ ${n} phải so với ${n - 1} khối trước, nên cả bài là <b>O(n²)</b>. Đề này vẫn chạy kịp, nhưng nhiều khối hơn thì không. Ta học công cụ tổng quát hơn.`, `Square ${n} must be compared with ${n - 1} earlier one${n === 2 ? "" : "s"}, so <b>O(n²)</b> overall. It passes here, but not with many more squares. Let us learn the general tool.`]);

    push(2, ["Chỉ hai câu hỏi lặp lại", "Only two things ever happen"], ["Mỗi khối cần: <b>hỏi</b> chỗ cao nhất trong một đoạn cột, rồi <b>ghi</b> cả đoạn đó thành một chiều cao mới. Cây phân đoạn làm nhanh cả hai việc.", "Each square needs to <b>ask</b> for the highest point in a run of columns, then <b>set</b> that whole run to one new height. A segment tree does both fast."], { down: 0, hang: 0, cols: [P[0][0], end(P[0])] });
    push(2, ["Chỉ giữ cột đầu và cột cuối", "Keep only first and last columns"], [`Hai khối có cột chung hay không chỉ phụ thuộc vào <b>cột đầu và cột cuối</b> của chúng. Vậy chỉ cần ${m} toạ độ này, dù mặt đất dài bao nhiêu.`, `Whether two squares share a column depends only on their <b>first and last columns</b>. So these ${m} coordinate${m === 1 ? " is" : "s are"} enough, however long the ground is.`], { down: 0, pts: true, lines: [0] });
    push(2, ["Cây phân đoạn: mỗi thanh lo một đoạn", "Segment tree: each bar owns a range"], ["Thanh trên cùng lo mọi toạ độ, mỗi tầng dưới chia đôi. Số trong thanh là <b>chiều cao lớn nhất</b> trong đoạn của nó. Lúc đầu tất cả là 0.", "The top bar owns all coordinates; each level below splits in half. The number in a bar is the <b>greatest height</b> in its range. All start at 0."], { down: 0, pts: true, tree: tree() });

    let best = 0, told = false;
    const result = [];
    P.forEach((p, i) => {
      const l = coords.indexOf(p[0]), r = coords.indexOf(end(p)), side = p[1];
      let hit = [], pushed = 0;
      const down = (x) => { if (lazy[x]) { for (const c of [2 * x, 2 * x + 1]) top[c] = lazy[c] = lazy[x]; lazy[x] = 0; pushed++; } };
      const query = (x, lo, hi) => { if (r < lo || hi < l) return 0; if (l <= lo && hi <= r) { hit.push(x); return top[x]; } down(x); const mid = lo + hi >> 1; return Math.max(query(2 * x, lo, mid), query(2 * x + 1, mid + 1, hi)); };
      const assign = (x, lo, hi, h) => { if (r < lo || hi < l) return; if (l <= lo && hi <= r) { hit.push(x); top[x] = lazy[x] = h; return; } down(x); const mid = lo + hi >> 1; assign(2 * x, lo, mid, h); assign(2 * x + 1, mid + 1, hi, h); top[x] = Math.max(top[2 * x], top[2 * x + 1]); };
      const land = query(1, 0, m - 1), h = land + side, bars = hit.length, vals = hit.map((x) => fmt(top[x])), where = p[0] === end(p) ? [`cột ${fmt(p[0])}`, `column ${fmt(p[0])}`] : [`cột ${fmt(p[0])} đến ${fmt(end(p))}`, `columns ${fmt(p[0])} to ${fmt(end(p))}`];
      const chips = (after) => [{ c: "red", t: [`đáp xuống <strong>${fmt(land)}</strong>`, `lands at <strong>${fmt(land)}</strong>`] }, { c: "g0", t: [`kết quả <strong>[${result.map(fmt).join(", ")}]</strong>`, `result <strong>[${result.map(fmt).join(", ")}]</strong>`] }].slice(0, after ? 2 : 2);
      push(2, [`Khối ${i + 1}: hỏi ${where[0]}`, `Square ${i + 1}: ask ${where[1]}`], [`${bars === 1 ? "Một thanh đỏ phủ" : `${bars} thanh đỏ ghép lại phủ`} vừa khít các cột này${bars === 1 ? ", ghi" : `: max(${vals.join(", ")}) =`} <b>${fmt(land)}</b>. ${pushed ? "Thanh có ↓ đã báo giá trị cho hai con trước khi đi xuống." : land ? "Khối sẽ dừng ở đó." : "Vậy nó rơi tới đất."}`, `${bars === 1 ? "One red bar covers" : `${bars} red bars together cover`} exactly these columns${bars === 1 ? " and says" : `: max(${vals.join(", ")}) =`} <b>${fmt(land)}</b>. ${pushed ? "A bar with ↓ handed its value to its children on the way down." : land ? "The square will stop there." : "So it falls to the ground."}`],
        { down: i, hang: i, cols: [p[0], end(p)], tree: tree(), hit, land, lines: [1, 2, 3], calc: chips() });
      hit = []; pushed = 0;
      assign(1, 0, m - 1, h);
      best = Math.max(best, h); result.push(best);
      const leafy = hit.every((x) => nodes.find((q) => q[0] === x)[1] === nodes.find((q) => q[0] === x)[2]);
      const lazyNote = !told && !leafy; if (lazyNote) told = true;
      push(2, [`Khối ${i + 1}: cao tới ${fmt(land)} + ${fmt(side)} = ${fmt(h)}`, `Square ${i + 1}: reaches ${fmt(land)} + ${fmt(side)} = ${fmt(h)}`], lazyNote
        ? [`Ghi ${fmt(h)} vào các thanh đỏ. Dấu <b>↓</b> nghĩa là “các con chưa được báo”: chỉ báo <b>khi nào cần đi xuống</b>, nên ghi cả đoạn rất nhanh.`, `Write ${fmt(h)} into the red bars. The <b>↓</b> means “children not told yet”: we tell them only <b>when we must go down</b>, so setting a whole range is fast.`]
        : [`Ghi <b>${fmt(h)}</b> cho cả đoạn, vì nóc mới che hết phần dưới. Các thanh phía trên lấy max của hai con. Cao nhất tới giờ: <b>${fmt(best)}</b>.`, `Set the whole range to <b>${fmt(h)}</b>, since the new top hides what is below. Bars above take the max of their children. Tallest so far: <b>${fmt(best)}</b>.`],
        { down: i + 1, fresh: i, cols: [p[0], end(p)], tree: tree(), hit, lines: [4, 5, 6, 7, 8, 9, 10, 11, 12], calc: chips(true) });
    });
    if (JSON.stringify(result) !== JSON.stringify(answer)) throw new Error("segment tree differs from the simple heights");

    push(3, ["Xong", "Done"], [`Kết quả sau từng lần thả: <b>${all}</b>.`, `The result after each drop: <b>${all}</b>.`], { tree: tree() });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần hỏi hoặc ghi chỉ chạm khoảng <b>O(log n)</b> thanh. Cộng phần sắp xếp toạ độ: <b>O(n log n)</b> cả bài, bộ nhớ O(n).", "Each question or update touches only about <b>O(log n)</b> bars. With sorting the coordinates: <b>O(n log n)</b> in all, O(n) memory."], { tree: tree() });
    push(3, ["Điều nên nhớ", "What to remember"], ["“Hỏi max một đoạn” và “ghi một đoạn” là việc của <b>cây phân đoạn có dấu lười</b>. Toạ độ quá lớn thì chỉ giữ những điểm thật sự được nhắc tới.", "“Max over a range” plus “set a range” calls for a <b>segment tree with lazy marks</b>. If coordinates are huge, keep only the points that are really mentioned."], { tree: tree() });

    const x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map(end)), room = Math.max(high, ...P.map((p, i) => (i ? answer[i - 1] : 0) + p[1]));
    return { P, n, base, tops, coords, m, nodes, depth: Math.max(...nodes.map((q) => q[3])), x0, span: x1 - x0 + 1, room, before: P.map((_, i) => i ? answer[i - 1] : 0), answer, steps };
  },

  draw(st, g, { P, n, base, coords, m, nodes, depth, x0, span, room, before }) {
    const { W } = g, side = W >= 640, areaW = side ? W * .48 : W, tall = side ? 230 : 160, unit = Math.min(side ? 40 : 30, (areaW - 4) / span, tall / room), col = (i) => "g" + i % 5;
    // The input.
    const cw = Math.min(80, areaW / n);
    P.forEach((p, i) => g.box("p" + i, areaW / 2 + (i - (n - 1) / 2) * cw, 16, cw - 6, 26, { t: `[${p.join(", ")}]`, size: Math.min(15, cw * .24), c: col(i), fill: i < st.down ? "tint" : "none", on: st.hang === i || st.fresh === i, dim: i > st.down && !st.pts && st.hang !== i && .55, edge: 1.5 }));
    // The pile.
    const left = (areaW - span * unit) / 2, floor = 52 + room * unit, X = (x) => left + (x - x0) * unit;
    if (st.cols) g.box("cols", (X(st.cols[0]) + X(st.cols[1] + 1)) / 2, (44 + floor) / 2, (st.cols[1] - st.cols[0] + 1) * unit, floor - 44, { c: "red", fill: "none", dash: true, r: 0, layer: 0, edge: 1.5 });
    g.line("ground", Math.max(1, left - 12), floor + 1, Math.min(areaW - 1, left + span * unit + 12), floor + 1, { c: "ink", w: 2.5 });
    P.forEach((p, i) => {
      const s = p[1] * unit, down = i < st.down;
      if (!down && st.hang !== i) return;
      const bottom = down ? floor - base[i] * unit : 46 + s, hot = st.hang === i || st.fresh === i || st.mark?.includes(i);
      g.box("s" + i, X(p[0]) + s / 2, bottom - s / 2, s - 2, s - 2, { t: String(i + 1), size: Math.max(13, Math.min(24, s * .4)), r: 3, c: hot ? "red" : col(i), fill: "tint", on: hot });
    });
    if (st.land) g.line("land", left, floor - st.land * unit, left + span * unit, floor - st.land * unit, { c: "red", w: 2, dash: true, layer: 2 });
    // Column numbers: all of them when there is room, else the kept coordinates.
    const every = unit >= 17, ticks = every ? Array.from({ length: span }, (_, k) => x0 + k) : coords;
    ticks.forEach((x) => { const kept = st.pts && coords.includes(x); g.text("x" + x, X(x) + unit / 2, floor + 14, String(x), { size: 13, c: kept ? "red" : "soft", bold: kept }); });
    // The segment tree: one row of bars per level.
    const bw = side ? Math.min(74, (W - areaW - 50) / m) : (W - 2) / m, tx = side ? areaW + 50 + (W - areaW - 50 - m * bw) / 2 : (W - m * bw) / 2, rh = side ? 46 : 35, ty = side ? 44 : floor + 56;
    if (st.tree) {
      g.text("tn", tx + m * bw / 2, ty - 25, ["số trong thanh: chiều cao lớn nhất của đoạn", "number in a bar: greatest height in its range"], { size: side ? 14 : 13 });
      for (const [x, lo, hi, d] of nodes) {
        const hit = st.hit.includes(x), v = st.tree.top[x], wait = st.tree.lazy[x] && lo < hi;
        g.box("n" + x, tx + (lo + hi + 1) / 2 * bw, ty + 8 + d * rh, (hi - lo + 1) * bw - 4, rh - 8, { t: v + (wait ? " ↓" : ""), size: Math.min(side ? 18 : 16, bw * .5), c: hit ? "red" : v ? "g0" : "line", fill: hit || v ? "tint" : "pane", on: hit });
      }
      coords.forEach((x, k) => { const at = nodes.find((q) => q[1] === k && q[2] === k)[3], y = ty + 8 + depth * rh + rh / 2 + 6; if (at < depth) g.line("c" + k, tx + (k + .5) * bw, ty + 8 + at * rh + rh / 2 - 2, tx + (k + .5) * bw, y - 9, { w: 1, dash: true, dim: true }); g.text("cx" + k, tx + (k + .5) * bw, y, String(x), { size: 13 }); });
      g.text("cn", tx + m * bw / 2, ty + depth * rh + rh / 2 + 30, ["toạ độ được giữ", "coordinates kept"], { size: 13 });
    }
    g.text("end", 0, side ? Math.max(floor + 14, ty + depth * rh + rh / 2 + 30) : ty + depth * rh + rh / 2 + 30, "");
  },
};
