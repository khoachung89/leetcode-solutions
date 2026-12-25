const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3531, Count Covered Buildings. \"Someone on both sides\" only needs the farthest building on each side. Store the smallest and largest position of every row and column, then test each building at once. Viewers play, pause, step or scrub, switch language, change speed and try random city grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [[1, 3], [3, 1], [3, 3], [5, 3], [3, 5], [2, 3], [2, 2], [4, 4], [2, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, [[1, 2], [2, 2], [3, 2], [2, 1], [2, 3]]] },
    ex1: { name: ["Không tòa nào", "None at all"], input: [3, [[1, 1], [1, 2], [2, 1], [2, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 6), S = new Set(), o = [], k = r(4, Math.min(10, n * n)); while (o.length < k) { const x = r(1, n), z = r(1, n); if (!S.has(x * 10 + z)) { S.add(x * 10 + z); o.push([x, z]); } } return [n, o];
  },
  code: [
    ["với mỗi tòa nhà (x, y):", "for each building (x, y):"],
    ["    cập nhật y nhỏ nhất và lớn nhất của cột x,   x nhỏ nhất và lớn nhất của hàng y", "    update the smallest and largest y of column x,   and x of row y"],
    ["đếm các tòa (x, y) mà:", "count the buildings (x, y) where:"],
    ["    y nhỏ nhất[x] < y < y lớn nhất[x]   và   x nhỏ nhất[y] < x < x lớn nhất[y]", "    min y[x] < y < max y[x]   and   min x[y] < x < max x[y]"],
  ],

  record([n, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cx = new Map(), rw = new Map(), up = (m, k, v) => { const q = m.get(k); if (!q) m.set(k, [v, v]); else { if (v < q[0]) q[0] = v; if (v > q[1]) q[1] = v; } }; B.forEach(([x, z]) => { up(cx, x, z); up(rw, z, x); }); const ok = B.map(([x, z]) => { const [a, b] = cx.get(x), [c, d] = rw.get(z); return a < z && z < b && c < x && x < d; }), answer = ok.filter((v) => v).length, sm = n <= 8, fi = ok.indexOf(true), ck = ([x, z]) => { const [a, b] = cx.get(x), [c, d] = rw.get(z); return [c < x, x < d, a < z, z < b]; };
    push(0, ["Tòa nhà được bao quanh cả bốn phía", "Buildings covered on all four sides"], ["Phải có tòa nhà khác <b>bên trái, bên phải, bên dưới và bên trên</b>, trên cùng hàng hoặc cột.", "There must be others <b>left, right, below and above</b>, in the same row or column."], fi >= 0 ? { c: fi } : {});
    push(0, [`Có ${num(answer)} tòa`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ["Không cần đứng sát nhau, xa cũng được.", "They need not be adjacent; far away is fine."], { t: B.length });
    push(1, ["Với mỗi tòa, quét mọi tòa khác?", "Scan all others for each building?"], ["100.000 × 100.000 là <b>10 tỉ</b> phép so.", "100,000 × 100,000 is <b>10 billion</b> comparisons."], {});
    push(1, ["Phải tìm tòa gần nhất mỗi phía?", "Find the nearest on each side?"], ["Không cần. Chỉ hỏi <b>có hay không</b>, nên nhìn tòa <b>xa nhất</b> là đủ.", "No need. The question is just <b>yes or no</b>, so the <b>farthest</b> one is enough."], {});
    push(2, ["Ghi hai đầu của mỗi cột", "Record both ends of every column"], ["Vạch dọc nối tòa thấp nhất với tòa cao nhất cùng x.", "A vertical bar joins the lowest and highest building with the same x."], { v: true, lines: [0, 1] });
    push(2, ["Ghi hai đầu của mỗi hàng", "Record both ends of every row"], ["Vạch ngang nối tòa trái nhất với tòa phải nhất cùng y.", "A horizontal bar joins the leftmost and rightmost with the same y."], { v: true, h: true, lines: [0, 1] });
    if (sm) B.slice(0, 12).forEach((b, i) => { const [l, rr, d, u] = ck(b), ms = [[!l, "trái", "left"], [!rr, "phải", "right"], [!d, "dưới", "below"], [!u, "trên", "above"]].filter((q) => q[0]); push(2, ok[i] ? [`Tòa (${b[0]}, ${b[1]}): được bao quanh`, `(${b[0]}, ${b[1]}): covered`] : [`Tòa (${b[0]}, ${b[1]}): không`, `(${b[0]}, ${b[1]}): no`], ok[i] ? ["Nằm <b>hẳn bên trong</b> cả vạch ngang lẫn vạch dọc.", "It lies <b>strictly inside</b> both bars."] : [`Không có ai ở phía <b>${ms.map((q) => q[1]).join(", ")}</b>.`, `Nobody to the <b>${ms.map((q) => q[2]).join(", ")}</b>.`.replace("to the <b>below", "<b>below").replace("to the <b>above", "<b>above")], { v: true, h: true, c: i, t: i + 1, lines: [2, 3] }); });
    end([`Có <b>${num(answer)}</b> tòa được bao quanh.`, `<b>${numE(answer)}</b> building${es(answer)} covered.`], ["Hai lượt duyệt: <b>O(n + số tòa)</b>.", "Two passes: <b>O(n + buildings)</b>."], ["Hỏi có ai ở phía đó không? Chỉ cần <b>nhỏ nhất và lớn nhất</b>.", "Asking whether anyone is on that side? <b>Smallest and largest</b> are enough."], { v: true, h: true, t: B.length, lines: [2, 3] });
    return { answer, steps, n, B, ok, cx: n <= 8 ? [...cx] : [], rw: n <= 8 ? [...rw] : [] };
  },

  draw(st, g, { n, B, ok, cx, rw, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 8) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const c = Math.min(46, (W - 40) / n, 250 / n), x0 = W / 2 - n * c / 2 + 8, y0 = y + 4, X = (x) => x0 + (x - .5) * c, Y = (z) => y0 + (n - z + .5) * c; for (let i = 1; i <= n; i++) { for (let j = 1; j <= n; j++) g.box(`g${i}_${j}`, X(i), Y(j), c - 3, c - 3, { r: 5, ...look("") }); g.text("tx" + i, X(i), y0 + n * c + 9, i, { size: 13 }); g.text("ty" + i, x0 - 11, Y(i), i, { size: 13 }); } const cb = st.c != null ? B[st.c] : null; if (st.v) cx.forEach(([x, [a, b]]) => { if (a < b) g.line("v" + x, X(x), Y(a), X(x), Y(b), { c: cb && cb[0] === x ? "g1" : "g0", w: cb && cb[0] === x ? 5 : 3, layer: 2, dim: cb && cb[0] !== x }); }); if (st.h) rw.forEach(([z, [a, b]]) => { if (a < b) g.line("h" + z, X(a), Y(z), X(b), Y(z), { c: cb && cb[1] === z ? "g1" : "g3", w: cb && cb[1] === z ? 5 : 3, layer: 2, dim: cb && cb[1] !== z }); }); if (cb && !st.v) { const [x, z] = cb, C = cx.find((q) => q[0] === x)[1], R = rw.find((q) => q[0] === z)[1]; [[R[0], z], [R[1], z], [x, C[0]], [x, C[1]]].forEach(([a, b], i) => { if (a !== x || b !== z) g.line("ar" + i, X(x), Y(z), X(a), Y(b), { c: "g1", w: 3, layer: 2 }); }); }
    B.forEach(([x, z], i) => { const dn = st.t != null && i < st.t; g.box("b" + i, X(x), Y(z), c * .52, c * .52, { r: 4, layer: 2, ...look(i === st.c ? (ok[i] ? "g2#" : "red#") : dn && ok[i] ? "g2#" : dn ? "red" : "ink#") }); }); y = y0 + n * c + 20; note("n", st.t != null ? ["xanh lá: được bao quanh; đỏ: không", "green: covered; red: not"] : ["ô đen: tòa nhà", "black squares: buildings"], { size: 13 }); if (st.t != null && !st.done) chips("z", [[`đếm: ${ok.slice(0, st.t).filter((v) => v).length}`, `count: ${ok.slice(0, st.t).filter((v) => v).length}`]], () => "g4"); }
    if (st.done) ans([`${answer} tòa`, `${answer} building${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
