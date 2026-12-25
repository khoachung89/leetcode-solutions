const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 565, Array Nesting. Each index points to exactly one other and is pointed at by exactly one. Such arrows always form separate rings, so once a ring has been walked none of its members needs a second look. Viewers play, pause, step or scrub, switch language, change speed and try random shuffles of up to nine numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 6, 7, 3, 1, 0, 4, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 0, 3, 1, 6, 2]] },
    ex1: { name: ["Ai cũng chỉ vào mình", "Everyone points at themselves"], input: [[0, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), A = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } return [A];
  },
  code: [
    ["chưa chỉ số nào được đánh dấu", "no index is marked"],
    ["với mỗi chỉ số bắt đầu:", "for each starting index:"],
    ["    i = chỗ bắt đầu,     dài = 0", "    i = start,     length = 0"],
    ["    khi i chưa đánh dấu:     đánh dấu i,     i = nums[i],     dài += 1", "    while i is not marked:     mark i,     i = nums[i],     length += 1"],
    ["    dài nhất = max(dài nhất, dài)", "    best = max(best, length)"],
    ["trả về dài nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = Array(n).fill(-1), Y = []; let answer = 0; for (let s = 0; s < n; s++) { if (C[s] >= 0) continue; const c = []; let i = s; while (C[i] < 0) { C[i] = Y.length; c.push(i); i = A[i]; } Y.push(c); answer = Math.max(answer, c.length); } const sm = n <= 12, one = n <= 9, naive = Y.reduce((a, c) => a + c.length * c.length, 0), bi = Y.findIndex((c) => c.length === answer);
    push(0, ["Nhảy theo mảng được mấy bước?", "How far do the jumps go?"], ["Từ chỉ số i nhảy tới chỉ số <b>nums[i]</b>, cứ thế tới khi sắp gặp lại chỗ cũ. Chọn chỗ bắt đầu để đi qua <b>nhiều số nhất</b>. Mảng là một cách xếp lại của 0…n − 1.", "From index i jump to index <b>nums[i]</b>, and so on until a place would repeat. Choose the start to visit <b>the most numbers</b>. The array is a shuffle of 0…n − 1."], { k: 0 });
    push(0, [`Nhiều nhất ${num(answer)}`, `At most ${numE(answer)}`], sm ? [`${Y[bi].join(" → ")} → ${Y[bi][0]}.`, `${Y[bi].join(" → ")} → ${Y[bi][0]}.`] : [`Vòng dài nhất trong ${num(Y.length)} vòng.`, `The longest of ${numE(Y.length)} rings.`], { k: n, best: bi });
    push(1, ["Đi lại từ mọi chỗ?", "Walk from every place?"], [`Xuất phát từ mỗi chỉ số rồi đi hết vòng: ở đây <b>${num(naive)}</b> bước. Nếu cả mảng là một vòng thì tốn <b>n²</b>.`, `Starting at every index and going all the way round takes <b>${numE(naive)}</b> step${es(naive)} here. If the array is one big ring it takes <b>n²</b>.`], { k: 0 });
    push(2, ["Mỗi chỗ một mũi tên ra, một mũi tên vào", "One arrow out, one arrow in"], ["Các số đôi một khác nhau, nên mũi tên không bao giờ nhập vào nhau: chúng tạo thành <b>các vòng tách rời</b>. Bắt đầu ở đâu trên vòng cũng đi hết <b>đúng vòng đó</b>.", "All numbers differ, so arrows never merge: they form <b>separate rings</b>. Wherever we start on a ring, we walk <b>exactly that ring</b>."], { k: 0, ar: 1, lines: [0] });
    if (sm) { let k = 0, bs = 0; Y.forEach((c, q) => { const pb = bs; bs = Math.max(bs, c.length); if (one) c.forEach((i, z) => { k++; const last = z === c.length - 1; push(2, [last ? `${i} → ${A[i]}: khép vòng, dài ${c.length}` : `${i} → ${A[i]}`, last ? `${i} → ${A[i]}: the ring closes, length ${c.length}` : `${i} → ${A[i]}`], [last ? (c.length === 1 ? `Chỉ số ${i} chỉ vào chính nó.` : `Đã về chỗ bắt đầu ${c[0]}.`) + ` Dài nhất tới giờ: <b>${bs}</b>.` : z ? "Đánh dấu rồi đi tiếp." : `Bắt đầu ở ${i}, chưa đánh dấu.`, last ? (c.length === 1 ? `Index ${i} points at itself.` : `Back at the start ${c[0]}.`) + ` Longest so far: <b>${bs}</b>.` : z ? "Mark it and go on." : `Start at ${i}, not marked yet.`], { k, cur: i, ar: 1, bs: last ? bs : pb, lines: last ? [3, 4] : z ? [3] : [1, 2, 3] }); }); else { k += c.length; push(2, [`Vòng từ ${c[0]}: dài ${c.length}`, `Ring from ${c[0]}: length ${c.length}`], [`${c.join(" → ")} → ${c[0]}.`, `${c.join(" → ")} → ${c[0]}.`], { k, ar: 1, bs, lines: [1, 2, 3, 4] }); } }); if (Y.some((c) => c.length > 1)) push(2, ["Các chỗ đã đánh dấu thì bỏ qua", "Marked places are skipped"], ["Bắt đầu từ chúng cũng chỉ đi lại <b>vòng cũ</b>.", "Starting there would just walk <b>the same ring</b> again."], { k: n, ar: 1, bs: answer, lines: [1, 5] }); } else push(2, ["Đi hết từng vòng một lần", "Walk every ring once"], [`${num(Y.length)} vòng.`, `${numE(Y.length)} rings.`], { k: 0, lines: [1, 2, 3, 4] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Mỗi chỉ số đánh dấu đúng một lần: <b>O(n)</b>.", "Every index is marked exactly once: <b>O(n)</b>."], ["Nhảy theo một hoán vị luôn tạo thành <b>các vòng rời nhau</b>.", "Jumps along a permutation always form <b>separate rings</b>."], { k: n, best: bi });
    return { answer, steps, A: sm ? A : [], C, O: sm ? Y.flat() : [], sm, n, as: num(answer), answer };
  },

  draw(st, g, { A, C, O, sm, n, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const G = ["g1", "g2", "g3", "g4", "red", "g0"], sn = new Set(O.slice(0, st.k)), cl = (i) => (st.best != null ? (C[i] === st.best ? "g2" : "line") : sn.has(i) ? G[C[i] % 6] : "g0"), sw = 52, cw = Math.min(38, (W - sw - 6) / n), x0 = (W + sw - n * cw) / 2; g.text("li", x0 - 6, y + 10, ["chỉ số", "index"], { size: 12.5, a: "end", c: "soft" }); g.text("ln", x0 - 6, y + 35, "nums", { size: 12.5, a: "end", c: "soft" }); A.forEach((v, i) => { g.text("i" + i, x0 + (i + 0.5) * cw, y + 10, String(i), { size: 12.5, c: "soft", bold: st.cur === i }); g.box("a" + i, x0 + (i + 0.5) * cw, y + 35, cw - 4, 28, { t: String(v), size: 15, bold: true, r: 5, c: cl(i), fill: st.cur === i ? "solid" : cl(i) === "line" ? "pane" : "tint", on: st.cur === i }); }); y += 64; const R = Math.min(96, (W - 80) / 2), r = 16, cx = W / 2, cy = y + R + r + 18, P = (i, q = R) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return n === 1 ? [cx, cy] : [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }; A.forEach((v, i) => { const on = sn.has(i) || st.best != null, c = cl(i); if (v === i) { if (on || st.ar || st.k === 0) { const [a, b] = P(i, R + 29); g.text("s" + i, a, n === 1 ? cy - 30 : b, "↻", { size: 18, bold: true, c: c === "line" ? "soft" : on ? c : "soft" }); } return; } const [a, b] = P(i), [e, f] = P(v), d = Math.hypot(e - a, f - b), ux = (e - a) / d, uy = (f - b) / d, mut = A[v] === i, ox = mut ? -uy * 5 : 0, oy = mut ? ux * 5 : 0; g.line("l" + i, a + ux * (r + 2) + ox, b + uy * (r + 2) + oy, e - ux * (r + 4) + ox, f - uy * (r + 4) + oy, { c: on ? c : "soft", w: st.cur === i ? 5 : on && c !== "line" ? 3.2 : 1.6, arrow: true, layer: 0 }); }); for (let i = 0; i < n; i++) { const [a, b] = P(i), c = cl(i); g.box("n" + i, a, b, 2 * r, 2 * r, { t: String(i), size: 15, bold: true, r, c, fill: st.cur === i ? "solid" : c === "line" ? "pane" : "tint", on: sn.has(i) && c !== "line", layer: 1 }); } y = cy + (n === 1 ? 0 : R) + r + 34; note("bs", st.bs ? [`dài nhất: ${st.bs}`, `longest: ${st.bs}`] : [" ", " "], { size: 14, bold: true }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
