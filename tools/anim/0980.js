const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 980, Unique Paths III. A depth-first search walks a small grid, marks each visited square, backs up at dead ends and counts the routes that step on every free square once. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a backtracking maze visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 0, 0], [0, 0, -1, 0], [2, 0, 0, 0]]] },
    middle: { name: ["Đích ở giữa", "Flag in the middle"], input: [[[0, 0, 0], [0, 2, 0], [1, 0, 0]]] },
    none: { name: ["Không có đường nào", "No route at all"], input: [[[0, 1, 0], [0, 0, 2]]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), r = 2 + R(2), c = 3 + R(2), cells = Array(r * c).fill(0), pick = () => { let p; do p = R(r * c); while (cells[p]); return p; };
    cells[pick()] = 1; cells[pick()] = 2; for (let w = R(3); w > 0; w--) cells[pick()] = -1;
    return [Array.from({ length: r }, (_, i) => cells.slice(i * c, i * c + c))];
  },
  code: [
    "todo = number of cells that are not walls",
    "def dfs(r, c, left):",
    "    if grid[r][c] == END:",
    "        return 1 if left == 1 else 0",
    ["    grid[r][c] = WALL          # đánh dấu đã đi", "    grid[r][c] = WALL          # mark as visited"],
    "    total = sum(dfs(nr, nc, left - 1)",
    "                for (nr, nc) in open neighbours)",
    ["    grid[r][c] = saved         # lùi lại, gỡ dấu", "    grid[r][c] = saved         # back up, unmark"],
    "    return total",
    "return dfs(start, todo)",
  ],

  record([grid]) {
    const R = grid.length, C = grid[0].length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let s = 0, todo = 0; grid.forEach((row, r) => row.forEach((v, c) => { if (v !== -1) todo++; if (v === 1) s = r * C + c; }));
    const at = (p) => grid[Math.floor(p / C)][p % C], next = (p) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [Math.floor(p / C) + a, p % C + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < R && b < C && grid[a][b] !== -1).map(([a, b]) => a * C + b);
    const ends = [], path = [], KEEP = 9; let answer = 0, count = 0, early = null; const good = [];
    (function dfs(p) {
      path.push(p);
      if (at(p) === 2) { count++; const ok = path.length === todo; if (ok) { answer++; if (good.length < 6) good.push([...path]); } else early ||= [...path]; if (ends.length < KEEP) ends.push({ p: [...path], kind: ok ? "ok" : "early", found: answer }); }
      else { const go = next(p).filter((q) => !path.includes(q)); if (!go.length) { count++; if (ends.length < KEEP) ends.push({ p: [...path], kind: "stuck", found: answer }); } go.forEach(dfs); }
      path.pop();
    })(s);
    // Check with a table over (set of visited cells, current cell).
    const free = [...Array(R * C).keys()].filter((p) => at(p) !== -1), bit = new Map(free.map((p, i) => [p, 1 << i]));
    let now = new Map([[`${bit.get(s)},${s}`, 1]]);
    for (let k = 1; k < todo; k++) { const to = new Map(); for (const [key, w] of now) { const [m, p] = key.split(",").map(Number); if (at(p) === 2) continue; for (const q of next(p)) if (!(m & bit.get(q))) { const t = `${m | bit.get(q)},${q}`; to.set(t, (to.get(t) || 0) + w); } } now = to; }
    let sum = 0; for (const [key, w] of now) if (at(+key.split(",")[1]) === 2) sum += w; if (sum !== answer) throw new Error("table says " + sum);
    const pl = (k, one, many) => k === 1 ? `${k} ${one}` : `${k} ${many}`, free0 = R * C - todo;

    push(0, ["Một lưới nhỏ", "A small grid"], [`Đi từ <b>S</b> tới <b>cờ đích</b>, mỗi bước sang một ô kề cạnh. ${free0 ? "Ô sẫm là tường." : "Lưới này không có tường."}`, `Walk from <b>S</b> to the <b>flag</b>, one side-by-side square at a time. ${free0 ? "Dark squares are walls." : "This grid has no walls."}`]);
    push(0, ["Phải đi qua mọi ô trống", "Step on every free square"], answer ? [`Đường đi phải qua <b>đủ ${todo} ô, mỗi ô đúng một lần</b>. Đây là một đường như vậy. Hỏi có bao nhiêu đường?`, `The route must use <b>all ${todo} squares, each exactly once</b>. This is one such route. How many are there?`] : [`Đường đi phải qua <b>đủ ${todo} ô, mỗi ô đúng một lần</b>. Hỏi có bao nhiêu đường như vậy?`, `The route must use <b>all ${todo} squares, each exactly once</b>. How many such routes are there?`], answer ? { path: good[0], kind: "ok" } : {});
    push(1, ["Cộng dồn từ ô trên và ô trái?", "Add up from above and left?"], ["Cách đó chỉ đúng khi luôn đi xuống hoặc sang phải. Ở đây đi <b>bốn hướng</b>, và phải nhớ <b>đã qua những ô nào</b>.", "That only works when moves go down or right. Here we move <b>four ways</b> and must remember <b>which squares are used</b>."]);
    push(1, ["Cứ tới đích là được?", "Is reaching the flag enough?"], early ? [`Không. Đường này tới đích mà <b>còn bỏ sót ${todo - early.length} ô</b>, nên không tính.`, `No. This route gets there but <b>skips ${pl(todo - early.length, "square", "squares")}</b>, so it does not count.`] : ["Không. Tới đích mà <b>còn sót ô</b> thì không tính. Đích cũng không được đi ngang qua.", "No. Arriving with <b>squares left over</b> does not count, and we may not walk through the flag."], early ? { path: early, kind: "early" } : {});
    push(2, ["Thử hết, nhưng có trật tự", "Try everything, in order"], [`Đi sâu tới khi hết lối rồi <b>lùi lại</b> thử hướng khác. Lưới tối đa 20 ô nên thử hết vẫn kịp. Cần đủ <b>${todo} ô</b>.`, `Go deep until stuck, then <b>back up</b> and try another way. With at most 20 squares this is fast enough. We need <b>${todo} squares</b>.`], { path: [s], found: 0, lines: [0, 1] });
    const first = ends[0].p;
    for (let k = 2; k < first.length; k++) push(2, [`Bước ${k - 1}`, `Move ${k - 1}`], k === 2 ? ["Thử lần lượt: <b>xuống, lên, phải, trái</b>. Ô đã đi được đánh dấu để không giẫm lại.", "Try in turn: <b>down, up, right, left</b>. Visited squares are marked so we never step on them again."] : [`Đi tiếp vào ô trống đầu tiên. Còn <b>${todo - k} ô</b> phải qua.`, `Go on into the first free square. <b>${pl(todo - k, "square", "squares")}</b> still to visit.`], { path: first.slice(0, k), found: 0, lines: [4, 5] });
    ends.forEach(({ p, kind, found }, e) => {
      let m = 0; if (e) while (ends[e - 1].p[m] === p[m]) m++;
      const back = e ? [`Lùi về ô số ${m} rồi rẽ. `, `Back up to square ${m} and turn. `] : ["", ""], left = todo - p.length;
      const [t, x] = kind === "ok" ? [["Đủ ô: đếm 1", "All squares used: count it"], [`Tới đích ở bước cuối, <b>đủ ${todo} ô</b>. Có ${found} đường.`, `The flag comes last, with <b>all ${todo} squares</b> used. That makes ${found}.`]] : kind === "early" ? [["Tới đích quá sớm", "Too early at the flag"], [`Tới đích khi <b>còn ${left} ô</b>, không tính.`, `At the flag with <b>${pl(left, "square", "squares")} left</b>, so it does not count.`]] : [["Ngõ cụt", "Dead end"], [`Quanh đây không còn ô trống mà <b>còn ${left} ô</b> chưa qua.`, `No free square around, with <b>${pl(left, "square", "squares")} unvisited</b>.`]];
      push(2, t, [back[0] + x[0], back[1] + x[1]], { path: p, kind, turn: e ? m : undefined, found, lines: kind === "stuck" ? [6, 7] : [2, 3] });
    });
    if (count > ends.length) push(2, [`Còn ${count - ends.length} nhánh nữa`, `${pl(count - ends.length, "branch", "branches")} to go`], ["Làm <b>y như vậy</b> cho tới khi lùi hẳn về S mà không còn hướng nào.", "Carry on <b>the same way</b> until we are back at S with no direction left."], { path: [s], found: answer, lines: [5, 6, 7, 8] });
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer ? [`Thử ${count} nhánh, có <b>${answer} đường</b> đi đủ mọi ô${answer > good.length ? `. Hình vẽ ${good.length} đường đầu` : ""}.`, `Out of ${pl(count, "branch", "branches")}, <b>${pl(answer, "route uses", "routes use")}</b> every square${answer > good.length ? `. The first ${good.length} are shown` : ""}.`] : [`Thử ${count === 1 ? "nhánh duy nhất" : `cả ${count} nhánh`}, <b>không đường nào</b> đi đủ mọi ô.`, `Out of ${pl(count, "branch", "branches")}, <b>none</b> uses every square.`], { all: true, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bước có tối đa 3 hướng mới, nên xấu nhất là <b>O(3^k)</b> với k ô trống. Bộ nhớ <b>O(k)</b> cho đường đang đi.", "Each step has at most 3 new directions, so the worst case is <b>O(3^k)</b> for k free squares. Memory is <b>O(k)</b> for the current route."], { all: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Quay lui gồm ba nhịp: <b>đánh dấu, đi tiếp, gỡ dấu</b>. Quên gỡ dấu là các nhánh sau thiếu ô.", "Backtracking has three beats: <b>mark, go on, unmark</b>. Forget to unmark and later branches lose squares."], { all: true });
    return { answer, steps, grid, R, C, todo, good };
  },

  draw(st, g, { grid, R, C, todo, good }) {
    const { W } = g, side = W > 640, s = Math.min(side ? 64 : 58, (W - 24) / C, 210 / R), H = 222;
    g.text("floor", 0, H + 44, "");
    const board = (key, cx, cy, s, path, kind, mini) => {
      const X = (p) => cx + (p % C - (C - 1) / 2) * s, Y = (p) => cy + (Math.floor(p / C) - (R - 1) / 2) * s, col = { ok: "g2", early: "red", stuck: "red" }[kind] || "g0";
      grid.forEach((row, r) => row.forEach((v, c) => {
        const p = r * C + c, k = path ? path.indexOf(p) : -1, last = k >= 0 && k === path.length - 1, turn = !mini && st.turn && k === st.turn - 1;
        g.box(`${key}c${p}`, X(p), Y(p), s - (mini ? 2 : 5), s - (mini ? 2 : 5), { t: "", r: mini ? 2 : 7, c: v === -1 ? "soft" : k >= 0 ? turn ? "g1" : last ? col : "g0" : "line", fill: v === -1 ? "solid" : k >= 0 ? "tint" : "pane", on: !mini && (last || turn), dim: v === -1 ? .55 : undefined });
        if (mini) return;
        if (v === 1) g.text(`${key}s`, X(p) - s / 2 + 13, Y(p) - s / 2 + 15, "S", { size: 15, bold: true, layer: 2 });
        if (v === 2) g.text(`${key}e`, X(p) - s / 2 + 14, Y(p) - s / 2 + 15, "⚑", { size: 17, bold: true, c: "g3", layer: 2 });
        if (k >= 0) g.text(`${key}k${p}`, X(p) + s / 2 - 13, Y(p) + s / 2 - 13, k + 1, { size: 14, bold: true, c: last ? col : "g0", layer: 2 });
      }));
      if (path) path.slice(1).forEach((p, k) => g.line(`${key}l${k}`, X(path[k]), Y(path[k]), X(p), Y(p), { c: mini ? "g2" : kind ? col : "g0", w: mini ? 2.5 : 4, arrow: !mini && k === path.length - 2, layer: 1 }));
    };
    if (st.all && good.length) {
      const per = side ? good.length : Math.min(good.length, 3), rows = Math.ceil(good.length / per), z = Math.min(side ? 40 : 34, (W - 10) / per / (C + .6), (rows > 1 ? 104 : 190) / R);
      good.forEach((p, i) => { const r = Math.floor(i / per), inRow = Math.min(per, good.length - r * per); board("m" + i, W / 2 + (i % per - (inRow - 1) / 2) * z * (C + .6), 8 + R * z / 2 + r * (R * z + 14) + (rows > 1 ? 0 : (200 - R * z) / 2), z, p, "ok", true); });
      return;
    }
    board("b", W / 2, 4 + R * s / 2, s, st.path, st.kind);
    if (st.found !== undefined) {
      const y = H + 22, w = side ? 190 : 150;
      g.box("n1", W / 2 - w / 2 - 5, y, w, 36, { t: [`đã qua ${st.path.length}/${todo} ô`, `${st.path.length}/${todo} squares`], size: 15, bold: true, c: "g0", fill: "pane" });
      g.box("n2", W / 2 + w / 2 + 5, y, w, 36, { t: [`đường đúng: ${st.found}`, `routes: ${st.found}`], size: 15, bold: true, c: "g2", fill: "tint", on: st.kind === "ok" });
    }
  },
};
