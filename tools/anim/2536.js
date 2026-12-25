const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2536, Increment Submatrices by One. Instead of filling each rectangle, put four marks at its corners. When everything is summed from the top left, +1 spreads right and down, and the other marks stop it exactly at the border. Viewers play, pause, step or scrub, switch language, change speed and try random small grids and a few rectangles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, [[0, 1, 2, 2], [1, 0, 3, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, [[1, 1, 2, 2], [0, 0, 1, 1]]] },
    ex1: { name: ["Phủ hết lưới", "Covering the whole grid"], input: [2, [[0, 0, 1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5); return [n, arr(r(1, 4), () => { const a = r(0, n - 1), b = r(0, n - 1); return [a, b, r(a, n - 1), r(b, n - 1)]; })];
  },
  code: [
    ["D = lưới 0,   thừa một hàng và một cột", "D = grid of 0,   with one spare row and column"],
    ["với mỗi hình (h1, c1, h2, c2):", "for each rectangle (r1, c1, r2, c2):"],
    ["    D[h1][c1] += 1,     D[h1][c2 + 1] −= 1", "    D[r1][c1] += 1,     D[r1][c2 + 1] −= 1"],
    ["    D[h2 + 1][c1] −= 1,     D[h2 + 1][c2 + 1] += 1", "    D[r2 + 1][c1] −= 1,     D[r2 + 1][c2 + 1] += 1"],
    ["cộng dồn từng hàng từ trái sang", "running sums along each row, left to right"],
    ["cộng dồn từng cột từ trên xuống", "running sums down each column"],
    ["trả về phần n × n", "return the n × n part"],
  ],

  record([n, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const E = () => Array.from({ length: n + 1 }, () => Array(n + 1).fill(0)), cp = (X) => X.map((q) => [...q]), sm = n <= 6 && Q.length <= 7, D = E(), T = [], F = E(), S0 = []; Q.forEach(([a, b, c, d], q) => { const mk = [[a, b, 1], [a, d + 1, -1], [c + 1, b, -1], [c + 1, d + 1, 1]]; mk.forEach(([i, j, v]) => { D[i][j] += v; }); if (sm) T.push({ q, D: cp(D), mk, rc: [a, b, c, d] }); }); const R = cp(D); R.forEach((q) => { for (let j = 1; j <= n; j++) q[j] += q[j - 1]; }); const V = cp(R); for (let i = 1; i <= n; i++) for (let j = 0; j <= n; j++) V[i][j] += V[i - 1][j]; const answer = V.slice(0, n).map((q) => q.slice(0, n)), mxv = answer.reduce((x, q) => q.reduce((z, v) => Math.max(z, v), x), 0);
    push(0, ["Cộng 1 vào từng hình chữ nhật", "Add 1 to each rectangle"], [`Lưới ${num(n)} × ${num(n)} toàn số 0. Mỗi truy vấn tăng <b>mọi ô</b> trong một hình chữ nhật.`, `A ${numE(n)} × ${numE(n)} grid of 0s. Each query raises <b>every cell</b> of a rectangle.`], sm ? { rc: Q[0], D: E(), pl: true } : {});
    push(0, ["Lưới cuối cùng", "The final grid"], [`Ô được phủ nhiều nhất có <b>${num(mxv)}</b> hình.`, `The most covered cell lies in <b>${numE(mxv)}</b> rectangle${es(mxv)}.`], sm ? { D: V, fin: true } : {});
    push(1, ["Tô từng ô của từng hình?", "Fill every cell each time?"], ["10.000 truy vấn × 250.000 ô là <b>2,5 tỉ</b> phép cộng.", "10,000 queries × 250,000 cells is <b>2.5 billion</b> additions."], sm ? { rc: Q[0], D: E(), pl: true, bad: true } : {});
    push(2, ["Chỉ đánh dấu bốn góc", "Mark only the four corners"], ["Khi cộng dồn, +1 sẽ <b>lan sang phải và xuống dưới</b>. Đặt −1 ngay ngoài cạnh phải và cạnh dưới để <b>chặn lại</b>.", "When summed, +1 <b>spreads right and down</b>. A −1 just outside the right and the bottom side <b>stops it</b>."], sm ? { D: E(), lines: [0] } : { lines: [0] });
    T.forEach((t) => push(2, [`Hình ${t.q + 1}: hàng ${t.rc[0]}–${t.rc[2]}, cột ${t.rc[1]}–${t.rc[3]}`, `Rectangle ${t.q + 1}: rows ${t.rc[0]}–${t.rc[2]}, columns ${t.rc[1]}–${t.rc[3]}`], ["Góc chéo bị trừ <b>hai lần</b> nên cộng bù +1.", "The far corner is subtracted <b>twice</b>, so give back +1."], { D: t.D, mk: t.mk, rc: t.rc, lines: [1, 2, 3] })); if (!sm) push(2, ["Mỗi truy vấn bốn dấu", "Four marks per query"], ["Dù hình lớn cỡ nào.", "However large the rectangle."], { lines: [1, 2, 3] });
    push(2, ["Cộng dồn từng hàng", "Sum along each row"], ["Mỗi ô nhận thêm ô <b>bên trái</b> nó.", "Each cell gains the one <b>on its left</b>."], sm ? { D: R, dir: "h", lines: [4] } : { lines: [4] });
    push(2, ["Cộng dồn từng cột", "Sum down each column"], ["Mỗi ô nhận thêm ô <b>bên trên</b> nó. Hàng và cột thừa đều về 0.", "Each cell gains the one <b>above</b>. The spare row and column end at 0."], sm ? { D: V, dir: "v", lines: [5] } : { lines: [5] });
    end(["Bỏ hàng và cột thừa là xong.", "Drop the spare row and column: done."], ["Mỗi truy vấn O(1), cộng dồn một lần: <b>O(n² + q)</b>.", "O(1) per query, one summation: <b>O(n² + q)</b>."], ["Nhiều lần cộng vào một vùng? <b>Mảng hiệu</b>: đánh dấu biên, cộng dồn sau.", "Many additions to ranges? <b>Difference array</b>: mark borders, sum later."], sm ? { D: V, fin: true, lines: [6] } : { lines: [6] });
    return { answer, steps, n, Q, sm };
  },

  draw(st, g, { n, Q, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const f = (v) => (v < 0 ? "−" + -v : String(v)), m = st.fin || st.pl ? n : n + 1, rows = st.D.slice(0, m).map((q) => q.slice(0, m).map(f)), rc = st.rc, C = table("t", rows, (_, i, j) => { const v = st.D[i][j], hit = (st.mk || []).some((q) => q[0] === i && q[1] === j); if (hit) return (v > 0 ? "g2" : v < 0 ? "red" : "") + "!"; if (st.pl) return i >= rc[0] && i <= rc[2] && j >= rc[1] && j <= rc[3] ? (st.bad ? "red" : "g0") : ""; if (!st.fin && (i === n || j === n) && !v) return "-"; return v > 1 ? "g3" : v > 0 ? "g2" : v < 0 ? "red" : ""; }, { top: Array.from({ length: m }, (_, j) => String(j)), side: rows.map((_, i) => String(i)), sw: 22, max: 42, h: 33, size: 15 }); if (rc && st.mk) { const h = 16.5, w = C.c / 2; const X0 = C.X(rc[1]) - w, X1 = C.X(rc[3]) + w, Y0 = C.Y(rc[0]) - h, Y1 = C.Y(rc[2]) + h; [[X0, Y0, X1, Y0], [X0, Y1, X1, Y1], [X0, Y0, X0, Y1], [X1, Y0, X1, Y1]].forEach((q, z) => g.line("rc" + z, ...q, { c: "g1", w: 2, layer: 2 })); } note("n", st.dir === "h" ? ["→ cộng dồn sang phải", "→ summing to the right"] : st.dir === "v" ? ["↓ cộng dồn xuống dưới", "↓ summing downward"] : st.mk ? ["khung cam: hình chữ nhật cần tăng", "orange frame: the rectangle to raise"] : " ", { size: 12.5 }); }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
