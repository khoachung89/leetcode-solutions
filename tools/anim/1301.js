const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1301, Number of Paths with Max Score. Every cell keeps two numbers, the best score from the start and how many paths reach it, and ties add their counts. Viewers play, pause, step or scrub, switch language, change speed and try random boards. It reads like a dynamic programming grid visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["E431", "XX12", "X123", "143S"]] },
    small: { name: ["Bảng 3×3", "3×3 board"], input: [["E23", "2X2", "12S"]] },
    none: { name: ["Không có đường", "No path"], input: [["E11", "XXX", "11S"]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 3 + R(2), b = Array.from({ length: n }, () => Array.from({ length: n }, () => (Math.random() < 0.2 ? "X" : String(1 + R(4))))); b[0][0] = "E"; b[n - 1][n - 1] = "S"; return [b.map((r) => r.join(""))]; },
  code: [
    ["best[S] = 0; ways[S] = 1              # ways = 0: không tới được", "best[S] = 0; ways[S] = 1              # ways = 0: unreachable"],
    ["for mỗi ô, từ dưới lên, từ phải sang trái:", "for each cell, bottom to top, right to left:"],
    ["    if ô là X: continue", "    if the cell is X: continue"],
    ["    top = best lớn nhất của ô dưới, phải, chéo", "    top = largest best of down, right, diagonal"],
    ["    ways[ô] = tổng ways của các ô bằng top", "    ways[cell] = sum of ways of those equal to top"],
    ["    best[ô] = top + chữ số của ô", "    best[cell] = top + digit of the cell"],
    ["return [best[E], ways[E]]  hoặc [0, 0]", "return [best[E], ways[E]]  or [0, 0]"],
  ],

  record([board]) {
    const M = 1000000007, n = board.length, N = n * n, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), at = (p) => board[Math.floor(p / n)][p % n], s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const best = Array(N).fill(0), ways = Array(N).fill(0), all = Array(N).fill(0), src = Array.from({ length: N }, () => []), use = Array.from({ length: N }, () => []); ways[N - 1] = all[N - 1] = 1;
    const dirs = [["dưới", "down"], ["phải", "right"], ["chéo", "diagonal"]];
    for (let p = N - 2; p >= 0; p--) { if (at(p) === "X") continue; const r = Math.floor(p / n), c = p % n, z = [[r + 1, c], [r, c + 1], [r + 1, c + 1]].map(([a, b], d) => [a < n && b < n ? a * n + b : -1, d]).filter(([q]) => q >= 0 && at(q) !== "X"); src[p] = z.filter(([q]) => ways[q]).map(([q]) => q); z.forEach(([q]) => (all[p] += all[q])); if (!src[p].length) continue; const top = Math.max(...src[p].map((q) => best[q])); use[p] = src[p].filter((q) => best[q] === top); ways[p] = use[p].reduce((t, q) => (t + ways[q]) % M, 0); best[p] = top + (p ? +at(p) : 0); }
    const ok = ways[0] > 0, answer = ok ? [best[0], ways[0]] : [0, 0];
    if (n <= 5) { const c = {}; const go = (p, t) => { if (p === 0) { c[t] = (c[t] || 0) + 1; return; } const r = Math.floor(p / n), k = p % n; for (const [a, b] of [[r - 1, k], [r, k - 1], [r - 1, k - 1]]) if (a >= 0 && b >= 0 && at(a * n + b) !== "X") { const q = a * n + b; go(q, t + (q ? +at(q) : 0)); } }; go(N - 1, 0); const k = Object.keys(c).map(Number), m = k.length ? Math.max(...k) : 0; if (m !== answer[0] || (c[m] || 0) !== answer[1]) throw new Error(`every path gives ${m}, ${c[m]}, not ${answer}`); }
    const nm = (p) => [`hàng ${Math.floor(p / n) + 1}, cột ${(p % n) + 1}`, `row ${Math.floor(p / n) + 1}, column ${(p % n) + 1}`], opt = new Set(); if (ok) { const q = [0]; const seen = new Set(q); for (const p of q) use[p].forEach((x) => { opt.add(`${x}_${p}`); if (!seen.has(x)) { seen.add(x); q.push(x); } }); }

    push(0, ["Đi từ S về E", "Walk from S to E"], ["Mỗi bước <b>lên, sang trái hoặc chéo lên trái</b>, tránh X. Tìm <b>tổng số lớn nhất</b> và <b>có mấy đường</b> đạt tổng đó.", "Each step goes <b>up, left or diagonally up-left</b>, avoiding X. Find the <b>largest sum</b> and <b>how many paths</b> reach it."], {});
    push(1, ["Liệt kê hết các đường?", "List every path?"], [`${n <= 5 ? `Bảng này có ${s(all[0], "đường", "đường")}${ok && all[0] !== ways[0] ? `, chỉ <b>${ways[0]}</b> đường đạt tổng lớn nhất` : ""}. ` : ""}Bảng 8×8 không có X đã có <b>48 639</b> đường, bảng 100×100 thì <b>không thể</b>.`, `${n <= 5 ? `This board has ${s(all[0], "path", "paths")}${ok && all[0] !== ways[0] ? `, and only <b>${ways[0]}</b> of them ${ways[0] === 1 ? "reaches" : "reach"} the largest sum` : ""}. ` : ""}An 8×8 board with no X already has <b>48,639</b>; 100×100 is <b>hopeless</b>.`], {});
    push(2, ["Mỗi ô nhớ hai số", "Each cell keeps two numbers"], ["Số to là <b>tổng lớn nhất</b> từ S tới ô đó, số nhỏ là <b>số đường</b> đạt tổng ấy. Ở S: tổng 0, 1 đường.", "The large number is the <b>best sum</b> from S to that cell; the small one <b>counts the paths</b> reaching it. At S: sum 0, 1 path."], { t: N - 1, lines: [0] });
    const big = n > 5; if (!big) for (let p = N - 2; p >= 0; p--) { if (at(p) === "X") continue; const row = Math.floor(p / n), d = p ? +at(p) : 0;
      if (row === n - 1) { if (p % n === 0 || true) { const last = Array.from({ length: n - 1 }, (_, c) => (n - 1) * n + c).filter((q) => at(q) !== "X"); if (p !== last[0]) continue; push(2, ["Hàng dưới cùng", "The bottom row"], [last.every((q) => ways[q]) ? "Chỉ đi được từ <b>bên phải</b> sang, nên mỗi ô có đúng <b>1 đường</b>." : "Chỉ đi được từ <b>bên phải</b> sang. Bị X chặn thì <b>không tới được</b> (dấu –).", last.every((q) => ways[q]) ? "These are entered only from the <b>right</b>, so each has exactly <b>1 path</b>." : "These are entered only from the <b>right</b>. Past an X they <b>cannot be reached</b> (shown –)."], { t: p, lines: [1, 3, 4, 5] }); continue; } }
      const u = use[p], tie = u.length > 1, top = u.length ? best[u[0]] : 0; push(2, p ? [`Ô ${nm(p)[0]}`, `Cell ${nm(p)[1]}`] : ["Ô E", "Cell E"], !u.length ? ["Cả ba phía đều <b>không tới được</b>, nên ô này cũng vậy.", "None of the three sides is <b>reachable</b>, so neither is this cell."] : tie ? [`Có <b>${u.length} ô cùng lớn nhất</b> là ${top}: <b>cộng số đường</b> ${u.map((q) => ways[q]).join(" + ")} = ${ways[p]}.`, `<b>${u.length} cells tie</b> for the best, ${top}: <b>add their path counts</b>, ${u.map((q) => ways[q]).join(" + ")} = ${ways[p]}.`] : [src[p].length === 1 ? `Chỉ tới được từ một ô, có tổng <b>${top}</b>. Giữ nguyên ${ways[p]} đường.` : `Lớn nhất là <b>${top}</b>, ô khác nhỏ hơn thì <b>bỏ</b>. Giữ nguyên ${ways[p]} đường.`, src[p].length === 1 ? `Only one cell leads here, with sum <b>${top}</b>. Its ${s(ways[p], "path carries", "paths carry")} over.` : `The best is <b>${top}</b>; smaller ones are <b>ignored</b>. Its ${s(ways[p], "path carries", "paths carry")} over.`], { t: p, now: p, calc: u.length && p ? [{ t: `${top} + ${d} = ${best[p]}`, c: "g1" }] : undefined, lines: !u.length ? [2, 3] : tie ? [3, 4, 5] : [3, 5] }); }
    else push(2, ["Tính từ dưới lên", "Work from the bottom up"], ["Mỗi ô nhìn ba ô dưới, phải, chéo.", "Each cell looks at three others: down, right and diagonal."], { t: 0, lines: [1, 3, 4, 5] });
    const E = { t: 0, end: true };
    push(3, [`Kết quả: [${answer.join(", ")}]`, `Result: [${answer.join(", ")}]`], ok ? [`Tổng lớn nhất là <b>${best[0]}</b>, có <b>${ways[0]} đường</b> đạt được.`, `The largest sum is <b>${best[0]}</b>, and <b>${s(ways[0], "path reaches", "paths reach")}</b> it.`] : ["S <b>không tới được</b> E, nên trả về [0, 0].", "S <b>cannot reach</b> E, so return [0, 0]."], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô chỉ nhìn ba ô khác: <b>n² bước</b> cho cả bảng.", "Each cell looks at just three others: <b>n² steps</b> for the whole board."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi “tốt nhất <b>và có mấy cách</b>” thì mang theo <b>cả hai số</b>. Lớn hơn thì thay cả hai, bằng nhau thì <b>cộng số cách</b>.", "For “the best <b>and how many ways</b>”, carry <b>both numbers</b>. Larger replaces both; a tie <b>adds the counts</b>."], E);
    return { answer, steps, board, n, N, best, ways, src, use, opt };
  },

  draw(st, g, { board, n, N, best, ways, src, use, opt }) {
    const { W } = g, side = W > 640, Q = Math.min(n, 6), cw = Math.min(side ? 110 : 84, (W - 6) / Q), ph = Math.min(76, 316 / Q), h = Math.min(50, ph - 14), bw = cw - (side ? 40 : 24), X = (p) => W / 2 + ((p % n) - (Q - 1) / 2) * cw, Y = (p) => 28 + Math.floor(p / n) * ph;
    g.text("floor", 0, 28 + (Q - 1) * ph + h / 2 + 4, "");
    for (let r = 0; r < Q; r++) for (let c = 0; c < Q; c++) { const p = r * n + c, ch = board[r][c], x = ch === "X", v = st.t !== undefined && p >= st.t && !x, now = st.now === p, inp = st.now !== undefined && use[st.now].includes(p), onp = st.end && ([...opt].some((e) => e.startsWith(p + "_") || e.endsWith("_" + p))), k = v && ways[p];
      g.box("c" + p, X(p), Y(p), bw, h, { t: x ? "X" : v ? (k ? "" : "–") : ch, size: 19, bold: true, c: x ? "soft" : now ? "g1" : inp ? "g2" : onp ? "g1" : k ? "g0" : ch === "E" || ch === "S" ? "g2" : "soft", fill: x ? "solid" : k || ch === "E" || ch === "S" ? "tint" : "pane", on: now || inp || onp, r: 5, layer: 1 });
      if (k) { g.text("b" + p, X(p), Y(p) - 9, String(best[p]), { size: 19, bold: true, c: "ink", layer: 2 }); g.text("w" + p, X(p), Y(p) + 13, bw >= 58 ? [`${ways[p]} đường`, `${ways[p]} path${ways[p] === 1 ? "" : "s"}`] : [`${ways[p]} đ`, `×${ways[p]}`], { size: 14, c: "ink", layer: 2 }); } }
    const edge = (key, a, b, o) => { const dx = Math.sign(X(b) - X(a)), dy = Math.sign(Y(b) - Y(a)); g.line(key, X(a) + dx * bw / 2, Y(a) + dy * h / 2, X(b) - dx * bw / 2, Y(b) - dy * h / 2, { arrow: true, layer: 2, ...o }); };
    if (st.now !== undefined) src[st.now].forEach((q) => { const u = use[st.now].includes(q); edge("s" + q, q, st.now, { c: u ? "g2" : "soft", w: u ? 4 : 2, dash: !u }); });
    if (st.end && n <= 6) opt.forEach((e) => { const [a, b] = e.split("_").map(Number); edge("o" + e, a, b, { c: "g1", w: 3 }); });
  },
};
