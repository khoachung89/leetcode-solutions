const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1765, Map of Highest Peak. A cell cannot be higher than its distance to the nearest water, and giving every cell exactly that is allowed. Start from all water cells at once and spread in waves. Viewers play, pause, step or scrub, switch language, change speed and try random small maps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 0, 0, 1], [0, 0, 0, 0, 0], [1, 0, 0, 0, 0], [0, 0, 0, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 1], [1, 0, 0], [0, 0, 0]]] },
    ex1: { name: ["Toàn là nước", "Water everywhere"], input: [[[1, 1], [1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 6), n = r(1, 6), q = arr(m, () => arr(n, () => (r(0, 5) ? 0 : 1))); q[r(0, m - 1)][r(0, n - 1)] = 1; return [q];
  },
  code: [
    ["mọi ô nước:     cao = 0,     cho vào hàng đợi", "every water cell:     height = 0,     put in the queue"],
    ["khi hàng đợi còn ô:", "while the queue is not empty:"],
    ["    lấy ô đầu hàng", "    take the front cell"],
    ["    ô kề chưa có độ cao:     cao = cao ô này + 1,     cho vào hàng đợi", "    neighbour with no height yet:     height = this height + 1,     enqueue it"],
    ["trả về lưới độ cao", "return the grid of heights"],
  ],

  record([Z]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = Z.length, n = Z[0].length, answer = Z.map((q) => q.map((v) => (v ? 0 : -1))), Q = []; Z.forEach((q, i) => q.forEach((v, j) => { if (v) Q.push([i, j]); })); const w = Q.length; for (let h = 0; h < Q.length; h++) { const [i, j] = Q[h]; for (const [a, b] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) if (a >= 0 && b >= 0 && a < m && b < n && answer[a][b] < 0) { answer[a][b] = answer[i][j] + 1; Q.push([a, b]); } } const [li, lj] = Q[Q.length - 1], mx = answer[li][lj], sm = m <= 7 && n <= 8, ct = Array(mx + 1).fill(0); Q.forEach(([i, j]) => ct[answer[i][j]]++);
    push(0, ["Dựng bản đồ có đỉnh cao nhất", "Build a map with the highest peak"], ["Ô nước (xanh) cao <b>0</b>. Hai ô kề nhau chênh <b>không quá 1</b>. Gán độ cao sao cho ô cao nhất càng cao càng tốt.", "Water cells (blue) have height <b>0</b>. Neighbours differ <b>by at most 1</b>. Assign heights so the peak is as high as possible."], { k: -1 });
    push(0, [`Đỉnh cao ${num(mx)}`, `The peak is ${numE(mx)}`], ["Đây là một lưới độ cao tốt nhất.", "This is a best grid of heights."], { k: mx });
    push(1, ["Từ mỗi ô đất tìm nước gần nhất?", "Search for water from each land cell?"], [`Mỗi ô đất một lần loang, ${num(m * n - w)} ô đất là ${num(m * n - w)} lần. Lưới 1000 × 1000 thì <b>quá chậm</b>.`, `One search per land cell, ${numE(m * n - w)} here. On a 1000 × 1000 grid that is <b>far too slow</b>.`], { k: -1, bad: true });
    push(2, ["Độ cao tối đa = khoảng cách tới nước", "Highest possible = distance to water"], ["Mỗi bước từ nước chỉ lên được 1. Gán đúng bằng khoảng cách thì <b>mọi ô kề đều chênh không quá 1</b>. Cho <b>tất cả ô nước</b> xuất phát cùng lúc.", "Each step from water climbs at most 1. Using exactly the distance, <b>neighbours never differ by more than 1</b>. Start from <b>all water cells</b> at once."], { k: 0, lines: [0] });
    if (sm) for (let h = 1; h <= mx; h++) push(2, [`Sóng ${h}: ${ct[h]} ô cao ${h}`, `Wave ${h}: ${ct[h]} cell${es(ct[h])} at ${h}`], h === mx ? ["Sóng cuối cùng: đây là các <b>đỉnh</b>.", "The last wave: these are the <b>peaks</b>."] : [`Các ô kề với ô cao ${h - 1} mà chưa có độ cao. Chạm tới lần đầu là <b>gần nhất</b>.`, `Neighbours of cells at ${h - 1} without a height. First touched means <b>nearest</b>.`], { k: h, now: h, lines: [1, 2, 3] }); else push(2, ["Lan theo từng đợt sóng", "Spread wave by wave"], [`Có ${num(mx)} đợt sóng.`, `There ${mx === 1 ? "is" : "are"} ${numE(mx)} wave${es(mx)}.`], { k: mx, lines: [1, 2, 3] });
    end([`Đỉnh cao nhất là <b>${num(mx)}</b>.`, `The highest peak is <b>${numE(mx)}</b>.`], ["Mỗi ô vào hàng đợi một lần: <b>O(m · n)</b>.", "Each cell enters the queue once: <b>O(m · n)</b>."], ["Gần nhất tới <b>một trong nhiều nguồn</b>? Cho mọi nguồn vào hàng đợi cùng lúc.", "Nearest of <b>many sources</b>? Put all of them in the queue at once."], { k: mx, lines: [4] });
    return { answer, steps, Z: sm ? Z : [], sm, m, n, mx, out: num(mx), outE: numE(mx), answer };
  },

  draw(st, g, { Z, sm, m, n, mx, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(48, (W - 12) / n, 220 / m), X = (j) => W / 2 + (j - (n - 1) / 2) * u, Y = (i) => y + 6 + (i + 0.5) * u; Z.forEach((q, i) => q.forEach((v, j) => { const h = answer[i][j], sh = st.k >= h, now = st.now === h, water = v === 1, c = water ? "g0" : !sh ? (st.bad ? "red" : "line") : now ? "g1" : h === mx && st.k === mx ? "g3" : "g2"; g.box(`c${i}_${j}`, X(j), Y(i), u - 4, u - 4, { t: sh ? String(h) : "", size: Math.min(19, u * 0.5), bold: true, r: 6, c, fill: water ? "solid" : sh || st.bad ? "tint" : "pane", on: now || (h === mx && st.k === mx && !water) }); })); y += m * u + 16; }
    if (st.done) ans([`đỉnh ${out}`, `peak ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
