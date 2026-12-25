const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1052, Grumpy Bookstore Owner. Customers of calm minutes are happy anyway. Only those of grumpy minutes can be won back, so slide a window of fixed length and count just them. Viewers play, pause, step or scrub, switch language, change speed and try random short days in a shop.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 1, 6, 3, 5, 1, 2], [0, 1, 0, 1, 1, 0, 1, 0], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 1, 2, 1, 1, 7, 5], [0, 1, 0, 1, 0, 1, 0, 1], 3] },
    ex1: { name: ["Cáu cả ngày", "Grumpy all day"], input: [[3, 5, 2, 4], [1, 1, 1, 1], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [arr(n, () => r(0, 9)), arr(n, () => r(0, 1)), r(1, n)];
  },
  code: [
    ["sẵn có = tổng khách ở các phút không cáu", "base = customers in the calm minutes"],
    ["cứu = 0,     nhiều nhất = 0", "extra = 0,     best = 0"],
    ["với mỗi phút i:", "for each minute i:"],
    ["    phút i cáu:     cứu + khách[i]", "    minute i is grumpy:     extra + customers[i]"],
    ["    phút vừa rời cửa sổ cáu:     cứu − khách của nó", "    the minute leaving was grumpy:     extra − its customers"],
    ["    nhiều nhất = lớn hơn của (nhiều nhất, cứu)", "    best = max(best, extra)"],
    ["trả về sẵn có + nhiều nhất", "return base + best"],
  ],

  record([C, G, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = C.length, base = C.reduce((s, v, i) => s + (G[i] ? 0 : v), 0), all = C.reduce((s, v) => s + v, 0), W1 = []; let ex = 0, be = 0, tot = 0, bt = -1, bti = 0, bi = 0; C.forEach((v, i) => { const u = i - m; if (G[i]) ex += v; tot += v; if (u >= 0) { if (G[u]) ex -= C[u]; tot -= C[u]; } if (ex > be) { be = ex; bi = Math.max(0, i - m + 1); } if (i >= m - 1) { if (tot > bt) { bt = tot; bti = i - m + 1; } W1.push({ a: i - m + 1, ex, be }); } }); const answer = base + be, sm = n <= 14 && Math.max(...C) < 1000, te = C.slice(bti, bti + m).reduce((s, v, k) => s + (G[bti + k] ? v : 0), 0);
    push(0, [`Giữ bình tĩnh đúng ${num(m)} phút liền`, `Stay calm for ${numE(m)} minute${es(m)} in a row`], ["Cột <b>đỏ</b>: phút chủ cáu, khách ra về không vui. Đặt đoạn bình tĩnh (dùng một lần) ở đâu để nhiều khách hài lòng nhất?", "<b>Red</b> bars: grumpy minutes, whose customers leave unhappy. Where should the one calm stretch go to please the most?"], {});
    push(0, [`Nhiều nhất ${num(answer)} khách`, `At most ${numE(answer)} customer${es(answer)}`], [`Trong tổng số ${num(all)} khách.`, `Out of ${numE(all)} in all.`], { a: be ? bi : 0, on: 1 });
    push(1, ["Đặt vào lúc đông khách nhất?", "Put it where the crowd is largest?"], te < be ? [`Đoạn đông nhất có ${num(bt)} khách, nhưng nhiều người trong đó vốn đã vui. Chỉ cứu thêm được <b>${num(te)}</b>, trong khi có thể cứu ${num(be)}.`, `The fullest stretch has ${numE(bt)} customers, but many are happy anyway. It wins back only <b>${numE(te)}</b>, while ${numE(be)} is possible.`] : [`Lần này trùng đáp án. Nhưng khách ở phút không cáu vốn đã vui, tính cả họ là sai.`, `It matches this time. But customers of calm minutes are happy anyway, so counting them is wrong.`], { a: bti, bad: te < be });
    push(2, [`Khách vui sẵn: ${num(base)}`, `Happy anyway: ${numE(base)}`], ["Các cột <b>xanh</b> luôn được tính, đặt đoạn bình tĩnh ở đâu cũng vậy. Chỉ cần tìm đoạn <b>cứu được nhiều khách nhất ở cột đỏ</b>.", "The <b>green</b> bars count wherever the calm stretch goes. So only look for the stretch that <b>wins back the most from red bars</b>."], { b: 1, lines: [0, 1] });
    if (sm) W1.forEach((w, k) => { const o = w.a - 1, i = w.a + m - 1, up = k ? w.be > W1[k - 1].be : w.be > 0; push(2, [`Phút ${w.a}${m > 1 ? `–${i}` : ""}: cứu ${num(w.ex)}`, `Minute${m > 1 ? "s" : ""} ${w.a}${m > 1 ? `–${i}` : ""}: wins back ${numE(w.ex)}`], k ? [`${G[i] ? `Thêm phút ${i}: +${C[i]}. ` : `Phút ${i} không cáu: +0. `}${G[o] ? `Bớt phút ${o}: −${C[o]}.` : `Phút ${o} rời đi: −0.`}${up ? " <b>Tốt nhất tới giờ.</b>" : ""}`, `${G[i] ? `Add minute ${i}: +${C[i]}. ` : `Minute ${i} is calm: +0. `}${G[o] ? `Drop minute ${o}: −${C[o]}.` : `Minute ${o} leaves: −0.`}${up ? " <b>The best so far.</b>" : ""}`] : ["Cửa sổ đầu tiên, chỉ cộng các cột đỏ bên trong.", "The first window: add only the red bars inside."], { a: w.a, b: 1, ex: w.ex, be: w.be, lines: k ? [3, 4, 5] : [2, 3, 5] }); }); else push(2, ["Trượt cửa sổ từng phút", "Slide the window minute by minute"], [`Cứu nhiều nhất ${num(be)}.`, `At best it wins back ${numE(be)}.`], { b: 1, lines: [2, 3, 4, 5] });
    push(2, [`${num(base)} + ${num(be)} = ${num(answer)}`, `${numE(base)} + ${numE(be)} = ${numE(answer)}`], ["Khách vui sẵn cộng khách cứu được nhiều nhất.", "Happy anyway, plus the most that can be won back."], { a: bi, on: 1, b: 1, ex: be, be, lines: [6] });
    end([`Nhiều nhất <b>${num(answer)}</b> khách hài lòng.`, `At most <b>${numE(answer)}</b> happy customer${es(answer)}.`], ["Mỗi phút vào và ra cửa sổ một lần: <b>O(n)</b>.", "Each minute enters and leaves the window once: <b>O(n)</b>."], ["Tách <b>phần cố định</b> ra trước, rồi chỉ tối ưu <b>phần thay đổi</b>.", "Take out the <b>fixed part</b> first, then optimise only <b>what changes</b>."], { a: bi, on: 1 });
    return { answer, steps, C: sm ? C : [], G, m, n, sm, bs0: base, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { C, G, m, n, sm, bs0, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(ngày quá dài để vẽ)", "(day too long to draw)"]); else { const u = Math.min(48, (W - 14) / n), H = 88, mx = Math.max(1, ...C), top = y + 8, bs = top + H + 20, X = (i) => W / 2 + (i - (n - 1) / 2) * u; if (st.a != null) g.box("wn", (X(st.a) + X(st.a + m - 1)) / 2, (top + bs) / 2 + 1, m * u - 1, bs - top + 8, { r: 9, c: st.bad ? "red" : "g1", fill: "tint", dash: !st.on, layer: 0 }); g.line("bl", X(0) - u / 2, bs, X(n - 1) + u / 2, bs, { c: "line", w: 1.5 }); C.forEach((v, i) => { const inn = st.a != null && i >= st.a && i < st.a + m, won = st.on && inn && G[i], h = Math.max(2, (v / mx) * H), c = G[i] && !won ? "red" : "g2"; g.box("b" + i, X(i), bs - h / 2, u - 9, h, { r: 4, c, fill: G[i] && !won ? "tint" : "solid" }); g.text("v" + i, X(i), bs - h - 9, String(v), { size: Math.max(11, Math.min(15, ((u - 4) / String(v).length) * 1.7)), bold: true, c }); g.text("x" + i, X(i), bs + 14, String(i), { size: 12.5, c: "soft" }); }); y = bs + 28; if (st.b) { const l = [g.t(["vui sẵn: ", "happy anyway: "]) + bs0]; if (st.ex != null) l.push(g.t(["đang cứu: ", "won back: "]) + st.ex, g.t(["nhiều nhất: ", "best: "]) + st.be); chips("ch", l, (v, i) => ["g2", "g1", "g3"][i], { size: 13.5, h: 27 }); } else if (!st.done) note("lg", ["số trên cột: khách mỗi phút", "on each bar: customers per minute"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} khách`, `${outE} happy`]);
    g.text("floor", 0, y, "");
  },
};
