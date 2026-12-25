const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2596, Check Knight Tour Configuration. The tour is already written on the board, so nothing has to be searched for. Look up where each step number stands, then check that every jump changes one coordinate by 1 and the other by 2. Viewers play, pause, step or scrub, switch language, change speed and try random a 5 × 5 tour, sometimes with two cells swapped.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 17, 12, 3, 24], [11, 4, 1, 18, 13], [16, 19, 8, 23, 2], [5, 10, 21, 14, 7], [20, 15, 6, 9, 22]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 3, 6], [5, 8, 1], [2, 7, 4]]] },
    ex1: { name: ["Xuất phát sai góc", "Wrong starting corner"], input: [[[24, 11, 16, 5, 20], [17, 4, 19, 10, 15], [12, 1, 8, 21, 6], [3, 18, 23, 14, 9], [0, 13, 2, 7, 22]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let A = [[0, 11, 16, 5, 20], [17, 4, 19, 10, 15], [12, 1, 8, 21, 6], [3, 18, 23, 14, 9], [24, 13, 2, 7, 22]]; if (r(0, 1)) A = A.map((_, i) => A.map((q) => q[i])); const F = A.flat(); if (r(0, 3)) { const a = r(1, 24), b = r(1, 24); [F[a], F[b]] = [F[b], F[a]]; } return [arr(5, () => 0).map((_, i) => F.slice(5 * i, 5 * i + 5))];
  },
  code: [
    ["ô góc trên trái khác 0:   trả về sai", "the top left cell is not 0:   return false"],
    ["chỗ[s] = (hàng, cột) của số s", "place[s] = (row, column) of the number s"],
    ["với s từ 1 đến n² − 1:", "for s from 1 to n² − 1:"],
    ["    dh, dc = chênh lệch hàng,   cột giữa chỗ[s − 1] và chỗ[s]", "    dr, dc = row,   column difference between place[s − 1] and place[s]"],
    ["    dh × dc ≠ 2:   trả về sai          (không phải nước mã)", "    dr × dc ≠ 2:   return false          (not a knight's jump)"],
    ["trả về đúng", "return true"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, N = n * n, at = []; A.forEach((q, i) => q.forEach((v, j) => { at[v] = [i, j]; })); let bad = 0; if (A[0][0] !== 0) bad = -1; else for (let s = 1; s < N && !bad; s++) if (Math.abs(at[s][0] - at[s - 1][0]) * Math.abs(at[s][1] - at[s - 1][1]) !== 2) bad = s; const answer = !bad, last = bad > 0 ? bad : N - 1;
    push(0, ["Có phải đường đi của quân mã?", "Is this a knight's tour?"], ["Số trong ô là <b>bước thứ mấy</b> quân mã tới đó. Nó phải xuất phát ở góc trên bên trái.", "Each cell tells <b>at which step</b> the knight gets there. It must start in the top left corner."], {});
    push(0, answer ? ["Hợp lệ", "It is valid"] : ["Không hợp lệ", "It is not valid"], answer ? ["Mọi bước đều là nước mã hình chữ L.", "Every step is a proper L-shaped jump."] : bad < 0 ? ["Góc trên trái <b>không phải số 0</b>.", "The top left corner <b>is not 0</b>."] : [`Từ bước ${bad - 1} sang ${bad} <b>không phải</b> nước mã.`, `Going from ${bad - 1} to ${bad} is <b>not</b> a knight's jump.`], bad < 0 ? { corner: true } : { k: last, from: Math.max(0, bad - 1), bad: bad > 0 });
    push(1, ["Đi tìm đường cho quân mã?", "Search for a tour?"], ["Không cần: đường đi <b>đã ghi sẵn</b> trên bàn. Việc của ta chỉ là <b>kiểm tra</b>.", "No need: the tour is <b>already written</b> on the board. We only have to <b>check</b> it."], {});
    push(2, ["Lập bảng: bước s ở ô nào?", "Look up: where is step s?"], ["Nếu không có bảng này, mỗi bước lại phải <b>quét cả bàn cờ</b>.", "Without it, every step would <b>scan the whole board</b> again."], { k: 0, corner: bad < 0, lines: bad < 0 ? [0] : [0, 1] });
    if (bad >= 0) { let s = 1; while (s <= last) { const one = s <= 4 || s === bad, e = one ? s : Math.min(s + 3, bad > 0 ? bad - 1 : last), a = at[s - 1], b = at[s], h = Math.abs(a[0] - b[0]), c = Math.abs(a[1] - b[1]); push(2, one ? [`Bước ${s - 1} → ${s}: ${h} × ${c} = ${h * c}`, `Step ${s - 1} → ${s}: ${h} × ${c} = ${h * c}`] : [`Bước ${s - 1} → ${e}: đều đúng`, `Steps ${s - 1} → ${e}: all fine`], one ? (h * c === 2 ? [`Lệch ${h} hàng, ${c} cột: đúng nước mã.`, `${h} row${es(h)}, ${c} column${es(c)} apart: a knight's jump.`] : [`Lệch ${h} hàng, ${c} cột: <b>không phải nước mã</b>.`, `${h} row${es(h)}, ${c} column${es(c)} apart: <b>not a knight's jump</b>.`]) : ["Bước nào cũng có tích bằng <b>2</b>.", "Each product is <b>2</b>."], { k: e, from: s - 1, bad: s === bad, lines: s === bad ? [2, 3, 4] : [2, 3] }); s = e + 1; } }
    end(answer ? ["Đáp án: <b>đúng</b>, là đường đi hợp lệ.", "The answer: <b>true</b>, a valid tour."] : ["Đáp án: <b>sai</b>.", "The answer: <b>false</b>."], ["Lập bảng một lượt, kiểm tra một lượt: <b>O(n²)</b>.", "One pass to index, one to check: <b>O(n²)</b>."], ["Đọc kỹ đề: <b>kiểm tra</b> một lời giải dễ hơn nhiều so với <b>tìm</b> ra nó.", "Read closely: <b>checking</b> a solution is far easier than <b>finding</b> one."], bad < 0 ? { corner: true, lines: [0] } : { k: last, from: Math.max(0, bad - 1), bad: bad > 0, lines: bad ? [4] : [5] });
    return { answer, steps, A, n, at, answer };
  },

  draw(st, g, { A, n, at, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(44, (W - 16) / n), x0 = W / 2 - c * n / 2, y0 = y + 6, X = (s) => x0 + c * (at[s][1] + 0.5), Y = (s) => y0 + c * (at[s][0] + 0.5), k = st.k, f = st.from || 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((i + j) % 2) g.box(`q${i}_${j}`, x0 + c * (j + 0.5), y0 + c * (i + 0.5), c, c, { c: "soft", fill: "pane", r: 0, layer: 0 }); g.box("fr", W / 2, y0 + c * n / 2, c * n, c * n, { c: "soft", fill: "none", r: 4, layer: 0 }); if (k != null) for (let s = 1; s <= k; s++) { const hot = s > f && !st.done && st.part > 1, no = st.bad && s === k; g.line("l" + s, X(s - 1), Y(s - 1), X(s), Y(s), { c: no ? "red" : hot ? "g1" : "g2", w: no || hot ? 3.4 : 2 }); } for (let s = 0; s < n * n; s++) { const cn = st.corner && at[s][0] === 0 && at[s][1] === 0; g.box("n" + s, X(s), Y(s), Math.min(29, c - 8), Math.min(29, c - 8), { t: String(s), size: 13.5, bold: true, r: 14, c: cn || (st.bad && s === k) ? "red" : k != null && s <= k ? (s >= f && !st.done && st.part > 1 ? "g1" : "g2") : "soft", fill: cn || (k != null && s <= k) ? "tint" : "pane", on: cn || (k != null && (s === k || s === f) && !st.done && st.part > 1) }); } y = y0 + c * n + 10;
    if (st.done) ans(answer ? ["hợp lệ", "valid"] : ["không hợp lệ", "not valid"]);
    g.text("floor", 0, y, "");
  },
};
