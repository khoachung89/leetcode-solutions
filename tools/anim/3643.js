const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3643, Flip Square Submatrix Vertically. Flipping a square upside down only reverses the order of its rows. Two pointers, one from the top and one from the bottom, swap the cells inside the square and move toward the middle. Viewers play, pause, step or scrub, switch language, change speed and try random grids of 3 to 5 rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3, 4, 5], [6, 7, 8, 9, 10], [11, 12, 13, 14, 15], [16, 17, 18, 19, 20], [21, 22, 23, 24, 25]], 1, 1, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]], 1, 0, 3] },
    ex1: { name: ["Ô vuông một ô", "A square of one cell"], input: [[[4, 8, 2], [6, 1, 9]], 1, 1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 5), n = r(3, 5), k = r(2, Math.min(m, n)); return [arr(m, () => arr(n, () => r(1, 99))), r(0, m - k), r(0, n - k), k];
  },
  code: [
    "top = x",
    "bottom = x + k - 1",
    "while top < bottom:",
    "    for c in range(y, y + k):",
    "        swap(grid[top][c], grid[bottom][c])",
    "    top += 1",
    "    bottom -= 1",
    "return grid",
  ],

  record([G, x, y, k]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, id = G.map((row, i) => row.map((_, j) => i * n + j)), P = id.map((row) => [...row]), snap = () => P.map((row) => [...row]), In = (i, j) => i >= x && i < x + k && j >= y && j < y + k;
    const Q = id.map((row, i) => row.map((v, j) => (In(i, j) ? id[2 * x + k - 1 - i][j] : v))), val = (M) => M.map((row) => row.map((v) => G[Math.floor(v / n)][v % n])), answer = val(Q);
    push(0, [`Lật ô vuông ${k} × ${k} từ trên xuống dưới`, `Flip a ${k} × ${k} square upside down`], [`Góc trên trái ở hàng ${x}, cột ${y}. Trong khung: hàng trên cùng đổi chỗ với hàng dưới cùng, và cứ thế vào giữa. Ngoài khung <b>giữ nguyên</b>.`, `Its top left corner is at row ${x}, column ${y}. Inside the frame the top row trades places with the bottom row, and so on inward. Outside, <b>nothing changes</b>.`], { P: snap() });
    push(0, ["Lưới sau khi lật", "The grid after the flip"], [k > 1 ? "Các hàng trong khung đã đảo thứ tự. Trong mỗi hàng, trái phải vẫn như cũ." : "Ô vuông chỉ có một ô nên không có gì thay đổi.", k > 1 ? "The rows in the frame are in reverse order. Within a row, left and right stay as they were." : "The square is a single cell, so nothing changes."], { P: Q, ok: true });
    const bad = k > 1 && k < n; const W0 = id.map((row, i) => (i >= x && i < x + k ? [...id[2 * x + k - 1 - i]] : [...row]));
    push(1, ["Đổi chỗ cả hàng của lưới?", "Swap whole rows of the grid?"], bad ? [`Các ô màu đỏ nằm <b>ngoài khung</b> cũng bị dời đi: ${2 * Math.floor(k / 2) * (n - k)} ô sai.`, `The red cells are <b>outside the frame</b>, yet they moved too: ${2 * Math.floor(k / 2) * (n - k)} wrong cells.`] : k > 1 ? ["Lần này khung rộng bằng lưới nên không sao. Khung hẹp hơn thì các ô bên cạnh bị dời theo.", "Here the frame is as wide as the grid, so no harm. With a narrower frame the cells beside it would move too."] : ["Khung chỉ có một hàng nên chưa thấy hại. Khung lớn hơn thì các ô bên cạnh bị dời theo.", "The frame has one row, so no harm yet. With a larger frame the cells beside it would move too."], { P: W0, bad: true });
    push(1, ["Hai con trỏ, chỉ trong khung", "Two pointers, only inside the frame"], ["Một con trỏ ở hàng trên, một ở hàng dưới. Đổi từng cặp ô <b>cùng cột</b> trong khung, rồi cả hai tiến vào giữa.", "One pointer at the top row, one at the bottom. Swap the pairs in the <b>same column</b> inside the frame, then both move inward."], { P: snap() });
    let t = x, b = x + k - 1;
    push(2, [`Trên ở hàng ${t}, dưới ở hàng ${b}`, `Top at row ${t}, bottom at row ${b}`], t < b ? ["Hai con trỏ chưa gặp nhau nên còn phải đổi.", "The pointers have not met, so there is work to do."] : ["Hai con trỏ ở cùng một hàng: không có gì để đổi.", "Both are on the same row: there is nothing to swap."], { P: snap(), t, b, lines: [0, 1, 2] });
    while (t < b) { for (let c = y; c < y + k; c++) { const u = P[t][c], v = P[b][c]; P[t][c] = v; P[b][c] = u; const s = val([[u, v]])[0]; push(2, [`Cột ${c}: đổi ${s[0]} và ${s[1]}`, `Column ${c}: swap ${s[0]} and ${s[1]}`], c < y + k - 1 ? [`Hàng ${t} và hàng ${b}, cùng cột ${c}.`, `Row ${t} and row ${b}, both in column ${c}.`] : [`Xong hàng ${t} và hàng ${b}. Hai con trỏ tiến vào giữa.`, `Rows ${t} and ${b} are finished. Both pointers move inward.`], { P: snap(), t, b, c, lines: c < y + k - 1 ? [3, 4] : [3, 4, 5, 6] }); } t++; b--; }
    if (k > 1) push(2, [t === b ? `Hai con trỏ gặp nhau ở hàng ${t}` : "Hai con trỏ đã đi qua nhau", t === b ? `The pointers meet at row ${t}` : "The pointers have passed each other"], t === b ? ["Hàng giữa tự nó đã đúng chỗ. Dừng.", "The middle row is already in its place. Stop."] : ["Mọi hàng trong khung đã đổi xong. Dừng.", "Every row in the frame has been swapped. Stop."], { P: snap(), ...(t === b ? { t, b } : {}), lines: [2, 7] });
    if (P.join() !== Q.join()) throw new Error("recorded run differs from direct placement");
    end(["Lưới sau khi lật ô vuông.", "The grid with the square flipped."], [`Mỗi ô trong khung được chạm tới nhiều nhất một lần: <b>O(k²)</b>. Đổi tại chỗ nên bộ nhớ thêm O(1).`, `Each cell in the frame is touched at most once: <b>O(k²)</b>. Swapping in place needs O(1) extra memory.`], ["Lật trên dưới là <b>đảo thứ tự các hàng</b>, giống hệt đảo một mảng ở bài 344. Lật trái phải thì đảo trong từng hàng, như bài 832.", "An upside-down flip is <b>reversing the order of the rows</b>, just like reversing an array in problem 344. A left-right flip reverses inside each row, as in problem 832."], { P: Q, ok: true, lines: [7] });
    return { answer, steps, G, m, n, k, sx: x, sy: y, F: G.flat() };
  },

  draw(st, g, { m, n, k, sx, sy, F }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const h = Math.min(44, (W - 64) / n), x0 = W / 2 - n * h / 2 + 10, X = (j) => x0 + (j + .5) * h, top = 26, Y = (i) => top + (i + .5) * h, inF = (i, j) => i >= sx && i < sx + k && j >= sy && j < sy + k;
    for (let j = 0; j < n; j++) g.text("tc" + j, X(j), 14, j, { size: 12.5, c: "soft" });
    for (let i = 0; i < m; i++) { const on = st.t === i || st.b === i; g.text("tr" + i, x0 - 12, Y(i), i, { size: 12.5, bold: on, c: on ? "g1" : "soft" }); }
    st.P.forEach((row, i) => row.forEach((v, j) => { const a = inF(i, j), wrong = st.bad && !a && v !== i * n + j, hot = st.c === j && (i === st.t || i === st.b), s = wrong ? "red#" : hot ? "g1#" : st.ok ? (a ? "g2#" : "line") : a ? (v !== i * n + j ? "g2" : "g0") : "line"; g.box("c" + v, X(j), Y(i), h - 5, h - 5, { t: F[v], size: Math.min(17, h * .42), bold: true, r: 6, ...look(s) }); }));
    if (st.t !== undefined) { if (st.t === st.b) g.text("pt", x0 - 26, Y(st.t), "↕", { size: 16, bold: true, c: "g1" }); else { g.text("pt", x0 - 26, Y(st.t), "↓", { size: 16, bold: true, c: "g1" }); g.text("pb", x0 - 26, Y(st.b), "↑", { size: 16, bold: true, c: "g1" }); } }
    g.box("fr", (X(sy) + X(sy + k - 1)) / 2, (Y(sx) + Y(sx + k - 1)) / 2, k * h, k * h, { t: "", r: 8, c: "g3", fill: "none", on: true, layer: 0 });
    y = top + m * h + 8;
    note("b", st.bad ? ["đỏ: ô ngoài khung bị dời nhầm", "red: moved by mistake, outside the frame"] : st.c !== undefined ? ["cam: cặp vừa đổi · xanh ngọc: đã xong", "orange: just swapped · teal: finished"] : ["khung tím: ô vuông cần lật", "purple frame: the square to flip"], { size: 13.5 });
    g.text("floor", 0, y, "");
  },
};
