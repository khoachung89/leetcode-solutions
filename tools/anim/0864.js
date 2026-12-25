const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 864, Shortest Path to Get All Keys. Each set of keys gets its own floor, a copy of the grid, and a breadth-first wave spreads over the floors until one holds every key. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a state-space BFS visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["@.a.#", "#.#B.", "bA..."]] },
    long: { name: ["Đường dài hơn", "A longer route"], input: [["@.a..", "###.#", "b.A.B"]] },
    none: { name: ["Không lấy đủ được", "Impossible"], input: [["@.aA", "###.", "b#B#"]] },
  },
  random() {
    const pick = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    for (;;) {
      const m = 3, n = pick(4, 5), two = Math.random() < .8, cells = [..."@aA" + (two ? "bB" : "")];
      while (cells.length < m * n) cells.push(Math.random() < .3 ? "#" : ".");
      for (let i = cells.length - 1; i > 0; i--) { const j = pick(0, i); [cells[i], cells[j]] = [cells[j], cells[i]]; }
      const grid = Array.from({ length: m }, (_, r) => cells.slice(r * n, r * n + n).join("")), { answer } = PROBLEM.explore(grid);
      if (answer >= 4 && answer <= 12 || answer < 0 && Math.random() < .05) return [grid];
    }
  },
  code: [
    ["# trạng thái = (hàng, cột, bộ chìa đang có)", "# a state = (row, column, keys held)"],
    "queue = deque([(start_r, start_c, 0)]); steps = 0",
    "while queue:",
    "    for _ in range(len(queue)):",
    "        r, c, keys = queue.popleft()",
    "        if keys == all_keys: return steps",
    "        for nr, nc in neighbours(r, c):",
    ["            if is_wall(nr, nc) or locked(nr, nc, keys): continue", "            if is_wall(nr, nc) or locked(nr, nc, keys): continue"],
    ["            nkeys = keys | key_at(nr, nc)     # nhặt chìa nếu có", "            nkeys = keys | key_at(nr, nc)     # pick up a key"],
    "            if not seen[nr][nc][nkeys]:",
    "                seen[nr][nc][nkeys] = True; queue.append((nr, nc, nkeys))",
    "    steps += 1",
    "return -1",
  ],
  bit: (ch) => /[a-f]/.test(ch) ? 1 << ch.charCodeAt(0) - 97 : 0,
  need: (ch) => /[A-F]/.test(ch) ? 1 << ch.charCodeAt(0) - 65 : 0,
  // Breadth-first search over (cell, keys), one wave per number of moves. perCell: the trap, one mark per cell only.
  explore(grid, perCell) {
    const { bit, need } = PROBLEM, m = grid.length, n = grid[0].length;
    let all = 0, start;
    grid.forEach((row, r) => [...row].forEach((ch, c) => { all |= bit(ch); if (ch === "@") start = [r, c]; }));
    const id = (r, c, k) => perCell ? r * n + c : (r * n + c) * (all + 1) + k, first = { r: start[0], c: start[1], k: 0, d: 0, par: null }, seen = new Map([[id(first.r, first.c, 0), first]]), waves = [[first]], blocked = [], refused = [];
    for (;;) {
      const wave = waves.at(-1), goal = wave.find((s) => s.k === all);
      if (goal || !wave.length) return { all, start, waves, blocked, refused, goal, seen, answer: goal ? goal.d : -1 };
      const next = [], stop = [];
      for (const s of wave) for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const r = s.r + dr, c = s.c + dc, ch = grid[r]?.[c];
        if (!ch || ch === "#") continue;
        if (need(ch) & ~s.k) { stop.push({ r, c, k: s.k }); continue; }
        const k = s.k | bit(ch), old = seen.get(id(r, c, k));
        if (old) { if (old.k !== k) refused.push({ r, c, k, from: s, old }); continue; }
        const t = { r, c, k, d: s.d + 1, par: s };
        seen.set(id(r, c, k), t);
        next.push(t);
      }
      blocked.push(stop);
      waves.push(next);
    }
  },

  record([grid]) {
    const { explore, bit, need } = PROBLEM, m = grid.length, n = grid[0].length, steps = [], run = explore(grid), { all, waves, answer, goal } = run;
    const letters = [..."abcdef"].filter((_, i) => all >> i & 1), K = letters.length, floors = 2 ** K, names = (k) => [..."abcdef"].filter((_, i) => k >> i & 1).join(", ");
    const floor = (k) => k ? [`tầng “có ${names(k)}”`, `floor “has ${names(k)}”`] : ["tầng “chưa có chìa”", "floor “no key”"], cell = (s) => `(${s.r}, ${s.c})`, moves = (d) => `${d} move${d === 1 ? "" : "s"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, floors: false, upto: -1, ...extra });
    const path = [];
    for (let s = goal; s; s = s.par) path.unshift({ r: s.r, c: s.c, k: s.k });
    const back = path.find((p, i) => path.slice(0, i).some((q) => q.r === p.r && q.c === p.c)), flat = grid.join(""), lock = [...flat].find((ch) => need(ch) & all);

    push(0, [`Lấy đủ ${K} chìa khóa`, K === 1 ? "Collect the key" : `Collect all ${K} keys`], [`Bắt đầu ở <b>@</b>, mỗi bước đi sang một ô kề bên. Phải nhặt ${K === 1 ? "chìa" : "đủ các chìa"} <b>${letters.join(", ")}</b> với số bước <b>ít nhất</b>. Ô đậm là tường.`, `Start at <b>@</b> and move one cell at a time. Pick up ${K === 1 ? "key" : "keys"} <b>${letters.join(", ")}</b> in the <b>fewest moves</b>. Filled cells are walls.`]);
    push(0, ["Chữ hoa là cửa khóa", "Capital letters are locks"], lock ? [`Chỉ bước vào được ô <b>${lock}</b> khi đã có chìa <b>${lock.toLowerCase()}</b>. Chìa nhặt rồi thì giữ mãi, dùng bao nhiêu lần cũng được.`, `You may enter cell <b>${lock}</b> only after picking up key <b>${lock.toLowerCase()}</b>. A key stays with you and can be used again and again.`] : ["Chỉ bước vào được ô chữ hoa khi đã có chìa cùng chữ. Ở đây không có cửa nào cần tới chìa.", "A capital-letter cell opens only with the matching key. No lock needs one here."], { focus: lock ? [lock, lock.toLowerCase()] : [] });
    push(0, answer < 0 ? ["Ở đây không thể lấy đủ", "Here it cannot be done"] : [`Ở đây cần ${answer} bước`, `Here it takes ${moves(answer)}`], answer < 0 ? ["Tường và cửa chặn hết đường, nên phải trả về <b>-1</b>.", "Walls and locks cut off every route, so we must return <b>-1</b>."] : [`Đường ngắn nhất dài <b>${answer}</b> bước.${back ? ` Chú ý: nó <b>đi qua lại ô ${cell(back)}</b> một lần nữa.` : ""}`, `The shortest route has <b>${moves(answer)}</b>.${back ? ` Note that it <b>visits cell ${cell(back)} again</b>.` : ""}`], { route: path });

    const trap = explore(grid, true), marks = trap.waves.flat().map((s) => ({ r: s.r, c: s.c, d: s.d }));
    push(1, ["BFS thường: mỗi ô chỉ thăm một lần", "Plain BFS: visit each cell once"], ["Loang ra từ @, ghi số bước vào từng ô, ô nào <b>đã ghi thì không vào nữa</b>. Trong mê cung không có chìa, cách này luôn đúng.", "Spread out from @, write the move count in each cell, and <b>never enter a marked cell again</b>. In a maze without keys this is always right."], { marks: marks.filter((x) => x.d <= Math.max(1, Math.floor(trap.waves.length / 2) - 1)) });
    const no = trap.refused.find((x) => (x.old.k & x.k) === x.old.k) || trap.refused[0];
    const lucky = answer >= 0 && trap.answer === answer;
    if (no && !lucky && answer >= 0) push(1, ["Có chìa rồi mà bị cấm quay lại", "Holding a key, yet not allowed back"], [`Cầm chìa ${names(no.k)}, ta muốn quay lại ô <b>${cell(no)}</b>. Nhưng ô này đã đánh dấu từ lúc ${no.old.k ? "ít chìa hơn" : "chưa có chìa"}. ${trap.answer < 0 ? "BFS <b>kẹt cứng</b>, tưởng là không có đường." : `BFS phải đi vòng, ra ${trap.answer} thay vì ${answer}.`}`, `With key ${names(no.k)} we want to go back to cell <b>${cell(no)}</b>. But it was marked when we had ${no.old.k ? "fewer keys" : "no key"}. ${trap.answer < 0 ? "BFS is <b>stuck</b> and thinks there is no route." : `BFS takes a detour and says ${trap.answer} instead of ${answer}.`}`], { marks, no: { r: no.r, c: no.c } });
    else push(1, ["Lúc nào cách này sai?", "When does it go wrong?"], [`${answer < 0 ? "Ở đây kết quả vẫn là -1." : `Ở đây may mắn vẫn ra ${answer}.`} Nhưng nhặt chìa xong ta có thể <b>cần quay lại ô cũ</b> để tới cánh cửa vừa mở được, mà ô cũ đã bị cấm.`, `${answer < 0 ? "Here the result is still -1." : `Here we are lucky and still get ${answer}.`} But after picking up a key we may <b>need to go back</b> through an old cell to reach a door that now opens, and old cells are forbidden.`], { marks });

    push(2, ["Ý chính: mỗi bộ chìa là một tầng", "Key idea: one floor per set of keys"], [`Cùng một ô nhưng <b>có thêm chìa</b> là tình huống khác hẳn. Chép bản đồ thành ${floors} tầng: ${K === 1 ? "chưa có chìa và có chìa" : "mỗi tầng ứng với một bộ chìa đang có"}.`, `The same cell with <b>more keys</b> is a different situation. Copy the map onto ${floors} floors${K === 1 ? ": without the key and with it" : ", one for each set of keys we may hold"}.`], { floors: true, lines: [0] });
    push(2, ["Nhặt chìa là lên tầng khác", "Picking up a key changes floors"], [`Đi trên một tầng như mê cung thường. Bước vào ô có chìa mới thì chuyển sang tầng có thêm chìa đó, <b>vẫn ở ô ấy</b>. Cửa nét đứt là cửa mở được ở tầng này. Đích: tầng <b>đủ chìa</b>.`, `Each floor is an ordinary maze. Entering a cell with a new key moves us to the floor that has it, <b>at the same cell</b>. A dashed door is open on that floor. The goal: the floor with <b>every key</b>.`], { floors: true, stairs: true, lines: [0, 8] });

    let told = false, shut = new Set();
    const visited = new Set([`${run.start}`]);
    waves.forEach((wave, d) => {
      if (!wave.length) return;
      const calc = [{ c: "red", t: [`số bước <strong>${d}</strong>`, `moves <strong>${d}</strong>`] }, { c: "g0", t: [`trạng thái đã thăm <strong>${waves.slice(0, d + 1).reduce((a, w) => a + w.length, 0)}</strong>`, `states visited <strong>${waves.slice(0, d + 1).reduce((a, w) => a + w.length, 0)}</strong>`] }];
      const vi = [], en = [], base = { floors: true, upto: d, calc };
      if (!d) { push(2, ["Bước 0: đứng ở @, chưa có chìa", "Move 0: at @ with no key"], ["Sóng bắt đầu từ một trạng thái duy nhất trên tầng “chưa có chìa”.", "The wave starts from a single state on the “no key” floor."], { ...base, lines: [1] }); return; }
      const got = wave.filter((s) => s.k !== s.par.k), opened = wave.find((s) => need(grid[s.r][s.c])), again = wave.find((s) => s.k === s.par.k && visited.has(`${s.r},${s.c}`));
      const g0 = got[0], seenNow = got.map((s) => [s.par, s]);
      if (goal && wave.includes(goal)) {
        push(2, [`Bước ${d}: đủ chìa!`, `Move ${d}: every key!`], [`Nhặt chìa ${names(goal.k ^ goal.par.k)} ở ô ${cell(goal)}, tới được tầng đủ chìa. Sóng tới đây <b>lần đầu</b>, nên <b>${d}</b> là số bước ít nhất.`, `Key ${names(goal.k ^ goal.par.k)} at cell ${cell(goal)} takes us to the floor with every key. The wave is here for the <b>first time</b>, so <b>${d}</b> is the minimum.`], { ...base, up: seenNow, lines: [4, 5] });
        return;
      }
      if (g0) { vi.push(`Nhặt chìa <b>${names(g0.k ^ g0.par.k)}</b> ở ô ${cell(g0)}: sang ${floor(g0.k)[0]}.`); en.push(`Pick up key <b>${names(g0.k ^ g0.par.k)}</b> at cell ${cell(g0)}: move to the ${floor(g0.k)[1]}.`); }
      if (opened) { const ch = grid[opened.r][opened.c]; vi.push(`Ở ${floor(opened.k)[0]}, cửa <b>${ch}</b> mở được nên sóng đi qua.`); en.push(`On the ${floor(opened.k)[1]}, door <b>${ch}</b> opens and the wave goes through.`); }
      if (again && !told && !opened) { told = true; vi.push(`Ô ${cell(again)} từng thăm ở tầng khác, nhưng ở ${floor(again.k)[0]} nó là <b>trạng thái mới</b>, nên được đi lại.`); en.push(`Cell ${cell(again)} was visited on another floor, but on the ${floor(again.k)[1]} it is a <b>new state</b>, so we may enter.`); }
      const wall = run.blocked[d - 1].filter((b) => !shut.has(`${b.r},${b.c},${b.k}`));
      if (wall.length && vi.length < 2) { const b = wall[0], ch = grid[b.r][b.c]; vi.push(`Cửa <b>${ch}</b> chặn sóng ở ${floor(b.k)[0]}.`); en.push(`Door <b>${ch}</b> blocks the wave on the ${floor(b.k)[1]}.`); }
      for (const b of wall) shut.add(`${b.r},${b.c},${b.k}`);
      if (!vi.length) { vi.push(`Sóng lan tới ${wave.length} trạng thái mới, ${wave.length === 1 ? "" : "mỗi trạng thái "}cách điểm đầu đúng <b>${d}</b> bước.`); en.push(`The wave reaches ${wave.length} new state${wave.length === 1 ? "" : "s"}, ${wave.length === 1 ? "" : "each "}exactly <b>${moves(d)}</b> from the start.`); }
      for (const s of wave) visited.add(`${s.r},${s.c}`);
      push(2, [`Bước ${d}: ${g0 ? "nhặt được chìa" : opened ? "qua cửa" : wave.length === 1 ? "một trạng thái mới" : wave.length + " trạng thái mới"}`, `Move ${d}: ${g0 ? "a key" : opened ? "through a door" : wave.length === 1 ? "one new state" : wave.length + " new states"}`], [vi.join(" "), en.join(" ")], { ...base, up: seenNow, shut: wall, lines: g0 ? [6, 7, 8, 9, 10] : [6, 7, 9, 10, 11] });
    });
    if (answer < 0) push(2, ["Sóng tắt: không còn chỗ lan", "The wave dies out"], ["Hàng chờ rỗng mà chưa trạng thái nào có đủ chìa. Mọi khả năng đã được thử hết.", "The queue is empty and no state holds every key. Every possibility has been tried."], { floors: true, upto: waves.length, lines: [2, 12] });

    const end = { floors: true, upto: waves.length, path: answer < 0 ? null : path };
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], answer < 0 ? ["Không có đường nào lấy đủ chìa, nên trả về <b>-1</b>.", "No route collects every key, so return <b>-1</b>."] : [`Lần theo đường đậm qua các tầng: <b>${answer}</b> bước. Nét đứt là chỗ nhặt chìa, <b>không tốn thêm bước nào</b>.`, `Follow the thick path across the floors: <b>${moves(answer)}</b>. Dashed lines are key pick-ups and <b>cost no extra move</b>.`], { ...end, lines: [answer < 0 ? 12 : 5] });
    push(3, ["Chi phí", "Cost"], [`Có m·n·2^K trạng thái, mỗi trạng thái thử 4 hướng: thời gian và bộ nhớ <b>O(m·n·2^K)</b>. Lớn nhất là 30 × 30 × 64 = 57600, rất nhỏ. Ở đây ${m} × ${n} × ${floors} = ${m * n * floors}.`, `There are m·n·2^K states with 4 moves each: <b>O(m·n·2^K)</b> time and memory. The most is 30 × 30 × 64 = 57600, which is tiny. Here ${m} × ${n} × ${floors} = ${m * n * floors}.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi cùng một chỗ mà <b>khả năng đi tiếp khác nhau</b>, hãy đưa thêm thứ tạo ra khác biệt (ở đây là bộ chìa) vào trạng thái, rồi BFS như thường.", "When the same place offers <b>different ways on</b>, add what makes the difference (here the keys held) to the state, then run an ordinary BFS."], end);
    return { grid, m, n, all, floors, waves, start: run.start, answer, steps };
  },

  draw(st, g, { grid, m, n, all, floors, waves }) {
    const { W } = g, side = W >= 640, { bit, need } = PROBLEM, cols = side ? Math.min(4, floors) : Math.min(2, floors), rows = Math.ceil(floors / cols), gx = side ? 28 : 13, title = 26;
    const small = Math.min(side ? 56 : 42, (W - gx * (cols - 1) - 4) / cols / n), floorH = rows * (title + m * small) + (rows - 1) * 10, sceneH = side ? Math.max(floorH, Math.min(240, m * 76 + 8)) : floorH, big = Math.min(side ? 76 : 58, (W - 8) / n, (sceneH - 6) / m), left = (W - cols * n * small - (cols - 1) * gx) / 2;
    const c = st.floors ? small : big, at = (k) => st.floors ? [left + (k % cols) * (n * small + gx), Math.floor(k / cols) * (title + m * small + 10) + title + (sceneH - floorH) / 2] : [(W - n * big) / 2, 4], mid = (s) => { const [x, y] = at(s.k); return [x + (s.c + .5) * c, y + (s.r + .5) * c]; };
    const dist = new Map();
    if (st.floors) waves.slice(0, st.upto + 1).forEach((w, d) => w.forEach((s) => dist.set(`${s.k}|${s.r},${s.c}`, d)));
    for (const x of st.marks || []) dist.set(`0|${x.r},${x.c}`, x.d);
    const onPath = new Set((st.path || []).map((s) => `${s.k}|${s.r},${s.c}`));
    for (let k = 0; k < (st.floors ? floors : 1); k++) {
      const [x0, y0] = at(k), full = k === all, held = [..."abcdef"].filter((_, i) => k >> i & 1).join(", ");
      if (st.floors) g.text("t" + k, x0 + n * c / 2, y0 - 13, k ? full ? [`đủ chìa: ${held}`, `every key: ${held}`] : [`có ${held}`, `has ${held}`] : ["chưa có chìa", "no key"], { size: side ? 16 : 14, bold: true, c: full ? "g2" : "ink" });
      grid.forEach((row, r) => [...row].forEach((ch, q) => {
        const key = `${k}|${r},${q}`, d = dist.get(key), x = x0 + (q + .5) * c, y = y0 + (r + .5) * c, wall = ch === "#", fresh = st.floors && d === st.upto && st.part === 2, open = need(ch) & k, isKey = bit(ch), locked = need(ch) && !open, focus = st.focus?.includes(ch), no = st.no && st.no.r === r && st.no.c === q, stop = st.shut?.some((b) => b.r === r && b.c === q && b.k === k), way = onPath.has(key);
        g.box("c" + key, x, y, c - 3, c - 3, wall ? { c: "soft", fill: "solid", edge: 0, r: 3, dim: .5 } : { r: isKey ? c / 2.4 : 4, c: no || stop || fresh ? "red" : way ? "g2" : isKey && !(isKey & k) ? "g1" : need(ch) ? "g3" : d !== undefined ? "g0" : "line", fill: d !== undefined || focus ? "tint" : "pane", on: fresh || no || stop || focus || way, edge: isKey || need(ch) ? 2 : 1, dash: !!open });
        if (ch === "#" || ch === ".") { /* nothing written */ } else {
          const moved = d !== undefined || st.route;
          g.text("l" + key, st.route ? x + c * .28 : moved ? x - c * .24 : x, st.route ? y - c * .28 : moved ? y - c * .22 : y, ch, { size: moved ? Math.max(13, c * (st.route ? .27 : .34)) : c * .5, bold: true, c: isKey ? isKey & k ? "soft" : "g1" : locked ? "g3" : "ink", dim: isKey & k ? .7 : false });
        }
        if (d !== undefined) g.text("d" + key, ch === "." ? x : x + c * .14, ch === "." ? y : y + c * .14, String(d), { size: Math.max(14, c * .42), c: fresh ? "red" : "ink", bold: fresh || way });
        if (no) g.text("no", x + c * .28, y - c * .26, "✕", { size: 16, c: "red", bold: true });
      }));
    }
    // Changing floors: a dashed line between the two copies of the cell with the key.
    const stair = (key, a, b, c2) => { const p = mid(a), q = mid(b), len = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / len * c * .46, (q[1] - p[1]) / len * c * .46]; g.line(key, p[0] + u[0], p[1] + u[1], q[0] - u[0], q[1] - u[1], { c: c2, w: 2.5, dash: true, arrow: true, layer: 2, bend: Math.abs(p[1] - q[1]) < 1 ? 10 : 0 }); };
    if (st.stairs) grid.forEach((row, r) => [...row].forEach((ch, q) => { for (let k = 0; k < floors; k++) if (bit(ch) && !(k & bit(ch))) stair(`s${k}-${r},${q}`, { r, c: q, k }, { r, c: q, k: k | bit(ch) }, "g1"); }));
    (st.up || []).forEach(([p, s], i) => stair("u" + i, { r: s.r, c: s.c, k: p.k }, s, "red"));
    // A route: each move is shifted a little to its right-hand side, so going there and back shows as two lanes.
    const lane = c * .08, way = st.route || st.path;
    if (way) way.slice(1).forEach((s, i) => {
      const a = way[i], from = st.route ? { ...a, k: 0 } : a, to = { r: s.r, c: s.c, k: from.k }, p = mid(from), q = mid(to), dx = Math.sign(q[0] - p[0]), dy = Math.sign(q[1] - p[1]), off = st.route ? lane : 0;
      const trim = st.route ? .1 : .36;
      g.line("w" + i, p[0] + dx * c * trim - dy * off, p[1] + dy * c * trim + dx * off, q[0] - dx * c * trim - dy * off, q[1] - dy * c * trim + dx * off, { c: "g2", w: 4, arrow: true, layer: 2 });
      if (!st.route && s.k !== a.k) stair("ws" + i, to, s, "g1");
    });
    g.text("floor", 0, sceneH - 10, "");
  },
};
