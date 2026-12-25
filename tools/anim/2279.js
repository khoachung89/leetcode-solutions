const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2279, Maximum Bags With Full Capacity of Rocks. Only the number of missing rocks matters for a bag, and every full bag counts the same. So fill the bags that miss the least first, until the extra rocks run out. Viewers play, pause, step or scrub, switch language, change speed and try random a few bags and extra rocks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 5, 4, 7], [2, 2, 5, 1, 5], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 4, 5], [1, 2, 4, 4], 2] },
    ex1: { name: ["Không đầy được túi nào", "Not one bag gets full"], input: [[5, 5], [0, 0], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7), c = arr(n, () => r(1, 7)); return [c, c.map((x) => r(0, x)), r(1, 12)];
  },
  code: [
    ["thiếu[i] = capacity[i] − rocks[i],     sắp xếp tăng dần", "need[i] = capacity[i] − rocks[i],     sorted from small to large"],
    ["đầy = 0", "full = 0"],
    ["với mỗi số x trong thiếu:", "for each x in need:"],
    ["    x > số đá còn lại:   dừng", "    x > rocks left:   stop"],
    ["    số đá còn lại −= x,     đầy += 1", "    rocks left −= x,     full += 1"],
    ["trả về đầy", "return full"],
  ],

  record([C, R, ex]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = C.length, N = C.map((c, i) => c - R[i]), o = N.map((_, i) => i).sort((a, b) => N[a] - N[b] || a - b); let left = ex, full = 0; const T = []; for (const i of o) { if (N[i] > left) { T.push({ i, stop: true, left, full }); break; } left -= N[i]; full++; T.push({ i, left, full }); } const answer = full, sm = n <= 8 && Math.max(...C) <= 9; let l2 = ex, f2 = 0; N.forEach((x) => { if (x <= l2) { l2 -= x; f2++; } }); let l3 = ex, f3 = 0; const bg = C.map((_, i) => i).sort((a, b) => C[b] - C[a]); for (const i of bg) { if (N[i] <= l3) { l3 -= N[i]; f3++; } }
    push(0, ["Làm đầy nhiều túi nhất", "Fill as many bags as possible"], [`Túi nào cũng có sức chứa và vài viên đá. Có thêm <b>${num(ex)}</b> viên để chia tuỳ ý.`, `Each bag has a capacity and some rocks. We have <b>${numE(ex)}</b> extra rock${es(ex)} to place.`], { o: 0 });
    push(0, [`Đầy được ${num(answer)} túi`, `${numE(answer)} bag${es(answer)} can be full`], ["Túi to hay nhỏ thì đầy cũng <b>tính là một</b>.", "Big or small, a full bag <b>counts as one</b>."], { o: 0, d: o.slice(0, answer) });
    push(1, ["Đổ lần lượt từ trái sang?", "Fill from left to right?"], f2 < answer ? [`Chỉ đầy <b>${num(f2)}</b> túi: túi thiếu nhiều ăn hết đá.`, `Only <b>${numE(f2)}</b> get full: a bag missing a lot eats the rocks.`] : f3 < answer ? [`Còn nếu ưu tiên túi to thì chỉ đầy <b>${num(f3)}</b> túi.`, `And starting with the big ones fills only <b>${numE(f3)}</b>.`] : ["Lần này không sao, nhưng túi thiếu nhiều có thể <b>ăn hết đá</b>.", "Fine here, but a bag missing a lot may <b>eat all the rocks</b>."], { o: 0 });
    push(2, ["Xếp theo số viên còn thiếu", "Sort by missing rocks"], ["Túi thiếu ít thì <b>rẻ</b> hơn mà giá trị như nhau. Vậy lấp túi thiếu ít trước.", "A bag missing few is <b>cheaper</b> yet worth the same. So fill those first."], { o: 1, d: [], left: [num(ex), numE(ex)], lines: [0, 1] });
    if (sm) T.forEach((t, z) => push(2, t.stop ? [`Thiếu ${num(N[t.i])}, chỉ còn ${num(t.left)}: dừng`, `Missing ${numE(N[t.i])}, only ${numE(t.left)} left: stop`] : [N[t.i] ? `Thêm ${num(N[t.i])} viên: đầy` : "Đã đầy sẵn", N[t.i] ? `Add ${numE(N[t.i])}: full` : "Already full"], t.stop ? ["Các túi sau còn thiếu <b>nhiều hơn hoặc bằng</b>.", "The bags after it miss <b>at least as many</b>."] : [`Còn <b>${num(t.left)}</b> viên. Đã đầy <b>${t.full}</b> túi.`, `<b>${numE(t.left)}</b> rock${es(t.left)} left. <b>${t.full}</b> bag${es(t.full)} full.`], { o: 1, d: o.slice(0, t.full), cur: t.i, stop: !!t.stop, left: [num(t.left), numE(t.left)], lines: t.stop ? [2, 3] : [2, 4] })); else push(2, ["Lấp dần từ túi thiếu ít nhất", "Fill from the smallest need"], ["Hết đá thì dừng.", "Stop when the rocks run out."], { lines: [2, 3, 4] });
    end([`Đầy tối đa <b>${num(answer)}</b> túi.`, `At most <b>${numE(answer)}</b> full bag${es(answer)}.`], ["Sắp xếp rồi quét: <b>O(n log n)</b>.", "Sort, then scan: <b>O(n log n)</b>."], ["Mọi món <b>giá trị như nhau</b>? Mua món rẻ trước.", "All items <b>worth the same</b>? Buy the cheapest first."], { o: 1, d: o.slice(0, answer), lines: [5] });
    return { answer, steps, C: sm ? C : [], R, N, od: o, sm, mc: Math.max(...C), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { C, R, N, od, sm, mc, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(túi quá to để vẽ từng viên)", "(bags too large to draw each rock)"]); else { const n = C.length, cw = Math.min(50, (W - 10) / n), s = Math.min(20, 168 / mc), base = y + mc * s + 8, D = st.d || []; C.forEach((c, i) => { const p = st.o ? od.indexOf(i) : i, X = W / 2 + (p - (n - 1) / 2) * cw, w = Math.min(32, cw - 8), fl = D.includes(i), cur = st.cur === i; for (let q = 0; q < c; q++) { const own = q < R[i], add = !own && fl; g.box(`r${i}_${q}`, X, base - (q + 0.5) * s, w - 6, s - 3, { c: own ? (fl ? "g2" : "g0") : add ? "g1" : "line", fill: own || add ? "tint" : "none", dash: !own && !add, r: 4 }); } g.line("l" + i, X - w / 2, base - c * s - 2, X - w / 2, base + 2, { c: cur ? (st.stop ? "red" : "g1") : fl ? "g2" : "soft", w: cur ? 3 : 2 }); g.line("k" + i, X + w / 2, base - c * s - 2, X + w / 2, base + 2, { c: cur ? (st.stop ? "red" : "g1") : fl ? "g2" : "soft", w: cur ? 3 : 2 }); g.line("m" + i, X - w / 2, base + 2, X + w / 2, base + 2, { c: cur ? (st.stop ? "red" : "g1") : fl ? "g2" : "soft", w: cur ? 3 : 2 }); g.box("n" + i, X, base + 20, Math.min(34, cw - 6), 23, { t: fl ? "✓" : String(N[i]), size: 14, bold: true, r: 5, c: fl ? "g2" : cur && st.stop ? "red" : "g3", fill: "tint", on: cur }); }); y = base + 38; note("lg", ["số dưới mỗi túi: còn thiếu mấy viên", "below each bag: rocks still missing"], { size: 12.5, c: "soft" }); if (st.left && !st.done) chips("lf", [[`đá còn: ${st.left[0]}`, `rocks left: ${st.left[1]}`]], () => "g1", { size: 13.5, h: 27 }); }
    if (st.done) ans([`${out} túi`, `${outE} bag${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
