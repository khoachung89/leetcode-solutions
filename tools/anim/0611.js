const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 611, Valid Triangle Number. Once the lengths are sorted, only one inequality is left, the two shorter sides must beat the longest. Fix the longest, put one finger at each end of the rest, and count whole groups at once. Viewers play, pause, step or scrub, switch language, change speed and try random up to seven lengths.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 6, 3, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 3, 4]] },
    ex1: { name: ["Có số 0", "With a zero"], input: [[0, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(0, 9))];
  },
  code: [
    ["sắp xếp tăng dần", "sort in rising order"],
    ["với cạnh dài nhất k từ cuối về đầu:", "for the longest side k from the end to the front:"],
    ["    i = 0,     j = k − 1", "    i = 0,     j = k − 1"],
    ["    khi i < j:", "    while i < j:"],
    ["        a[i] + a[j] > a[k]:     số += j − i,     j −= 1", "        a[i] + a[j] > a[k]:     count += j − i,     j −= 1"],
    ["        không thì:     i += 1", "        otherwise:     i += 1"],
    ["trả về số", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = [...A].sort((x, z) => x - z), n = a.length; let answer = 0, ns = 0; const S = []; for (let k = n - 1; k >= 2; k--) { let i = 0, j = k - 1; while (i < j) { const ok = a[i] + a[j] > a[k]; ns++; if (ok) answer += j - i; if (S.length < 20 && n <= 10) S.push({ k, i, j, ok, add: ok ? j - i : 0, sum: answer }); if (ok) j--; else i++; } } const sm = n <= 10, all = sm && S.length === ns && ns <= 17, tr = n * (n - 1) * (n - 2) / 6, w = S.find((t) => t.ok) || null;
    push(0, ["Chọn được mấy bộ ba cạnh tam giác?", "How many triples form a triangle?"], ["Lấy ba số ở <b>ba vị trí khác nhau</b>. Chúng là ba cạnh tam giác khi tổng hai cạnh bất kỳ <b>lớn hơn hẳn</b> cạnh còn lại.", "Take three numbers from <b>three different places</b>. They are the sides of a triangle when any two together are <b>strictly longer</b> than the third."], { r: 1 });
    push(0, [`${num(answer)} bộ`, `${numE(answer)} triple${es(answer)}`], [w ? `Chẳng hạn ${num(a[w.i])}, ${num(a[w.j])}, ${num(a[w.k])}.` : answer ? "Rất nhiều bộ." : "Không bộ nào được.", w ? `For example ${numE(a[w.i])}, ${numE(a[w.j])}, ${numE(a[w.k])}.` : answer ? "Quite a lot." : "None of them works."], w ? { i: w.i, j: w.j, k: w.k, ok: 1, x: 1 } : { r: 1 });
    push(1, ["Thử mọi bộ ba?", "Try every triple?"], [`Có <b>${num(tr)}</b> bộ ở đây. Với 1.000 số thì khoảng <b>166 triệu</b> bộ, mỗi bộ ba phép so.`, `There ${tr === 1 ? "is" : "are"} <b>${numE(tr)}</b> here. With 1,000 numbers it is about <b>166 million</b>, with three checks each.`], { r: 1 });
    push(2, ["Sắp xếp thì chỉ còn một phép so", "Sorting leaves a single check"], ["Khi x ≤ y ≤ z thì chỉ cần kiểm tra <b>x + y > z</b>, hai điều kiện kia tự đúng. Vậy <b>cố định cạnh dài nhất</b> rồi đếm các cặp ở bên trái nó.", "With x ≤ y ≤ z just check <b>x + y > z</b>, the other two hold by themselves. So <b>fix the longest side</b> and count the pairs on its left."], { r: 0, lines: [0] });
    if (all) S.forEach((t) => push(2, [`${a[t.i]} + ${a[t.j]} ${t.ok ? ">" : "≤"} ${a[t.k]}: ${t.ok ? `thêm ${t.add} cặp` : "bỏ số nhỏ"}`, `${a[t.i]} + ${a[t.j]} ${t.ok ? ">" : "≤"} ${a[t.k]}: ${t.ok ? `add ${t.add}` : "drop the small one"}`], t.ok ? [`Mọi số từ vị trí ${t.i} tới ${t.j - 1} ghép với ${a[t.j]} <b>đều được</b>, vì chúng không nhỏ hơn ${a[t.i]}. Lùi j. Tổng ${t.sum}.`, `Every number from place ${t.i} to ${t.j - 1} works with ${a[t.j]} <b>too</b>, being no smaller than ${a[t.i]}. Move j back. Total ${t.sum}.`] : [`${a[t.i]} đi với số lớn nhất còn lại vẫn chưa đủ, nên <b>bỏ hẳn</b> nó. Tiến i.`, `${a[t.i]} is not enough even with the largest left, so <b>drop it</b>. Move i on.`], { i: t.i, j: t.j, k: t.k, ok: t.ok ? 1 : 0, sum: t.sum, lines: t.ok ? [1, 3, 4] : [1, 3, 5] })); else if (sm) for (let k = n - 1; k >= 2; k--) { let c = 0; for (let j = 0; j < k; j++) for (let i = 0; i < j; i++) if (a[i] + a[j] > a[k]) c++; push(2, [`Cạnh dài nhất ${a[k]}: ${c} cặp`, `Longest side ${a[k]}: ${c} pair${es(c)}`], ["Hai ngón i và j tiến lại gần nhau trong phần bên trái.", "The two fingers i and j close in on the left part."], { k, i: -1, j: -1, lines: [1, 2, 3, 4, 5] }); } else push(2, ["Hai ngón cho từng cạnh dài nhất", "Two fingers for every longest side"], [`${num(ns)} bước thay cho ${num(tr)} bộ ba.`, `${numE(ns)} steps instead of ${numE(tr)} triples.`], { r: 0, lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> bộ ba.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> triple${es(answer)}.`], ["Mỗi cạnh dài nhất một lượt hai ngón: <b>O(n²)</b> thay cho O(n³).", "One two-finger pass per longest side: <b>O(n²)</b> instead of O(n³)."], ["Đếm cặp có tổng lớn hơn một mốc trong dãy đã xếp: <b>đếm cả nhóm</b> một lần.", "Counting pairs above a limit in sorted order: <b>count whole groups</b> at once."], { r: 0 });
    return { answer, steps, A: sm ? A : [], a: sm ? a : [], n, sm, as: num(answer), answer };
  },

  draw(st, g, { A, a, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const L = st.r ? A : a, mx = Math.max(...a, 1), cw = Math.min(48, (W - 16) / n), x0 = (W - n * cw) / 2, H = 110, b0 = y + H + 24, X = (i) => x0 + (i + 0.5) * cw, bw = Math.min(30, cw - 6); L.forEach((v, i) => { const h = Math.max(3, (v / mx) * H), I = i === st.i, J = i === st.j, K = i === st.k, grp = st.ok && !st.x && i >= st.i && i < st.j, off = st.k != null && !st.r && i > st.k, c = K ? "g3" : I ? "g1" : J ? "g2" : grp ? "g1" : off ? "line" : "g0"; g.box("b" + i, X(i), b0 - h / 2, bw, h, { t: "", r: 4, c, fill: K || I || J ? "solid" : "tint", on: grp }); g.text("v" + i, X(i), b0 - h - 11, String(v), { size: 14, bold: true, c: c === "line" ? "soft" : c === "g0" ? "ink" : c }); }); if (st.i >= 0) { g.text("pi", X(st.i), b0 + 13, "i", { size: 14, bold: true, c: "g1" }); g.text("pj", X(st.j), b0 + 13, "j", { size: 14, bold: true, c: "g2" }); } if (st.k != null) g.text("pk", X(st.k), b0 + 13, "k", { size: 14, bold: true, c: "g3" }); y = b0 + 34; const big = Math.max(...a.slice(-1), n > 1 ? a[n - 2] + (n > 2 ? a[n - 3] : 0) : 0, 1), ww = Math.min(W - 40, 360), u = ww / big, xa = (W - ww) / 2; if (st.i >= 0) { const p = a[st.i] * u, q = a[st.j] * u, z = a[st.k] * u; if (p > 0) g.box("la", xa + p / 2, y + 10, p, 18, { t: p > 18 ? String(a[st.i]) : "", size: 12.5, bold: true, r: 3, c: "g1", fill: "tint" }); if (q > 0) g.box("lb", xa + p + q / 2, y + 10, q, 18, { t: q > 18 ? String(a[st.j]) : "", size: 12.5, bold: true, r: 3, c: "g2", fill: "tint" }); if (z > 0) g.box("lc", xa + z / 2, y + 34, z, 18, { t: z > 18 ? String(a[st.k]) : "", size: 12.5, bold: true, r: 3, c: "g3", fill: "tint" }); } y += 50; note("ct", st.sum != null ? [`đã đếm: ${st.sum}`, `counted: ${st.sum}`] : [" ", " "], { size: 14, bold: true }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
