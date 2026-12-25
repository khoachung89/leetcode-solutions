const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1706, Where Will the Ball Fall. In each row the ball moves one column over, and only if the neighbouring board leans the same way. A wall or an opposite lean forms a trap. Viewers play, pause, step or scrub, switch language, change speed and try random small boxes with boards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 1, 1, 1], [-1, -1, -1, 1, 1], [1, 1, 1, -1, -1], [1, 1, 1, 1, -1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 1, -1, -1], [1, 1, 1, -1, -1], [-1, -1, -1, 1, 1], [1, 1, 1, 1, -1], [-1, -1, -1, -1, -1]]] },
    ex1: { name: ["Hộp chỉ một ô", "A box of one cell"], input: [[[-1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6); return [arr(r(1, 5), () => { let v = r(0, 1) ? 1 : -1; return arr(n, () => { if (r(0, 3) === 0) v = -v; return v; }); })];
  },
  code: [
    ["với mỗi cột thả bi:     c = cột đó", "for each starting column:     c = that column"],
    ["    với từng hàng từ trên xuống:", "    for each row from the top:"],
    ["        k = c + hướng tấm ván ở (hàng, c)          (phải: + 1, trái: − 1)", "        k = c + lean of the board at (row, c)          (right: + 1, left: − 1)"],
    ["        k ra ngoài tường,     hoặc ván ở k nghiêng ngược lại:     kẹt,     ghi −1", "        k is past the wall,     or the board at k leans the other way:     stuck,     write −1"],
    ["        c = k", "        c = k"],
    ["    qua hết các hàng:     ghi c", "    past the last row:     write c"],
  ],

  record([Z]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = Z.length, n = Z[0].length, R = [], answer = []; for (let s = 0; s < n; s++) { const P = [s]; let c = s, st = null; for (let i = 0; i < m; i++) { const d = Z[i][c], k = c + d; if (k < 0 || k >= n) { st = { i, c, d, wall: true }; break; } if (Z[i][k] !== d) { st = { i, c, d }; break; } c = k; P.push(c); } answer.push(st ? -1 : c); R.push({ P, st }); } const sm = m <= 7 && n <= 7, okn = answer.filter((v) => v >= 0).length, sh = n <= 10 ? answer.join(", ").replace(/-/g, "−") : "…";
    push(0, ["Bi rơi ra ở cột nào?", "Where does each ball come out?"], ["Mỗi ô có một tấm ván chéo, đẩy bi sang <b>phải</b> hoặc sang <b>trái</b>. Thả một viên ở đỉnh mỗi cột. Viên bị kẹt thì ghi −1.", "Each cell holds a slanted board pushing the ball <b>right</b> or <b>left</b>. Drop one ball at the top of each column. A stuck ball gives −1."], {});
    push(0, [`${num(okn)} trên ${num(n)} viên rơi ra`, `${numE(okn)} of ${numE(n)} ball${es(n)} get${okn === 1 && n === 1 ? "s" : ""} out`], [n <= 10 ? `Kết quả: ${sh}.` : `Có ${num(n)} viên.`, n <= 10 ? `The result: ${sh}.` : `There are ${numE(n)} balls.`], { sh: R.map((_, i) => i) });
    push(1, ["Bi rơi thẳng xuống?", "Do balls fall straight down?"], ["Không: qua mỗi hàng bi <b>luôn lệch đúng một cột</b>. Nó chỉ qua được khi ô bên cạnh <b>nghiêng cùng chiều</b>.", "No: in every row the ball <b>shifts by exactly one column</b>. It passes only if the next cell <b>leans the same way</b>."], {});
    push(2, ["Hai kiểu kẹt", "Two ways to get stuck"], ["Đụng <b>tường</b>, hoặc hai tấm ván chụm lại thành <b>chữ V</b>. Còn lại thì bi sang cột kế và rơi xuống hàng dưới.", "Hitting the <b>wall</b>, or two boards meeting in a <b>V</b>. Otherwise the ball moves one column and drops a row."], { lines: [0, 1, 2, 3] });
    if (sm) R.forEach((q, s) => { if (s === 0) for (let i = 1; i < q.P.length; i++) push(2, [`Viên 0, hàng ${i - 1}: sang cột ${q.P[i]}`, `Ball 0, row ${i - 1}: to column ${q.P[i]}`], [`Ô (${i - 1}, ${q.P[i - 1]}) và ô (${i - 1}, ${q.P[i]}) nghiêng cùng chiều.`, `Cells (${i - 1}, ${q.P[i - 1]}) and (${i - 1}, ${q.P[i]}) lean the same way.`], { s: 0, up: i, k: i === m ? 1 : 0, lines: [1, 2, 4] }); if (s || q.st) push(2, q.st ? [`Viên ${s}: kẹt ở hàng ${q.st.i}`, `Ball ${s}: stuck in row ${q.st.i}`] : [`Viên ${s}: ra ở cột ${answer[s]}`, `Ball ${s}: out at column ${answer[s]}`], q.st ? (q.st.wall ? [`Bị đẩy vào <b>tường ${q.st.d > 0 ? "phải" : "trái"}</b>.`, `Pushed into the <b>${q.st.d > 0 ? "right" : "left"} wall</b>.`] : ["Hai tấm ván <b>chụm thành chữ V</b>.", "Two boards <b>meet in a V</b>."]) : [`Đi qua các cột ${q.P.join(", ")}.`, `It goes through columns ${q.P.join(", ")}.`], { s, up: q.P.length, k: s + 1, x: !!q.st, lines: q.st ? [2, 3] : [4, 5] }); }); else push(2, ["Thả từng viên", "Drop them one by one"], ["Mỗi viên qua nhiều nhất m hàng.", "Each ball crosses at most m rows."], { lines: [0, 1, 2, 3, 4, 5] });
    end([n <= 10 ? `Kết quả: <b>${sh}</b>.` : `Đã thả xong ${num(n)} viên.`, n <= 10 ? `The result: <b>${sh}</b>.` : `All ${numE(n)} balls dropped.`], ["n viên, m hàng: <b>O(m · n)</b>.", "n balls, m rows: <b>O(m · n)</b>."], ["Bài mô phỏng: tìm <b>một điều kiện duy nhất</b> bao hết mọi kiểu kẹt.", "In simulations, find <b>one condition</b> that covers every way to get stuck."], { sh: R.map((_, i) => i), lines: [5] });
    return { answer, steps, Z: sm ? Z : [], R: sm ? R : [], m, n, sm, sh, answer };
  },

  draw(st, g, { Z, R, m, n, sm, sh, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hộp quá lớn để vẽ)", "(box too large to draw)"]); else { const u = Math.min(50, (W - 20) / n), h = Math.min(44, 210 / m), x0 = W / 2 - (n * u) / 2, y0 = y + 26, X = (c) => x0 + (c + 0.5) * u, Yt = (i) => y0 + i * h, C = ["g0", "g1", "g3", "g4", "g2", "g0", "g1"]; for (let i = 0; i < m; i++) for (let c = 0; c < n; c++) { const a = x0 + c * u + 5, b = x0 + (c + 1) * u - 5, t = Yt(i) + 6, e = Yt(i + 1) - 6; g.box(`q${i}_${c}`, X(c), Yt(i) + h / 2, u - 1, h - 1, { t: "", r: 2, c: "line", fill: "pane", layer: 0 }); g.line(`d${i}_${c}`, a, Z[i][c] > 0 ? t : e, b, Z[i][c] > 0 ? e : t, { c: "soft", w: 2.6 }); } g.line("wl", x0, y0, x0, Yt(m), { c: "ink", w: 3 }); g.line("wr", x0 + n * u, y0, x0 + n * u, Yt(m), { c: "ink", w: 3 }); const path = (s, up, c, x) => { const q = R[s]; for (let i = 1; i < up; i++) g.line(`p${s}_${i}`, X(q.P[i - 1]), Yt(i - 1), X(q.P[i]), Yt(i), { c, w: 3.4 }); let bx = X(q.P[Math.min(up, q.P.length) - 1]), by = Yt(Math.min(up, q.P.length) - 1); if (x && q.st) { const nx = X(q.st.c) + q.st.d * (u / 2 - 6), ny = Yt(q.st.i) + h / 2; g.line(`p${s}_x`, bx, by, nx, ny, { c, w: 3.4 }); bx = nx; by = ny; } return [bx, by]; }; if (st.s != null) { const c = st.x ? "red" : C[st.s]; const [bx, by] = path(st.s, st.up + (st.s === 0 && !st.x && !st.k ? 1 : st.s === 0 && !st.x ? 1 : 0), c, st.x); g.box("ball", bx, by, 17, 17, { t: "", r: 8.5, c, fill: "solid", layer: 2 }); } if (st.sh) st.sh.forEach((s) => { const c = R[s].st ? "red" : C[s], [bx, by] = path(s, R[s].P.length, c, true); if (R[s].st) g.box("bs" + s, bx, by, 13, 13, { t: "", r: 6.5, c, fill: "solid", layer: 2 }); else g.box("bs" + s, bx, by, 13, 13, { t: "", r: 6.5, c, fill: "solid", layer: 2 }); }); for (let c = 0; c < n; c++) g.text("c" + c, X(c), y0 - 17, String(c), { size: 13, bold: true, c: st.s === c ? C[c] : "soft" }); y = Yt(m) + 14; if (!st.done && st.part === 2) cells("r", answer.map((v, i) => (st.k != null && i < st.k ? String(v).replace("-", "−") : "")), (v) => (v === "" ? "line~" : v === "−1" ? "red" : "g2"), { idx: false, max: 40, h: 30, size: 16 }); }
    if (st.done) ans(sh);
    g.text("floor", 0, y, "");
  },
};
