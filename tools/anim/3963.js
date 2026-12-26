const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3963, Create Grid With Exactly One Path. Open the first row and the last column and block everything else. No open cell then offers both a step right and a step down, so there is exactly one path. Viewers play, pause, step or scrub, switch language, change speed and try random grid sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 4] },
    ex1: { name: ["Chỉ một hàng", "A single row"], input: [1, 4] },
    ex2: { name: ["Lưới cao", "A tall grid"], input: [5, 2] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 5), r(2, 6)];
  },
  code: [
    "grid = []",
    "for i in range(m):",
    "    if i == 0:",
    "        grid.append(\".\" * n)",
    "    else:",
    "        grid.append(\"#\" * (n - 1) + \".\")",
    "return grid",
  ],

  record([m, n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = Array.from({ length: m }, (_, i) => (i ? "#".repeat(n - 1) + "." : ".".repeat(n)));
    const ways = (G) => { const C = G.map((q) => [...q].map(() => 0)); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (G[i][j] === ".") C[i][j] = i + j ? (i ? C[i - 1][j] : 0) + (j ? C[i][j - 1] : 0) : 1; return C; };
    const open = Array(m).fill(".".repeat(n)), Co = ways(open), Ca = ways(answer), many = Co[m - 1][n - 1]; if (Ca[m - 1][n - 1] !== 1) throw new Error("the grid does not have exactly one path");
    const shut = Array(m).fill("#".repeat(n)), upto = (k) => answer.slice(0, k).concat(shut.slice(k)), line = m === 1 || n === 1;
    push(0, ["Dựng lưới chỉ có đúng một đường đi", "Build a grid with exactly one path"], [`Lưới ${m} hàng, ${n} cột. Đi từ góc trên trái tới góc dưới phải, mỗi bước chỉ sang <b>phải</b> hoặc <b>xuống</b>. Ta được chọn ô nào bị chặn.`, `The grid has ${m} row${es(m)} and ${n} column${es(n)}. Go from the top left to the bottom right, each step <b>right</b> or <b>down</b>. We choose which cells are blocked.`], { G: open, ends: 1 });
    push(0, ["Một đáp án của ví dụ này", "One answer to this example"], ["Lưới nào có đúng <b>một</b> đường cũng được chấp nhận.", "Any grid with exactly <b>one</b> path is accepted."], { G: answer });
    push(1, ["Để trống hết thì sao?", "What if everything stays open?"], line ? ["Lưới chỉ có một hàng hoặc một cột thì vốn chỉ có <b>1</b> đường. Lưới rộng hơn thì số đường tăng rất nhanh.", "With one row or one column there is only <b>1</b> path anyway. In wider grids the number grows very fast."] : [`Có tới <b>${num(many)}</b> đường. Chặn ngẫu nhiên rồi đếm lại thì vừa chậm vừa không chắc bao giờ mới trúng.`, `There are <b>${numE(many)}</b> paths. Blocking cells at random and counting again is slow, and may never hit exactly one.`], { G: open, C: Co, bad: !line });
    push(1, ["Đừng cho chỗ nào được chọn", "Never leave a choice"], ["Có nhiều đường là vì có ô đi được <b>cả sang phải lẫn xuống</b>. Mở đúng một hành lang chữ L: hết hàng đầu, rồi hết cột cuối.", "There are many paths because some cell can go <b>both right and down</b>. Open just one L-shaped corridor: along the first row, then down the last column."], { G: open, fork: !line, L: 1 });
    push(2, ["Bắt đầu khi chưa có hàng nào", "Start with no rows"], ["Ta thêm từng hàng, từ trên xuống.", "We add the rows one by one, from the top."], { G: [], lines: [0] });
    if (m <= 8) for (let i = 0; i < m; i++) push(2, i ? [`Hàng ${i}: chặn hết, trừ ô cuối`, `Row ${i}: block all but the last cell`] : ["Hàng 0: mở hết", "Row 0: open all of it"], i ? [n > 1 ? `${n - 1} dấu # rồi một dấu chấm. Từ hàng trên chỉ xuống được ở <b>cột cuối</b>.` : "Chỉ có một cột nên ô này là ô cuối, để trống.", n > 1 ? `${n - 1} × # and then a dot. From the row above, the only way down is the <b>last column</b>.` : "There is only one column, so this is the last cell and stays open."] : [`${n} dấu chấm. Đường đi sẽ chạy thẳng sang phải.`, `${n} dot${es(n)}. The path will run straight to the right.`], { G: answer.slice(0, i + 1), now: i, lines: i ? [1, 4, 5] : [1, 2, 3] }); else push(2, ["Thêm lần lượt mọi hàng", "Add all the rows"], ["Hàng 0 mở hết, các hàng sau chỉ mở ô cuối.", "Row 0 is open; the others open only their last cell."], { G: answer, lines: [1, 2, 3, 4, 5] });
    push(2, ["Kiểm tra: đếm số đường tới mỗi ô", "Check: count the paths to each cell"], ["Mỗi ô cộng số đường từ ô trên và ô bên trái. Mọi ô trống đều là 1, nên tới đích cũng chỉ có <b>1</b> đường.", "Each cell adds the paths from above and from the left. Every open cell has 1, so the goal has just <b>1</b> path too."], { G: answer, C: Ca, lines: [6] });
    end(["Lưới có <b>đúng một</b> đường đi.", "The grid has <b>exactly one</b> path."], ["Ghi ra từng ô một lần: <b>O(m × n)</b>, không phải thử lưới nào.", "Each cell is written once: <b>O(m × n)</b>, with no grids to try."], ["Bài bảo <b>dựng một ví dụ</b> thì tìm hình đơn giản mà mình chứng minh được, thay vì thử và kiểm tra.", "When asked to <b>construct an example</b>, find a simple shape you can prove right instead of trying and checking."], { G: answer, C: Ca, lines: [6] });
    return { answer, steps, m, n };
  },

  draw(st, g, { m, n }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const G = Array.from({ length: m }, (_, i) => st.G[i] || " ".repeat(n)), end1 = (i, j) => i === m - 1 && j === n - 1, onL = (i, j) => i === 0 || j === n - 1;
    const rows = G.map((q, i) => [...q].map((v, j) => (v === "#" ? "#" : v === " " ? "" : st.C ? String(st.C[i][j]) : ".")));
    const T = table("t", rows, (v, i, j) => { if (G[i][j] === " ") return "line~"; if (G[i][j] === "#") return st.now === i ? "soft#!" : "soft#"; if (st.C) return st.bad ? (end1(i, j) ? "red#" : "red") : end1(i, j) ? "g2#" : "g2"; if (st.fork && i === 0 && j === 0) return "g1#"; if (st.L) return onL(i, j) ? "g2" : "line"; if (st.now === i) return "g1#"; if (st.ends && (i + j === 0 || end1(i, j))) return "g0#"; return st.ends ? "g0" : "g2"; }, { max: 54, h: 46, size: 20 });
    if (st.fork) { const c = T.c; g.line("f1", T.X(0) + 12, T.Y(0) - 4, T.X(1) - 12, T.Y(0) - 4, { c: "g1", w: 3.6, arrow: true, layer: 2 }); g.line("f2", T.X(0), T.Y(0) + 15, T.X(0), T.Y(1) - 6, { c: "g1", w: 3.6, arrow: true, layer: 2 }); }
    y += 4;
    note("cap", st.C ? ["số trong ô: số đường tới ô đó", "numbers: paths that reach the cell"] : st.L ? ["xanh ngọc: hành lang chữ L sẽ để mở", "teal: the L-shaped corridor to keep open"] : [". là ô trống, # là ô bị chặn", ". is open, # is blocked"], { size: 14 });
    if (st.done) ans(["đúng 1 đường", "exactly 1 path"]);
    g.text("floor", 0, y, "");
  },
};
