const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4046, Minimum Cost Path With at Most K Turns. A path is a few straight runs, so prices are built one turn at a time by sweeping the grid in four directions, and each cell keeps one price per arrival direction. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a grid shortest path visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 1, 9], [3, 2, 5], [4, 8, 6]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 7, 3], [1, 4, 5]], 1] },
    none: { name: ["Không có đường", "No path"], input: [[[1, 9], [3, 4]], 0] },
  },
  random() {
    const m = 2 + Math.floor(Math.random() * 2), n = 2 + Math.floor(Math.random() * 2);
    return [Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(Math.random() * 10))), Math.floor(Math.random() * Math.min(m, n))];
  },
  code: [
    ["arrive = [[INF] * cells for _ in range(4)]   # theo hướng tới", "arrive = [[INF] * cells for _ in range(4)]   # by direction"],
    "for layer in range(k + 1):",
    ["    old = copy(arrive)       # giá trước khi thêm lần rẽ này", "    old = copy(arrive)       # prices before this extra turn"],
    "    for d in (right, down, left, up):",
    ["        # muốn đi hướng d thì phải tới bằng hướng khác", "        # to leave in direction d, arrive in another one"],
    "        leave = start_only if layer == 0 else min(old[e] for e != d)",
    ["        for c along each line in direction d:   # quét một lượt", "        for c along each line in direction d:   # one sweep"],
    "            arrive[d][c] = min(arrive[d][c], run + grid[c])",
    "            run = min(arrive[d][c], leave[c])",
    "best = min(arrive[d][goal] for d in range(4))",
    "return -1 if best == INF else best",
  ],

  record([grid, k]) {
    const m = grid.length, n = grid[0].length, N = m * n, V = grid.flat(), D = [[0, 1], [1, 0], [0, -1], [-1, 0]], AR = ["→", "↓", "←", "↑"], steps = [], next = (c, d) => { const r = Math.floor(c / n) + D[d][0], q = c % n + D[d][1]; return r < 0 || q < 0 || r >= m || q >= n ? -1 : r * n + q; };
    const layers = (K) => {
      let arr = D.map(() => Array(N).fill(null)); const out = [];
      for (let t = 0; t <= K; t++) {
        const old = arr.map((a) => [...a]), sweeps = [];
        for (let d = 0; d < 4; d++) {
          const leave = (c) => t === 0 ? c === 0 ? { cost: V[0], c: 0, prev: null, turns: 0 } : null : old.map((a, e) => e === d ? null : a[c]).reduce((b, x) => x && (!b || x.cost < b.cost) ? x : b, null), fresh = [];
          for (let s = 0; s < N; s++) {
            if (next(s, (d + 2) % 4) >= 0) continue;
            let run = null;
            for (let c = s; c >= 0; c = next(c, d)) {
              if (run && (!arr[d][c] || run.cost + V[c] < arr[d][c].cost)) { arr[d][c] = { cost: run.cost + V[c], c, d, prev: run, turns: run.turns + (run.prev && run.d !== d ? 1 : 0) }; fresh.push(c); }
              const l = leave(c); run = arr[d][c] && (!l || arr[d][c].cost <= l.cost) ? arr[d][c] : l;
            }
          }
          sweeps.push({ d, fresh, arr: arr.map((a) => [...a]) });
        }
        out.push({ t, sweeps, arr: arr.map((a) => [...a]) });
      }
      return out;
    }, bestAt = (arr) => arr.map((a) => a[N - 1]).reduce((b, x) => x && (!b || x.cost < b.cost) ? x : b, null), trail = (x) => { const p = []; for (; x; x = x.prev) p.unshift(x.c); return p; }, turnsOf = (p) => p.slice(2).filter((c, i) => c - p[i + 1] !== p[i + 1] - p[i]).length;
    const L = N === 1 ? [] : layers(k), end = N === 1 ? { cost: V[0], c: 0, prev: null } : bestAt(L[L.length - 1].arr), answer = end ? end.cost : -1;
    { const K = k + 1, S = N * 4 * K, dist = Array(S).fill(Infinity); for (let d = 0; d < 4; d++) dist[d * K] = V[0];
      for (let go = true; go;) { go = false; for (let s = 0; s < S; s++) if (dist[s] < Infinity) { const t = s % K, d = Math.floor(s / K) % 4, c = Math.floor(s / (4 * K)); for (let e = 0; e < 4; e++) { const q = next(c, e), u = t + (e !== d ? 1 : 0); if (q >= 0 && u < K) { const z = (q * 4 + e) * K + u; if (dist[s] + V[q] < dist[z]) { dist[z] = dist[s] + V[q]; go = true; } } } } }
      const b = Math.min(...dist.slice((N - 1) * 4 * K)); if ((b === Infinity ? -1 : b) !== answer) throw new Error("layers differ from relaxing every state"); }
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, es = (x) => (x === 1 ? "" : "s"), way = end ? trail(end) : null, nums = (p) => p.map((c) => V[c]).join(" + ");
    const wt = way ? turnsOf(way) : 0, chip = (x) => x ? [{ c: "g2", t: [`Tới đích: <strong>${x.cost}</strong>`, `At the goal: <strong>${x.cost}</strong>`] }] : [{ c: "red", t: ["Chưa tới được đích", "Goal not reached yet"] }], where = (c) => [`hàng ${Math.floor(c / n) + 1} cột ${c % n + 1}`, `row ${Math.floor(c / n) + 1} column ${c % n + 1}`];

    push(0, ["Đi tới góc dưới phải, ít rẽ", "Reach the far corner with few turns"], [`Mỗi ô có một giá, vào ô nào trả giá ô đó, kể cả ô đầu. Đi từ góc trên trái tới góc dưới phải và được <b>đổi hướng tối đa ${k} lần</b>.`, `Every cell has a price, paid when you stand on it, the first one too. Go from the top left to the bottom right, <b>changing direction at most ${k} time${es(k)}</b>.`]);
    push(0, way ? ["Tìm đường rẻ nhất", "Find the cheapest way"] : ["Không phải lúc nào cũng có đường", "Sometimes there is no way"], way ? [`Đường này rẽ ${wt} lần và tốn ${way.length > 1 ? nums(way) + " = " : ""}<b>${answer}</b>. Không có đường nào rẻ hơn mà rẽ tối đa ${k} lần.`, `This way turns ${wt} time${es(wt)} and costs ${way.length > 1 ? nums(way) + " = " : ""}<b>${answer}</b>. Nothing cheaper has at most ${k} turn${es(k)}.`] : ["Đi thẳng mãi thì không thể tới góc đối diện, nên đáp án là <b>−1</b>.", "Going straight forever never reaches the opposite corner, so the answer is <b>−1</b>."], { way });
    const free = N === 1 ? end : (() => { const all = layers(Math.max(k, m + n)); const b = Math.min(...all.map((l) => bestAt(l.arr)?.cost ?? Infinity)); return bestAt(all.find((l) => bestAt(l.arr)?.cost === b).arr); })(), fp = trail(free), ft = turnsOf(fp);
    push(1, ["Mỗi ô nhớ một giá rẻ nhất?", "One cheapest price per cell?"], ft > k ? [`Cách tìm đường quen thuộc bỏ quên số lần rẽ: nó chọn đường giá <b>${free.cost}</b> này, nhưng đường đó rẽ tới <b>${ft} lần</b>. Tới một ô bằng <b>hướng nào</b> cũng quan trọng.`, `The usual shortest path forgets about turns: it picks this way of price <b>${free.cost}</b>, but that one turns <b>${ft} times</b>. The <b>direction</b> you arrive in matters too.`] : ["Ở đây đường rẻ nhất tình cờ rẽ đủ ít. Nói chung, đường rẻ nhất tới một ô có thể đã dùng hết số lần rẽ, hoặc tới sai <b>hướng</b>.", "Here the cheapest way happens to turn few enough times. In general, the cheapest way to a cell may have used up its turns, or arrive in the wrong <b>direction</b>."], { way: fp, bad: ft > k });
    push(1, ["Thử mọi đường đi?", "Try every path?"], ["Lưới 75 × 75, chỉ tính đường đi sang phải và xuống, đã có khoảng <b>10⁴³</b> đường. Không thể.", "In a 75 × 75 grid, just the paths going right and down number about <b>10⁴³</b>. Impossible."]);
    if (N === 1) push(2, ["Lưới một ô", "A single cell"], ["Đã đứng ở đích, chỉ trả giá ô đó.", "We already stand on the goal and pay for that cell only."], { way: [0] });
    else {
      push(2, ["Mỗi lần thêm một đoạn thẳng", "Add one straight run at a time"], ["Đường rẽ t lần là <b>t + 1 đoạn thẳng</b> nối nhau. Tính giá theo từng tầng: chưa rẽ, rẽ tối đa 1 lần, tối đa 2 lần… Mỗi ô nhớ tới <b>bốn giá</b>, mỗi hướng đi tới một giá.", "A path with t turns is <b>t + 1 straight runs</b>. Work in layers: no turn, at most 1 turn, at most 2… Each cell keeps up to <b>four prices</b>, one per arrival direction."], { arr: D.map(() => Array(N).fill(null)), lines: [0, 1] });
      const plain = (arr) => arr.map((a) => a.map((x) => x ? x.cost : null));
      for (const l of L) {
        if (l.t === 0) { const last = l.sweeps[3]; push(2, ["Chưa rẽ: đi thẳng từ góc", "No turn: straight from the corner"], [`Từ góc chỉ có thể đi thẳng <b>sang phải</b> hoặc <b>đi xuống</b>, vừa đi vừa cộng giá. Số “→” là giá khi tới ô bằng cách đi sang phải, “↓” là khi đi xuống.`, "From the corner we can only go straight <b>right</b> or <b>down</b>, adding prices on the way. “→” marks the price of arriving by moving right, “↓” by moving down."], { arr: plain(last.arr), fresh: l.sweeps.flatMap((s) => s.fresh.map((c) => `${s.d}-${c}`)), calc: chip(bestAt(l.arr)), lines: [1, 3, 5, 6, 7, 8] }); continue; }
        let some = false;
        for (const s of l.sweeps) {
          if (!s.fresh.length) continue;
          const c = s.fresh.includes(N - 1) ? N - 1 : s.fresh[0], x = s.arr[s.d][c], p = x.prev, turned = p.d !== s.d, w = where(c), f = s.fresh.length;
          push(2, [`Rẽ tối đa ${l.t} lần, quét ${AR[s.d]}`, `At most ${l.t} turn${es(l.t)}, sweep ${AR[s.d]}`], [`${some ? "" : `Muốn rẽ sang ${AR[s.d]} thì phải tới ô đó bằng <b>hướng khác</b>, theo giá của tầng trước. `}Ô ${w[0]}: ${turned ? `rẽ từ ${AR[p.d]}` : "đi thẳng tiếp"}, ${p.cost} + ${V[c]} = <b>${x.cost}</b>. ${f} giá mới.`, `${some ? "" : `To turn into ${AR[s.d]} we must have arrived in <b>another direction</b>, at the previous layer's price. `}The cell at ${w[1]}: ${turned ? `turn from ${AR[p.d]}` : "carry straight on"}, ${p.cost} + ${V[c]} = <b>${x.cost}</b>. ${f} new price${es(f)}.`], { arr: plain(s.arr), fresh: s.fresh.map((c) => `${s.d}-${c}`), eye: c, calc: chip(bestAt(s.arr)), lines: some ? [3, 6, 7, 8] : [2, 3, 4, 5, 6, 7, 8] });
          some = true;
        }
        if (!some) push(2, [`Rẽ tối đa ${l.t} lần: không đổi`, `At most ${l.t} turn${es(l.t)}: no change`], ["Thêm một lần rẽ cũng không làm giá nào rẻ hơn.", "One more turn makes no price cheaper."], { arr: plain(l.arr), fresh: [], calc: chip(bestAt(l.arr)), lines: [2, 3, 5, 6, 7] });
      }
      const xs = L[L.length - 1].arr.map((a, d) => a[N - 1] && `${AR[d]}${a[N - 1].cost}`).filter(Boolean);
      push(2, ["Nhìn vào ô đích", "Look at the goal cell"], xs.length ? [`Ô đích có ${xs.join(", ")}. Lấy số nhỏ nhất: <b>${answer}</b>.`, `The goal holds ${xs.join(", ")}. Take the smallest: <b>${answer}</b>.`] : ["Ô đích không có giá nào, tức là không tới được: <b>−1</b>.", "The goal holds no price at all, so it cannot be reached: <b>−1</b>."], { arr: plain(L[L.length - 1].arr), fresh: [], eye: N - 1, calc: chip(end), lines: [9, 10] });
    }
    push(3, way ? [`Rẻ nhất là ${answer}`, `The cheapest is ${answer}`] : ["Đáp án là −1", "The answer is −1"], way ? [`Đường này rẽ ${wt} lần, trong giới hạn ${k}, và tốn <b>${answer}</b>.`, `This way turns ${wt} time${es(wt)}, within the limit of ${k}, and costs <b>${answer}</b>.`] : [`Với tối đa ${k} lần rẽ thì không tới được góc đối diện.`, `With at most ${k} turns the opposite corner is out of reach.`], { way, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi tầng quét cả lưới bốn lượt, có k + 1 tầng: <b>O(k · m · n)</b>, khoảng 1,7 triệu bước. Không cần hàng đợi ưu tiên. Bộ nhớ O(m · n).", "Each layer sweeps the grid four times, and there are k + 1 layers: <b>O(k · m · n)</b>, about 1.7 million steps. No priority queue is needed. Memory is O(m · n)."], { way });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi giới hạn là <b>số lần đổi</b>, hãy tính theo tầng: mỗi tầng cho thêm đúng một lần đổi. Trong một tầng mọi thứ đều đi thẳng, nên một lượt quét là đủ.", "When the limit is on the <b>number of changes</b>, work in layers, each allowing one more change. Inside a layer everything goes straight, so one sweep is enough."], { way });
    return { grid, m, n, V, answer, steps };
  },

  draw(st, g, { m, n, V }) {
    const { W } = g, side = W >= 640, gap = 6, a = Math.min(side ? 100 : 94, (W - 8) / n, 288 / m), x0 = W / 2 - n * a / 2, y0 = 8, X = (c) => x0 + (c % n + .5) * a, Y = (c) => y0 + (Math.floor(c / n) + .5) * a, r = Math.min(st.arr ? 14 : 19, a * .3), AR = ["→", "↓", "←", "↑"], way = st.way || [], col = st.bad ? "red" : "g2", s = Math.min(14, a * .15 + 1);
    V.forEach((v, c) => {
      const on = way.includes(c), i = way.indexOf(c), turn = i > 0 && i < way.length - 1 && way[i + 1] - c !== c - way[i - 1], fresh = st.fresh?.some((f) => f.split("-")[1] === "" + c);
      g.box("c" + c, X(c), Y(c), a - gap, a - gap, { c: on ? col : fresh ? "g1" : c === 0 || c === V.length - 1 ? "g2" : "line", fill: on || fresh ? "tint" : "pane", on: st.eye === c, dash: !on && !fresh && c === V.length - 1, r: 8, layer: 0 });
      g.box("n" + c, X(c), Y(c), r * 2, r * 2, { t: v, r, size: Math.min(17, r * 2.6 / String(v).length), bold: true, c: turn ? "g1" : on ? col : "g0", fill: on ? "solid" : "pane", layer: 2 });
    });
    way.slice(1).forEach((c, i) => { const p = way[i], dx = Math.sign(X(c) - X(p)) * (r + 2), dy = Math.sign(Y(c) - Y(p)) * (r + 2); g.line("w" + i, X(p) + dx, Y(p) + dy, X(c) - dx, Y(c) - dy, { c: col, w: 3.5, arrow: true, layer: 1 }); });
    st.arr?.forEach((row, d) => row.forEach((v, c) => {
      if (v === null) return;
      const f = st.fresh.includes(`${d}-${c}`), e = a / 2 - gap / 2, h = e - s * .62 - 4, o = [[-e + 6, -h], [e - 6, -h], [e - 6, h], [-e + 6, h]][d];
      g.text(`p${d}-${c}`, X(c) + o[0], Y(c) + o[1], AR[d] + v, { size: s, a: o[0] < 0 ? "start" : "end", c: f ? "g1" : "ink", bold: f });
    }));
    const y = y0 + m * a + 16;
    if (way.length > 2) g.text("cap", W / 2, y, ["cam: chỗ rẽ", "orange: a turn"], { size: side ? 14 : 13, c: "g1" });
    else if (st.arr) g.text("cap", W / 2, y, st.fresh?.length ? ["cam: giá mới hoặc vừa rẻ hơn", "orange: new or cheaper price"] : ["số giữa ô: giá của ô", "middle number: the cell's price"], { size: side ? 14 : 13, c: st.fresh?.length ? "g1" : "soft" });
    g.text("floor", 0, y, "");
  },
};
