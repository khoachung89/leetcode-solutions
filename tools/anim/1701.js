const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1701, Average Waiting Time. Of the whole past only one number matters, the moment the chef becomes free. Each dish starts at the later of that moment and the arrival. Viewers play, pause, step or scrub, switch language, change speed and try random customers with arrival and cooking time.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3], [2, 2], [9, 2], [10, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 5], [4, 3]]] },
    ex1: { name: ["Chỉ một khách", "A single customer"], input: [[[1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let t = 0; return [arr(r(1, 6), () => { t += r(0, 4); return [Math.max(1, t), r(1, 4)]; })];
  },
  code: [
    ["rảnh = 0,     tổng chờ = 0", "free = 0,     total wait = 0"],
    ["với từng khách (đến, nấu):", "for each customer (arrival, cooking):"],
    ["    rảnh = max(rảnh, đến) + nấu          (lúc món xong)", "    free = max(free, arrival) + cooking          (when the dish is ready)"],
    ["    tổng chờ + (rảnh − đến)", "    total wait + (free − arrival)"],
    ["trả về tổng chờ / số khách", "return total wait / number of customers"],
  ],

  record([K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = K.length, T = []; let f = 0, w = 0; for (const [a, p] of K) { const s = Math.max(f, a), idle = a > f && T.length > 0; f = s + p; w += f - a; T.push({ a, s, e: f, w: f - a, tot: w, idle }); } const answer = w / n, sm = n <= 7 && f - K[0][0] <= 40, en = (v) => (Number.isInteger(v) ? numE(v) : v.toFixed(2).replace(/0$/, "")), vi = (v) => (Number.isInteger(v) ? num(v) : v.toFixed(2).replace(/0$/, "").replace(".", ",")), only = K.reduce((x, k) => x + k[1], 0) / n;
    push(0, ["Khách chờ trung bình bao lâu?", "How long do customers wait on average?"], ["Đầu bếp nấu từng món <b>theo thứ tự khách đến</b>. Khách chờ từ lúc đến tới lúc món xong. Tính trung bình.", "The chef cooks one dish at a time <b>in order of arrival</b>. A customer waits from arrival until the dish is ready. Find the average."], { k: 0 });
    push(0, [`Trung bình ${vi(answer)}`, `The average is ${en(answer)}`], [`Tổng ${num(w)} chia cho ${num(n)} khách.`, `A total of ${numE(w)} over ${numE(n)} customer${es(n)}.`], { k: n });
    push(1, ["Lấy trung bình thời gian nấu?", "Average the cooking times?"], only < answer ? [`Được ${vi(only)}, thiếu mất <b>lúc xếp hàng</b> đợi các món trước.`, `That gives ${en(only)} and forgets <b>the queueing</b> behind earlier dishes.`] : ["Ở đây trùng vì không ai phải xếp hàng, nhưng thường thì còn <b>lúc đợi các món trước</b>.", "Same here as nobody queues, but usually there is also <b>waiting behind earlier dishes</b>."], { k: 0 });
    push(2, ["Chỉ cần nhớ lúc đầu bếp rảnh", "Just remember when the chef is free"], ["Món mới bắt đầu khi <b>cả hai đã sẵn sàng</b>: đầu bếp rảnh và khách đã đến. Lấy lúc muộn hơn.", "A dish starts when <b>both are ready</b>: the chef is free and the customer is here. Take the later moment."], { k: 0, lines: [0] });
    if (sm) T.forEach((t, i) => push(2, [`Khách ${i + 1}: chờ ${t.w}`, `Customer ${i + 1}: waits ${t.w}`], [t.s === t.a ? `${t.idle ? "Đầu bếp ngồi đợi. " : ""}Nấu ngay lúc ${t.s}, xong lúc <b>${t.e}</b>.` : `Đến lúc ${t.a} nhưng tới ${t.s} mới được nấu, xong lúc <b>${t.e}</b>.`, t.s === t.a ? `${t.idle ? "The chef was idle. " : ""}Cooked at once at ${t.s}, ready at <b>${t.e}</b>.` : `Arrives at ${t.a}, cooked only from ${t.s}, ready at <b>${t.e}</b>.`], { k: i + 1, i, f: t.e, tot: t.tot, lines: [1, 2, 3] })); else push(2, ["Mỗi khách hai phép tính", "Two operations per customer"], ["Một lượt từ khách đầu tới khách cuối.", "One pass from first to last."], { k: n, lines: [1, 2, 3] });
    end([`${num(w)} / ${num(n)} = <b>${vi(answer)}</b>.`, `${numE(w)} / ${numE(n)} = <b>${en(answer)}</b>.`], ["Một lượt: <b>O(n)</b>, nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b>, memory <b>O(1)</b>."], ["Mô phỏng thì hỏi: <b>quá khứ để lại gì</b> cho bước sau? Thường chỉ một con số.", "In simulations ask: <b>what does the past leave</b> for the next step? Often a single number."], { k: n, lines: [4] });
    return { answer, steps, K: sm ? K : [], T: sm ? T : [], n, t0: K[0][0], t1: f, sm, av: [vi(answer), en(answer)], answer };
  },

  draw(st, g, { K, T, n, t0, t1, sm, av }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều khách để vẽ)", "(too many customers to draw)"]); else { const sw = 66, k = (W - sw - 44) / (t1 - t0), X = (t) => sw + (t - t0) * k, h = 36, y0 = y + 4, C = ["g0", "g1", "g3", "g4", "g2", "g0", "g1"]; K.forEach(([a, p], i) => { const Yi = y0 + (i + 0.5) * h, t = T[i], seen = i < st.k, now = st.i === i; g.text("n" + i, 30, Yi, [`khách ${i + 1}`, `guest ${i + 1}`], { size: 13, bold: now, c: now ? C[i] : "ink" }); g.line("h" + i, sw - 6, y0 + (i + 1) * h, W - 10, y0 + (i + 1) * h, { c: "line", w: 1 }); if (seen && t.s > a) g.line("w" + i, X(a), Yi, X(t.s), Yi, { c: C[i], w: 2.4, dash: true }); const s = seen ? t.s : a, wd = p * k; g.box("c" + i, X(s) + wd / 2, Yi, wd - 1.5, h - 13, { t: wd > 14 ? String(p) : "", size: 15, bold: true, r: 5, c: C[i], fill: seen ? "tint" : "pane", on: now, dash: !seen }); g.box("a" + i, X(a), Yi, 9, 9, { t: "", r: 4.5, c: C[i], fill: "solid", layer: 2 }); if (seen) g.text("v" + i, W - 22, Yi, String(t.w), { size: 16, bold: true, c: C[i] }); }); const yb = y0 + n * h, L = t1 - t0, sp = L > 24 ? 5 : L > 11 ? 2 : 1; for (let t = t0; t <= t1; t++) if ((t - t0) % sp === 0) g.text("t" + t, X(t), yb + 12, String(t), { size: 12, c: "soft" }); if (st.f != null) g.line("fr", X(st.f), y0, X(st.f), yb, { c: "ink", w: 2, dash: true, layer: 0 }); g.text("wt", W - 22, yb + 12, ["chờ", "wait"], { size: 12, c: "soft", bold: true }); y = yb + 26; if (st.f != null) chips("ch", [[`rảnh lúc ${st.f}`, `free at ${st.f}`], [`tổng chờ: ${st.tot}`, `total wait: ${st.tot}`]], (v, i) => (i ? "g2" : ""), { size: 14, h: 27 }); }
    if (st.done) ans(av);
    g.text("floor", 0, y, "");
  },
};
