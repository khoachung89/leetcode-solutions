const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1035, Uncrossed Lines. Lines that never cross keep the same order on both rows. So the picture hides an old friend, the longest common subsequence, filled in row by row. Viewers play, pause, step or scrub, switch language, change speed and try random two short number rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 4, 2, 5], [1, 2, 4, 3, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5, 1, 2, 5], [10, 5, 2, 1, 5, 2]] },
    ex1: { name: ["Ngược hẳn nhau", "Exactly reversed"], input: [[1, 2, 3, 4], [4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(2, 5); return [arr(r(1, 6), () => r(1, k)), arr(r(1, 6), () => r(1, k))];
  },
  code: [
    ["nối[i][j] = số đoạn nhiều nhất cho     i số đầu ở trên, j số đầu ở dưới", "lines[i][j] = the most lines for     the first i numbers above, first j below"],
    ["i = 0 hoặc j = 0:     nối = 0", "i = 0 or j = 0:     lines = 0"],
    ["trên[i] = dưới[j]:     nối[i][j] = nối[i−1][j−1] + 1", "top[i] = bottom[j]:     lines[i][j] = lines[i−1][j−1] + 1"],
    ["khác nhau:     nối[i][j] = lớn hơn của     nối[i−1][j], nối[i][j−1]", "different:     lines[i][j] = the larger of     lines[i−1][j], lines[i][j−1]"],
    ["trả về nối[m][n]", "return lines[m][n]"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = B.length, T = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)); for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) T[i][j] = A[i - 1] === B[j - 1] ? T[i - 1][j - 1] + 1 : Math.max(T[i - 1][j], T[i][j - 1]); const tr = (i) => { const o = []; let j = n; while (i && j) { if (A[i - 1] === B[j - 1]) { o.unshift([i - 1, j - 1]); i--; j--; } else if (T[i - 1][j] >= T[i][j - 1]) i--; else j--; } return o; }, answer = T[m][n], best = tr(m), gd = []; let q = 0; A.forEach((v, i) => { const j = B.indexOf(v, q); if (j >= 0) { gd.push([i, j]); q = j + 1; } }); const sm = m <= 7 && n <= 7 && Math.max(...A, ...B) < 1000, eq = A.map((v) => B.map((x, j) => (x === v ? j + 1 : 0)).filter(Boolean));
    push(0, ["Nối các số bằng nhau, không cắt nhau", "Join equal numbers without crossing"], ["Mỗi đoạn nối một số ở trên với <b>số bằng nó</b> ở dưới. Các đoạn không được cắt nhau hay chung đầu. Nối được nhiều nhất mấy đoạn?", "A line joins a number above with <b>an equal one</b> below. Lines may not cross or share an end. How many can be drawn at most?"], { l: [] });
    push(0, [`Nhiều nhất ${num(answer)} đoạn`, `At most ${numE(answer)} line${es(answer)}`], [answer ? "Đây là một cách nối tốt nhất." : "Không có số nào chung.", answer ? "This is one of the best ways." : "The rows share no number."], { l: best });
    push(1, ["Gặp số bằng là nối ngay?", "Join as soon as a match appears?"], gd.length < answer ? [`Chỉ được <b>${gd.length}</b> đoạn. Một đoạn nối quá xa chắn hết những đoạn sau.`, `That gives only <b>${gd.length}</b>. One line reaching too far blocks those after it.`] : [`Lần này cũng được ${num(gd.length)}, nhưng một đoạn nối xa có thể chắn hết những đoạn sau.`, `It gives ${numE(gd.length)} here too, but one far-reaching line may block all those after it.`], { l: gd, bad: gd.length < answer });
    push(2, ["Không cắt nhau là giữ thứ tự", "Not crossing means keeping order"], ["Đầu trên đi sang phải thì đầu dưới cũng đi sang phải. Vậy ta đang tìm <b>dãy con chung dài nhất</b> của hai hàng.", "When the upper ends go right, so do the lower ones. So we are looking for the <b>longest common subsequence</b> of the two rows."], { l: [], k: 0, lines: [0, 1] });
    if (sm) A.forEach((v, i) => push(2, [`Thêm số ${v} ở trên: nối được ${T[i + 1][n]}`, `Add ${v} above: ${T[i + 1][n]} line${es(T[i + 1][n])}`], eq[i].length ? [`Cột có số ${v} ở dưới: lấy ô chéo cộng 1. Các cột khác: số lớn hơn giữa ô trên và ô trái.`, `In columns with ${v} below: the diagonal box plus 1. Elsewhere: the larger of the box above and the one to the left.`] : [`Hàng dưới không có số ${v}, nên chép lại hàng trên.`, `There is no ${v} below, so the row above is copied.`], { l: tr(i + 1), k: i + 1, lines: eq[i].length ? [2, 3] : [3] })); else push(2, ["Điền bảng từng hàng", "Fill the table row by row"], [`${num(m)} × ${num(n)} ô.`, `${numE(m)} × ${numE(n)} boxes.`], { l: [], k: 0, lines: [2, 3] });
    end([`Nối được nhiều nhất <b>${num(answer)}</b> đoạn.`, `At most <b>${numE(answer)}</b> line${es(answer)}.`], ["Mỗi ô tính một lần: <b>O(m · n)</b>.", "Each box is filled once: <b>O(m · n)</b>."], ["Đề kể chuyện hình vẽ? Hỏi xem <b>điều kiện thật ra nói gì</b>: ở đây chỉ là giữ thứ tự.", "A story about drawings? Ask <b>what the rule really says</b>: here it is only about order."], { l: best, k: sm ? m : 0 });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], T: sm ? T : [], m, n, sm, answer };
  },

  draw(st, g, { A, B, T, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(hai hàng quá dài để vẽ)", "(rows too long to draw)"]); else { const M = Math.max(m, n), u = Math.min(46, (W - 14) / M), X = (i) => W / 2 + (i - (M - 1) / 2) * u, y1 = y + 18, y2 = y1 + 82, d = Math.min(34, u - 6), ua = new Map(st.l.map((p, i) => [p[0], i])), ub = new Map(st.l.map((p, i) => [p[1], i])), c = st.bad ? "red" : "g2", fs = (v) => Math.max(11, Math.min(16, ((d - 6) / String(v).length) * 1.7)); st.l.forEach(([i, j]) => g.line("l" + i + "." + j, X(i), y1 + d / 2, X(j), y2 - d / 2, { c, w: 3.5 })); A.forEach((v, i) => g.box("a" + i, X(i), y1, d, d, { t: String(v), size: fs(v), bold: true, r: 8, c: ua.has(i) ? c : st.k && i >= st.k ? "line" : "g0", fill: "tint", on: st.k === i + 1 && !st.done })); B.forEach((v, j) => g.box("b" + j, X(j), y2, d, d, { t: String(v), size: fs(v), bold: true, r: 8, c: ub.has(j) ? c : "g1", fill: "tint" })); y = y2 + d / 2 + 12; if (st.k != null && !st.done) { const hit = (i, j) => i && j && A[i - 1] === B[j - 1]; table("dp", T.map((q, i) => q.map((v) => (i <= st.k ? String(v) : ""))), (v, i, j) => (i > st.k ? "line" : i === st.k && i ? (hit(i, j) ? "g2!" : "g2") : hit(i, j) ? "g2" : ""), { top: ["0", ...B.map(String)], side: ["0", ...A.map(String)], sw: 26, max: 38, h: 25, size: 13.5 }); } }
    if (st.done) ans([`${answer} đoạn`, `${answer} line${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
