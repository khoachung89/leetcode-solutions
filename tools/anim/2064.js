const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2064, Minimized Maximum of Products Distributed to Any Store. Guess a cap x on what one store may receive; then the number of stores needed is easy to count. A larger cap never needs more stores, so binary search the smallest cap that works. Viewers play, pause, step or scrub, switch language, change speed and try random stores and products.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [11, 6, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6, [11, 6]] },
    ex1: { name: ["Chỉ một cửa hàng", "A single store"], input: [1, [12]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const q = arr(r(1, 4), () => r(1, 14)); return [q.length + r(0, 6), q];
  },
  code: [
    ["thấp = 1,     cao = số lượng lớn nhất", "lo = 1,     hi = the largest quantity"],
    ["khi thấp < cao:", "while lo < hi:"],
    ["    x = (thấp + cao) / 2,     cần = tổng các  ⌈q / x⌉", "    x = (lo + hi) / 2,     need = sum of  ⌈q / x⌉"],
    ["    cần ≤ n:   cao = x          (được, thử nhỏ hơn)", "    need ≤ n:   hi = x          (works, try smaller)"],
    ["    không thì:   thấp = x + 1", "    otherwise:   lo = x + 1"],
    ["trả về thấp", "return lo"],
  ],

  record([n, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const need = (x) => Q.reduce((a, q) => a + Math.ceil(q / x), 0), mx = Math.max(...Q); let lo = 1, hi = mx; const T = []; while (lo < hi) { const x = Math.floor((lo + hi) / 2), c = need(x), l0 = lo, h0 = hi; if (c <= n) hi = x; else lo = x + 1; T.push({ x, c, l0, h0, lo, hi, ok: c <= n }); } const answer = lo, sm = mx <= 16 && Q.length <= 5, avg = Math.ceil(Q.reduce((a, b) => a + b, 0) / n), bad = need(avg) > n;
    push(0, ["Chia hàng cho các cửa hàng", "Share goods among the stores"], [`Có ${num(n)} cửa hàng, ${num(Q.length)} loại hàng. Mỗi cửa hàng nhận <b>nhiều nhất một loại</b>. Cửa hàng nhận nhiều nhất phải nhận ít nhất có thể.`, `${numE(n)} store${es(n)}, ${numE(Q.length)} kind${es(Q.length)} of goods. A store takes <b>at most one kind</b>. Keep the fullest store as light as possible.`], { x: mx, plain: true });
    push(0, [`Nhiều nhất chỉ ${num(answer)} món một cửa hàng`, `No store needs more than ${numE(answer)}`], [`Cần ${num(need(answer))} trong ${num(n)} cửa hàng. Mỗi ô là một cửa hàng.`, `That uses ${numE(need(answer))} of ${numE(n)} stores. Each box is one store.`], { x: answer });
    push(1, ["Chia đều tổng số hàng?", "Divide the total evenly?"], bad ? [`Tổng chia ${num(n)} được ${num(avg)}, nhưng trần đó cần <b>${num(need(avg))}</b> cửa hàng, vì hai loại không được ở chung.`, `The total over ${numE(n)} gives ${numE(avg)}, but that cap needs <b>${numE(need(avg))}</b> stores, as two kinds cannot share one.`] : ["Lần này trùng, nhưng hai loại <b>không được ở chung</b> một cửa hàng nên thường không chia đều được.", "It works this time, but two kinds <b>cannot share</b> a store, so an even split usually fails."], { x: avg, bad });
    push(2, ["Đoán trước mức trần x", "Guess the cap x"], ["Với trần x, loại có q món cần đúng <b>⌈q / x⌉</b> cửa hàng. Trần lớn hơn thì không bao giờ cần nhiều hơn.", "With cap x, a kind with q items needs exactly <b>⌈q / x⌉</b> stores. A larger cap never needs more."], { x: mx, lo: 1, hi: mx, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`Trần ${t.x}: cần ${t.c} ≤ ${n}, được`, `Cap ${t.x}: ${t.c} ≤ ${n}, it works`] : [`Trần ${t.x}: cần ${t.c} > ${n}, không đủ`, `Cap ${t.x}: ${t.c} > ${n}, too many`], t.ok ? [`Thử nhỏ hơn: còn tìm từ ${t.lo} tới ${t.hi}.`, `Try smaller: ${t.lo} to ${t.hi} remain.`] : [`Phải lớn hơn: còn tìm từ ${t.lo} tới ${t.hi}.`, `It must be larger: ${t.lo} to ${t.hi} remain.`], { x: t.x, lo: t.lo, hi: t.hi, t: t.x, ok: t.ok, no: !t.ok, lines: [1, 2, t.ok ? 3 : 4] })); else push(2, ["Tìm nhị phân mức trần", "Binary search the cap"], [`Chỉ ${num(T.length)} lần thử.`, `Only ${numE(T.length)} tries.`], { x: answer, lines: [1, 2, 3, 4] });
    end([`Mức trần nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest cap is <b>${numE(answer)}</b>.`], ["Mỗi lần thử xem hết các loại: <b>O(m log M)</b>, M là số lượng lớn nhất.", "Each try scans all kinds: <b>O(m log M)</b>, M the largest quantity."], ["“Làm cho cái lớn nhất nhỏ nhất”? <b>Đoán đáp án rồi kiểm tra</b>, tìm nhị phân.", "“Minimise the maximum”? <b>Guess the answer and check</b>, with binary search."], { x: answer, lo: answer, hi: answer, lines: [5] });
    return { answer, steps, n, Q: sm ? Q : [], mx, sm, n0: num(n), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, Q, mx, sm, n0, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const lw = 34, u = Math.min(17, (W - lw - 74) / mx), x0 = W / 2 - (lw + u * mx + 62) / 2 + lw, X = (v) => x0 + v * u; let tot = 0; Q.forEach((q, i) => { const Yr = y + 20 + i * 42, k = Math.ceil(q / st.x); tot += k; g.text("q" + i, x0 - lw / 2 - 4, Yr, String(q), { size: 16, bold: true, c: "g" + [0, 1, 3, 4, 2][i] }); for (let j = 0; j < k; j++) { const a = j * st.x, b = Math.min(q, a + st.x); g.box(`s${i}_${j}`, (X(a) + X(b)) / 2, Yr, (b - a) * u - 2, 32, { t: "", r: 5, c: st.plain ? "line" : "g" + [0, 1, 3, 4, 2][i], fill: st.plain ? "none" : "tint", dash: !!st.plain, layer: 0 }); } for (let v = 0; v < q; v++) g.box(`d${i}_${v}`, X(v + 0.5), Yr, Math.min(9, u - 4), Math.min(9, u - 4), { t: "", r: 4.5, c: "g" + [0, 1, 3, 4, 2][i], fill: "solid" }); if (!st.plain) g.text("k" + i, x0 + u * mx + 34, Yr, "→ " + k, { size: 15, bold: true, c: "g" + [0, 1, 3, 4, 2][i] }); }); y += Q.length * 42 + 6; if (!st.plain) { const bad = tot > n; chips("c", [[`trần ${st.x}`, `cap ${st.x}`], [`cần ${tot} / ${n0} cửa hàng`, `needs ${tot} / ${n0} store${n === 1 ? "" : "s"}`]], (v, i) => (i ? (bad ? "red!" : "g2!") : "ink"), { size: 14, h: 27 }); } else y += 34; if (st.lo != null) { const s = Math.min(28, (W - 8) / mx), cx = (v) => W / 2 + (v - (mx + 1) / 2) * s; for (let v = 1; v <= mx; v++) { const inn = v >= st.lo && v <= st.hi, cur = v === st.t, dn = st.done && v === answer; g.box("v" + v, cx(v), y + 16, s - 3, 26, { t: String(v), size: s < 21 ? 11 : 13, bold: inn || cur, r: 4, c: cur ? (st.ok ? "g2" : "red") : dn ? "g2" : inn ? "g0" : "soft", fill: cur ? "solid" : dn ? "solid" : inn ? "tint" : "none", ink: cur || dn ? undefined : inn ? "ink" : "soft" }); } y += 38; } }
    if (st.done) ans([`${out} món`, `${outE} item${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
