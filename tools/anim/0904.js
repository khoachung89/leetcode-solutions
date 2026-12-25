const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 904, Fruit Into Baskets. Strip the story: the longest unbroken piece with at most two different values. Stretch the window on the right, and when a third kind comes in, let go on the left until one kind is gone. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 3, 3, 1, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 2, 2]] },
    ex1: { name: ["Chỉ một loại quả", "One kind only"], input: [[2, 2, 2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 12), m = Math.min(n - 1, r(1, 4)); return [arr(n, () => r(0, m))];
  },
  code: [
    ["trái = 0,     tốt nhất = 0,     giỏ rỗng", "left = 0,     best = 0,     empty baskets"],
    ["với mỗi cây ở vị trí phải:", "for each tree at position right:"],
    ["    cho quả của nó vào giỏ", "    put its fruit into a basket"],
    ["    chừng nào có hơn 2 loại:     bỏ quả của cây trái ra,     trái += 1", "    while there are more than 2 kinds:     take out the fruit of tree left,     left += 1"],
    ["    tốt nhất = lớn hơn của (tốt nhất, phải − trái + 1)", "    best = max(best, right − left + 1)"],
  ],

  record([F]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = F.length, c = new Map(), S = []; let l = 0, best = 0, bl = 0; F.forEach((f, i) => { c.set(f, (c.get(f) || 0) + 1); const l0 = l, t3 = c.size > 2; let gone = null; while (c.size > 2) { const q = F[l++]; c.set(q, c.get(q) - 1); if (!c.get(q)) { c.delete(q); gone = q; } } const im = i - l + 1 > best; if (im) { best = i - l + 1; bl = l; } if (n <= 14) S.push({ i, f, l, l0, t3, gone, im, b: best, c: [...c].map((x) => [...x]) }); }); const answer = best, ks = [...new Set(F)].sort((a, b) => a - b), sm = n <= 13 && ks.length <= 6, g1 = (() => { let s = 0, m = 0; const k = new Set(); F.forEach((f, i) => { if (!k.has(f) && k.size === 2) { k.clear(); s = i; } k.add(f); m = Math.max(m, i - s + 1); }); return m; })();
    push(0, ["Hai giỏ, mỗi giỏ một loại quả", "Two baskets, one kind of fruit each"], ["Chọn một cây để bắt đầu, rồi hái <b>từng cây liên tiếp sang phải</b>, gặp loại thứ ba thì dừng. Hái được nhiều nhất mấy cây?", "Pick a tree to start and gather from <b>every tree going right</b>, stopping at a third kind. How many trees at most?"], {});
    push(0, [`Nhiều nhất: ${num(answer)} cây`, `At most: ${numE(answer)} tree${es(answer)}`], ["Nói gọn: đoạn liền nhau dài nhất có <b>không quá hai giá trị khác nhau</b>.", "In short: the longest unbroken piece with <b>at most two different values</b>."], { a: bl, b: bl + best - 1, ok: 1 });
    push(1, ["Gặp loại thứ ba thì bắt đầu lại từ đó?", "Start again at the third kind?"], g1 < answer ? [`Chỉ được <b>${num(g1)}</b> cây: vài cây ngay trước đó <b>vẫn dùng được</b> mà lại bỏ mất. Còn thử mọi chỗ bắt đầu thì mất O(n²).`, `That finds only <b>${numE(g1)}</b>: a few trees just before <b>were still usable</b> and got lost. Trying every start takes O(n²).`] : [`Lần này cũng được ${num(g1)}, nhưng vài cây ngay trước đó có thể vẫn dùng được. Còn thử mọi chỗ bắt đầu thì mất O(n²).`, `It finds ${numE(g1)} here too, but a few trees just before may still be usable. Trying every start takes O(n²).`], {});
    push(2, ["Cửa sổ co giãn", "A stretching window"], ["Đầu phải tiến từng cây. Có loại thứ ba thì <b>nhả dần ở đầu trái</b> cho tới khi một loại hết hẳn. Đầu trái không bao giờ phải lùi.", "The right end moves tree by tree. When a third kind comes in, <b>let go on the left</b> until one kind is gone. The left end never moves back."], { a: 0, b: -1, c: [], bs: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.t3 ? [`Quả ${t.f} là loại thứ ba: bỏ hết loại ${t.gone}`, `Fruit ${t.f} is a third kind: drop all ${t.gone}`] : [`Hái quả ${t.f}: dài ${t.i - t.l + 1}`, `Take fruit ${t.f}: length ${t.i - t.l + 1}`], t.t3 ? [`Nhả ${t.l - t.l0} cây ở đầu trái, còn ${t.i - t.l + 1} cây.`, `Let go of ${t.l - t.l0} tree${es(t.l - t.l0)} on the left, ${t.i - t.l + 1} remain${t.i - t.l + 1 === 1 ? "s" : ""}.`] : [`${t.c.length === 1 ? "Mới có một loại." : "Vẫn hai loại."}${t.im ? " <b>Dài nhất tới giờ.</b>" : ""}`, `${t.c.length === 1 ? "Just one kind so far." : "Still two kinds."}${t.im ? " <b>The longest so far.</b>" : ""}`], { a: t.l, b: t.i, c: t.c, bs: t.b, u: t.i, d: t.t3 ? t.l0 : null, lines: t.t3 ? [1, 2, 3] : [1, 2, 4] })); else push(2, ["Trượt qua cả hàng cây", "Slide over the whole row"], [`${num(n)} cây.`, `${numE(n)} trees.`], { lines: [1, 2, 3, 4] });
    end([`Nhiều nhất <b>${num(answer)}</b> cây.`, `At most <b>${numE(answer)}</b> tree${es(answer)}.`], ["Mỗi cây vào và ra cửa sổ tối đa một lần: <b>O(n)</b>.", "Each tree enters and leaves the window at most once: <b>O(n)</b>."], ["\"Đoạn dài nhất có không quá K loại\" → <b>cửa sổ trượt và bảng đếm</b>.", "\"Longest piece with at most K kinds\" → <b>a sliding window and counts</b>."], { a: bl, b: bl + best - 1, ok: 1 });
    return { answer, steps, F: sm ? F : [], ks: sm ? ks : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { F, ks, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(hàng cây quá dài để vẽ)", "(row too long to draw)"]); else { const K = ["g0", "g1", "g2", "g3", "g4", "red"], u = Math.min(44, (W - 16) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, cy = y + 28, r = Math.min(17, u / 2 - 2), co = (f) => K[ks.indexOf(f)], w = st.a != null && st.b >= st.a; if (w) g.box("w", (X(st.a) + X(st.b)) / 2, cy, (st.b - st.a + 1) * u + 2, 2 * r + 14, { r: 12, c: st.ok ? "g2" : "ink", fill: "pane", on: !!st.ok, layer: 0 }); F.forEach((f, i) => { const inn = !w && st.c == null ? true : i >= st.a && i <= st.b; g.box("f" + i, X(i), cy, 2 * r, 2 * r, { t: String(f), size: Math.max(11, Math.min(16, r)), bold: true, r, c: co(f), fill: inn ? "tint" : "pane", on: st.u === i, dash: st.d != null && i >= st.d && i < st.a }); }); y = cy + r + 18; if (st.c) { const bw = 92; [0, 1].forEach((k) => { const it = st.c[k], x = W / 2 + (k ? 0.56 : -0.56) * bw; g.box("k" + k, x, y + 18, bw, 34, { t: it ? g.t(["loại ", "kind "]) + it[0] + ": " + it[1] : g.t(["(trống)", "(empty)"]), size: 14, bold: !!it, r: 8, c: it ? co(it[0]) : "line", ink: it ? undefined : "soft", fill: it ? "tint" : "pane" }); }); y += 42; note("b", [`dài nhất: ${st.bs}`, `longest: ${st.bs}`], { size: 14.5, bold: true, c: "g2" }); } }
    if (st.done) ans([`${out} cây`, `${outE} tree${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
