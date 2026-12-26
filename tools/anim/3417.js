const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3417, Zigzag Grid Traversal With Skip. Walk the grid like a snake and keep one take-or-skip flag that flips after every cell and is never reset at a new row. Viewers play, pause, step or scrub, switch language, change speed and try random grids of 2 to 4 rows and 2 to 4 columns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 9, 2], [7, 1, 6], [3, 8, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [3, 4]]] },
    ex1: { name: ["Hàng có số ô chẵn", "Rows of even length"], input: [[[9, 8, 7, 6], [5, 4, 3, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4); return [arr(r(2, m > 3 ? 3 : 4), () => arr(m, () => r(1, 30)))];
  },
  code: [
    "result = []",
    "take = True",
    "for r, row in enumerate(grid):",
    "    cells = row if r % 2 == 0 else reversed(row)",
    "    for v in cells:",
    "        if take: result.append(v)",
    "        take = not take",
    "return result",
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G[0].length, path = []; G.forEach((row, i) => { for (let q = 0; q < m; q++) { const j = i % 2 ? m - 1 - q : q; path.push([i, j, q]); } });
    const answer = []; let take = true; for (const [i, j] of path) { if (take) answer.push(G[i][j]); take = !take; }
    const plain = G.flatMap((row, i) => (i % 2 ? [...row].reverse() : row)).filter((_, k) => k % 2 === 0), wrong = G.flatMap((row, i) => (i % 2 ? [...row].reverse() : row).filter((_, k) => k % 2 === 0)), N = path.length;
    if (JSON.stringify(plain) !== JSON.stringify(answer)) throw new Error("flag differs from even places on the path");
    const mk = (k) => { const M = G.map((row) => row.map(() => 0)); path.slice(0, k).forEach(([i, j], t) => { M[i][j] = t % 2 ? 2 : 1; }); return M; }, bad = G.map((row) => row.map(() => 0)); path.forEach(([i, j, q]) => { bad[i][j] = q % 2 ? 2 : (i * m + q) % 2 ? 3 : 1; });
    const same = String(wrong) === String(answer), short = (L) => L.slice(0, 12).join(", ") + (L.length > 12 ? ", …" : "");
    push(0, ["Đi kiểu rắn bò, lấy một bỏ một", "Walk like a snake, take one, skip one"], ["Hàng đầu đi sang <b>phải</b>, hàng sau sang <b>trái</b>, cứ xen kẽ. Dọc đường: lấy một ô, bỏ một ô.", "The first row goes <b>right</b>, the next goes <b>left</b>, and so on. Along the way: take one cell, skip one."], { M: mk(0), out: [] });
    push(0, [`Lấy được ${answer.length} số`, `${answer.length} number${es(answer.length)} taken`], [`Theo thứ tự đi: <b>${short(answer)}</b>.`, `In walking order: <b>${short(answer)}</b>.`], { M: mk(N), out: answer });
    push(1, same ? ["Đặt lại nhịp ở mỗi hàng?", "Restart the rhythm on each row?"] : ["Đặt lại nhịp ở mỗi hàng: sai", "Restarting on each row: wrong"], [same ? `Hàng có ${m} ô, số chẵn, nên lần này may mắn vẫn đúng. Hàng có số ô <b>lẻ</b> là hỏng.` : `Hàng nào cũng bắt đầu bằng "lấy" thì ra ${short(wrong)}. Các ô đỏ đáng lẽ phải <b>bỏ</b>.`, same ? `A row has ${m} cells, an even number, so luck saves it here. With an <b>odd</b> row length it breaks.` : `If every row starts with "take", you get ${short(wrong)}. The red cells should have been <b>skipped</b>.`], { M: bad, out: wrong, bad: !same });
    push(1, ["Một nhịp cho cả đường đi", "One rhythm for the whole walk"], ["Dùng một cờ <b>lấy/bỏ</b>, lật sau <b>mỗi ô</b>, dù ô đó được lấy hay không. Sang hàng mới thì <b>không đụng tới cờ</b>.", "Keep one <b>take/skip</b> flag and flip it after <b>every cell</b>, taken or not. At a new row, <b>leave the flag alone</b>."], { M: mk(0), out: [], flag: 1 });
    path.forEach(([i, j, q], k) => { const t = k % 2 === 0, v = G[i][j], nr = q === 0 && i > 0; push(2, t ? [`Lấy ${num(v)}`, `Take ${numE(v)}`] : [`Bỏ ${num(v)}`, `Skip ${numE(v)}`], [`${nr ? `Sang hàng ${i}, đi sang ${i % 2 ? "trái" : "phải"}, cờ <b>giữ nguyên</b>. ` : ""}Cờ đang là "${t ? "lấy" : "bỏ"}", xong thì lật thành "${t ? "bỏ" : "lấy"}".`, `${nr ? `On to row ${i}, going ${i % 2 ? "left" : "right"}, the flag <b>stays as it is</b>. ` : ""}The flag says "${t ? "take" : "skip"}", then flips to "${t ? "skip" : "take"}".`], { M: mk(k + 1), now: [i, j], out: answer.slice(0, (k >> 1) + 1), flag: t ? 1 : 2, lines: k === 0 ? [0, 1, 2, 3, 4, 5, 6] : q === 0 ? [2, 3, 4, 5, 6] : [4, 5, 6] }); });
    end([`Các số đã lấy: <b>${short(answer)}</b>.`, `The numbers taken: <b>${short(answer)}</b>.`], [`Mỗi ô ghé đúng một lần, ở đây ${N} ô: <b>O(m × n)</b>.`, `Each cell is visited once, here ${N} cells: <b>O(m × n)</b>.`], ["Khi mô phỏng, tách riêng từng trạng thái: <b>chiều đi</b> đổi theo hàng, còn <b>cờ lấy/bỏ</b> đổi theo từng ô.", "When simulating, keep each state apart: the <b>direction</b> changes per row, the <b>take/skip flag</b> per cell."], { M: mk(N), out: answer, lines: [7] });
    return { answer, steps, G };
  },

  draw(st, g, { G }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const n = G.length, T = table("g", G, (v, i, j) => { const q = st.M[i][j], now = st.now && st.now[0] === i && st.now[1] === j; return (q === 1 ? (now ? "g2#" : "g2") : q === 2 ? (now ? "g1#" : "line-") : q === 3 ? "red#" : "g0") + (now ? "!" : ""); }, { max: 58, h: 46, size: 18, side: G.map((_, i) => (i % 2 ? "←" : "→")), sw: 30 });
    if (st.flag && !st.done) note("fl", st.flag === 1 ? ["cờ: LẤY", "flag: TAKE"] : ["cờ: BỎ", "flag: SKIP"], { size: 15.5, bold: true, c: st.flag === 1 ? "g2" : "g1" });
    if (st.out.length) { note("lo", ["đã lấy", "taken so far"], { size: 13, c: "soft" }); chips("o", st.out, (v, k) => (st.bad ? "red" : st.done ? "g2#" : "g2"), { min: 34 }); }
    g.text("floor", 0, y, "");
  },
};
