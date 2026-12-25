const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4084, Last Visited Cell in a Directional Grid. Follow the arrows of a grid from the top-left corner and stop just before leaving the grid or entering a visited cell. The path is forced, and it can never be longer than the number of cells. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["R", "R", "D", "L"], ["D", "L", "L", "U"], ["R", "D", "U", "L"], ["U", "L", "L", "D"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["R", "D"], ["U", "L"]]] },
    ex1: { name: ["Ra ngoài lưới", "Leaving the grid"], input: [[["R", "D", "L"], ["U", "R", "R"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 5); return [arr(m, (i) => arr(n, (j) => { const o = []; if (i) o.push("U"); if (j) o.push("L"); if (i < m - 1) o.push("D", "D"); if (j < n - 1) o.push("R", "R"); return r(0, 9) ? o[r(0, o.length - 1)] : "LRUD"[r(0, 3)]; }))];
  },
  code: [
    ["ô = (0, 0), đánh dấu đã đi", "cell = (0, 0), mark it visited"],
    ["lặp:", "repeat:"],
    ["    kế = ô nằm theo hướng ghi trong ô", "    next = the neighbour the letter points to"],
    ["    kế ra ngoài lưới: return ô", "    next is outside the grid: return cell"],
    ["    kế đã đi qua: return ô", "    next is already visited: return cell"],
    ["    đánh dấu kế, ô = kế", "    mark next, cell = next"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, D = { L: [0, -1], R: [0, 1], U: [-1, 0], D: [1, 0] }, W = { L: ["trái", "left"], R: ["phải", "right"], U: ["lên", "up"], D: ["xuống", "down"] }, seen = new Set([0]), path = [[0, 0]]; let r = 0, c = 0, why; while (true) { const [a, b] = D[G[r][c]], x = r + a, z = c + b; if (x < 0 || z < 0 || x >= m || z >= n) { why = "out"; break; } if (seen.has(x * n + z)) { why = [x, z]; break; } seen.add(x * n + z); path.push([x, z]); r = x; c = z; }
    const answer = [r, c], K = path.length, at = (q) => `(${q[0]}, ${q[1]})`;
    push(0, ["Mỗi ô chỉ một hướng", "Every cell points one way"], ["Bắt đầu ở góc trên trái, mỗi bước đi theo mũi tên của ô đang đứng.", "Start at the top-left corner and follow the arrow of the cell you stand on."], { k: 1 });
    push(0, ["Dừng ở ô nào?", "Where do we stop?"], [`Dừng ngay trước khi <b>ra khỏi lưới</b> hoặc <b>vào lại ô đã đi</b>. Ở đây là ô <b>${at(answer)}</b>.`, `Stop right before <b>leaving the grid</b> or <b>entering a visited cell</b>. Here that is <b>${at(answer)}</b>.`], { k: K });
    push(1, ["Có khi nào đi mãi không dừng?", "Could we walk forever?"], [`Nếu quên đánh dấu ô đã đi thì <b>có thể xoay vòng mãi</b>. Có đánh dấu thì mỗi ô chỉ vào một lần, nhiều nhất ${num(m * n)} bước.`, `Without marking cells we <b>could circle forever</b>. With marks each cell is entered once, at most ${numE(m * n)} step${es(m * n)}.`], { k: 1 });
    push(1, ["Bước tới rồi mới kiểm tra?", "Move first, then check?"], ["Vậy sẽ đứng ở <b>ô sai</b>: ô trả về phải là ô cuối cùng đã vào hợp lệ. Hãy tính ô kế, kiểm tra, rồi mới đi.", "Then we end on <b>the wrong cell</b>: the answer is the last cell entered legally. Compute the next cell, check it, then move."], { k: 1 });
    push(2, ["Bắt đầu ở (0, 0)", "Start at (0, 0)"], ["Đánh dấu ô này là đã đi.", "Mark this cell as visited."], { k: 1, lines: [0] });
    path.slice(1, 40).forEach((p, i) => { const q = path[i], w = W[G[q[0]][q[1]]]; push(2, [`Đi ${w[0]} tới ${at(p)}`, `Go ${w[1]} to ${at(p)}`], [`Ô ${at(p)} ở trong lưới và chưa đi qua.`, `Cell ${at(p)} is inside the grid and new.`], { k: i + 2, lines: [1, 2, 5] }); });
    const w = W[G[r][c]]; push(2, why === "out" ? [`Đi ${w[0]} là ra khỏi lưới`, `Going ${w[1]} leaves the grid`] : [`Đi ${w[0]} là gặp ô đã đi ${at(why)}`, `Going ${w[1]} meets the visited ${at(why)}`], [`Không đi nữa. Dừng ở <b>${at(answer)}</b>.`, `Do not move. Stop at <b>${at(answer)}</b>.`], { k: K, stop: true, lines: [2, why === "out" ? 3 : 4] });
    end([`Ô cuối cùng là <b>${at(answer)}</b>, sau ${num(K - 1)} bước.`, `The last cell is <b>${at(answer)}</b>, after ${numE(K - 1)} step${es(K - 1)}.`], ["Mỗi ô vào nhiều nhất một lần: <b>O(m · n)</b>, tối đa 100.000 bước.", "Each cell is entered at most once: <b>O(m · n)</b>, at most 100,000 steps."], ["Mô phỏng thì phải <b>đánh dấu chỗ đã qua</b>, và kiểm tra bước kế <b>trước khi</b> đi.", "When simulating, <b>mark where you have been</b> and check the next step <b>before</b> taking it."], { k: K, stop: true, lines: [why === "out" ? 3 : 4] });
    return { answer, steps, G, path, why };
  },

  draw(st, g, { G, path, why, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const AR = { L: "←", R: "→", U: "↑", D: "↓" }, id = new Map(path.map((p, i) => [p.join(), i])), bad = st.stop && why !== "out" ? why.join() : "";
    const t = table("g", G.map((r) => r.map((c) => AR[c])), (v, i, j) => { const k = id.get(i + "," + j); return i + "," + j === bad ? "red!" : k === st.k - 1 ? (st.stop ? "g2#" : "g0!") : k < st.k ? "g0" : ""; }, { max: 58, h: 50, size: 22, top: G[0].map((_, j) => j), side: G.map((_, i) => i), sw: 22 });
    note("lg", [`đã vào ${st.k} ô`, `${st.k} cell${st.k === 1 ? "" : "s"} entered`]);
    if (st.stop && !st.done) chips("w", [why === "out" ? ["bước kế ra khỏi lưới", "the next step leaves the grid"] : ["ô kế đã đi qua (đỏ)", "the next cell is visited (red)"]], () => "red");
    if (st.done) ans([`đáp án [${answer.join(", ")}]`, `answer [${answer.join(", ")}]`]);
    g.text("floor", 0, y, "");
  },
};
