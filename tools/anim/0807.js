const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 807, Max Increase to Keep City Skyline. From the side you only see the tallest building of each row, from the front the tallest of each column. So each building may grow to the smaller of those two, and no building disturbs another. Viewers play, pause, step or scrub, switch language, change speed and try random small square cities.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 5, 1], [7, 3, 4], [0, 6, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 0, 8, 4], [2, 4, 5, 7], [9, 2, 6, 3], [0, 3, 1, 0]]] },
    ex1: { name: ["Bằng phẳng sẵn rồi", "Already flat"], input: [[[5, 5], [5, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5); return [arr(n, () => arr(n, () => r(0, 9)))];
  },
  code: [
    ["cao hàng[r] = số lớn nhất của hàng r,     cao cột[c] = số lớn nhất của cột c", "rowMax[r] = largest in row r,     colMax[c] = largest in column c"],
    ["với mỗi tòa nhà (r, c):", "for each building (r, c):"],
    ["    trần = min(cao hàng[r], cao cột[c])", "    limit = min(rowMax[r], colMax[c])"],
    ["    tổng += trần − chiều cao hiện tại", "    total += limit − current height"],
    ["trả về tổng", "return total"],
  ],

  record([G0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G0.length, R = G0.map((q) => Math.max(...q)), C = G0[0].map((_, j) => Math.max(...G0.map((q) => q[j]))), T = G0.map((q, i) => q.map((v, j) => Math.min(R[i], C[j]))), ad = G0.map((q, i) => q.reduce((a, v, j) => a + T[i][j] - v, 0)), answer = ad.reduce((a, b) => a + b, 0), sm = n <= 5, mx = Math.max(1, ...R), al = G0.reduce((a, q) => a + q.reduce((b, v) => b + mx - v, 0), 0); let bi = 0, bj = 0, bg = -1; G0.forEach((q, i) => q.forEach((v, j) => { if (T[i][j] - v > bg) { bg = T[i][j] - v; bi = i; bj = j; } }));
    push(0, ["Xây cao thêm mà không đổi đường chân trời", "Build higher, keep the skyline"], ["Mỗi ô là chiều cao một tòa nhà. Được nâng tòa nào cũng được, nhưng nhìn <b>từ bốn phía</b> thì đường chân trời phải <b>y như cũ</b>. Tổng phần nâng lớn nhất là bao nhiêu?", "Each cell is the height of a building. You may raise any of them, but seen <b>from all four sides</b> the skyline must <b>stay the same</b>. What is the largest total increase?"], { z: 0 });
    push(0, [`Nâng được tổng cộng ${num(answer)}`, `${numE(answer)} in total`], answer ? ["Phần màu xanh lá là phần xây thêm.", "The green parts are what was added."] : ["Không tòa nào nâng thêm được.", "No building can grow."], { z: n, m: 1 });
    push(1, ["Nâng tất cả lên bằng tòa cao nhất?", "Raise everything to the tallest one?"], al > answer ? [`Thì được ${num(al)}, nhưng nhìn từ phía nào cũng thấy <b>phẳng lì ở mức ${num(mx)}</b>: đường chân trời đã đổi. Còn nâng từng chút rồi kiểm tra lại thì rất chậm.`, `That adds ${numE(al)}, but every side then looks <b>flat at ${numE(mx)}</b>: the skyline has changed. And raising bit by bit with a check each time is very slow.`] : ["Ở đây vốn đã phẳng nên không đổi gì. Bình thường thì đường chân trời sẽ bị đổi. Còn nâng từng chút rồi kiểm tra lại thì rất chậm.", "This city is flat already, so nothing changes. Usually the skyline would change. And raising bit by bit with a check each time is very slow."], { z: 0 });
    push(2, ["Nhìn ngang chỉ thấy tòa cao nhất mỗi hàng", "From the side you see each row's tallest"], ["Nhìn từ bên cạnh: số lớn nhất của <b>mỗi hàng</b>. Nhìn từ phía trước: số lớn nhất của <b>mỗi cột</b>. Giữ nguyên đường chân trời là giữ nguyên các số này.", "From the side: the largest of <b>each row</b>. From the front: the largest of <b>each column</b>. Keeping the skyline means keeping these numbers."], { z: 0, m: 1, lines: [0] });
    push(2, ["Trần của một tòa nhà là số nhỏ hơn", "A building's limit is the smaller one"], [`Tòa ở hàng ${bi + 1}, cột ${bj + 1} không được vượt ${num(R[bi])} (hàng) và ${num(C[bj])} (cột), nên cao nhất là <b>${num(T[bi][bj])}</b>. Nâng tới đó thì các số lớn nhất <b>vẫn như cũ</b>, không ảnh hưởng tòa khác.`, `The one in row ${bi + 1}, column ${bj + 1} may not pass ${numE(R[bi])} (row) nor ${numE(C[bj])} (column), so <b>${numE(T[bi][bj])}</b> at most. The maxima <b>stay as they were</b>, so no other building is affected.`], { z: 0, m: 1, one: [bi, bj], lines: [1, 2] });
    if (sm) G0.forEach((q, i) => push(2, [`Hàng ${i + 1}: thêm ${ad[i]}`, `Row ${i + 1}: add ${ad[i]}`], [`${q.map((v, j) => T[i][j] - v).join(" + ")} = <b>${ad[i]}</b>. Tổng tới giờ: ${ad.slice(0, i + 1).reduce((a, b) => a + b, 0)}.`, `${q.map((v, j) => T[i][j] - v).join(" + ")} = <b>${ad[i]}</b>. Total so far: ${ad.slice(0, i + 1).reduce((a, b) => a + b, 0)}.`], { z: i + 1, cur: i, m: 1, lines: [1, 2, 3] })); else push(2, ["Nâng mọi tòa tới trần", "Raise every building to its limit"], [`${num(n * n)} tòa.`, `${numE(n * n)} buildings.`], { z: 0, m: 1, lines: [1, 2, 3] });
    end([`Tổng phần nâng: <b>${num(answer)}</b>.`, `The total increase: <b>${numE(answer)}</b>.`], ["Hai lượt đi qua lưới: <b>O(n²)</b>.", "Two passes over the grid: <b>O(n²)</b>."], ["Dịch điều kiện sang <b>giới hạn cho từng ô</b>. Các ô không ảnh hưởng nhau thì mỗi ô cứ lấy hết mức.", "Turn the condition into <b>a limit per cell</b>. If cells don't affect each other, each simply takes all it can."], { z: n, m: 1 });
    return { answer, steps, G0: sm ? G0 : [], T: sm ? T : [], R, C, n, mx, sm, answer };
  },

  draw(st, g, { G0, T, R, C, n, mx, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(thành phố quá lớn để vẽ)", "(city too large to draw)"]); else { const sr = 56, u = Math.min(72, (W - sr - 12) / n), h = Math.min(62, u + 4), x0 = (W - sr - n * u) / 2, X = (j) => x0 + (j + 0.5) * u, y0 = y + 6, Y = (i) => y0 + i * h, hb = h - 25; G0.forEach((q, i) => q.forEach((v, j) => { const on = i < st.z || (st.one && st.one[0] === i && st.one[1] === j), t = on ? T[i][j] : v, yb = Y(i) + h - 20, a = (v / mx) * hb, b = (t / mx) * hb, cu = st.cur === i || (st.one && st.one[0] === i && st.one[1] === j); g.box("c" + i + "_" + j, X(j), Y(i) + h / 2 - 1, u - 4, h - 4, { r: 6, c: cu ? "g1" : "line", fill: "pane", on: cu, layer: 0 }); if (v) g.box("b" + i + "_" + j, X(j), yb - a / 2, u * 0.4, a, { r: 2, c: "g0", fill: "solid" }); if (t > v) g.box("d" + i + "_" + j, X(j), yb - (a + b) / 2, u * 0.4, b - a, { r: 2, c: "g2", fill: "tint", layer: 2 }); g.text("t" + i + "_" + j, X(j), yb + 9, t > v ? `${v} → ${t}` : String(v), { size: 13, bold: true, c: t > v ? "g2" : "ink" }); })); const tx = x0 + n * u + 8; if (st.m) R.forEach((v, i) => g.box("r" + i, tx + 16, Y(i) + h / 2, 30, 24, { t: String(v), size: 14, bold: true, r: 6, c: "g3", fill: "tint", on: !!st.one && st.one[0] === i })); if (st.m) C.forEach((v, j) => g.box("k" + j, X(j), Y(n) + 14, 30, 24, { t: String(v), size: 14, bold: true, r: 6, c: "g3", fill: "tint", on: !!st.one && st.one[1] === j })); y = Y(n) + 34; note("lg", st.m ? ["tím: cao nhất của hàng và cột", "purple: tallest of the row and column"] : [" ", " "], { size: 12.5, c: "soft" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
