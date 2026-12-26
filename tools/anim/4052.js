const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4052, Cyclically Shift Rows and Columns. Ask where each target cell gets its value from: after a left shift by k, column j holds what was at (j + k) mod n; then the columns are shifted up on the new grid in the same way. Viewers play, pause, step or scrub, switch language, change speed and try random square grids of size 2 to 5.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, [[1, 2, 3], [4, 5, 6], [7, 8, 9]], [1, 2, 0], [2, 2, 1]] },
    ex1: { name: ["Lưới 2 × 2", "A 2 × 2 grid"], input: [2, [[1, 2], [3, 4]], [1, 0], [0, 1]] },
    ex2: { name: ["Không dịch gì", "No shift at all"], input: [3, [[1, 2, 3], [4, 5, 6], [7, 8, 9]], [0, 0, 0], [0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5), m = arr(n, () => arr(n, () => r(1, 99))); return [n, m, arr(n, () => r(0, n - 1)), arr(n, () => r(0, n - 1))];
  },
  code: [
    "# left by k: cell j takes from (j + k) % n",
    "rows = [[grid[i][(j + rowShift[i]) % n]",
    "         for j in range(n)] for i in range(n)]",
    "# up by k: cell i takes from (i + k) % n",
    "return [[rows[(i + colShift[j]) % n][j]",
    "         for j in range(n)] for i in range(n)]",
  ],

  record([n, G, R, C]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = G.flat(); let P = G.map((r, i) => r.map((_, j) => i * n + j)); const P0 = P, all = [...Array(n).keys()], val = (M) => M.map((r) => r.map((id) => V[id]));
    const left = (M, i) => M.map((r, a) => (a === i ? all.map((j) => r[(j + R[i]) % n]) : r)), up = (M, j) => M.map((r, a) => r.map((v, b) => (b === j ? M[(a + C[j]) % n][j] : v)));
    const wrong = val(all.reduce(left, all.reduce(up, P0))), S = [];
    all.forEach((i) => { const was = P[i]; P = left(P, i); S.push({ P, i, was, now: P[i] }); }); all.forEach((j) => { const was = P.map((r) => r[j]); P = up(P, j); S.push({ P, j, was, now: P.map((r) => r[j]) }); });
    const answer = val(P), plain = G.map((r) => [...r]); R.forEach((k, i) => { while (k--) plain[i].push(plain[i].shift()); }); C.forEach((k, j) => { while (k--) { const t = plain[0][j]; for (let i = 0; i + 1 < n; i++) plain[i][j] = plain[i + 1][j]; plain[n - 1][j] = t; } });
    if (JSON.stringify(plain) !== JSON.stringify(answer)) throw new Error("recorded run differs from shifting one cell at a time");
    const diff = JSON.stringify(wrong) !== JSON.stringify(answer), L = (a) => a.map((id) => V[id]).join(", "), row = (M) => M[0].join(", ");
    push(0, ["Xoay hàng sang trái, rồi cột lên trên", "Shift rows left, then columns up"], ["Số bên phải: hàng đó sang trái mấy ô. Số bên dưới: cột đó lên trên mấy ô. Ô rơi ra ngoài <b>vòng lại đầu kia</b>.", "On the right: how far that row moves left. Below: how far that column moves up. Cells that fall off <b>come back at the other end</b>."], { P: P0 });
    push(0, ["Lưới cuối cùng", "The final grid"], [`Hàng đầu của đáp án là <b>${row(answer)}</b>.`, `The first row of the answer is <b>${row(answer)}</b>.`], { P, fin: true });
    push(1, ["Cái bẫy: xoay cột trước", "The trap: columns first"], diff ? [`Đổi thứ tự thì hàng đầu thành ${row(wrong)}, không phải ${row(answer)}. Cột phải xoay trên lưới <b>đã xoay hàng</b>.`, `In the other order the first row is ${row(wrong)}, not ${row(answer)}. Columns must move on the grid whose <b>rows were already shifted</b>.`] : ["Ở ví dụ này thứ tự không làm khác kết quả, nhưng nói chung là khác: cột phải xoay trên lưới <b>đã xoay hàng</b>.", "In this example the order makes no difference, but in general it does: columns move on the grid whose <b>rows were already shifted</b>."], diff ? { P: all.reduce(left, all.reduce(up, P0)), bad: P } : { P: P0 });
    push(1, ["Hỏi ngược: ô này lấy từ đâu?", "Ask backwards: where from?"], ["Sang trái k thì ô j lấy số ở ô <b>(j + k) mod n</b>. Không cần dịch từng ô một, không sợ ghi đè.", "After a left shift by k, cell j takes from cell <b>(j + k) mod n</b>. No moving one step at a time, no overwriting."], { P: P0 });
    S.forEach((q) => { const isRow = q.i !== undefined, x = isRow ? q.i : q.j, k = isRow ? R[x] : C[x]; push(2, k ? (isRow ? [`Hàng ${x} sang trái ${k}`, `Row ${x} left by ${k}`] : [`Cột ${x} lên trên ${k}`, `Column ${x} up by ${k}`]) : isRow ? [`Hàng ${x} đứng yên`, `Row ${x} stays`] : [`Cột ${x} đứng yên`, `Column ${x} stays`], k ? [`${L(q.was)} → <b>${L(q.now)}</b>. Ô 0 lấy từ ô (0 + ${k}) mod ${n} = ${k % n}.`, `${L(q.was)} → <b>${L(q.now)}</b>. Cell 0 takes from cell (0 + ${k}) mod ${n} = ${k % n}.`] : ["Số bước là 0.", "The shift is 0."], { P: q.P, i: q.i, j: q.j, lines: isRow ? [0, 1, 2] : [3, 4, 5] }); });
    end([`Hàng đầu: <b>${row(answer)}</b>. Cả lưới ở trong hình.`, `First row: <b>${row(answer)}</b>. The whole grid is in the picture.`], ["Mỗi ô được chép hai lần: thời gian <b>O(n²)</b>, bộ nhớ <b>O(n²)</b> cho lưới mới.", "Each cell is copied twice: time <b>O(n²)</b>, memory <b>O(n²)</b> for the new grid."], ["Xoay vòng? Hỏi <b>ô đích lấy từ đâu</b> và dùng phép chia lấy dư. Họ hàng: bài 189, 1260.", "Cyclic shift? Ask <b>where the target cell takes from</b> and use the remainder. Relatives: problems 189, 1260."], { P, fin: true });
    return { answer, steps, n, V, R, C };
  },

  draw(st, g, { n, V, R, C }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const p = Math.min(56, (W - 70) / n), x0 = W / 2 - 18 - (n * p) / 2, X = (j) => x0 + (j + 0.5) * p, Y = (i) => 10 + (i + 0.5) * p, s = p - Math.min(6, p * .14);
    st.P.forEach((r, i) => r.forEach((id, j) => { const act = st.i === i || st.j === j, off = st.bad && V[st.bad[i][j]] !== V[id], t = String(V[id]); g.box("v" + id, X(j), Y(i), s, s, { t, size: Math.min(20, s * .5, (s - 4) / t.length * 1.7), bold: true, r: 6, c: off ? "red" : act ? "g1" : st.fin ? "g2" : "g0", fill: act ? "solid" : "tint", ink: act ? undefined : "ink" }); }));
    R.forEach((k, i) => g.text("r" + i, X(n - 1) + p / 2 + 20, Y(i), "← " + k, { size: 15, bold: st.i === i, c: st.i === i ? "g1" : "soft" }));
    C.forEach((k, j) => g.text("c" + j, X(j), Y(n - 1) + p / 2 + 14, "↑ " + k, { size: Math.min(15, p * .4), bold: st.j === j, c: st.j === j ? "g1" : "soft" }));
    y = 10 + n * p + 34;
    if (st.bad) note("w", ["đỏ: sai so với đáp án", "red: differs from the answer"], { size: 13.5, c: "red" });
    g.text("floor", 0, y, "");
  },
};
