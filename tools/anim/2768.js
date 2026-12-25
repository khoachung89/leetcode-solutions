const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2768, Number of Black Blocks. Turn the question round: a black cell belongs to at most four blocks. Each block is a small circle where four cells meet, and every black cell adds one to the circles at its corners. Untouched blocks are found by subtraction. Viewers play, pause, step or scrub, switch language, change speed and try random small grids with a few black cells.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 5, [[0, 1], [1, 1], [1, 2], [2, 3], [3, 0], [2, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 3, [[0, 0], [1, 1], [0, 2]]] },
    ex1: { name: ["Một ô đen ở góc", "One black cell in a corner"], input: [3, 3, [[0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const m = r(2, 5), n = r(2, 6), S = new Set(); for (let i = r(0, 6); i; i--) S.add(`${r(0, m - 1)},${r(0, n - 1)}`); return [m, n, [...S].map((s) => s.split(",").map(Number))];
  },
  code: [
    ["khối = bảng rỗng          (góc trên trái → số ô đen)", "blocks = empty map          (top-left corner → black cells)"],
    ["với mỗi ô đen (x, y):", "for each black cell (x, y):"],
    ["    với 4 góc (x − 1 hoặc x,   y − 1 hoặc y) nằm trong lưới:   khối[góc] += 1", "    for the 4 corners (x − 1 or x,   y − 1 or y) inside the grid:   blocks[corner] += 1"],
    ["kq[1..4] = đếm các khối theo số ô đen", "res[1..4] = blocks counted by black cells"],
    ["kq[0] = (m − 1) × (n − 1) − số khối đã chạm", "res[0] = (m − 1) × (n − 1) − touched blocks"],
  ],

  record([m, n, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const H = new Map(), sm = m <= 6 && n <= 7 && B.length <= 10, T = []; for (const [x, z] of B) { const Q = []; for (const a of [x - 1, x]) for (const b of [z - 1, z]) if (a >= 0 && b >= 0 && a < m - 1 && b < n - 1) { const k = a * n + b; H.set(k, (H.get(k) || 0) + 1); Q.push(k); } if (sm) T.push({ c: [x, z], Q, H: [...H] }); } const answer = [0, 0, 0, 0, 0]; for (const v of H.values()) answer[v]++; const all = (m - 1) * (n - 1); answer[0] = all - H.size;
    push(0, ["Đếm khối 2 × 2 theo số ô đen", "Count 2 × 2 blocks by black cells"], ["Có bao nhiêu khối chứa đúng <b>0, 1, 2, 3, 4</b> ô đen?", "How many blocks hold exactly <b>0, 1, 2, 3, 4</b> black cells?"], {});
    push(0, [`Có ${num(all)} khối tất cả`, `There ${all === 1 ? "is 1 block" : `are ${numE(all)} blocks`} in all`], [`Kết quả: <b>${answer.map((v) => num(v)).join(", ")}</b>.`, `The result: <b>${answer.map((v) => numE(v)).join(", ")}</b>.`], { H: sm ? [...H] : [], fin: true, res: answer });
    push(1, ["Duyệt từng khối?", "Visit every block?"], ["Lưới tới 100.000 × 100.000: khoảng <b>10¹⁰</b> khối, mà chỉ có 10.000 ô đen.", "The grid reaches 100,000 × 100,000: about <b>10¹⁰</b> blocks, with only 10,000 black cells."], {});
    push(2, ["Hỏi ngược: ô đen thuộc khối nào?", "Ask the reverse: which blocks hold it?"], ["Mỗi vòng tròn là một khối: nơi <b>bốn ô gặp nhau</b>. Một ô đen chạm nhiều nhất 4 vòng.", "Each circle is one block: where <b>four cells meet</b>. A black cell touches at most 4 circles."], { H: [], lines: [0, 1] });
    T.forEach((t) => push(2, [`Ô (${t.c.join(", ")}): chạm ${t.Q.length} khối`, `Cell (${t.c.join(", ")}): touches ${t.Q.length} block${es(t.Q.length)}`], t.Q.length < 4 ? ["Ở mép lưới nên ít hơn 4. Mỗi khối <b>thêm 1</b>.", "On the edge, so fewer than 4. Each block <b>gains 1</b>."] : ["Bốn góc của ô, mỗi khối <b>thêm 1</b>.", "Its four corners; each block <b>gains 1</b>."], { ...t, on: true, lines: [1, 2] })); if (!sm) push(2, ["Cộng cho các khối bị chạm", "Add to the touched blocks"], ["Nhiều nhất 4 khối cho mỗi ô đen.", "At most 4 blocks per black cell."], { lines: [1, 2] });
    push(2, ["Khối trống: dùng phép trừ", "Empty blocks: subtract"], [`${num(all)} − ${num(H.size)} khối đã chạm = <b>${num(answer[0])}</b>. Tổng có thể rất lớn, cần số 64 bit.`, `${numE(all)} − ${numE(H.size)} touched = <b>${numE(answer[0])}</b>. The total can be huge and needs 64 bits.`], { H: sm ? [...H] : [], fin: true, res: answer, lines: [3, 4] });
    end([`Kết quả <b>[${answer.map((v) => num(v)).join(", ")}]</b>.`, `The result is <b>[${answer.map((v) => numE(v)).join(", ")}]</b>.`], ["Mỗi ô đen bốn phép cộng: <b>O(số ô đen)</b>.", "Four additions per black cell: <b>O(black cells)</b>."], ["Không gian quá lớn, vật thì ít? <b>Đi từ vật</b>, phần trống tính bằng phép trừ.", "Huge space, few objects? <b>Start from the objects</b> and subtract for the rest."], { H: sm ? [...H] : [], fin: true, res: answer, lines: [4] });
    return { answer, steps, m, n, B, sm, R: answer.map((v) => [num(v), numE(v)]) };
  },

  draw(st, g, { m, n, B, sm, R }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(42, (W - 16) / n), x0 = W / 2 - (n * u) / 2, y0 = y, H = st.H ? new Map(st.H) : null, bl = (i, j) => B.some((e) => e[0] === i && e[1] === j); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const cur = st.c && st.c[0] === i && st.c[1] === j; g.box(`c${i}_${j}`, x0 + (j + 0.5) * u, y0 + (i + 0.5) * u, u - 3, u - 3, { r: 5, layer: 0, ...look(cur ? "g1!" : bl(i, j) ? "ink" : "") }); } if (H) for (let i = 0; i < m - 1; i++) for (let j = 0; j < n - 1; j++) { const k = i * n + j, v = H.get(k) || 0, hot = st.Q && st.Q.includes(k); g.box("k" + k, x0 + (j + 1) * u, y0 + (i + 1) * u, 21, 21, { r: 11, t: String(v), size: 12, bold: true, ...look(hot ? "g2#" : v ? "g2!" : "") }); } y = y0 + m * u + 10; }
    if (st.res) { note("rn", ["số khối có 0, 1, 2, 3, 4 ô đen:", "blocks with 0, 1, 2, 3, 4 black cells:"], { size: 13 }); if (sm) cells("r", R.map((v) => v[0]), (_, i) => (i ? "g2" : "soft"), { max: 46, h: 30 }); }
    if (st.done) ans(sm ? ["xong", "done"] : R.map((v) => v[0]).length ? [`trống: ${R[0][0]}`, `empty: ${R[0][1]}`] : "");
    g.text("floor", 0, y, "");
  },
};
