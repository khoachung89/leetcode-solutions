const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2684, Maximum Number of Moves in a Grid. Every move goes one column to the right, so the number of moves is just the farthest column reached. Spread the reachable cells column by column (arrows go to a larger number) until a column has none. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 3, 3, 5, 9], [5, 4, 1, 3, 1], [3, 6, 2, 11, 7], [10, 9, 13, 15, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 4, 3, 5], [5, 4, 9, 3], [3, 4, 2, 11], [10, 9, 13, 15]]] },
    ex1: { name: ["Kẹt ngay từ đầu", "Stuck at once"], input: [[[3, 2, 4], [2, 1, 9], [1, 1, 7]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 6); return [arr(m, () => arr(n, (q) => r(1, 15)))];
  },
  code: [
    ["tới được = mọi ô của cột 0", "reachable = every cell of column 0"],
    ["với c từ 1 đến n − 1:", "for c from 1 to n − 1:"],
    ["    mới = các ô của cột c có một ô tới được ở bên trái", "    new = cells of column c having a reachable cell on the left"],
    ["              (hàng trên, cùng hàng, hàng dưới) mà nhỏ hơn", "              (row above, same row, row below) that is smaller"],
    ["    mới rỗng:   trả về c − 1", "    new is empty:   return c − 1"],
    ["    tới được = mới", "    reachable = new"],
    ["trả về n − 1", "return n − 1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, sm = m <= 5 && n <= 7, S = [A.map((_, i) => i)], from = [{}]; let answer = n - 1; for (let c = 1; c < n; c++) { const nw = [], fr = {}; for (let i = 0; i < m; i++) for (const q of [i, i - 1, i + 1]) if (S[c - 1].includes(q) && A[q][c - 1] < A[i][c]) { if (!(i in fr)) { nw.push(i); fr[i] = []; } fr[i].push(q); } if (!nw.length) { answer = c - 1; break; } if (sm) { S.push(nw); from.push(fr); } else S[c] = nw; } const path = []; if (sm) { let i = S[answer][0]; for (let c = answer; c >= 0; c--) { path.unshift(i); if (c) i = from[c][i][0]; } } const gr = []; if (sm) { let i = A.findIndex((q) => q[0] === Math.min(...A.map((z) => z[0]))); gr.push(i); for (let c = 1; c < n; c++) { let b = -1; for (const q of [i - 1, i, i + 1]) if (q >= 0 && q < m && A[q][c] > A[i][c - 1] && (b < 0 || A[q][c] < A[b][c])) b = q; if (b < 0) break; gr.push(b); i = b; } }
    push(0, ["Đi sang phải, số phải tăng", "Move right to larger numbers"], ["Bắt đầu ở ô bất kỳ của <b>cột đầu</b>. Mỗi bước sang cột kế: ngang, chéo lên hoặc chéo xuống, tới số <b>lớn hơn</b>.", "Start anywhere in <b>the first column</b>. Each move goes to the next column: straight, up or down one row, to a <b>larger</b> number."], {});
    push(0, [`Nhiều nhất ${num(answer)} bước`, `At most ${numE(answer)} move${es(answer)}`], answer ? ["Đây là một đường đi dài nhất.", "Here is one longest walk."] : ["Không ô nào ở cột đầu đi tiếp được.", "No cell in the first column can move on."], { P: path });
    push(1, ["Tham lam: chọn số nhỏ nhất?", "Greedy: go to the smallest?"], sm && gr.length - 1 < answer ? [`Từ số nhỏ nhất, luôn sang số nhỏ nhất đi được: chỉ <b>${gr.length - 1}</b> bước.`, `From the smallest number, always to the smallest possible: only <b>${gr.length - 1}</b> move${es(gr.length - 1)}.`] : ["Có thể kẹt sớm. Còn thử mọi đường thì tới <b>3ⁿ</b> đường.", "It can get stuck early. Trying every walk may take <b>3ⁿ</b> of them."], { P: gr, bad: true });
    push(2, ["Số bước = số cột đã đi", "Moves = columns crossed"], ["Mỗi bước sang đúng một cột. Vậy chỉ cần tìm <b>cột xa nhất</b> còn tới được.", "Each move crosses exactly one column. So just find <b>the farthest column</b> that can be reached."], { c: 0, lines: [0] });
    if (sm) for (let c = 1; c <= Math.min(answer + 1, n - 1); c++) push(2, c <= answer ? [`Cột ${c}: tới được ${S[c].length} ô`, `Column ${c}: ${S[c].length} cell${es(S[c].length)} reached`] : [`Cột ${c}: không ô nào`, `Column ${c}: none`], c <= answer ? [`Ô được đánh dấu khi có một ô xanh <b>bên trái nhỏ hơn</b> nó.`, `A cell is marked when a green cell <b>on its left is smaller</b>.`] : [`Mọi đường đều dừng ở cột ${answer}. Đáp án <b>${answer}</b>.`, `Every walk ends by column ${answer}. The answer is <b>${answer}</b>.`], { c, F: c <= answer ? from[c] : {}, lines: c <= answer ? [1, 2, 3, 5] : [1, 4] }); else push(2, ["Lan từng cột", "Spread column by column"], ["Mỗi ô chỉ nhìn ba ô bên trái.", "Each cell looks at three cells on its left."], { lines: [1, 2, 3, 4, 5] });
    end([`Nhiều nhất: <b>${num(answer)}</b> bước.`, `At most: <b>${numE(answer)}</b> move${es(answer)}.`], ["Mỗi ô xem ba ô bên trái: <b>O(m · n)</b>.", "Each cell checks three on its left: <b>O(m · n)</b>."], ["Luôn đi về một phía? <b>Lan theo từng lớp</b>, không cần nhớ từng đường.", "Always moving one way? <b>Spread layer by layer</b>; no need to track walks."], { P: path, lines: answer === n - 1 ? [6] : [4] });
    return { answer, steps, A, sm, S: sm ? S : null, answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, sm, S, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const on = (i, j) => st.c != null && j <= st.c && S[j] && S[j].includes(i), C = table("t", A, (v, i, j) => (st.P ? (st.P[j] === i ? (st.bad ? "red!" : "g2!") : "") : on(i, j) ? (j === st.c ? "g2!" : "g2") : st.c != null && j < st.c ? "-" : j === st.c ? "red" : ""), { top: A[0].map((_, j) => String(j)), max: 48, h: 38, size: 15 }); const ar = (key, i, j, k, c) => { const a = C.X(j), b = C.X(j + 1), h = C.c / 2 - 5, d = (k - i) * 13; g.line(key, a + h, C.Y(i) + d, b - h, C.Y(k) - d, { c, w: 2.4, arrow: true, layer: 2 }); }; if (st.P) st.P.forEach((i, j) => { if (j) ar("p" + j, st.P[j - 1], j - 1, i, st.bad ? "red" : "g2"); }); else if (st.F) Object.entries(st.F).forEach(([i, L]) => L.forEach((q) => ar(`f${i}_${q}`, q, st.c - 1, +i, "g1"))); note("n", st.P ? " " : ["số trên cùng: số thứ tự cột", "top row: column numbers"], { size: 12.5 }); }
    if (st.done) ans([`${out} bước`, `${outE} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
