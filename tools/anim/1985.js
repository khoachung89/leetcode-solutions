const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1985, Find the Kth Largest Integer in the Array. The numbers may have 100 digits, so compare them as text. Without leading zeros the longer one is larger, and for equal lengths the first differing digit decides. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of number strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["98", "1203", "7", "1230", "456", "89"], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["2", "21", "12", "1"], 3] },
    ex1: { name: ["Số trùng nhau", "Equal numbers"], input: [["0", "0"], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const N = arr(r(1, 7), () => String(r(0, 3) ? r(0, 999) : r(0, 99999))); return [N, r(1, N.length)];
  },
  code: [
    ["so sánh a và b:", "compare a and b:"],
    ["    khác độ dài:     chuỗi dài hơn là số lớn hơn", "    different lengths:     the longer string is the larger number"],
    ["    cùng độ dài:     so như chữ,   từ trái sang phải", "    equal lengths:     compare as text,   from left to right"],
    ["sắp xếp từ lớn đến nhỏ theo cách so sánh đó", "sort from large to small with that comparison"],
    ["trả về phần tử thứ k", "return the k-th element"],
  ],

  record([N, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = N.length, cmp = (a, b) => b.length - a.length || (a < b ? 1 : a > b ? -1 : 0), id = N.map((_, i) => i), P = id.slice().sort((a, b) => cmp(N[a], N[b]) || a - b), Q = id.slice().sort((a, b) => (N[a] < N[b] ? 1 : N[a] > N[b] ? -1 : a - b)), Ln = id.slice().sort((a, b) => N[b].length - N[a].length || a - b), answer = N[P[k - 1]], wt = N[Q[k - 1]], mx = Math.max(...N.map((s) => s.length)), sm = n <= 8 && mx <= 9; const sh = (s) => (s.length > 14 ? s.slice(0, 11) + "…" : s); const gr = [...new Set(P.map((i) => N[i].length))];
    push(0, [`Số lớn thứ ${num(k)}`, `The ${k === 1 ? "largest" : `number ${numE(k)} from the top`}`], ["Các số viết dưới dạng chuỗi, có thể dài tới <b>100 chữ số</b>, không có số 0 ở đầu. Số trùng nhau được đếm riêng.", "The numbers are given as strings with up to <b>100 digits</b> and no leading zeros. Equal numbers count separately."], { o: id });
    push(0, [`Đáp án: ${sh(answer)}`, `The answer: ${sh(answer)}`], ["Đếm từ số lớn nhất xuống.", "Counting down from the largest."], { o: P, k });
    push(1, ["Sắp xếp như chữ?", "Sort them as plain text?"], wt !== answer ? [`Ra <b>${sh(wt)}</b>, sai: so như chữ thì “9” đứng trên “10”. Còn đổi sang số thì 100 chữ số <b>không vừa 64 bit</b>.`, `That gives <b>${sh(wt)}</b>, wrong: as text “9” beats “10”. And 100 digits <b>do not fit in 64 bits</b>.`] : ["So như chữ thì “9” đứng trên “10”. Còn đổi sang số thì 100 chữ số <b>không vừa 64 bit</b>.", "As text “9” beats “10”. And 100 digits <b>do not fit in 64 bits</b>."], { o: Q, k, bad: wt !== answer });
    push(2, ["Chuỗi dài hơn là số lớn hơn", "The longer string is larger"], ["Vì không có số 0 ở đầu. Xếp theo <b>độ dài</b> trước.", "Because there are no leading zeros. Order by <b>length</b> first."], { o: Ln, ln: true, lines: [0, 1] });
    if (sm) { const cur = Ln.slice(); gr.forEach((l) => { const G = P.filter((i) => N[i].length === l), s0 = P.indexOf(G[0]); G.forEach((i, z) => { cur[s0 + z] = i; }); if (G.length < 2) return; const a = N[G[0]], b = N[G[1]]; let d = 0; while (d < a.length && a[d] === b[d]) d++; push(2, [`Cùng ${l} chữ số: so như chữ`, `Equal length ${l}: compare as text`], d < l ? [`${a} và ${b} khác nhau lần đầu ở chữ số thứ ${d + 1}: ${a[d]} > ${b[d]}.`, `${a} and ${b} first differ at digit ${d + 1}: ${a[d]} > ${b[d]}.`] : [`${a} và ${b} giống hệt nhau, đứng cạnh nhau.`, `${a} and ${b} are equal and stay side by side.`], { o: cur.slice(), ln: true, g: G, d: d < l ? [G[0], G[1], d] : null, lines: [2] }); }); } else push(2, ["Cùng độ dài: so như chữ", "Equal lengths: compare as text"], ["Chữ số khác nhau đầu tiên quyết định.", "The first differing digit decides."], { o: P, lines: [2] });
    push(2, [`Đếm tới số thứ ${num(k)}`, `Count to number ${numE(k)}`], [`Đó là <b>${sh(answer)}</b>.`, `It is <b>${sh(answer)}</b>.`], { o: P, k, lines: [3, 4] });
    end([`Số lớn thứ ${num(k)} là <b>${sh(answer)}</b>.`, `Number ${numE(k)} from the top is <b>${sh(answer)}</b>.`], ["Sắp xếp, mỗi lần so tối đa L chữ số: <b>O(n log n × L)</b>.", "Sorting, with up to L digits per comparison: <b>O(n log n × L)</b>."], ["Số quá lớn? <b>So độ dài trước, rồi so như chữ</b>, khỏi đổi sang số.", "Huge numbers? <b>Length first, then text order</b>, no conversion needed."], { o: P, k, lines: [4] });
    return { answer, steps, N: sm ? N : [], n, mx, sm, sa: sh(answer), answer };
  },

  draw(st, g, { N, n, mx, sm, sa }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá dài để vẽ)", "(numbers too long to draw)"]); else { const u = Math.min(28, (W - 70) / mx), rh = 32, x1 = W / 2 + (mx * u) / 2 + 10; for (let r = 0; r < n; r++) { const Yr = y + 16 + r * rh, hot = st.k === r + 1; g.text("r" + r, x1 - mx * u - 22, Yr, String(r + 1), { size: 13, bold: hot, c: hot ? (st.bad ? "red" : "g2") : "soft" }); } st.o.forEach((i, r) => { const Yr = y + 16 + r * rh, s = N[i], hot = st.k === r + 1, dim = st.k != null && r + 1 > st.k; [...s].forEach((c, q) => { const df = st.d && (i === st.d[0] || i === st.d[1]) && q === st.d[2], eq = st.d && (i === st.d[0] || i === st.d[1]) && q < st.d[2], gp = st.g && st.g.includes(i); g.box(`d${i}_${q}`, x1 - (s.length - q - 0.5) * u, Yr, u - 3, 27, { t: c, size: 15, bold: true, r: 4, c: hot ? (st.bad ? "red" : "g2") : df ? "g1" : gp ? "g0" : st.ln ? ["g0", "g3", "g4", "g2", "g1"][s.length % 5] : dim ? "soft" : "g0", fill: hot || df ? "solid" : dim ? "none" : eq || !st.g || gp ? "tint" : "pane", on: df }); }); }); y += n * rh + 8; }
    if (st.done) ans([sa, sa]);
    g.text("floor", 0, y, "");
  },
};
