const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 973, K Closest Points to Origin. We need the k nearest, not their order. Split all points around one of them, near on the left and far on the right, then go on only in the side where place k falls. Viewers play, pause, step or scrub, switch language, change speed and try random a few points around the origin.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 3], [0, -4], [-5, 1], [2, -2], [5, 4], [-1, 2], [-3, 3]], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 3], [5, -1], [-2, 4]], 2] },
    ex1: { name: ["Lấy hết", "Take them all"], input: [[[2, 2], [-3, 1], [0, -4]], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    for (;;) { const n = r(1, 8), P = [], u = new Set(); while (P.length < n) { const x = r(-4, 4), z = r(-4, 4); if (!u.has(x + "," + z)) { u.add(x + "," + z); P.push([x, z]); } } const k = r(1, n), d = P.map(([x, z]) => x * x + z * z).sort((p, q) => p - q); if (k === n || d[k - 1] !== d[k]) return [P, k]; }
  },
  code: [
    ["khoảng cách của điểm = x² + y²,     không cần căn", "distance of a point = x² + y²,     no root needed"],
    ["lặp lại trên phần còn xét:", "repeat on the part still open:"],
    ["    chọn một điểm làm mốc", "    pick one point as the pivot"],
    ["    gần hơn mốc thì sang trái,     còn lại sang phải", "    nearer than the pivot goes left,     the rest goes right"],
    ["    mốc ở đúng ô thứ k:     xong", "    pivot at place k:     done"],
    ["    mốc trước ô k:     xét tiếp bên phải,     sau ô k:     bên trái", "    pivot before place k:     go on right,     after it:     go on left"],
    ["trả về k ô đầu", "return the first k places"],
  ],

  record([P, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, ds = P.map(([x, z]) => x * x + z * z), I = P.map((_, i) => i), S = []; let lo = 0, hi = n - 1, ok = false; const sw = (a, b) => { [I[a], I[b]] = [I[b], I[a]]; }; while (lo < hi) { const pv = I[hi], a0 = lo, b0 = hi; let s = lo; for (let i = lo; i < hi; i++) if (ds[I[i]] < ds[pv]) { sw(i, s); s++; } sw(s, hi); if (n <= 9) S.push({ I: [...I], pv, s, a: a0, b: b0 }); if (s === k - 1) break; if (s < k - 1) lo = s + 1; else hi = s - 1; } const answer = I.slice(0, k).map((i) => P[i]), id = P.map((_, i) => i), sm = n <= 9 && P.every((p) => Math.abs(p[0]) <= 20 && Math.abs(p[1]) <= 20), nm = (i) => "ABCDEFGHI"[i], pick = I.slice(0, k);
    push(0, [`${num(k)} điểm gần gốc nhất`, `The ${numE(k)} nearest point${es(k)} to the origin`], [`Có ${num(n)} điểm. Tìm ${num(k)} điểm gần điểm <b>(0, 0)</b> nhất, thứ tự nào cũng được.`, `There ${n === 1 ? "is 1 point" : `are ${numE(n)} points`}. Find the ${numE(k)} nearest to <b>(0, 0)</b>, in any order.`], { I: id });
    push(0, sm ? [`Đáp án: ${pick.map(nm).join(", ")}`, `The answer: ${pick.map(nm).join(", ")}`] : ["Đề bảo đảm chỉ có một đáp án", "The answer is unique, by promise"], ["Số dưới mỗi chữ là x² + y². So bằng số này cũng như so khoảng cách, <b>khỏi cần căn</b>.", "Below each letter is x² + y². Comparing these is the same as comparing distances, <b>with no root</b>."], { I: id, ok: pick });
    push(1, ["Sắp xếp tất cả rồi lấy k điểm đầu?", "Sort all and take the first k?"], ["Đúng, nhưng <b>làm thừa</b>: không ai hỏi thứ tự giữa các điểm được chọn, cũng không ai hỏi thứ tự các điểm bị bỏ.", "Correct, but <b>too much work</b>: nobody asked for the order among the chosen points, nor among the rest."], { I: id });
    push(2, ["Chia hai phía quanh một điểm mốc", "Split around a pivot point"], ["Gần hơn mốc sang trái, còn lại sang phải. Khi đó mốc đứng <b>đúng ô của nó</b>, và chỉ phía chứa ô thứ k mới cần xét tiếp. (Thực tế chọn mốc ngẫu nhiên; ở đây lấy điểm cuối.)", "Nearer goes left, the rest right. The pivot is then <b>in its final place</b>, and only the side holding place k still matters. (In practice pick it at random; here we take the last.)"], { I: id, a: 0, b: n - 1, lines: [0] });
    if (!S.length) push(2, n === 1 ? ["Chỉ có một điểm", "Only one point"] : ["Lặp cho tới khi mốc vào ô k", "Repeat until the pivot lands on place k"], [n === 1 ? "Lấy luôn." : `${num(n)} điểm.`, n === 1 ? "Take it." : `${numE(n)} points.`], { I: id, lines: [1, 6] }); else if (sm) S.forEach((t) => { const q = t.s - t.a, c = t.s === k - 1 ? 0 : t.s < k - 1 ? 1 : 2; push(2, [`Mốc ${nm(t.pv)}: về ô ${t.s + 1}`, `Pivot ${nm(t.pv)}: lands on place ${t.s + 1}`], [`${q} điểm gần hơn sang trái. ${[`Đúng ô thứ ${k}: <b>xong</b>.`, `Chưa tới ô ${k}: giữ hết phía trái, xét tiếp <b>bên phải</b>.`, `Quá ô ${k}: bỏ mốc và phía phải, xét tiếp <b>bên trái</b>.`][c]}`, `${q} nearer point${es(q)} go${q === 1 ? "es" : ""} left. ${[`Exactly place ${k}: <b>done</b>.`, `Before place ${k}: keep the left side, go on <b>right</b>.`, `Past place ${k}: drop it and the right side, go on <b>left</b>.`][c]}`], { I: t.I, pv: t.pv, a: c === 1 ? t.s + 1 : c ? t.a : 0, b: c === 2 ? t.s - 1 : c ? t.b : -1, s: t.s, lines: [2, 3, c ? 5 : 4] }); }); else push(2, ["Lặp cho tới khi mốc vào ô k", "Repeat until the pivot lands on place k"], [`${num(n)} điểm.`, `${numE(n)} points.`], { I: id, lines: [1, 2, 3, 4, 5] });
    end([k <= 4 ? `<b>${answer.map((p) => `(${num(p[0])}; ${num(p[1])})`).join(", ")}</b>` : `Đã có ${num(k)} điểm gần nhất.`, k <= 4 ? `<b>${answer.map((p) => `(${numE(p[0])}, ${numE(p[1])})`).join(", ")}</b>` : `The ${numE(k)} nearest points are found.`], ["Mỗi lần bỏ đi một phần, trung bình <b>O(n)</b>.", "Each round drops a part: <b>O(n)</b> on average."], ["Cần <b>k cái nhỏ nhất</b> mà không cần thứ tự: chọn, đừng sắp xếp.", "Need the <b>k smallest</b> in no order: select, do not sort."], { I: [...I], ok: pick });
    return { answer, steps, P: sm ? P : [], ds, n, k, sm, answer };
  },

  draw(st, g, { P, ds, n, k, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều điểm để vẽ)", "(too many points to draw)"]); else { const R = 78, cx = W / 2, cy = y + R + 14, sc = R / Math.max(1, Math.sqrt(Math.max(...ds))), nm = "ABCDEFGHI", inn = (j) => st.a != null && j >= st.a && j <= st.b, pos = P.map((_, i) => st.I.indexOf(i)), kc = (i) => st.ok ? (st.ok.includes(i) ? "g2" : "line") : st.pv === i ? "g1" : st.s == null ? "g0" : inn(pos[i]) ? "g0" : pos[i] < k && (st.a > pos[i] || st.b < st.a) ? "g2" : "line"; g.line("ax", cx - R - 14, cy, cx + R + 14, cy, { c: "line", w: 1.3, layer: 0 }); g.line("ay", cx, cy - R - 8, cx, cy + R + 8, { c: "line", w: 1.3, layer: 0 }); g.box("oo", cx, cy, 5, 5, { r: 2.5, c: "ink", fill: "solid", layer: 0 }); const q = st.ok ? st.ok.reduce((a, i) => (ds[i] > ds[a] ? i : a), st.ok[0]) : st.pv; if (q != null && ds[q]) { const d = 2 * Math.sqrt(ds[q]) * sc; g.box("ci", cx, cy, d, d, { r: d / 2, c: st.ok ? "g2" : "g1", fill: "none", dash: true, layer: 0 }); } P.forEach(([a, b], i) => g.box("p" + i, cx + a * sc, cy - b * sc, 17, 17, { t: nm[i], size: 11.5, bold: true, r: 8.5, c: kc(i), fill: "tint", on: st.pv === i })); const u = Math.min(42, (W - 12) / n), X = (j) => cx + (j - (n - 1) / 2) * u, y1 = cy + R + 34; P.forEach((_, i) => { const j = pos[i], c = kc(i); g.box("a" + i, X(j), y1, u - 5, 26, { t: nm[i], size: 14, bold: true, r: 6, c, fill: "tint", on: st.pv === i }); g.text("d" + i, X(j), y1 + 24, String(ds[i]), { size: 13.5, bold: true, c: c === "line" ? "soft" : c }); }); if (k < n) g.line("kl", X(k - 0.5), y1 - 17, X(k - 0.5), y1 + 33, { c: "red", w: 2, dash: true, layer: 0 }); y = y1 + 38; if (k < n) note("lg", [`trái vạch đỏ: ${k} ô đầu`, `left of the red line: the first ${k}`], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${k} điểm`, `${k} point${k === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
