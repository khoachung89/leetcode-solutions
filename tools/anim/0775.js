const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 775, Global and Local Inversions. Every neighbouring inversion is also a global one, so the counts agree only when no distant pair is in the wrong order. For the numbers 0 to n − 1 that means nobody stands more than one place from home. Viewers play, pause, step or scrub, switch language, change speed and try random shuffled lists of up to nine numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 3, 4, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 2]] },
    ex1: { name: ["Chỉ đổi chỗ hai số kề nhau", "Only neighbours swapped"], input: [[1, 0, 3, 2, 4, 6, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), a = arr(n, () => 0).map((_, i) => i); if (r(0, 1)) { for (let i = 0; i + 1 < n; i++) if (r(0, 1)) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; if (r(0, 6)) i++; } } else for (let i = n - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a];
  },
  code: [
    ["với mỗi vị trí i:", "for each index i:"],
    ["    số a[i] lệch chỗ của nó quá 1 ô:     trả về sai", "    a[i] is more than 1 place from home:     return false"],
    ["trả về đúng", "return true"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, I = []; let gl = 0, lc = 0; if (sm) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i] > A[j]) { I.push([i, j]); gl++; if (j === i + 1) lc++; } const bad = A.findIndex((v, i) => Math.abs(v - i) > 1), answer = bad < 0, far = I.filter(([i, j]) => j > i + 1), v = A[bad];
    let wt = null; if (!answer && sm) wt = v > bad ? far.find(([i]) => i === bad) : far.find(([, j]) => j === bad);
    push(0, ["Hai cách đếm cặp ngược", "Two ways to count wrong pairs"], ["<b>Cặp ngược</b>: số lớn đứng trước số nhỏ. Đếm <b>tất cả</b> cặp ngược, và đếm riêng những cặp ngược <b>đứng kề nhau</b>. Hai số đếm có bằng nhau không?", "A <b>wrong pair</b>: a larger number stands before a smaller one. Count <b>all</b> wrong pairs, and those that are <b>neighbours</b>. Are the two counts equal?"], { i: -1 });
    push(0, answer ? ["Bằng nhau", "Equal"] : ["Không bằng nhau", "Not equal"], sm ? [`Tất cả: <b>${gl}</b>, kề nhau: <b>${lc}</b>.`, `All: <b>${gl}</b>, neighbours: <b>${lc}</b>.`] : [answer ? "Không có cặp ngược nào ở xa nhau." : "Có cặp ngược ở xa nhau.", answer ? "There is no distant wrong pair." : "There is a distant wrong pair."], { i: -1, ac: 2 });
    push(1, ["Đếm cả hai rồi so sánh?", "Count both and compare?"], ["Đúng, nhưng xét mọi cặp thì tốn <b>n²/2</b> bước. Mà ta đâu cần biết <b>bao nhiêu</b>, chỉ cần biết <b>có bằng nhau hay không</b>.", "Correct, but looking at every pair takes <b>n²/2</b> steps. And we need not know <b>how many</b>, only <b>whether they agree</b>."], { i: -1, ac: 2 });
    push(2, ["Cặp kề nhau cũng nằm trong \"tất cả\"", "Neighbours are part of \"all\""], [`Vậy bằng nhau khi <b>không có cặp ngược nào ở xa nhau</b>.${far.length ? " Ở đây các cặp xa là các vòng đỏ." : " Ở đây đúng là không có."}`, `So they agree when <b>no wrong pair is far apart</b>.${far.length ? " Here the red arcs are such pairs." : " Here indeed there is none."}`], { i: -1, ac: 2 });
    push(2, ["Mỗi số có một chỗ của mình", "Every number has a home"], ["Các số là 0 tới n − 1, nên số v phải về <b>vị trí v</b>. Lệch từ 2 ô trở lên thì <b>chắc chắn</b> có một số nằm ngược với nó ở xa: phía bên kia không đủ chỗ chứa hết.", "The numbers are 0 to n − 1, so v belongs at <b>index v</b>. If it is 2 or more places off, some number far away <b>must</b> be in the wrong order with it: the near side has no room for all."], { i: -1, dt: 1, lines: [0] });
    if (sm) for (let i = 0; i <= (answer ? n - 1 : bad); i++) { const d = Math.abs(A[i] - i); push(2, [`Số ${A[i]} ở vị trí ${i}: lệch ${d}`, `${A[i]} at index ${i}: off by ${d}`], d > 1 ? [`Quá 1 ô: có cặp ngược ở xa${wt ? `, là ${A[wt[0]]} và ${A[wt[1]]}` : ""}. <b>Không bằng nhau</b>.`, `More than 1: there is a distant wrong pair${wt ? `, ${A[wt[0]]} and ${A[wt[1]]}` : ""}. <b>Not equal</b>.`] : [d ? "Lệch một ô: chỉ là đổi chỗ với số kề bên." : "Đúng chỗ.", d ? "One place: just a swap with its neighbour." : "It is at home."], { i, dt: 1, wt: d > 1 ? wt : null, lines: [0, 1] }); } else push(2, ["Xét từng số", "Check each number"], [`${num(n)} số.`, `${numE(n)} numbers.`], { i: -1, lines: [0, 1] });
    end([answer ? "<b>true</b>: bằng nhau." : "<b>false</b>: không bằng nhau.", answer ? "<b>true</b>: equal." : "<b>false</b>: not equal."], ["Một lượt: <b>O(n)</b>, không cần thêm bộ nhớ.", "One pass: <b>O(n)</b>, no extra memory."], ["Hỏi \"hai số đếm có bằng nhau không\" thì tìm <b>phần chênh lệch</b> và xem nó có rỗng không.", "Asked whether two counts agree, look at <b>the difference</b> and see whether it is empty."], { i: answer ? n : bad, dt: 1, ac: 2 });
    return { answer, steps, A: sm ? A : [], I: sm ? I : [], n, sm, answer };
  },

  draw(st, g, { A, I, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const u = Math.min(46, (W - 60) / n), x0 = (W - 44 - n * u) / 2 + 44, X = (i) => x0 + (i + 0.5) * u, mx = Math.max(1, ...I.map(([i, j]) => j - i)), hA = (d) => 16 + (d - 1) * (74 / Math.max(3, mx - 1)), cy = y + hA(mx) + 32; I.forEach(([i, j]) => { const f = j > i + 1, w = st.wt && st.wt[0] === i && st.wt[1] === j; if (st.ac === 2 || w) g.line("a" + i + "_" + j, X(i), cy - 19, X(j), cy - 19, { c: f ? "red" : "g0", w: w ? 4 : 2.4, bend: hA(j - i), layer: 0 }); }); A.forEach((v, i) => { const cur = st.i === i && !st.done, d = Math.abs(v - i), seen = st.i >= i; g.box("n" + i, X(i), cy, u - 5, 34, { t: String(v), size: 17, bold: true, r: 7, c: st.dt && seen ? (d > 1 ? "red" : "g2") : "line", fill: st.dt && seen ? "tint" : "pane", on: cur }); g.text("i" + i, X(i), cy + 27, String(i), { size: 12, c: "soft" }); if (st.dt) g.box("d" + i, X(i), cy + 52, u - 9, 25, { t: seen ? String(d) : "", size: 14, bold: true, r: 5, c: seen ? (d > 1 ? "red" : "g2") : "line", fill: seen ? "tint" : "none", dash: !seen }); }); g.text("li", x0 - 10, cy + 27, g.t(["vị trí", "index"]), { size: 12, c: "soft", a: "end" }); if (st.dt) g.text("ld", x0 - 10, cy + 52, g.t(["lệch", "off by"]), { size: 12.5, c: "soft", a: "end" }); y = cy + 74; if (st.ac) note("lg", ["vòng xanh: cặp kề nhau, đỏ: cặp ở xa", "blue arcs: neighbours, red: far apart"], { size: 12.5, c: "soft" }); else note("lg", [" ", " "]); }
    if (st.done) ans(answer ? ["true: bằng nhau", "true: equal"] : ["false: khác nhau", "false: not equal"]);
    g.text("floor", 0, y, "");
  },
};
