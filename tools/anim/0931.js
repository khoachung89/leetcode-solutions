const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 931, Minimum Falling Path Sum. The best way into a cell only needs the best sums of the three cells above it. Fill the sums row by row and the smallest one in the last row is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random small squares, negatives too.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 1, 5, 3], [7, 8, 6, 2], [5, 9, 7, 1], [6, 4, 8, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 1, 3], [6, 5, 4], [7, 8, 9]]] },
    ex1: { name: ["Có số âm", "With negatives"], input: [[[-19, 57], [-40, -5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5); return [arr(n, () => arr(n, () => (r(0, 1) ? r(1, 9) : r(-9, 20))))];
  },
  code: [
    ["tổng của hàng đầu = chính các số ở đó", "sums of the first row = its own numbers"],
    ["với mỗi hàng tiếp theo,     mỗi ô:", "for each next row,     each cell:"],
    ["    tổng = số ở ô     + nhỏ nhất trong ba tổng phía trên (trái,     giữa,     phải)", "    sum = its number     + least of the three sums above (left,     middle,     right)"],
    ["trả về tổng nhỏ nhất ở hàng cuối", "return the least sum of the last row"],
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = M.length, S = [M[0]], F = [M[0].map(() => -1)]; for (let i = 1; i < n; i++) { const p = S[i - 1], f = M[i].map((_, j) => { let b = j; if (j && p[j - 1] < p[b]) b = j - 1; if (j < n - 1 && p[j + 1] < p[b]) b = j + 1; return b; }); F.push(f); S.push(M[i].map((v, j) => v + p[f[j]])); } const answer = Math.min(...S[n - 1]); let c = S[n - 1].indexOf(answer); const P = Array(n); for (let i = n - 1; i >= 0; i--) { P[i] = c; c = F[i][c]; } let g1 = M[0].indexOf(Math.min(...M[0])), gs = M[0][g1]; const Gp = [g1]; for (let i = 1; i < n; i++) { let b = -1; for (let j = Math.max(0, g1 - 1); j <= Math.min(n - 1, g1 + 1); j++) if (b < 0 || M[i][j] < M[i][b]) b = j; g1 = b; gs += M[i][b]; Gp.push(b); } const sm = n <= 6, m = (v) => String(v).replace("-", "−"), sg = (a, b) => `${m(a)} ${b < 0 ? "−" : "+"} ${Math.abs(b)}`, ps = P.map((j, i) => M[i][j]), js = (a) => a.map((v, i) => (i ? (v < 0 ? "− " + -v : "+ " + v) : m(v))).join(" ");
    push(0, ["Đường rơi có tổng nhỏ nhất", "The falling path with the least sum"], ["Bắt đầu ở một ô bất kỳ của hàng đầu. Mỗi bước xuống một hàng: <b>thẳng xuống, hoặc lệch một cột</b>. Tìm tổng nhỏ nhất khi tới hàng cuối.", "Start at any cell of the first row. Each step goes one row down: <b>straight, or one column aside</b>. Find the least sum on reaching the last row."], { k: 0 });
    push(0, [`Nhỏ nhất: ${m(answer)}`, `The least: ${m(answer)}`], [sm ? `${js(ps)} = ${m(answer)}.` : "Xem các bước sau.", sm ? `${js(ps)} = ${m(answer)}.` : "See the next steps."], { k: 0, p: P });
    push(1, ["Mỗi bước chọn số nhỏ nhất?", "Always step to the smallest number?"], gs > answer ? [`Được ${m(gs)}, <b>sai</b>: số nhỏ trước mắt dẫn tới chỗ lớn phía dưới. Còn thử mọi đường thì số đường gần như nhân ba sau mỗi hàng.`, `It gives ${m(gs)}, <b>wrong</b>: a small number now leads to large ones below. Trying all paths almost triples them with every row.`] : [`Lần này cũng ra ${m(gs)}, nhưng số nhỏ trước mắt có thể dẫn tới chỗ lớn phía dưới. Còn thử mọi đường thì quá nhiều.`, `It gives ${m(gs)} here too, but a small number now can lead to large ones below. And there are far too many paths to try.`], { k: 0, p: Gp, bad: gs > answer ? 1 : 0 });
    push(2, ["Mỗi ô nhớ một tổng tốt nhất", "Each cell keeps one best sum"], ["Đi vào một ô chỉ từ <b>ba ô phía trên</b>. Đường trước đó thế nào không quan trọng, chỉ cần <b>tổng nhỏ nhất</b> của ba ô ấy.", "A cell is entered only from the <b>three cells above</b>. How they were reached does not matter, just their <b>least sums</b>."], { k: 1, lines: [0] });
    if (sm) for (let i = 1; i < n; i++) { const j = P[i], u = F[i][j], w = [j - 1, j, j + 1].filter((x) => x >= 0 && x < n).map((x) => m(S[i - 1][x])); push(2, [`Hàng ${i + 1}: ${S[i].map(m).join(", ")}`, `Row ${i + 1}: ${S[i].map(m).join(", ")}`], [`Ví dụ ô số ${m(M[i][j])}: phía trên là ${w.join(", ")}, lấy <b>${m(S[i - 1][u])}</b>. ${sg(S[i - 1][u], M[i][j])} = <b>${m(S[i][j])}</b>.`, `Take the cell with ${m(M[i][j])}: above it are ${w.join(", ")}, choose <b>${m(S[i - 1][u])}</b>. ${sg(S[i - 1][u], M[i][j])} = <b>${m(S[i][j])}</b>.`], { k: i + 1, u: [i, j], lines: [1, 2] }); } else push(2, ["Tính từng hàng", "Row by row"], [`${num(n)} hàng.`, `${numE(n)} rows.`], { k: 1, lines: [1, 2] });
    push(2, [`Nhỏ nhất ở hàng cuối: ${m(answer)}`, `Least in the last row: ${m(answer)}`], ["Lần ngược mũi tên là ra đường đi.", "Follow the arrows back to get the path."], { k: n, p: P, lines: [3] });
    end([`Tổng nhỏ nhất: <b>${m(answer)}</b>.`, `The least sum: <b>${m(answer)}</b>.`], ["Mỗi ô ba phép so: <b>O(n²)</b>, chỉ cần nhớ một hàng.", "Three comparisons per cell: <b>O(n²)</b>, remembering one row."], ["Nhiều đường cùng qua một ô thì <b>chỉ giữ đường tốt nhất tới ô đó</b>.", "When many paths pass a cell, <b>keep only the best one into it</b>."], { k: n, p: P });
    return { answer, steps, M: sm ? M : [], S: sm ? S : [], F: sm ? F : [], n, sm, tx: m(answer), answer };
  },

  draw(st, g, { M, S, F, n, sm, tx }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const cw = Math.min(68, (W - 10) / n), ch = 46, dy = 64, X = (j) => W / 2 + (j - (n - 1) / 2) * cw, y0 = y + 26, Y = (i) => y0 + i * dy, mn = (v) => String(v).replace("-", "−"), c = st.bad ? "red" : "g2"; for (let i = 1; i < st.k; i++) for (let j = 0; j < n; j++) { const p = F[i][j], on = st.p && !st.bad && st.p[i] === j, now = st.u && st.u[0] === i; g.line("a" + i + "_" + j, X(p), Y(i - 1) + ch / 2, X(j), Y(i) - ch / 2 - 1, { c: on ? "g2" : now ? "g1" : "line", w: on ? 3.6 : now ? 2.4 : 1.6, arrow: true, layer: 0 }); } if (st.p && st.k < 2) for (let i = 1; i < n; i++) g.line("p" + i, X(st.p[i - 1]), Y(i - 1) + ch / 2, X(st.p[i]), Y(i) - ch / 2 - 1, { c, w: 3.4, arrow: true, layer: 0 }); M.forEach((w, i) => w.forEach((v, j) => { const on = st.p && st.p[i] === j, hot = st.u && st.u[0] === i && st.u[1] === j, up = st.u && st.u[0] === i + 1 && Math.abs(st.u[1] - j) < 2, d = i < st.k; g.box("c" + i + "_" + j, X(j), Y(i), cw - 8, ch, { r: 8, c: on ? c : hot ? "g1" : d ? "g0" : "line", fill: on || hot ? "tint" : "pane", on: !!(on || hot || up), layer: 1 }); g.text("v" + i + "_" + j, X(j), Y(i) - (d ? 9 : 0), mn(v), { size: d ? 13.5 : 17, bold: !d, c: d ? "soft" : "ink" }); if (d) g.text("s" + i + "_" + j, X(j), Y(i) + 10, mn(S[i][j]), { size: 16, bold: true, c: on ? "g2" : "ink" }); })); y = Y(n - 1) + ch / 2 + 10; if (st.k && !st.done) note("lg", ["trên: số ở ô, dưới: tổng tốt nhất", "top: the number, bottom: best sum"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`tổng ${tx}`, `sum ${tx}`]);
    g.text("floor", 0, y, "");
  },
};
