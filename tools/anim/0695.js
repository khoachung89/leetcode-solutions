const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 695, Max Area of Island. Scan the grid. At the first unseen land cell flood its whole island, counting as we go, and mark a cell the moment it is found so that none is counted twice. Keep the largest count. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of land and water.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 0, 0, 0, 1, 1], [0, 1, 0, 1, 0, 0, 1], [0, 0, 1, 1, 1, 0, 0], [1, 0, 0, 1, 0, 0, 1], [1, 0, 1, 1, 0, 1, 1], [0, 0, 0, 0, 0, 1, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1]]] },
    ex1: { name: ["Chỉ chạm nhau ở góc", "Touching only at corners"], input: [[[1, 0, 1], [0, 1, 0], [1, 0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const c = r(1, 7), q = r(1, 5); return [arr(r(1, 6), () => arr(c, () => (r(0, 9) < q + 1 ? 1 : 0)))];
  },
  code: [
    ["lớn nhất = 0", "largest = 0"],
    ["với mỗi ô đất chưa thăm:", "for each unvisited land cell:"],
    ["    đánh dấu ô đó,     chồng = [ô đó],     diện tích = 0", "    mark it,     stack = [that cell],     area = 0"],
    ["    lấy một ô ra khỏi chồng,     diện tích tăng 1", "    take a cell from the stack,     area + 1"],
    ["        ô đất kề bốn phía chưa thăm:     đánh dấu,     cho vào chồng", "        unvisited land on its four sides:     mark it,     put it on the stack"],
    ["    lớn nhất = max(lớn nhất, diện tích)", "    largest = max(largest, area)"],
    ["trả về lớn nhất", "return largest"],
  ],

  record([Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = Q.length, m = Q[0].length, fl = (dr) => { const I = Array.from({ length: n }, () => Array(m).fill(-1)), O = Array.from({ length: n }, () => Array(m).fill(0)), A = []; for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) { if (!Q[a][b] || I[a][b] >= 0) continue; const k = A.length, s = [[a, b]]; I[a][b] = k; let z = 0; while (s.length) { const [x, w] = s.shift(); z++; O[x][w] = z; for (const [p, q] of dr) { const u = x + p, v = w + q; if (u >= 0 && v >= 0 && u < n && v < m && Q[u][v] && I[u][v] < 0) { I[u][v] = k; s.push([u, v]); } } } A.push({ z, a, b }); } return { I, O, A }; }; const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], F = fl(D4), F8 = fl([...D4, [1, 1], [1, -1], [-1, 1], [-1, -1]]), answer = Math.max(0, ...F.A.map((x) => x.z)), a8 = Math.max(0, ...F8.A.map((x) => x.z)), K = F.A.length, bi = F.A.findIndex((x) => x.z === answer), sm = n <= 8 && m <= 9; let b0 = 0; const land = Q.flat().filter(Boolean).length;
    push(0, ["Hòn đảo lớn nhất", "The largest island"], ["Ô xanh là đất, ô trống là nước. Các ô đất nối nhau theo <b>trên, dưới, trái, phải</b> thành một đảo. Đảo lớn nhất có bao nhiêu ô?", "Green cells are land, empty ones water. Land joined <b>up, down, left or right</b> forms an island. How many cells has the largest one?"], { k: -1 });
    push(0, [`Lớn nhất: ${num(answer)} ô`, `The largest has ${numE(answer)} cell${es(answer)}`], K ? [`Có ${num(K)} đảo, ${num(land)} ô đất.`, `There ${K === 1 ? "is" : "are"} ${numE(K)} island${es(K)} with ${numE(land)} land cell${es(land)}.`] : ["Không có đất nào.", "There is no land at all."], { k: -1, hb: 1 });
    push(1, ["Chạm góc có tính là nối không?", "Do corners count as touching?"], a8 !== answer ? [`Không. Tính cả góc thì ra <b>${num(a8)}</b>, sai. Cũng đừng quên <b>đánh dấu ô đã đếm</b>, nếu không sẽ đi vòng mãi.`, `No. With corners we would get <b>${numE(a8)}</b>, which is wrong. And do not forget to <b>mark counted cells</b>, or we walk in circles forever.`] : ["Không, chỉ tính cạnh chung. Cũng đừng quên <b>đánh dấu ô đã đếm</b>, nếu không sẽ đi vòng mãi.", "No, only shared edges do. And do not forget to <b>mark counted cells</b>, or we walk in circles forever."], { k: -1, e8: a8 !== answer ? 1 : 0 });
    push(2, ["Gặp đất mới thì loang hết cả đảo", "On new land flood the whole island"], ["Quét từng hàng. Gặp ô đất chưa thăm là gặp <b>đảo mới</b>: từ đó lan ra các ô kề, đếm từng ô. Đánh dấu <b>ngay khi thấy</b>, để không ô nào bị đếm hai lần.", "Scan row by row. An unvisited land cell means <b>a new island</b>: spread to its neighbours and count. Mark a cell <b>as soon as it is seen</b>, so none is counted twice."], { k: -1, lines: [0] });
    if (sm && K <= 14) F.A.forEach((t, i) => { const nb = t.z > b0; b0 = Math.max(b0, t.z); push(2, [`Đảo ${i + 1}: ${t.z} ô`, `Island ${i + 1}: ${t.z} cell${es(t.z)}`], [`Bắt đầu ở hàng ${t.a}, cột ${t.b}. Số trong ô là thứ tự đếm. ${nb ? "<b>Lớn nhất tới giờ</b>." : `Không hơn ${b0}.`}`, `It starts in row ${t.a}, column ${t.b}. The numbers give the counting order. ${nb ? "<b>The largest so far</b>." : `Not more than ${b0}.`}`], { k: i, best: b0, lines: [1, 2, 3, 4, 5] }); }); else push(2, ["Loang lần lượt từng đảo", "Flood island by island"], [`${num(K)} đảo.`, `${numE(K)} islands.`], { k: K - 1, best: answer, lines: [1, 2, 3, 4, 5] });
    end([`Đảo lớn nhất có <b>${num(answer)}</b> ô.`, `The largest island has <b>${numE(answer)}</b> cell${es(answer)}.`], ["Mỗi ô được thăm một lần: <b>O(số ô)</b>. Dùng chồng thay cho đệ quy để khỏi tràn.", "Every cell is visited once: <b>O(cells)</b>. A stack instead of recursion avoids overflow."], ["Các ô kề nhau thành cụm: <b>loang</b> từ một ô là thăm hết cả cụm.", "Cells in clusters: <b>flooding</b> from one cell visits the whole cluster."], { k: K - 1, best: answer, hb: 1 });
    return { answer, steps, Q: sm ? Q : [], I: F.I, O: F.O, I8: F8.I, b8: F8.A.findIndex((x) => x.z === a8), bi, n, m, sm, answer };
  },

  draw(st, g, { Q, I, O, I8, b8, bi, n, m, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(38, (W - 16) / m, 250 / n), x0 = (W - m * u) / 2, G = ["g0", "g1", "g3", "g4"]; Q.forEach((w, i) => w.forEach((v, j) => { const k = I[i][j], cur = k === st.k && !st.done && !st.hb, big = st.hb && k === bi && v, e = st.e8 && v && I8[i][j] === b8, seen = v && k <= st.k; const c = !v ? "line" : big ? "g2" : e ? "red" : cur ? "g1" : seen ? G[(k % 3) + (k % 3 > 0 ? 1 : 0)] : "g2"; g.box("c" + i + "_" + j, x0 + (j + 0.5) * u, y + 8 + (i + 0.5) * u, u - 3, u - 3, { t: v && (cur || (big && st.done)) ? String(O[i][j]) : "", size: Math.min(15, u * 0.44), bold: true, r: 5, c, fill: !v ? "none" : cur || big || e ? "solid" : "tint", on: false, dim: v && ((st.hb && !big) || (st.e8 && !e)) ? true : false }); })); y += 8 + n * u + 6; note("lg", st.e8 ? ["đỏ: nếu tính cả góc", "red: if corners counted"] : ["có màu: đất, trống: nước", "coloured: land, empty: water"], { size: 12.5, c: st.e8 ? "red" : "soft" }); note("bs", st.best != null ? [`lớn nhất: ${st.best}`, `largest: ${st.best}`] : [" ", " "], { size: 14.5, bold: true }); }
    if (st.done) ans([`${answer} ô`, `${answer} cell${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
