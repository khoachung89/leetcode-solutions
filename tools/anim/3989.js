const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3989, Maximum Consistent Columns in a Grid. Kept columns form a chain where neighbours differ by at most the limit in every row, so each column looks back at all earlier ones and extends the longest chain that fits. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a longest increasing subsequence dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3, 3, 3, 8, 2], [4, 6, 2, 1, 1, 2]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[-2, 0, 3]], 2] },
    zero: { name: ["Không được lệch", "No difference allowed"], input: [[[4, 1, 4, 4, 1]], 0] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 3), m = 1 + Math.floor(Math.random() * 3);
    return [Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(Math.random() * 7))), 1 + Math.floor(Math.random() * 3)];
  },
  code: [
    "best = [1] * n",
    "for j in range(n):",
    "    for i in range(j):",
    ["        # hai cột hợp nhau: mọi hàng lệch không quá limit", "        # columns fit: every row differs by at most limit"],
    "        if all(abs(row[i] - row[j]) <= limit for row in grid):",
    "            best[j] = max(best[j], best[i] + 1)",
    "return max(best)",
  ],

  record([grid, limit]) {
    const m = grid.length, n = grid[0].length, steps = [], es = (x) => (x === 1 ? "" : "s"), gap = (a, b) => Math.max(...grid.map((r) => Math.abs(r[a] - r[b]))), fits = (a, b) => gap(a, b) <= limit, best = Array(n).fill(1), prev = Array(n).fill(-1), log = [];
    for (let j = 0; j < n; j++) { const ok = []; for (let i = 0; i < j; i++) if (fits(i, j)) { ok.push(i); if (best[i] + 1 > best[j]) { best[j] = best[i] + 1; prev[j] = i; } } log.push({ j, ok }); }
    const answer = Math.max(...best), chain = (j) => { const o = []; for (; j >= 0; j = prev[j]) o.unshift(j); return o; }, keep = chain(best.indexOf(answer));
    if (n <= 14) { let b = 0; for (let s = 1; s < 1 << n; s++) { const c = []; for (let i = 0; i < n; i++) if (s >> i & 1) c.push(i); if (c.length > b && c.every((x, t) => !t || fits(c[t - 1], x))) b = c.length; } if (b !== answer) throw new Error("the chains differ from trying every set of columns"); }
    const greedy = [0]; for (let j = 1; j < n; j++) if (fits(greedy[greedy.length - 1], j)) greedy.push(j);
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, worse = greedy.length < answer, names = (l) => l.map((x) => x + 1).join(", "), chip = (v) => [{ c: "g2", t: [`Dài nhất: <strong>${v}</strong>`, `Longest: <strong>${v}</strong>`] }], miss = [0, 1, 2, 3, 4, 5].flatMap((i) => [i + 1, i + 2].map((j) => [i, j])).find(([i, j]) => j < n && !fits(i, j)), ex = miss || (n > 1 ? [0, 1] : null);

    push(0, ["Xóa cột để các cột kề nhau hợp nhau", "Remove columns so neighbours fit"], [`Sau khi xóa bớt, hai cột đứng cạnh nhau phải <b>lệch không quá ${limit} ở mọi hàng</b>. ${ex ? `Ví dụ cột ${ex[0] + 1} và cột ${ex[1] + 1} lệch nhiều nhất ${gap(...ex)}: ${miss ? "<b>không hợp</b>" : "<b>hợp</b>"}.` : ""}`, `After removing some, two columns side by side must <b>differ by at most ${limit} in every row</b>. ${ex ? `For example columns ${ex[0] + 1} and ${ex[1] + 1} differ by up to ${gap(...ex)}: they ${miss ? "<b>do not fit</b>" : "<b>fit</b>"}.` : ""}`], { eye: ex || [], bad: !!miss });
    push(0, ["Giữ được nhiều cột nhất", "Keep as many columns as possible"], [`Giữ cột ${names(keep)}: <b>${answer}</b> cột. Thứ tự các cột không đổi. Số trên mũi tên là độ lệch lớn nhất.`, `Keep column${es(keep.length)} ${names(keep)}: <b>${answer}</b> in all. The order stays the same. Numbers on the arrows are the largest difference.`], { keep });
    push(1, ["Hợp thì giữ luôn?", "Keep it whenever it fits?"], worse ? [`Đi từ trái, cột nào hợp với cột vừa giữ thì giữ. Ta chỉ được <b>${greedy.length}</b> cột (${names(greedy)}) thay vì <b>${answer}</b>: một cột giữ sớm có thể <b>chặn</b> những cột tốt phía sau.`, `Going left to right and keeping whatever fits the last kept column gives only <b>${greedy.length}</b> (${names(greedy)}) instead of <b>${answer}</b>: a column kept early can <b>block</b> good ones later.`] : [`Đi từ trái, cột nào hợp với cột vừa giữ thì giữ. Ở đây tình cờ cũng được ${answer}. Nhưng nói chung một cột giữ sớm có thể <b>chặn</b> những cột tốt phía sau.`, `Going left to right and keeping whatever fits happens to reach ${answer} here. But in general a column kept early can <b>block</b> good ones later.`], { keep: greedy, wrong: worse });
    push(1, ["Thử mọi cách xóa?", "Try every way to remove?"], ["250 cột có 2²⁵⁰ cách giữ, một số có <b>76 chữ số</b>. Không thể.", "250 columns can be kept in 2²⁵⁰ ways, a number with <b>76 digits</b>. Impossible."]);
    push(2, ["Các cột giữ lại là một chuỗi", "Kept columns form a chain"], ["Chỉ hai cột <b>kề nhau trong chuỗi</b> mới phải hợp. Vậy để nối thêm cột j, chỉ cần biết <b>cột cuối</b> của chuỗi. Gọi best[j] là chuỗi dài nhất kết thúc ở cột j.", "Only columns <b>next to each other in the chain</b> must fit. So to add column j we only need the chain's <b>last column</b>. Let best[j] be the longest chain ending at column j."], { best: Array(n).fill(null), lines: [0] });
    let top = 0;
    for (const { j, ok } of log.slice(0, 40)) { top = Math.max(top, best[j]); const p = prev[j]; push(2, [`Cột ${j + 1}: dài nhất ${best[j]}`, `Column ${j + 1}: longest ${best[j]}`], !j ? ["Cột đầu tiên chỉ có một mình: <b>1</b>.", "The first column stands alone: <b>1</b>."] : ok.length ? [`Hợp với cột ${names(ok)}. Chuỗi dài nhất trong số đó kết thúc ở cột ${p + 1}, dài ${best[p]}. Nối thêm: ${best[p]} + 1 = <b>${best[j]}</b>.`, `It fits column${es(ok.length)} ${names(ok)}. The longest chain among them ends at column ${p + 1} with length ${best[p]}. Extend it: ${best[p]} + 1 = <b>${best[j]}</b>.`] : ["Không hợp với cột nào phía trước, nên bắt đầu chuỗi mới: <b>1</b>.", "It fits no earlier column, so it starts a new chain: <b>1</b>."], { best: best.map((b, i) => i <= j ? b : null), at: j, ok, from: p, calc: chip(top), lines: ok.length ? [1, 2, 3, 4, 5] : [0, 1, 2, 4] }); }
    push(3, [`Giữ được ${answer} cột`, `${answer} column${es(answer)} kept`], [`Lấy số lớn nhất trong best: <b>${answer}</b>. Lần ngược lại thì ra cột ${names(keep)}.`, `Take the largest best: <b>${answer}</b>. Tracing back gives column${es(keep.length)} ${names(keep)}.`], { keep, best: [...best], calc: chip(answer), lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cặp cột so mọi hàng: <b>O(n² · m)</b>, khoảng 8 triệu phép so với 250 cột và 250 hàng. Bộ nhớ O(n).", "Each pair of columns compares every row: <b>O(n² · m)</b>, about 8 million comparisons for 250 columns and 250 rows. Memory is O(n)."], { keep, best: [...best] });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đây là <b>dãy con tăng dài nhất</b> với một luật so sánh khác. Hễ chỉ hai phần tử kề nhau phải hợp, hãy hỏi: chuỗi dài nhất <b>kết thúc ở đây</b> là bao nhiêu?", "This is the <b>longest increasing subsequence</b> with another comparison. Whenever only neighbours must fit, ask: how long is the longest chain <b>ending here</b>?"], { keep, best: [...best] });
    return { grid, m, n, limit, gaps: grid.map(() => 0), gap: Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b) => gap(a, b))), answer, steps };
  },

  draw(st, g, { grid, m, n, limit, gap }) {
    const { W } = g, side = W >= 640, a = Math.min(side ? 84 : 54, (W - 6) / n), x0 = W / 2 - n * a / 2, X = (j) => x0 + (j + .5) * a, h = Math.min(38, 150 / m), top = 84, w = a - (a > 40 ? 12 : 6), bot = top + m * h, keep = st.keep || [], col = st.wrong ? "red" : "g2", fs = (t, z, mx) => Math.min(mx, z * 1.6 / String(t).length);
    for (let j = 0; j < n; j++) {
      const kept = keep.includes(j), at = st.at === j, ok = st.ok?.includes(j), eye = st.eye?.includes(j), c = at ? "g1" : kept ? col : ok ? "g2" : eye ? st.bad ? "red" : "g2" : "line", faded = st.keep && !kept || st.at !== undefined && j > st.at;
      g.box("c" + j, X(j), top + m * h / 2, w + 4, m * h + 4, { c, fill: at || kept || ok || eye ? "tint" : "none", on: at, r: 8, layer: 0, dim: faded && .5 });
      grid.forEach((r, i) => { const off = st.eye && eye && Math.abs(r[st.eye[0]] - r[st.eye[1]]) > limit; g.box(`v${i}-${j}`, X(j), top + (i + .5) * h, w - 6, h - 7, { t: r[j] < 0 ? "−" + -r[j] : r[j], size: fs(r[j], w - 8, 17), bold: true, r: 5, c: off ? "red" : "g0", fill: off ? "solid" : "pane", dim: faded && .45 }); });
      if (st.best) { const b = st.best[j]; g.box("b" + j, X(j), bot + 24, Math.min(34, w), 26, { t: b ?? "", size: 16, bold: true, r: 6, c: at ? "g1" : kept ? "g2" : b === null ? "line" : "g3", fill: at || kept ? "solid" : b === null ? "pane" : "tint" }); }
      else g.text("n" + j, X(j), bot + 18, j + 1, { size: 13, c: "soft" });
    }
    const y = top - 6; keep.slice(1).forEach((j, t) => { const i = keep[t], b = 12 + (j - i) * 6; g.line("k" + t, X(i) + 3, y, X(j) - 3, y, { c: col, w: 3, bend: b, arrow: true }); g.text("kt" + t, (X(i) + X(j)) / 2, y - b - 10, gap[i][j], { size: 14, bold: true, c: col }); });
    if (st.ok) st.ok.forEach((i) => { const me = st.from === i; g.line("o" + i, X(i) + 3, y, X(st.at) - 3, y, { c: me ? "g1" : "soft", w: me ? 3.5 : 1.8, dash: !me, bend: Math.min(60, 12 + (st.at - i) * 10), arrow: true }); });
    if (st.eye?.length) { const [i, j] = st.eye; g.line("ey", X(i) + 3, y, X(j) - 3, y, { c: st.bad ? "red" : "g2", w: 3, bend: 20, dash: st.bad }); g.text("eyt", (X(i) + X(j)) / 2, y - 32, [`lệch ${gap[i][j]}`, `gap ${gap[i][j]}`], { size: 14, bold: true, c: st.bad ? "red" : "g2" }); }
    g.text("cap", W / 2, bot + 52, st.best ? ["best: chuỗi dài nhất kết thúc ở cột này", "best: longest chain ending at this column"] : [`mỗi hàng được lệch tối đa ${limit}`, `each row may differ by at most ${limit}`], { size: side ? 14 : 13, c: "soft" });
    g.text("floor", 0, bot + 56, "");
  },
};
