const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 803, Bricks Falling When Hit. A wall of bricks hangs from a roof, the hits are played backwards like a film, and every restored brick joins loose groups to the roof again. Viewers play, pause, step or scrub, switch language, change speed and try random walls. It reads like a union-find visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 0, 1, 0], [1, 1, 1, 1, 0], [0, 0, 1, 0, 0], [0, 1, 1, 1, 0]], [[1, 3], [2, 0], [1, 0], [0, 3]]] },
    leet: { name: ["Ví dụ của đề", "LeetCode example"], input: [[[1, 0, 0, 0], [1, 1, 1, 0]], [[1, 0]]] },
    ring: { name: ["Bức tường vòng", "A ring"], input: [[[1, 1, 1, 1], [1, 0, 0, 1], [1, 1, 1, 1]], [[0, 0], [0, 3], [0, 1]]] },
  },
  random() {
    const pick = (n) => Math.floor(Math.random() * n), R = 3 + pick(2), C = 4 + pick(2), grid = Array.from({ length: R }, () => Array.from({ length: C }, () => Math.random() < .68 ? 1 : 0));
    grid[0][pick(C)] = 1;
    // Only bricks held by the roof, as in a real wall.
    const ok = new Set(), go = (r, c) => { if (grid[r]?.[c] !== 1 || ok.has(r * C + c)) return; ok.add(r * C + c); go(r + 1, c); go(r - 1, c); go(r, c + 1); go(r, c - 1); };
    for (let c = 0; c < C; c++) go(0, c);
    const wall = grid.map((row, r) => row.map((_, c) => ok.has(r * C + c) ? 1 : 0)), all = wall.flatMap((row, r) => row.map((v, c) => [Math.random() - (v && r < 2 ? .5 : 0), r, c]));
    return [wall, all.sort((x, y) => x[0] - y[0]).slice(0, 3 + pick(2)).sort(() => Math.random() - .5).map(([, r, c]) => [r, c])];
  },
  code: [
    ["for r, c in hits: g[r][c] = 0      # gỡ hết các viên bị đập", "for r, c in hits: g[r][c] = 0      # take out every hit brick"],
    ["for r, c in bricks(g):             # nối với hàng xóm, hàng 0 nối với mái", "for r, c in bricks(g):             # join neighbours; row 0 joins the roof"],
    "    connect(r, c)",
    "for i in reversed(range(len(hits))):",
    "    r, c = hits[i]",
    ["    if grid[r][c] == 0: continue   # đập vào chỗ trống", "    if grid[r][c] == 0: continue   # it struck empty space"],
    ["    before = size[find(roof)]      # số viên dính mái", "    before = size[find(roof)]      # bricks held by the roof"],
    "    g[r][c] = 1; connect(r, c)",
    "    after = size[find(roof)]",
    ["    result[i] = max(0, after - before - 1)   # trừ chính viên này", "    result[i] = max(0, after - before - 1)   # not counting itself"],
    "return result",
  ],

  record([grid, hits]) {
    const R = grid.length, C = grid[0].length, N = R * C, H = hits.length, steps = [], bricks = (x) => `${x} brick${x === 1 ? "" : "s"}`;
    const next = (k) => { const r = k / C | 0, c = k % C; return [r + 1 < R ? k + C : -1, r ? k - C : -1, c + 1 < C ? k + 1 : -1, c ? k - 1 : -1].filter((x) => x >= 0); };
    const start = grid.flat(), total = start.filter(Boolean).length, spot = hits.map(([r, c]) => r * C + c);
    // Flood from the roof: the independent answer, and the picture of the plain method.
    const flood = (g) => { const seen = [...Array(C).keys()].filter((k) => g[k]); for (let q = 0; q < seen.length; q++) for (const y of next(seen[q])) if (g[y] && !seen.includes(y)) seen.push(y); return seen; };
    const truth = [], films = [];
    { const g = [...start]; spot.forEach((k) => { const was = flood(g); g[k] = 0; const now = flood(g), fell = was.filter((x) => x !== k && !now.includes(x)); films.push({ g: [...g], fell, now }); fell.forEach((x) => { g[x] = 0; }); truth.push(fell.length); }); }

    const kind = (g, held) => g.map((v, k) => v ? held.includes(k) ? "held" : "loose" : "");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cells: kind(start, flood(start)), holes: {}, words: {}, res: null, now: -1, calc: [], ...extra });
    const gone = (m) => Object.fromEntries(spot.slice(0, m).map((k, i) => [k, i + 1])), marks = gone(H), list = (x) => x.length > 12 ? `[${x.slice(0, 12).join(", ")}, …]` : `[${x.join(", ")}]`;

    push(0, ["Bức tường treo dưới mái", "A wall hanging from a roof"], [`${total} viên gạch. Một viên đứng vững nếu nó chạm mái, hoặc nối <b>cạnh kề cạnh</b> với một viên đứng vững khác.`, `${bricks(total)}. A brick stays up if it touches the roof, or is joined <b>side by side</b> to another brick that stays up.`]);
    push(0, [H === 1 ? "Một cú đập" : `${H} cú đập theo thứ tự`, H === 1 ? "One hit" : `${H} hits, in order`], ["Số đỏ là thứ tự đập. Mỗi cú đập phá một ô. Sau đó viên nào <b>mất đường nối tới mái</b> thì rơi và biến mất.", "Red numbers give the order. Each hit destroys one cell. Then every brick that <b>lost its link to the roof</b> falls and is gone."], { words: marks, res: Array(H).fill(null) });
    const j = truth.indexOf(Math.max(...truth)), film = films[j];
    push(0, [`Cú đập ${j + 1}: ${truth[j]} viên rơi`, `Hit ${j + 1}: ${bricks(truth[j])} fall${truth[j] === 1 ? "s" : ""}`], truth[j] ? [`Các viên có mũi tên ↓ không còn đường nào lên mái nên rơi hết: <b>${truth[j]}</b>. Viên bị đập không tính.`, `The bricks marked ↓ have no way up to the roof any more, so they all fall: <b>${truth[j]}</b>. The hit brick itself is not counted.`] : ["Cú đập này không làm viên nào mất đường lên mái, nên không viên nào rơi. Viên bị đập không tính.", "This hit cuts no other brick off from the roof, so none falls. The hit brick itself is not counted."], { cells: film.g.map((v, k) => film.fell.includes(k) ? "fall" : v ? film.now.includes(k) ? "held" : "loose" : ""), holes: gone(j + 1), now: j, res: truth.map((x, i) => i <= j ? x : null) });
    push(0, ["Trả về số viên rơi sau mỗi cú", "Return the count for every hit"], [`Đáp án là một dãy, mỗi cú đập một số: <b>${list(truth)}</b>.`, `The answer is a list with one number per hit: <b>${list(truth)}</b>.`], { words: marks, res: truth });

    const last = films[0], order = Object.fromEntries(last.now.map((k, i) => [k, i + 1]));
    push(1, ["Sau mỗi cú, dò lại từ mái?", "Search from the roof after each hit?"], [`Sau cú 1 phải lần từ mái qua ${last.now.length} viên còn vững, theo số ghi trong gạch. <b>Cú nào cũng phải lần lại</b>. Tường 200 × 200 với 40.000 cú có thể tốn tới cỡ <b>1 tỉ</b> lượt xem ô.`, `After hit 1 we walk from the roof through ${bricks(last.now.length)}, as numbered inside them. <b>Every hit needs a new walk</b>. A 200 × 200 wall with 40,000 hits can cost around <b>1 billion</b> cell visits.`], { cells: kind(last.g.map((v, k) => last.fell.includes(k) ? 0 : v), last.now), holes: gone(1), words: order, scan: true });
    push(1, ["Union-find chỉ biết gộp", "Union-find can only merge"], ["Có cấu trúc nhớ nhóm rất nhanh: <b>union-find</b>. Nhưng nó chỉ gộp hai nhóm làm một, còn mỗi cú đập lại có thể <b>tách</b> một nhóm ra. Nó không biết tách.", "There is a very fast way to track groups: <b>union-find</b>. But it only merges two groups into one, while a hit may <b>split</b> a group. It cannot split."], { words: marks });

    // The real run: union-find with a roof node that counts bricks only.
    const roof = N, parent = [...Array(N + 1).keys()], size = Array(N + 1).fill(1); size[roof] = 0;
    const find = (x) => { while (parent[x] !== x) x = parent[x] = parent[parent[x]]; return x; };
    const union = (x, y) => { x = find(x); y = find(y); if (x === y) return; if (size[x] < size[y]) [x, y] = [y, x]; parent[y] = x; size[x] += size[y]; };
    const g = [...start]; for (const k of spot) g[k] = 0;
    const connect = (k) => { if (k < C) union(k, roof); for (const y of next(k)) if (g[y]) union(k, y); };
    const held = () => g.map((v, k) => k).filter((k) => g[k] && find(k) === find(roof));
    const out = Array(H).fill(null);
    const chips = () => { const free = {}; g.forEach((v, k) => { if (v && find(k) !== find(roof)) free[find(k)] = size[find(k)]; }); const f = Object.values(free).sort((x, y) => y - x).slice(0, 6).join(", "); return [{ c: "g0", t: [`dính mái: <strong>${size[find(roof)]}</strong> viên`, `on the roof: <strong>${size[find(roof)]}</strong>`] }, { c: "g1", t: [`nhóm rời: <strong>${f || "không có"}</strong>`, `loose groups: <strong>${f || "none"}</strong>`] }]; };
    const now = (extra) => ({ cells: kind(g, held()), res: [...out], calc: chips(), ...extra });

    push(2, ["Tua ngược cuốn phim", "Play the film backwards"], ["Tua ngược thì mỗi cú đập thành một lần <b>đặt gạch trở lại</b>. Đặt gạch chỉ làm các nhóm <b>gộp vào nhau</b>, đúng việc union-find làm giỏi.", "Backwards, every hit becomes <b>putting a brick back</b>. Adding a brick only <b>merges</b> groups, exactly what union-find is good at."], { words: marks });
    push(2, ["Bắt đầu từ cảnh cuối: gỡ hết", "Start at the end: all hits done"], ["Gỡ mọi viên sẽ bị đập. Những viên khác cứ <b>để nguyên tại chỗ</b>, kể cả khi chúng không còn dính mái.", "Take out every brick that gets hit. All others <b>stay where they are</b>, even if nothing holds them to the roof."], { cells: g.map((v) => v ? "plain" : ""), holes: marks, res: [...out], lines: [0] });
    g.forEach((v, k) => { if (v) connect(k); });
    push(2, ["Gom nhóm phần còn lại", "Group what is left"], [`Viên kề nhau vào chung nhóm, viên ở hàng trên cùng vào nhóm của <b>mái</b>. Nhóm mái đang có <b>${size[find(roof)]} viên</b>.`, `Neighbours share a group, and the top row joins the <b>roof</b>'s group. The roof group has <b>${bricks(size[find(roof)])}</b>.`], now({ holes: marks, lines: [1, 2] }));
    for (let i = H - 1; i >= 0; i--) {
      const k = spot[i];
      if (!start[k]) {
        out[i] = 0;
        push(2, [`Cú ${i + 1}: đập vào chỗ trống`, `Hit ${i + 1}: it struck empty space`], ["Ô này <b>không có gạch từ đầu</b>, nên không có gì để đặt lại. Kết quả là 0.", "This cell <b>never had a brick</b>, so there is nothing to put back. The result is 0."], now({ holes: gone(i + 1), now: i, lines: [3, 4, 5] }));
        continue;
      }
      const was = held(), before = size[find(roof)], c0 = chips(), pic = kind(g, was);
      pic[k] = "back";
      push(2, [`Đặt lại viên ${i + 1}`, `Put brick ${i + 1} back`], [`Trước khi nối, nhóm mái có <b>${before} viên</b>. Giờ xem viên này nối được với những ai.`, `Before joining, the roof group has <b>${bricks(before)}</b>. Now see whom this brick connects.`], { cells: pic, holes: gone(i), words: { [k]: i + 1 }, res: [...out], now: i, calc: c0, unlinked: true, lines: [3, 4, 6] });
      g[k] = 1; connect(k);
      const all = held(), after = size[find(roof)], fresh = all.filter((x) => x !== k && !was.includes(x)), up = all.includes(k);
      out[i] = Math.max(0, after - before - 1);
      if (fresh.length !== out[i]) throw new Error("newly held bricks differ from the size formula");
      const cells = kind(g, all); fresh.forEach((x) => { cells[x] = "join"; }); cells[k] = "back";
      push(2, up ? [`Cú ${i + 1}: ${after} − ${before} − 1 = ${out[i]}`, `Hit ${i + 1}: ${after} − ${before} − 1 = ${out[i]}`] : [`Cú ${i + 1}: viên này không dính mái`, `Hit ${i + 1}: this brick is not held`], !up ? ["Nhóm mái không lớn thêm. Lúc bị đập, viên này đã không còn dính mái, nên cú đập đó <b>không làm rơi viên nào</b>.", "The roof group does not grow. When this cell was hit, its brick was no longer held, so that hit <b>dropped nothing</b>."]
        : out[i] ? [`Nhóm mái tăng từ ${before} lên ${after}. Trừ chính viên vừa đặt, còn <b>${out[i]} viên</b> nhờ nó mà dính mái. Đập nó thì đúng ${out[i]} viên đó rơi.`, `The roof group grows from ${before} to ${after}. Without the brick itself, <b>${bricks(out[i])}</b> ${out[i] === 1 ? "is" : "are"} held thanks to it. Hitting it drops exactly ${out[i] === 1 ? "that one" : `those ${out[i]}`}.`]
        : ["Nhóm mái chỉ thêm đúng viên vừa đặt. Không ai nhờ nó mới dính mái, nên <b>0 viên rơi</b>.", "The roof group gains only the brick itself. Nobody else needs it to hang on, so <b>0 bricks fall</b>."], { cells, holes: gone(i), words: { [k]: i + 1 }, res: [...out], now: i, calc: chips(), lines: [7, 8, 9] });
    }
    if (JSON.stringify(out) !== JSON.stringify(truth)) throw new Error("backwards run differs from the forward simulation");
    const end = { cells: kind(g, held()), words: marks, res: [...out] };
    push(3, ["Kết quả", "Result"], [`Đọc theo thứ tự đập ban đầu: <b>${list(out)}</b>. Bức tường đã trở lại nguyên vẹn.`, `Read in the original order of the hits: <b>${list(out)}</b>. The wall is whole again.`], { ...end, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô và mỗi cú đập chỉ vài phép gộp, mỗi phép gần như O(1). Thời gian <b>gần O(R·C + H)</b> với H là số cú đập, bộ nhớ O(R·C).", "Each cell and each hit takes a few merges, and a merge is almost O(1). Time is <b>close to O(R·C + H)</b> for H hits, memory O(R·C)."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Union-find gộp được mà không tách được. Khi đề bắt <b>xóa dần</b> và cho biết trước mọi lần xóa, hãy <b>đi ngược</b>: xóa sẽ thành thêm.", "Union-find merges but cannot split. When a problem <b>removes things</b> and all removals are known in advance, <b>go backwards</b>: removing becomes adding."], end);
    return { R, C, H, answer: out, steps };
  },

  draw(st, g, { R, C, H }) {
    const { W } = g, side = W >= 640, p = Math.min(side ? 66 : 47, (side ? W * .6 : W - 6) / C, (side ? 290 : 210) / R), s = p - 8, gw = p * C, panel = side ? 250 : 0;
    const x0 = (W - gw - panel) / 2, top = 34, X = (k) => x0 + (k % C + .5) * p, Y = (k) => top + ((k / C | 0) + .5) * p, bottom = top + R * p;
    g.box("roof", x0 + gw / 2, 13, gw + 8, 24, { t: ["mái", "roof"], c: "ink", fill: "solid", size: 15, r: 3 });
    const LOOK = { held: "g0", loose: "g1", join: "g2", fall: "red", back: "red", plain: "soft" }, off = (v) => !v || st.unlinked && v === "back";
    // Bricks in one group are tied together; the restored brick has no ties until it joins.
    const tie = (key, a, b, ...at) => { if (!off(a) && !off(b) && (a === "fall") === (b === "fall")) g.line(key, ...at, { c: LOOK[a === "back" ? b : a === "held" && b === "join" ? b : a], w: 6 }); };
    st.cells.forEach((v, k) => {
      if (k % C < C - 1) tie("r" + k, v, st.cells[k + 1], X(k) + s / 2, Y(k), X(k + 1) - s / 2, Y(k));
      if (k + C < R * C) tie("d" + k, v, st.cells[k + C], X(k), Y(k) + s / 2, X(k), Y(k + C) - s / 2);
      if (k < C) tie("t" + k, v, v === "fall" ? "" : "held", X(k), 26, X(k), Y(k) - s / 2);
      const hole = st.holes[k], word = st.words[k], hot = v === "back" || v === "fall";
      if (v) g.box("b" + k, X(k), Y(k), s, s, { t: v === "fall" ? "↓" : word ? String(word) : "", size: s * .5, r: 4, c: LOOK[v], fill: v === "plain" ? "pane" : "tint", on: hot || v === "join", ink: hot || word && !st.scan ? "red" : "ink", bold: !st.scan, dash: v === "fall" });
      else g.box("e" + k, X(k), Y(k), s, s, { t: hole ? String(hole) : word ? String(word) : "", size: s * .5, r: 4, c: hole ? "red" : "line", dash: true, fill: "none", ink: "red", bold: true, on: !!hole && st.now === hole - 1 });
    });
    if (st.res) {
      const head = ["số viên rơi sau mỗi cú đập", "bricks that fall after each hit"], look = (i, v) => ({ t: v === null ? "" : String(v), c: st.now === i ? "red" : v === null ? "line" : "g3", on: st.now === i, dash: v === null, fill: v === null ? "none" : "tint" });
      if (side) {
        const lx = x0 + gw + 50, rh = Math.min(46, R * p / (H + 1)), y0 = top + (R * p - rh * (H + 1)) / 2 + rh / 2;
        g.text("rh", lx, y0, head, { a: "start", size: 15 });
        st.res.forEach((v, i) => {
          const y = y0 + (i + 1) * rh, on = st.now === i;
          g.text("rl" + i, lx, y, [`cú ${i + 1}`, `hit ${i + 1}`], { a: "start", size: 16, c: on ? "red" : "ink", bold: on });
          g.box("rv" + i, lx + 90, y, 48, Math.max(18, rh - 8), { ...look(i, v), size: 18 });
        });
      } else {
        const w = Math.min(74, (W - 4) / H), rx = (i) => W / 2 + (i - (H - 1) / 2) * w, y = bottom + 18;
        g.text("rh", W / 2, y, head, { size: 14 });
        st.res.forEach((v, i) => {
          const on = st.now === i;
          g.text("rl" + i, rx(i), y + 22, [`cú ${i + 1}`, `hit ${i + 1}`], { size: 14, c: on ? "red" : "ink", bold: on });
          g.box("rv" + i, rx(i), y + 47, Math.min(48, w - 6), 28, { ...look(i, v), size: 16 });
        });
      }
    }
    g.text("floor", 0, side ? bottom : bottom + 74, "");
  },
};
