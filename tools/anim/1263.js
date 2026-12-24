const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1263, Minimum Moves to Move a Box to Their Target Location. The player walks for free around the box and every push counts one, so the page shows the free area, the walk and the push in turn. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a Sokoban search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["######", "#T..##", "#.#B.#", "#....#", "#...S#", "######"].map((r) => [...r])] },
    straight: { name: ["Đi vòng một lần", "One walk around"], input: [["######", "#T####", "#..B.#", "#.##.#", "#...S#", "######"].map((r) => [...r])] },
    stuck: { name: ["Không đẩy được", "Impossible"], input: [["######", "#T####", "#..B.#", "####.#", "#...S#", "######"].map((r) => [...r])] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), m = 4, n = 5, g = Array.from({ length: m }, () => Array.from({ length: n }, () => (Math.random() < 0.17 ? "#" : "."))), z = Array.from({ length: m * n }, (_, i) => i); ["S", "B", "T"].forEach((c) => { let p; if (c === "B" && Math.random() < 0.8) { do p = z[R(z.length)]; while (p < n || p >= n * (m - 1) || p % n === 0 || p % n === n - 1); } else p = z[R(z.length)]; z.splice(z.indexOf(p), 1); g[Math.floor(p / n)][p % n] = c; }); return [g]; },
  code: [
    ["layer = [(ô thùng, ô người)]; pushes = 0", "layer = [(box, player)]; pushes = 0"],
    "while layer:",
    ["    for (thùng, người) in layer:", "    for (box, player) in layer:"],
    ["        if thùng == đích: return pushes", "        if box == target: return pushes"],
    ["        for mỗi ô trống kề người:", "        for each free cell next to player:"],
    ["            nếu là thùng và ô sau nó trống: next.add(đẩy)", "            if it is the box and beyond is free: next.add(push)"],
    ["            nếu không phải thùng: layer.add(đi bộ)", "            if it is not the box: layer.add(walk)"],
    "    layer = next; pushes += 1",
    "return -1",
  ],

  record([grid]) {
    const m = grid.length, n = grid[0].length, N = m * n, D = [[1, 0], [-1, 0], [0, 1], [0, -1]], steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    let S0, B0, T; grid.forEach((row, r) => row.forEach((c, k) => { if (c === "S") S0 = r * n + k; if (c === "B") B0 = r * n + k; if (c === "T") T = r * n + k; }));
    const go = (p, d) => { const r = Math.floor(p / n) + D[d][0], c = (p % n) + D[d][1]; return r < 0 || c < 0 || r >= m || c >= n || grid[r][c] === "#" ? -1 : r * n + c; };
    // layer by layer: walking stays in the layer, pushing goes to the next one
    const from = new Map([[B0 * N + S0, null]]), done = new Set(), first = {}, layers = []; let layer = [B0 * N + S0], goal = -1, k = 0;
    while (layer.length && goal < 0) { const next = []; let cnt = 0; for (let i = 0; i < layer.length; i++) { const st = layer[i]; if (done.has(st)) continue; done.add(st); cnt++; const b = Math.floor(st / N), p = st % N; if (first[b] === undefined) first[b] = k; if (b === T) { goal = st; break; }
        for (let d = 0; d < 4; d++) { const q = go(p, d); if (q < 0) continue; if (q === b) { const nb = go(b, d), t = nb * N + q; if (nb >= 0 && !done.has(t)) { next.push(t); if (!from.has(t)) from.set(t, { st, d }); } } else { const t = b * N + q; if (!done.has(t)) { layer.push(t); from.set(t, { st }); } } } }
      layers.push(cnt); if (goal < 0) { layer = next; k++; } }
    const answer = goal < 0 ? -1 : k;
    const flood = (b, p) => { const z = new Set([p]), q = [p]; for (const x of q) for (let d = 0; d < 4; d++) { const y = go(x, d); if (y >= 0 && y !== b && !z.has(y)) { z.add(y); q.push(y); } } return z; };
    { const id = (b, p) => b * N + Math.min(...flood(b, p)), seen = new Set([id(B0, S0)]); let cur = [[B0, S0]], a = -1; for (let q = 0; cur.length && a < 0; q++) { const nx = []; for (const [b, p] of cur) { if (b === T) { a = q; break; } const f = flood(b, p); for (let d = 0; d < 4; d++) { const x = go(b, d), y = go(b, d ^ 1); if (x < 0 || y < 0 || !f.has(y)) continue; const w = id(x, b); if (!seen.has(w)) { seen.add(w); nx.push([x, b]); } } } cur = nx; } if (a !== answer) throw new Error(`flood search gives ${a}, not ${answer}`); }
    let alone = -1; { const ds = { [B0]: 0 }, q = [B0]; for (const x of q) for (let d = 0; d < 4; d++) { const y = go(x, d); if (y >= 0 && ds[y] === undefined) { ds[y] = ds[x] + 1; q.push(y); } } alone = ds[T] ?? -1; }
    const alonePath = (() => { if (alone < 0) return [B0]; const pr = { [B0]: -1 }, q = [B0]; for (const x of q) for (let d = 0; d < 4; d++) { const y = go(x, d); if (y >= 0 && pr[y] === undefined) { pr[y] = x; q.push(y); } } const z = []; for (let x = T; x >= 0; x = pr[x]) z.unshift(x); return z; })();
    const chain = []; for (let st = goal; st >= 0 && st !== undefined; ) { const f = from.get(st); chain.unshift({ st, d: f?.d }); st = f ? f.st : -1; }
    const stand = [["phía trên", "above"], ["phía dưới", "below"], ["bên trái", "to the left of"], ["bên phải", "to the right of"]], dir = [["xuống", "down"], ["lên", "up"], ["sang phải", "right"], ["sang trái", "left"]], num = (q) => Object.fromEntries(Object.entries(first).filter(([, v]) => v <= q));

    push(0, ["Đẩy thùng tới đích", "Push the box to the target"], ["Người <b>S</b> đẩy thùng <b>B</b> tới đích <b>T</b>. Đi bộ không mất gì, cần <b>ít lần đẩy nhất</b>.", "Player <b>S</b> pushes box <b>B</b> to target <b>T</b>. Walking is free; find the <b>fewest pushes</b>."], { b: B0, p: S0 });
    push(1, ["Chỉ tìm đường cho thùng?", "Only find a path for the box?"], alone < 0 ? ["Ở đây <b>tường chắn hết đường</b> của thùng, nên chắc chắn không được.", "Here <b>walls block every path</b> for the box, so it cannot be done."] : alone !== answer ? [`Đường ngắn nhất của riêng thùng là <b>${alone}</b> ô, nhưng đáp án là <b>${answer < 0 ? "−1" : answer}</b>. Muốn đẩy, người phải <b>đứng được phía sau thùng</b>.`, `The box alone is <b>${s(alone, "cell", "cells")}</b> away, yet the answer is <b>${answer < 0 ? "−1" : answer}</b>. To push, the player must <b>get behind the box</b>.`] : [`Đường của riêng thùng dài ${alone} ô, <b>tình cờ</b> đúng. Nói chung, người phải <b>đứng được phía sau thùng</b> mới đẩy được.`, `The box's own path is ${s(alone, "cell", "cells")}, right <b>by luck</b>. In general the player must <b>get behind the box</b> to push it.`], { b: B0, p: S0, way: alonePath, bad: alone !== answer });
    push(2, ["Nhớ cả thùng lẫn người", "Track both box and player"], ["Một trạng thái là <b>(ô thùng, ô người)</b>. Đi bộ giữ nguyên số lần đẩy, đẩy thì <b>cộng 1</b>.", "A state is <b>(box cell, player cell)</b>. Walking keeps the push count; a push <b>adds 1</b>."], { b: B0, p: S0, area: [...flood(B0, S0)], k: 0, num: num(0), lines: [0] });
    if (answer >= 0) {
      let b = B0, p = S0, walk = [S0], c = 0;
      chain.slice(1).forEach(({ st, d }) => { const nb = Math.floor(st / N), np = st % N; if (d === undefined) { walk.push(np); p = np; return; }
        if (walk.length > 1) push(2, [`Đi vòng tới ${stand[d][0]} thùng`, `Walk ${stand[d][1]} the box`], [`Vùng xanh là mọi ô người <b>đi bộ tới được</b>. Đi ${walk.length - 1}\u00a0ô, vẫn là <b>${c} lần đẩy</b>.`, `Blue cells are where the player <b>can walk</b>. After ${s(walk.length - 1, "cell", "cells")} it is still <b>${s(c, "push", "pushes")}</b>.`], { b, p, walk, area: [...flood(b, p)], k: c, num: num(c), lines: [2, 4, 6] });
        c++; const fresh = Object.values(first).filter((v) => v === c).length;
        push(2, [`Đẩy ${dir[d][0]}: ${s(c, "lần", "lần")}`, `Push ${dir[d][1]}: ${s(c, "push", "pushes")}`], nb === T ? ["Thùng <b>đã tới đích</b>. Các lớp được xét theo số lần đẩy tăng dần, nên đây là ít nhất.", "The box <b>is on the target</b>. Layers go in order of pushes, so this is the fewest."] : [fresh ? `Số trong ô là số lần đẩy ít nhất để <b>thùng tới đó</b>. Lớp ${c} có thêm ${fresh} ô.` : `Lớp ${c} không có ô mới cho thùng, nhưng <b>người đứng ở phía khác</b>, nên vẫn là trạng thái mới.`, fresh ? `Each number is the fewest pushes to <b>bring the box there</b>. Layer ${c} adds ${s(fresh, "cell", "cells")}.` : `Layer ${c} brings the box to no new cell, but <b>the player is on another side</b>, so the state is new.`], { b: nb, p: np, was: [b, p], arrow: [b, nb], k: c, num: num(c), lines: nb === T ? [3] : [5, 7] });
        b = nb; p = np; walk = [np]; });
    } else layers.forEach((c, q) => { const fresh = Object.keys(first).filter((x) => first[x] === q).map(Number); if (q && q > 6 && q < layers.length - 1) return; push(2, q ? [`Sau ${q} lần đẩy`, `After ${s(q, "push", "pushes")}`] : ["Chưa đẩy lần nào", "Before any push"], [`Lớp này có <b>${c} trạng thái</b>. ${q === layers.length - 1 ? "<b>Không đẩy tiếp được</b> tới trạng thái mới nào." : "Số trong ô là số lần đẩy ít nhất để thùng tới đó."}`, `This layer has <b>${s(c, "state", "states")}</b>. ${q === layers.length - 1 ? "<b>No push</b> leads to a new state." : "Each number is the fewest pushes to bring the box there."}`], { b: B0, p: S0, area: q ? null : [...flood(B0, S0)], hot: q ? fresh : null, k: q, num: num(q), lines: q === layers.length - 1 ? [1, 8] : [2, 5, 7] }); });
    const boxes = [B0]; chain.forEach((x) => { if (x.d !== undefined) boxes.push(Math.floor(x.st / N)); }); const E = answer < 0 ? { b: B0, p: S0, num: num(99) } : { b: T, p: goal % N, hot: boxes, num: num(answer) };
    push(3, [`Kết quả: ${answer < 0 ? "−1" : answer}`, `Result: ${answer < 0 ? "−1" : answer}`], answer < 0 ? ["Đã xét hết mọi trạng thái mà thùng <b>không tới được đích</b>.", "Every state was tried and the box <b>never reaches the target</b>."] : [`Thùng tới đích sau <b>${answer} lần đẩy</b>, đi qua các ô tô cam.`, `The box reaches the target after <b>${s(answer, "push", "pushes")}</b>, through the orange cells.`], { ...E, k: Math.max(answer, 0), lines: answer < 0 ? [8] : [3] });
    push(3, ["Chi phí", "Cost"], [`Có tối đa (m·n)² cặp thùng và người, mỗi cặp xét 4 hướng. Ở đây đã xét <b>${done.size} trạng thái</b>.`, `There are at most (m·n)² pairs of box and player, with 4 directions each. Here <b>${s(done.size, "state was", "states were")}</b> visited.`], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi có bước <b>miễn phí</b> và bước <b>tốn 1</b>, đi hết bước miễn phí trong lớp rồi mới sang lớp sau. Trạng thái phải gồm <b>mọi thứ ảnh hưởng tới nước đi</b>.", "With <b>free</b> moves and moves that <b>cost 1</b>, finish the free ones before the next layer. The state must hold <b>everything that affects a move</b>."], E);
    return { answer, steps, grid, m, n, T };
  },

  draw(st, g, { grid, m, n, T }) {
    const { W } = g, cs = Math.min(W > 640 ? 50 : 48, (W - 8) / n, 290 / m), x0 = W / 2 - ((n - 1) * cs) / 2, y0 = cs / 2 + 6, X = (p) => x0 + (p % n) * cs, Y = (p) => y0 + Math.floor(p / n) * cs, area = new Set(st.area || []), hot = new Set(st.hot || []), under = new Set(st.walk || []);
    grid.forEach((row, r) => row.forEach((c, q) => { const p = r * n + q, v = st.num?.[p], wall = c === "#"; g.box("c" + p, X(p), Y(p), cs - 3, cs - 3, { t: v !== undefined && p !== st.b && p !== st.p && !under.has(p) && !wall ? String(v) : p === T && p !== st.b ? "T" : "", size: 16, bold: true, c: wall ? "soft" : hot.has(p) ? "g1" : p === T ? "g2" : area.has(p) ? "g0" : v !== undefined ? "g1" : "line", fill: wall ? "solid" : p === T || area.has(p) || hot.has(p) ? "tint" : "pane", r: 4, layer: 0 }); }));
    g.box("tg", X(T), Y(T), cs - 5, cs - 5, { t: "", c: "g2", fill: "none", on: true, r: 4, layer: 1 });
    const path = (key, z, c, dash) => z.slice(1).forEach((p, i) => g.line(key + i, X(z[i]), Y(z[i]), X(p), Y(p), { c, w: 4, arrow: i === z.length - 2, dash, layer: 1 }));
    if (st.way) path("w", st.way, st.bad ? "red" : "g1", st.bad);
    if (st.walk) path("k", st.walk, "g0", true);
    const o = cs * 0.66; if (st.b === st.p) return;
    if (st.arrow) g.box("old", X(st.arrow[0]), Y(st.arrow[0]), o, o, { t: "", c: "g1", fill: "none", dash: true, dim: true, r: 4, layer: 1 });
    const pp = st.walk ? st.walk[0] : st.p, end = st.walk?.at(-1);
    if (st.walk) g.box("to", X(end), Y(end), o * 0.92, o * 0.92, { t: "", c: "g0", fill: "none", dash: true, r: 30, layer: 2 });
    g.box("B", X(st.b), Y(st.b), o, o, { t: "B", size: 17, bold: true, c: "g1", fill: "solid", r: 4, layer: 2 });
    g.box("S", X(pp), Y(pp), o * 0.92, o * 0.92, { t: "S", size: 16, bold: true, c: "g0", fill: "solid", r: 30, layer: 2 });
    const yb = y0 + (m - 0.5) * cs + 18; g.text("floor", 0, yb + 8, "");
    if (st.k !== undefined) g.text("k", W / 2, yb, [`số lần đẩy: ${st.k}`, `pushes: ${st.k}`], { size: 16, bold: true, c: "g1" });
  },
};
