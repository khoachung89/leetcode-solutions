const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1284, Minimum Number of Flips to Convert Binary Matrix to Zero Matrix. Every matrix is one state, and the page draws the states layer by layer by number of presses. Viewers play, pause, step or scrub, switch language, change speed and try random matrices. It reads like a breadth-first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0], [0, 1]]] },
    none: { name: ["Không thể", "Impossible"], input: [[[1, 0, 0], [1, 0, 0]]] },
    full: { name: ["3×3 toàn số 1", "3×3 of ones"], input: [[[1, 1, 1], [1, 1, 1], [1, 1, 1]]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), [m, n] = [[2, 2], [2, 3], [3, 2], [1, 3], [2, 2]][R(5)]; return [Array.from({ length: m }, () => Array.from({ length: n }, () => R(2)))]; },
  code: [
    ["masks = [ô và các ô kề nó, for mỗi ô]", "masks = [the cell and its neighbours, for each cell]"],
    "dist = {start: 0}; queue = [start]",
    "while queue:",
    "    state = queue.popleft()",
    "    if state == 0: return dist[state]",
    "    for mask in masks:",
    ["        nxt = state ^ mask            # bấm ô đó", "        nxt = state ^ mask            # press that cell"],
    "        if nxt not in dist: dist[nxt] = dist[state] + 1; queue.append(nxt)",
    "return -1",
  ],

  record([mat]) {
    const m = mat.length, n = mat[0].length, N = m * n, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, ones = (x) => { let c = 0; for (; x; x &= x - 1) c++; return c; };
    let S = 0; mat.flat().forEach((v, i) => { if (v) S |= 1 << i; });
    const nb = (i) => { const r = Math.floor(i / n), c = i % n; return [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [r + a, c + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < m && b < n).map(([a, b]) => a * n + b); }, masks = Array.from({ length: N }, (_, i) => nb(i).reduce((t, x) => t | (1 << x), 0));
    const par = new Map([[S, null]]), layers = [[S]]; while (!layers.at(-1).includes(0)) { const next = []; for (const st of layers.at(-1)) masks.forEach((k, i) => { const x = st ^ k; if (!par.has(x)) { par.set(x, { st, i }); next.push(x); } }); if (!next.length) break; layers.push(next); }
    const ok = par.has(0), answer = ok ? layers.length - 1 : -1, path = [], pressed = []; if (ok) for (let x = 0; ; ) { path.unshift(x); const p = par.get(x); if (!p) break; pressed.unshift(p.i); x = p.st; }
    { let b = Infinity; for (let q = 0; q < 1 << N; q++) { let x = S; for (let i = 0; i < N; i++) if (q >> i & 1) x ^= masks[i]; if (!x) b = Math.min(b, ones(q)); } if ((b === Infinity ? -1 : b) !== answer) throw new Error(`all press sets give ${b}, not ${answer}`); }
    const cell = (i) => [`hàng ${Math.floor(i / n) + 1} cột ${(i % n) + 1}`, `row ${Math.floor(i / n) + 1}, column ${(i % n) + 1}`], f1 = mat.flat().indexOf(1), after = f1 >= 0 ? S ^ masks[f1] : 0, demo = Math.floor(m / 2) * n + Math.floor(n / 2);

    push(0, ["Tắt hết các ô 1", "Turn every 1 into 0"], ["Bấm một ô sẽ <b>đảo ô đó và các ô kề</b> trên, dưới, trái, phải. Cần ít nhất mấy lần bấm để <b>toàn số 0</b>?", "Pressing a cell <b>flips it and its neighbours</b> up, down, left and right. What is the fewest presses to reach <b>all zeros</b>?"], { big: [{ x: S, hit: nb(demo), at: demo }, { x: S ^ masks[demo], hit: nb(demo) }] });
    push(1, ["Cứ bấm vào ô 1?", "Just press a cell with 1?"], f1 < 0 ? ["Ở đây <b>đã toàn số 0</b>, không cần bấm.", "Here it is <b>all zeros already</b>, so no press is needed."] : after === 0 ? ["Ở đây bấm ô 1 đầu tiên là xong, nhưng <b>chỉ là may</b>. Thường các ô kề đang 0 lại bật thành 1.", "Here pressing the first 1 finishes, but only <b>by luck</b>. Usually its zero neighbours turn into 1."] : [`Bấm ô 1 đầu tiên: từ <b>${ones(S)}</b> ô 1 thành <b>${ones(after)}</b>. ${ones(after) >= ones(S) ? "Tắt ô này lại <b>bật ô khác</b>" : "Bớt được, nhưng <b>chưa chắc đã đúng đường</b>"}.`, `Pressing the first 1 goes from <b>${s(ones(S), "one", "ones")}</b> to <b>${ones(after)}</b>. ${ones(after) >= ones(S) ? "Clearing one cell <b>turns others on</b>." : "Fewer, but <b>maybe not on the right path</b>."}`], f1 < 0 ? { big: [{ x: S, hit: [] }] } : { big: [{ x: S, hit: nb(f1), at: f1 }, { x: after, hit: nb(f1) }], bad: after !== 0 });
    push(2, ["Cả bảng là một trạng thái", "The whole matrix is one state"], [`${N} ô, mỗi ô 0 hoặc 1, nên chỉ có <b>${s(2 ** N, "bảng", "bảng")}</b> khác nhau. Tìm đường ngắn nhất từ bảng đầu tới bảng toàn 0.`, `${s(N, "cell", "cells")}, each 0 or 1, make only <b>${2 ** N} matrices</b>. Find the shortest path from the first to all zeros.`], { t: 0, lines: [0, 1] });
    layers.slice(1).forEach((z, q) => { const d = q + 1, hit = z.includes(0), end = d === layers.length - 1; push(2, [`Bấm ${d} lần`, `${s(d, "press", "presses")}`], hit ? ["<b>Gặp bảng toàn 0</b>. Các lớp đi theo số lần bấm tăng dần, nên đây là ít nhất.", "<b>All zeros appears</b>. Layers go in order of presses, so this is the fewest."] : [`Bấm thử mọi ô của các bảng lớp trên. Có <b>${z.length} bảng mới</b>, bảng đã gặp thì bỏ qua.${end ? " Bấm tiếp <b>không ra bảng mới</b>." : ""}`, `Press every cell of the matrices above. That gives <b>${s(z.length, "new matrix", "new matrices")}</b>; seen ones are skipped.${end ? " More presses give <b>nothing new</b>." : ""}`], { t: d, lines: hit ? [3, 4] : end ? [2, 8] : [5, 6, 7] }); });
    if (!ok && layers.length === 1) push(2, ["Không ra bảng mới", "Nothing new"], ["Mọi lần bấm đều quay lại bảng cũ.", "Every press leads back to a seen matrix."], { t: 0, lines: [8] });
    const E = { t: layers.length - 1, end: true };
    push(3, [`Kết quả: ${ok ? answer : "−1"}`, `Result: ${ok ? answer : "−1"}`], !ok ? [`Đã gặp hết <b>${par.size} bảng</b> tới được mà không có bảng toàn 0.`, `All <b>${par.size} reachable matrices</b> were seen and none is all zeros.`] : answer ? [`Bấm <b>${answer} lần</b>, vào các ô khoanh cam trên đường đi.`, `Press <b>${s(answer, "time", "times")}</b>, at the cells ringed in orange along the path.`] : ["Bảng đã toàn 0, <b>không cần bấm</b>.", "The matrix is all zeros, so <b>no press</b> is needed."], { ...E, lines: ok ? [4] : [8] });
    push(3, ["Chi phí", "Cost"], [`Tối đa <b>2⁹ = 512 bảng</b> cho 3×3, mỗi bảng thử 9 ô. Ở đây đã gặp ${par.size} bảng.`, `At most <b>2⁹ = 512 matrices</b> for 3×3, with 9 presses each. Here ${s(par.size, "matrix was", "matrices were")} seen.`], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bảng nhỏ thì coi <b>cả bảng là một điểm</b> trên đồ thị, viết thành dãy bit. Hỏi “ít bước nhất” thì đi <b>theo từng lớp</b>.", "When the board is small, treat <b>the whole board as one node</b>, written as bits. For “fewest moves”, search <b>layer by layer</b>."], E);
    return { answer, steps, m, n, N, layers, par, path, pressed };
  },

  draw(st, g, { m, n, N, layers, par, path, pressed }) {
    const { W } = g, side = W > 640, cx = W / 2;
    const grid = (key, x, cx, cy, cs, o = {}) => { for (let i = 0; i < N; i++) { const v = x >> i & 1; g.box(`${key}_${i}`, cx + ((i % n) - (n - 1) / 2) * cs, cy + (Math.floor(i / n) - (m - 1) / 2) * cs, cs - o.gap, cs - o.gap, { t: o.size < 14 ? "" : String(v), size: o.size, bold: !!v || o.at === i, c: o.at === i ? "g1" : v ? (o.zero ? "g2" : "g0") : o.zero ? "g2" : "soft", fill: v && o.size < 14 ? "solid" : v || o.zero ? "tint" : "pane", on: o.at === i || o.hit?.includes(i), r: 4, layer: 1 }); } };
    const R = layers.length, lab = side ? 80 : 52, rh = Math.min(84, 330 / R), cs = Math.min(24, (rh - 14) / m, 78 / n);
    g.text("floor", 0, Math.max(R * rh, 190), "");
    if (st.big) { const bs = Math.min(48, (W / 2 - 30) / n, 150 / m), gap = Math.min(W / 4, n * bs * 0.5 + 50), two = st.big.length > 1; st.big.forEach((b, q) => grid("b" + q, b.x, two ? cx + (q ? gap : -gap) : cx, 90, bs, { gap: 5, size: 20, hit: b.hit, at: b.at })); if (two) g.line("ar", cx - gap + (n * bs) / 2 + 4, 90, cx + gap - (n * bs) / 2 - 6, 90, { c: st.bad ? "red" : "g1", w: 3, arrow: true }); return; }
    const gw = n * cs, step = Math.min(gw + (side ? 34 : 16), side ? 110 : 90), cap = Math.max(1, Math.floor((W - lab - 4) / step)), pos = new Map(), xc = lab + (W - lab) / 2, Y = (d) => d * rh + rh / 2;
    layers.forEach((z, d) => { let show = z, more = 0; if (z.length > cap) { show = z.slice(0, cap - 1); more = z.length - cap + 1; if (path[d] !== undefined && !show.includes(path[d])) show = [...show.slice(0, -1), path[d]]; } const L = show.length + (more ? 1 : 0); show.forEach((x, q) => pos.set(x, [xc + (q - (L - 1) / 2) * step, Y(d)])); g.text("lb" + d, 2, Y(d), [`${d} lần`, side ? `${d} press${d === 1 ? "" : "es"}` : `${d} pr.`], { size: 14, a: "start", bold: d === st.t, c: d === st.t ? "ink" : "soft", dim: d > st.t }); if (more && d <= st.t) g.text("mr" + d, xc + ((L - 1) / 2) * step, Y(d), `+${more}`, { size: 15, bold: true, c: "soft" }); });
    layers.forEach((z, d) => { if (d > st.t) return; z.forEach((x) => { const p = pos.get(x); if (!p) return; const pr = par.get(x), on = st.end && path[d] === x; if (pr && pos.has(pr.st)) { const a = pos.get(pr.st); g.line("e" + x, a[0], a[1] + (m * cs) / 2, p[0], p[1] - (m * cs) / 2 - 1, { c: on ? "g1" : "soft", w: on ? 3 : 1.4, dim: st.end && !on, layer: 0 }); } grid("s" + x, x, p[0], p[1], cs, { gap: 2, size: cs >= 18 ? 15 : 10, zero: x === 0, at: on && d < path.length - 1 ? pressed[d] : undefined }); }); });
  },
};
