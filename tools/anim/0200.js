const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 200, Number of Islands. Scan the grid. The first unseen land cell must belong to a new island, so count one and flood the whole island at once, and none of its cells is counted again. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of land and water.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["1", "1", "0", "0", "0", "1", "1"], ["0", "1", "0", "1", "0", "0", "1"], ["0", "0", "1", "1", "1", "0", "0"], ["1", "0", "0", "1", "0", "0", "1"], ["1", "0", "1", "1", "0", "1", "1"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["1", "1", "0", "0", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "1", "0", "0"], ["0", "0", "0", "1", "1"]]] },
    ex1: { name: ["Một đảo có hồ ở giữa", "One island around a lake"], input: [[["1", "1", "1"], ["1", "0", "1"], ["1", "1", "1"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const c = r(1, 7), q = r(1, 5); return [arr(r(1, 6), () => arr(c, () => (r(0, 9) < q + 1 ? "1" : "0")))];
  },
  code: [
    ["đảo = 0", "islands = 0"],
    ["với mỗi ô đất còn nổi:", "for each land cell still above water:"],
    ["    đảo += 1,     đánh chìm ô đó,     chồng = [ô đó]", "    islands += 1,     sink it,     stack = [that cell]"],
    ["    lấy một ô ra khỏi chồng tới khi hết:", "    take a cell from the stack until none is left:"],
    ["        ô đất kề bốn phía:     đánh chìm,     cho vào chồng", "        land on its four sides:     sink it,     put it on the stack"],
    ["trả về đảo", "return islands"],
  ],

  record([Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = Q.length, m = Q[0].length, D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], fl = (dr) => { const I = Array.from({ length: n }, () => Array(m).fill(-1)), A = []; for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) { if (Q[a][b] !== "1" || I[a][b] >= 0) continue; const k = A.length, s = [[a, b]]; I[a][b] = k; let z = 0; while (s.length) { const [x, w] = s.pop(); z++; for (const [p, q] of dr) { const u = x + p, v = w + q; if (u >= 0 && v >= 0 && u < n && v < m && Q[u][v] === "1" && I[u][v] < 0) { I[u][v] = k; s.push([u, v]); } } } A.push({ z, a, b }); } return { I, A }; }, F = fl(D4), F8 = fl([...D4, [1, 1], [1, -1], [-1, 1], [-1, -1]]), answer = F.A.length, k8 = F8.A.length, sm = n <= 8 && m <= 9, land = Q.flat().filter((v) => v === "1").length;
    { const up = Array.from({ length: n * m }, (_, i) => i), f = (i) => (up[i] === i ? i : (up[i] = f(up[i]))); let c = land; for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) if (Q[a][b] === "1") for (const [p, q] of [[1, 0], [0, 1]]) if (a + p < n && b + q < m && Q[a + p][b + q] === "1") { const x = f(a * m + b), w = f((a + p) * m + b + q); if (x !== w) { up[x] = w; c--; } } if (c !== answer) throw new Error("islands"); }
    push(0, ["Trên bản đồ có mấy hòn đảo?", "How many islands are on the map?"], ["Ô xanh là đất, ô trống là nước. Các ô đất nối nhau theo <b>trên, dưới, trái, phải</b> thuộc cùng một đảo.", "Green cells are land, empty ones water. Land joined <b>up, down, left or right</b> is one island."], { k: -1 });
    push(0, [`Có ${num(answer)} đảo`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], land ? [`${num(land)} ô đất chia thành <b>${num(answer)}</b> cụm.`, `${numE(land)} land cell${es(land)} in <b>${numE(answer)}</b> group${es(answer)}.`] : ["Không có ô đất nào.", "There is no land at all."], { k: answer - 1 });
    push(1, ["Cứ gặp đất là đếm? Chạm góc thì sao?", "Count every land cell? And corners?"], k8 !== answer ? [`Đếm mọi ô đất thì ra <b>${num(land)}</b>. Coi chạm góc là nối thì ra <b>${num(k8)}</b>. Cả hai đều sai.`, `Counting every land cell gives <b>${numE(land)}</b>. Joining corners gives <b>${numE(k8)}</b>. Both are wrong.`] : land !== answer ? [`Đếm mọi ô đất thì ra <b>${num(land)}</b>, sai: nhiều ô cùng một đảo. Chạm góc cũng <b>không</b> tính là nối.`, `Counting every land cell gives <b>${numE(land)}</b>, which is wrong: many share an island. Touching corners do <b>not</b> join either.`] : ["Ở đây tình cờ đúng, nhưng một đảo có thể gồm nhiều ô. Chạm góc cũng <b>không</b> tính là nối.", "It happens to work here, but an island can have many cells. Touching corners do <b>not</b> join either."], { k: -1, e8: k8 !== answer ? 1 : 0 });
    push(2, ["Gặp đất mới thì đánh chìm cả đảo", "On new land, sink the whole island"], ["Quét từng hàng. Ô đất còn nổi chắc chắn thuộc <b>đảo mới</b>: đếm thêm 1 rồi lan ra bốn phía, đánh chìm hết. Nhờ vậy không đảo nào bị <b>đếm hai lần</b>.", "Scan row by row. Land still above water must be <b>a new island</b>: add 1, then spread to four sides and sink it all. So no island is <b>counted twice</b>."], { k: -1, lines: [0] });
    if (sm && answer <= 14) F.A.forEach((t, i) => push(2, [`Gặp đất ở hàng ${t.a}, cột ${t.b}: đảo ${i + 1}`, `Land in row ${t.a}, column ${t.b}: island ${i + 1}`], [`Từ ô viền dày lan ra được <b>${t.z}</b> ô, đánh chìm hết.`, `From the thick-edged cell we reach <b>${t.z}</b> cell${es(t.z)} and sink ${t.z === 1 ? "it" : "them all"}.`], { k: i, cur: 1, lines: [1, 2, 3, 4] })); else push(2, ["Lan lần lượt từng đảo", "Flood island by island"], [`${num(answer)} đảo.`, `${numE(answer)} islands.`], { k: answer - 1, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đảo.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> island${es(answer)}.`], ["Mỗi ô được thăm một lần: <b>O(số ô)</b>. Dùng chồng thay cho đệ quy để khỏi tràn.", "Every cell is visited once: <b>O(cells)</b>. A stack instead of recursion avoids overflow."], ["Đếm cụm trên lưới? Mỗi lần <b>phải bắt đầu loang lại</b> là thêm một cụm.", "Counting groups on a grid? Every time you <b>have to start a new flood</b>, that is one more."], { k: answer - 1 });
    return { answer, steps, Q: sm ? Q : [], I: F.I, I8: F8.I, A: F.A, n, m, sm, answer };
  },

  draw(st, g, { Q, I, I8, A, n, m, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(38, (W - 16) / m, 250 / n), x0 = (W - m * u) / 2, G = ["g0", "g1", "g3", "g4"]; Q.forEach((w, i) => w.forEach((v0, j) => { const v = v0 === "1", k = I[i][j], cur = v && st.cur && k === st.k, seen = v && k <= st.k, c = !v ? "line" : st.e8 ? G[I8[i][j] % 4] : seen ? G[k % 4] : "g2"; g.box("c" + i + "_" + j, x0 + (j + 0.5) * u, y + 8 + (i + 0.5) * u, u - 3, u - 3, { t: v ? (st.e8 ? String(I8[i][j] + 1) : seen ? String(k + 1) : "") : "", size: Math.max(11, Math.min(15, u * 0.44)), bold: true, r: 5, c, fill: !v ? "none" : cur ? "solid" : "tint", on: cur && A[k].a === i && A[k].b === j, ink: undefined }); if (cur && A[k].a === i && A[k].b === j) g.box("st", x0 + (j + 0.5) * u, y + 8 + (i + 0.5) * u, u + 1, u + 1, { t: "", r: 7, c: "ink", fill: "none", on: true, layer: 2 }); })); y += 8 + n * u + 8; note("lg", st.e8 ? ["số: tên đảo nếu tính cả góc", "number: the island if corners joined"] : st.k >= 0 ? ["số trong ô: đảo thứ mấy", "number in a cell: which island"] : ["có màu: đất, trống: nước", "coloured: land, empty: water"], { size: 13 }); note("ct", st.cur ? [`đảo = ${st.k + 1}`, `islands = ${st.k + 1}`] : [" ", " "], { size: 15, bold: true, c: "ink" }); }
    if (st.done) ans([`${answer} đảo`, `${answer} island${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
