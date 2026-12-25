const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2326, Spiral Matrix IV. Start with −1 everywhere. Walk straight and write one value per cell, and turn right whenever the next cell is outside the grid or already written. Stop when the list ends. Viewers play, pause, step or scrub, switch language, change speed and try random small grids and lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 4, [5, 2, 8, 1, 9, 4, 7, 3, 6, 0, 2, 5, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 5, [3, 0, 2, 6, 8, 1, 7, 9, 4, 2, 5, 5, 0]] },
    ex1: { name: ["Chỉ có một hàng", "Just one row"], input: [1, 4, [0, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), n = r(1, 5); return [m, n, arr(r(1, m * n), () => r(0, 9))];
  },
  code: [
    ["bảng = toàn −1,     đứng ở góc trên trái, nhìn sang phải", "grid = all −1,     stand at the top left, facing right"],
    ["khi danh sách còn nút:", "while the list has a node:"],
    ["    ghi giá trị của nút vào ô,     sang nút kế", "    write the node's value in the cell,     go to the next node"],
    ["    ô phía trước ra ngoài hoặc đã ghi:     rẽ phải", "    the cell ahead is outside or written:     turn right"],
    ["    bước tới một ô", "    step forward"],
    ["trả về bảng", "return the grid"],
  ],

  record([m, n, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const G = Array.from({ length: m }, () => Array(n).fill(-1)), dr = [0, 1, 0, -1], dc = [1, 0, -1, 0], P = [], S = []; let y0 = 0, x0 = 0, d = 0, f = 0; L.forEach((v, k) => { G[y0][x0] = v; P.push([y0, x0]); const fr = (e) => { const a = y0 + dr[e], b = x0 + dc[e]; return a >= 0 && a < m && b >= 0 && b < n && G[a][b] === -1; }; if (!fr(d) && k < L.length - 1) { const a = y0 + dr[d], b = x0 + dc[d]; S.push({ f, k: k + 1, d, out: a < 0 || a >= m || b < 0 || b >= n }); f = k + 1; d = (d + 1) % 4; if (!fr(d)) d = (d + 1) % 4; } y0 += dr[d]; x0 += dc[d]; }); S.push({ f, k: L.length, d, last: true }); const answer = G, sm = m <= 7 && n <= 7, rest = m * n - L.length, dn = [["sang phải", "right"], ["đi xuống", "down"], ["sang trái", "left"], ["đi lên", "up"]];
    push(0, ["Rải danh sách theo đường xoắn ốc", "Lay a list along a spiral"], ["Bắt đầu từ góc trên bên trái, đi theo chiều kim đồng hồ vào trong. Ô không tới được thì ghi <b>−1</b>.", "Start at the top left and go clockwise inwards. Cells never reached hold <b>−1</b>."], { k: 0 });
    push(0, rest ? [`Còn ${num(rest)} ô giữ −1`, `${numE(rest)} cell${es(rest)} keep${rest === 1 ? "s" : ""} −1`] : ["Vừa kín bảng", "The grid is full"], [`Danh sách có ${num(L.length)} giá trị, bảng có ${num(m * n)} ô.`, `The list has ${numE(L.length)} value${es(L.length)}, the grid ${numE(m * n)} cell${es(m * n)}.`], { k: L.length, path: true });
    push(1, ["Giữ bốn biên trên, dưới, trái, phải?", "Keep four borders?"], ["Được, nhưng phải kiểm tra <b>hết danh sách</b> ở cả bốn cạnh, và dễ sai khi chỉ còn một hàng hay một cột.", "It works, but we must check for <b>the end of the list</b> on all four sides, and a single row or column is easy to get wrong."], { k: 0 });
    push(2, ["Một quy tắc: bị chặn thì rẽ phải", "One rule: blocked means turn right"], ["Giá trị trong danh sách không âm, nên ô còn <b>−1</b> nghĩa là chưa ghi. Không cần bảng đánh dấu riêng.", "List values are never negative, so <b>−1</b> means not written yet. No extra marks needed."], { k: 0, lines: [0] });
    if (sm) S.forEach((s, z) => push(2, [`${s.k - s.f > 1 ? "Ghi " + (s.k - s.f) + " ô" : "Ghi 1 ô"}, ${dn[s.d][0]}`, `${s.k - s.f} cell${es(s.k - s.f)}, ${dn[s.d][1]}`], s.last ? ["Hết danh sách: <b>dừng</b>.", "The list is over: <b>stop</b>."] : s.out ? ["Phía trước là <b>mép bảng</b>: rẽ phải.", "The <b>edge</b> is ahead: turn right."] : ["Ô phía trước <b>đã ghi</b>: rẽ phải.", "The cell ahead is <b>already written</b>: turn right."], { k: s.k, f: s.f, d: s.d, path: true, lines: s.last ? [1, 2] : [1, 2, 3, 4] })); else push(2, ["Đi thẳng, bị chặn thì rẽ", "Go straight, turn when blocked"], ["Mỗi nút một bước.", "One step per node."], { lines: [1, 2, 3, 4] });
    end([`Đã ghi <b>${num(L.length)}</b> giá trị.`, `<b>${numE(L.length)}</b> value${es(L.length)} written.`], ["Mỗi ô đụng tới một hai lần: <b>O(m·n)</b>.", "Each cell is touched once or twice: <b>O(m·n)</b>."], ["Đi xoắn ốc: <b>một hướng, một quy tắc rẽ</b>.", "Spirals: <b>one direction, one turning rule</b>."], { k: L.length, path: true, lines: [5] });
    return { answer, steps, m, n, L: sm ? L : [], P: sm ? P : [], sm };
  },

  draw(st, g, { m, n, L, P, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const at = new Map(P.slice(0, st.k).map((p, i) => [p[0] * n + p[1], i])); if (!st.done) cells("l", L.length > 13 ? L.slice(0, 26) : L, (_, i) => (i < st.k ? (st.f != null && i >= st.f ? "g1" : "-") : "g3"), { idx: false, max: 24, h: 24, size: 12 }); const s = Math.min(46, (W - 20) / n, 230 / m), x0 = W / 2 - (s * n) / 2, X = (j) => x0 + (j + 0.5) * s, yt = y + s / 2, Y = (i) => yt + i * s; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const k = at.has(i * n + j) ? at.get(i * n + j) : -1, nw = k >= 0 && st.f != null && k >= st.f; g.box(`c${i}_${j}`, X(j), Y(i), s - 4, s - 4, { t: k >= 0 ? String(L[k]) : "−1", size: s > 30 ? 16 : 13, bold: k >= 0, r: 5, c: k < 0 ? "line" : nw ? "g1" : "g0", ink: k < 0 ? "soft" : undefined, fill: k < 0 ? "none" : "tint", on: st.f != null && k === st.k - 1 }); } if (st.path) for (let k = 1; k < st.k; k++) { const a = P[k - 1], b = P[k], nw = st.f != null && k >= st.f, q = s * 0.36; const dx = Math.sign(b[1] - a[1]), dy = Math.sign(b[0] - a[0]); g.line("p" + k, X(a[1]) + dx * q, Y(a[0]) + dy * q, X(b[1]) - dx * q, Y(b[0]) - dy * q, { c: nw ? "g1" : "g0", w: 2.6, layer: 2 }); } y = yt + (m - 1) * s + s / 2 + 6; }
    if (st.done) ans(["đã điền xong", "grid filled"]);
    g.text("floor", 0, y, "");
  },
};
