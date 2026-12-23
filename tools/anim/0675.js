const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 675, Cut Off Trees for Golf Event. A walker visits trees on a grid from shortest to tallest, and before each walk a breadth-first search spreads distances around the blocked cells. Viewers play, pause, step or scrub, switch language, change speed and try random forests. It reads like a BFS shortest path grid visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 4, 1, 1, 6], [0, 0, 0, 1, 0], [3, 1, 2, 1, 1], [1, 0, 1, 5, 1]]] },
    ring: { name: ["Ví dụ của đề", "LeetCode example"], input: [[[1, 2, 3], [0, 0, 4], [7, 6, 5]]] },
    stuck: { name: ["Không tới được", "Out of reach"], input: [[[1, 2, 3], [0, 0, 0], [7, 6, 5]]] },
  },
  random() {
    const R = (k) => Math.floor(Math.random() * k), rows = 3 + R(2), cols = 4 + R(2), f = Array.from({ length: rows }, () => Array.from({ length: cols }, () => R(5) ? 1 : 0));
    f[0][0] = 1;
    const h = [2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - .5).slice(0, 3 + R(3));
    for (const v of h) { let r, c; do { r = R(rows); c = R(cols); } while (f[r][c] > 1 || !r && !c); f[r][c] = v; }
    return [f];
  },
  code: [
    ["trees = sorted((h, r, c) for every tree)    # thấp trước", "trees = sorted((h, r, c) for every tree)    # shortest first"],
    "total, r, c = 0, 0, 0",
    "for _, tr, tc in trees:",
    "    d = steps(r, c, tr, tc)",
    "    if d < 0: return -1",
    "    total += d",
    "    r, c = tr, tc",
    "return total",
    "",
    ["def steps(...):    # BFS: loang từng lớp, tránh ô 0", "def steps(...):    # BFS: layer by layer, never through a 0"],
    "    queue = deque([(sr, sc, 0)])",
    ["    # lấy ô đầu hàng, thêm các ô kề chưa thăm", "    # take the front cell, add unvisited neighbours"],
  ],

  record([forest]) {
    const R = forest.length, C = forest[0].length, steps = [], id = (r, c) => r * C + c, H = (i) => forest[Math.floor(i / C)][i % C], N = R * C;
    const trees = [...Array(N).keys()].filter((i) => H(i) > 1).sort((a, b) => H(a) - H(b)), T = trees.length;
    const S = (v) => `${v} step${v === 1 ? "" : "s"}`;
    const near = (i) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [Math.floor(i / C) + a, i % C + b]).filter(([r, c]) => r >= 0 && c >= 0 && r < R && c < C && forest[r][c] !== 0).map(([r, c]) => id(r, c));
    const bfs = (s) => { const d = { [s]: 0 }, prev = {}, q = [s]; for (const x of q) for (const y of near(x)) if (d[y] === undefined) { d[y] = d[x] + 1; prev[y] = x; q.push(y); } return { d, prev }; };
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, me: 0, cut: [], legs: [], ...extra });
    const clip = (d, m) => Object.fromEntries(Object.entries(d).filter(([, v]) => v <= m));

    // Walk first, tell afterwards.
    const legs = [], solve = [], cut = [], info = [];
    let me = 0, total = 0, stuck = false;
    const say = (title, text, extra = {}) => solve.push([title, text, { me, cut: [...cut], legs: [...legs], calc: [{ c: "g1", t: [`Tổng: <strong>${total}</strong> bước`, `Total: <strong>${S(total)}</strong>`] }], ...extra }]);
    trees.forEach((goal, q) => {
      if (stuck) return;
      const { d, prev } = bfs(me), h = H(goal), D = d[goal];
      info.push({ from: me, goal, D });
      if (D === undefined) {
        stuck = true;
        say([`Không tới được cây ${h}`, `Tree ${h} cannot be reached`], ["Đã loang hết mọi ô đi tới được mà không gặp cây này. Thứ tự là bắt buộc nên không thể bỏ qua nó: trả về <b>-1</b>.", "The search has filled every reachable cell without meeting this tree. The order is forced, so it cannot be skipped: return <b>-1</b>."], { goal, dist: d, lines: [2, 3, 4, 9, 10, 11] });
        return;
      }
      if (D && !q) {
        say(["Loang ra một lớp: khoảng cách 1", "Spread one layer: distance 1"], [`Cây thấp nhất cao ${h}. Từ chỗ đứng, ghi <b>1</b> vào các ô kề đi được. Đó là những ô tới được sau 1 bước.`, `The shortest tree is ${h} tall. From where we stand, write <b>1</b> in the open neighbours: the cells one step away.`], { goal, dist: clip(d, 1), lines: [2, 3, 9, 10] });
        if (D > 3) say(["Lớp sau nối tiếp lớp trước", "Each layer grows from the last"], ["Mỗi ô mới lấy số của ô kề nó cộng 1. Ô <b>0</b> chặn đường nên sóng phải vòng qua. Đi xuyên qua cây chưa chặt thì được.", "Each new cell takes its neighbour's number plus 1. Cells with <b>0</b> block the way, so the wave goes around. Walking through uncut trees is allowed."], { goal, dist: clip(d, Math.floor(D / 2) + 1), lines: [9, 10, 11] });
      }
      if (D) say([`Tới cây ${h}: ngắn nhất ${D} bước`, `Tree ${h}: ${S(D)} at best`], [q ? `Cây tiếp theo cao ${h}. Loang lại từ đầu, từ chỗ đang đứng. Sóng chạm cây ở lớp <b>${D}</b>, nên không thể đi ngắn hơn.` : `Sóng chạm cây ở lớp <b>${D}</b>. Vì loang theo từng lớp, không thể có đường ngắn hơn.`, q ? `The next tree is ${h} tall. Search afresh from where we stand. The wave meets it in layer <b>${D}</b>, so no shorter walk exists.` : `The wave meets the tree in layer <b>${D}</b>. Since it grows layer by layer, no shorter walk exists.`], { goal, dist: clip(d, D), lines: [2, 3, 9, 10, 11] });
      const path = [goal];
      while (path[0] !== me) path.unshift(prev[path[0]]);
      me = goal; total += D; cut.push(goal); legs.push(D);
      say(D ? [`Đi ${D} bước rồi chặt cây ${h}`, `Walk ${S(D)}, cut tree ${h}`] : [`Cây ${h} ở ngay chỗ đứng`, `Tree ${h} is right here`], D ? [`Tổng giờ là <b>${total}</b>. ${q < T - 1 ? "Cây đã chặt thành đất trống, và chỗ này là <b>điểm xuất phát</b> cho lần đi sau." : "Đây là cây cuối cùng: xong việc."}`, `The total is now <b>${total}</b>. ${q < T - 1 ? "The cut tree becomes open ground, and this is the <b>starting point</b> of the next walk." : "That was the last tree: the job is done."}`] : ["Không cần bước nào. Chặt nó luôn.", "No step is needed. Just cut it."], { path, lines: [5, 6] });
    });
    const answer = stuck ? -1 : total;

    push(0, ["Chặt hết cây trong sân", "Cut every tree in the field"], ["Ô <b>0</b> không đi được, ô trống là đất, ô tròn là cây kèm chiều cao. Bắt đầu ở góc trên bên trái, mỗi bước sang một ô kề.", "Cells with <b>0</b> are blocked, empty ones are ground, circles are trees with their height. Start at the top left and move one cell per step."]);
    push(0, ["Thấp chặt trước, cao chặt sau", "Shortest first, tallest last"], T ? [`Thứ tự bắt buộc: <b>${trees.slice(0, 8).map(H).join(", ")}</b>. Hỏi tổng số bước ít nhất, hoặc -1 nếu có cây không tới được.`, `The order is fixed: <b>${trees.slice(0, 8).map(H).join(", ")}</b>. Find the fewest steps in total, or -1 if some tree is out of reach.`] : ["Phải chặt theo chiều cao tăng dần. Sân này không có cây nào.", "Trees must be cut in order of height. This field has none."], { order: true });
    const d0 = bfs(0).d, close = trees.filter((i) => d0[i] !== undefined).sort((a, b) => d0[a] - d0[b])[0];
    push(1, ["Chặt cây gần nhất trước?", "Cut the nearest tree first?"], close !== undefined && close !== trees[0] && d0[close] < (d0[trees[0]] ?? 1e9) ? [`Cây gần nhất là cây ${H(close)}, chỉ cách ${d0[close]} bước. Nhưng cây <b>${H(trees[0])}</b> thấp hơn nên phải chặt trước. Đề <b>không cho chọn thứ tự</b>.`, `The nearest is tree ${H(close)}, only ${S(d0[close])} away. But tree <b>${H(trees[0])}</b> is shorter and must go first. We <b>cannot choose the order</b>.`] : ["Có thể đường đi sẽ ngắn hơn, nhưng đề <b>không cho chọn thứ tự</b>: luôn là cây thấp nhất còn lại.", "That might make a shorter walk, but we <b>cannot choose the order</b>: it is always the shortest tree left."], { order: true, goal: close, near: true });
    const man = (a, b) => Math.abs(Math.floor(a / C) - Math.floor(b / C)) + Math.abs(a % C - b % C), bent = info.find((x) => x.D === undefined || x.D > man(x.from, x.goal));
    push(1, ["Đếm hàng và cột là đủ?", "Just count rows and columns?"], bent ? [`Theo hàng và cột, ${bent.from ? `từ cây ${H(bent.from)}` : "từ góc xuất phát"} tới cây ${H(bent.goal)} chỉ cần ${man(bent.from, bent.goal)} bước. Nhưng các ô 0 chắn đường: thật ra ${bent.D === undefined ? "<b>không tới được</b>" : `cần <b>${bent.D}</b> bước`}.`, `By rows and columns, ${bent.from ? `tree ${H(bent.from)}` : "the start corner"} to tree ${H(bent.goal)} takes just ${S(man(bent.from, bent.goal))}. But the 0 cells are in the way: in truth ${bent.D === undefined ? "it <b>cannot be reached</b>" : `it takes <b>${bent.D}</b>`}.`] : ["Ở sân này thì đúng. Nhưng khi có ô 0 chắn đường, phải <b>đi vòng</b>, và số bước sẽ lớn hơn.", "In this field it works. But when 0 cells stand in the way we must <b>go around</b>, and that takes more steps."], bent ? { me: bent.from, goal: bent.goal, straight: true } : {});
    push(2, ["Chia thành từng chặng", "Split it into legs"], ["Thứ tự đã cố định, cây đã chặt không cản ai. Nên tổng ngắn nhất là <b>tổng các chặng ngắn nhất</b> giữa hai cây liên tiếp.", "The order is fixed and a cut tree blocks nobody. So the shortest total is the <b>sum of the shortest legs</b> between consecutive trees."], { order: true, lines: [0, 1] });
    push(2, ["Mỗi chặng: loang BFS", "Each leg: a BFS wave"], ["Mọi bước đều dài như nhau, nên loang từng lớp từ chỗ đứng. Lớp đầu tiên chạm cây chính là <b>số bước ít nhất</b>.", "All steps cost the same, so spread layer by layer from where we stand. The layer that first touches the tree is <b>the fewest steps</b>."], { order: true, goal: trees[0], lines: [9, 10, 11] });
    for (const [a, b, c] of solve) push(2, a, b, c);
    const end = { me, cut: [...cut], legs: [...legs], goal: stuck ? trees[cut.length] : undefined };
    push(3, stuck ? ["Kết quả: -1", "Result: -1"] : [`Kết quả: ${total} bước`, `Result: ${S(total)}`], stuck ? [`Cây ${H(trees[cut.length])} bị các ô 0 ngăn cách hoàn toàn, nên không thể chặt hết: <b>-1</b>.`, `Tree ${H(trees[cut.length])} is completely cut off by 0 cells, so the job cannot be finished: <b>-1</b>.`] : T ? [`${legs.join(" + ")}${T > 1 ? ` = <b>${total}</b>` : ""}. Mỗi số là một chặng tới cây tiếp theo.`, `${legs.join(" + ")}${T > 1 ? ` = <b>${total}</b>` : ""}. Each number is one leg to the next tree.`] : ["Không có cây nào nên không phải đi bước nào: <b>0</b>.", "With no trees there is nothing to walk: <b>0</b>."], { ...end, lines: [stuck ? 4 : 7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cây một lần BFS qua tối đa R · C ô. Với T cây: thời gian <b>O(T · R · C)</b>, bộ nhớ <b>O(R · C)</b>.", "One BFS per tree over at most R · C cells. With T trees: <b>O(T · R · C)</b> time and <b>O(R · C)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thứ tự bắt buộc biến một bài toán lớn thành <b>nhiều đường đi ngắn nhất độc lập</b>. Lưới có bước dài bằng nhau thì dùng BFS.", "A forced order turns one big problem into <b>many independent shortest paths</b>. On a grid with equal steps, use BFS."], end);
    return { forest, R, C, trees, H, answer, steps };
  },

  draw(st, g, { R, C, trees, H }) {
    const { W } = g, side = W > 700, T = trees.length, gw = side ? W - 270 : W, c = Math.min(side ? 62 : 58, (gw - 6) / C, 250 / R), x0 = side ? (W - 260 - c * C) / 2 : (W - c * C) / 2, X = (i) => x0 + (i % C + .5) * c, Y = (i) => 6 + (Math.floor(i / C) + .5) * c, bottom = 6 + R * c;
    for (let i = 0; i < R * C; i++) {
      const h = H(i), cut = st.cut.includes(i), d = st.dist?.[i];
      g.box("c" + i, X(i), Y(i), c - 3, c - 3, { t: h === 0 ? "0" : "", size: c * .34, c: h === 0 ? "soft" : d !== undefined ? "g1" : "line", fill: h === 0 ? "solid" : d !== undefined ? "tint" : "pane", r: 5 });
      if (h > 1) g.box("t" + i, X(i), Y(i) - (d !== undefined ? c * .06 : 0), c * .58, c * .58, { t: h, size: c * .32, r: c / 2, c: cut ? "line" : i === st.goal ? "g3" : "g2", fill: cut ? "none" : "tint", on: i === st.goal, dash: cut, dim: cut ? .5 : 0, layer: 1 });
      if (d !== undefined) g.text("d" + i, X(i) + c * .33, Y(i) + c * .32, String(d), { size: Math.max(13, c * .25), bold: true, c: "g1" });
    }
    // Short arrows across the cell borders, so the numbers in the cells stay readable.
    (st.path || []).slice(1).forEach((b, k) => {
      const a = st.path[k], f = .3;
      g.line("p" + k, X(a) + (X(b) - X(a)) * f, Y(a) + (Y(b) - Y(a)) * f, X(b) - (X(b) - X(a)) * f, Y(b) - (Y(b) - Y(a)) * f, { c: "red", w: 4, arrow: true, layer: 2 });
    });
    if (st.straight) {
      const mid = Math.floor(st.me / C) * C + st.goal % C;
      g.line("s1", X(st.me), Y(st.me), X(mid), Y(mid), { c: "g3", w: 4, dash: true, layer: 2 });
      g.line("s2", X(mid), Y(mid), X(st.goal), Y(st.goal), { c: "g3", w: 4, dash: true, layer: 2 });
    }
    g.box("me", X(st.me), Y(st.me), c - 1, c - 1, { c: "red", fill: "none", on: true, r: 8, layer: 2 });
    // The cutting order, with the length of every leg walked so far.
    const lx = side ? x0 + c * C + 50 : 0, ly = side ? 18 : bottom + 22;
    if (T) g.text("ord", side ? lx : 4, ly, ["Thứ tự chặt (thấp đến cao)", "Cutting order (short to tall)"], { a: "start", size: 15, bold: true, c: "ink" });
    const step = side ? Math.min(40, 220 / Math.max(T, 1)) : Math.min(56, (W - 8) / Math.max(T, 1)), s = side ? Math.min(32, step - 6) : Math.min(34, step - 6);
    trees.forEach((t, k) => {
      const x = side ? lx + 20 : 4 + (k + .5) * step, y = side ? ly + 32 + k * step : ly + 32, done = st.legs[k] !== undefined, goal = st.goal === t;
      g.box("o" + k, x, y, s, s, { t: H(t), size: s * .5, r: s / 2, c: goal ? "g3" : done ? "line" : "g2", fill: done ? "none" : "tint", on: goal, dash: done });
      if (done) g.text("l" + k, side ? x + 30 : x, side ? y : y + 30, side ? [`${st.legs[k]} bước`, `${st.legs[k]} step${st.legs[k] === 1 ? "" : "s"}`] : `+${st.legs[k]}`, { a: side ? "start" : "middle", size: 15, bold: true, c: "g1" });
      else if (goal && side) g.text("l" + k, x + 30, y, st.near ? ["gần nhất", "the nearest"] : ["cây đang nhắm", "the target"], { a: "start", size: 15, bold: true, c: "g3" });
    });
    const y = side ? Math.max(bottom, ly + 32 + T * step) + 16 : ly + 88;
    const kx = side ? x0 + c * C / 2 : W / 2;
    g.text("key", kx, y, ["khung đỏ: chỗ đang đứng", "red frame: where we stand"], { size: 14, c: "red" });
    g.text("floor", 0, y + 6, "");
  },
};
