const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1914, Cyclically Rotating a Grid. Walk along each rectangular ring and it becomes a circular list. Turning it k times is one shift by k modulo the ring's length, with every ring handled on its own. Viewers play, pause, step or scrub, switch language, change speed and try random small grids and values of k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3, 4, 5, 6], [7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18], [19, 20, 21, 22, 23, 24]], 18] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[40, 10], [30, 20]], 1] },
    ex1: { name: ["Xoay đủ vòng", "A full turn"], input: [[[1, 2], [3, 4]], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = 2 * r(1, 3), n = 2 * r(1, 3); return [arr(m, () => arr(n, () => r(1, 50))), r(0, 1) ? r(1, 20) : r(1, 1000000)];
  },
  code: [
    ["với mỗi vòng, từ ngoài vào trong:", "for each ring, from the outside in:"],
    ["    ô = các ô của vòng, đi ngược chiều kim đồng hồ", "    cells = the ring’s cells, walked anticlockwise"],
    ["    dài = số ô của vòng,     dịch = k mod dài", "    size = number of cells,     shift = k mod size"],
    ["    giá trị ở ô thứ i chuyển tới ô thứ (i + dịch) mod dài", "    the value at cell i moves to cell (i + shift) mod size"],
    ["trả về lưới", "return the grid"],
  ],

  record([G, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, answer = G.map((R) => R.slice()), rn = Math.min(m, n) / 2, RG = []; for (let q = 0; q < rn; q++) { const t = q, l = q, b = m - 1 - q, r = n - 1 - q, C = []; for (let i = t; i < b; i++) C.push([i, l]); for (let j = l; j < r; j++) C.push([b, j]); for (let i = b; i > t; i--) C.push([i, r]); for (let j = r; j > l; j--) C.push([t, j]); const z = C.length, s = k % z, V = C.map(([i, j]) => G[i][j]); C.forEach(([i, j], x) => { answer[i][j] = V[(((x - s) % z) + z) % z]; }); RG.push({ C, z, s }); }
    const sm = m <= 6 && n <= 6 && Math.max(...G.flat()) <= 999, pos = (sh) => { const p = {}; RG.forEach((R, q) => R.C.forEach(([i, j], x) => { p[i * n + j] = R.C[(x + sh[q]) % R.z]; })); return p; }, z0 = RG.map(() => 0), fin = RG.map((R) => R.s);
    push(0, ["Xoay từng vòng của lưới", "Turn each ring of the grid"], [`Lưới gồm các vòng chữ nhật lồng nhau. Mỗi bước, mỗi vòng dịch <b>một ô ngược chiều kim đồng hồ</b>. Làm ${num(k)} bước.`, `The grid is made of nested rings. Each step moves every ring <b>one cell anticlockwise</b>. Do ${numE(k)} step${es(k)}.`], { p: sm ? pos(z0) : {} });
    push(0, ["Lưới sau khi xoay", "The grid afterwards"], ["Mỗi số vẫn nằm trong vòng của nó.", "Every number stays in its own ring."], { p: sm ? pos(fin) : {} });
    push(1, ["Xoay từng bước một?", "Turn one step at a time?"], ["k có thể tới <b>10⁹</b>, mà mỗi bước phải dời cả lưới. Trong khi xoay hết một vòng thì mọi thứ <b>về chỗ cũ</b>.", "k can be <b>10⁹</b>, and each step moves the whole grid. Yet after a full turn everything is <b>back in place</b>."], { p: sm ? pos(z0) : {} });
    push(2, [`Có ${num(rn)} vòng`, `${numE(rn)} ring${es(rn)}`], ["Các vòng <b>không ảnh hưởng nhau</b>. Đi dọc một vòng thì được một danh sách nối đuôi nhau.", "Rings <b>don’t affect each other</b>. Walking along one gives a list that joins end to start."], { p: sm ? pos(z0) : {}, ar: 0, lines: [0, 1] });
    if (sm) { const cu = z0.slice(); RG.forEach((R, q) => { push(2, [`Vòng ${q + 1}: ${num(k)} mod ${R.z} = ${R.s}`, `Ring ${q + 1}: ${numE(k)} mod ${R.z} = ${R.s}`], [`Vòng này có ${R.z} ô, nên chỉ cần dịch <b>${R.s}</b> ô.`, `This ring has ${R.z} cells, so shifting by <b>${R.s}</b> is enough.`], { p: pos(cu), ar: q, foc: q, lines: [2] }); if (!R.s) return; const st = R.s <= 3 ? Array.from({ length: R.s }, (_, i) => i + 1) : [1, R.s]; st.forEach((s) => { cu[q] = s; push(2, [`Dịch ${s} ô`, `Shifted by ${s}`], s === R.s ? ["Thực ra chỉ cần <b>ghi một lần</b> vào đúng chỗ mới.", "In code this is <b>written once</b>, straight to the new place."] : ["Mỗi số sang ô kế tiếp dọc theo vòng.", "Each number moves to the next cell along the ring."], { p: pos(cu), ar: q, foc: q, lines: [3] }); }); }); } else push(2, ["Mỗi vòng dịch một lần", "One shift per ring"], ["Dịch k mod độ dài vòng.", "Shift by k modulo the ring’s length."], { lines: [2, 3] });
    end(["Lưới đã xoay xong.", "The grid has been turned."], ["Mỗi ô đọc và ghi một lần: <b>O(m · n)</b>, k lớn mấy cũng vậy.", "Each cell is read and written once: <b>O(m · n)</b>, however large k is."], ["Lặp lại nhiều lần trên một vòng khép kín? Lấy <b>k mod độ dài</b>.", "Many repeats on a closed loop? Take <b>k modulo its length</b>."], { p: sm ? pos(fin) : {}, lines: [4] });
    return { answer, steps, G: sm ? G : [], m, n, sm, rc: sm ? RG.map((R) => R.C) : [], answer };
  },

  draw(st, g, { G, m, n, sm, rc }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(48, (W - 16) / n, 250 / m), X = (j) => W / 2 + (j - (n - 1) / 2) * u, y0 = y + 6, Y = (i) => y0 + (i + 0.5) * u, C = ["g0", "g1", "g3"], ring = (i, j) => Math.min(i, j, m - 1 - i, n - 1 - j); rc.forEach((c, q) => { const w = (n - 2 * q - 1) * u, h = (m - 2 * q - 1) * u, on = st.foc == null ? st.ar != null : st.foc === q; g.box("ring" + q, W / 2, y0 + (m * u) / 2, w, h, { t: "", r: 3, c: on ? C[q] : "line", fill: "none", on, layer: 0 }); }); G.forEach((R, i) => R.forEach((v, j) => { const q = ring(i, j), [a, b] = st.p[i * n + j], off = st.foc != null && st.foc !== q, corner = i === q && j === q; g.box(`c${i}_${j}`, X(b), Y(a), u - 10, u - 10, { t: String(v), size: v > 99 ? 13 : 16, bold: true, r: 6, c: off ? "line" : C[q], fill: off ? "pane" : corner && st.part === 2 ? "solid" : "tint" }); })); y = y0 + m * u + 8; }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
