const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1744, Can You Eat Your Favorite Candy on Your Favorite Day?. Count candies instead of days. Each type owns a stretch of the eating order, and by the end of a day the number eaten can be anything between slowest and fastest. The answer is whether the two stretches meet. Viewers play, pause, step or scrub, switch language, change speed and try random candies and queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 5], [[2, 1, 3], [2, 1, 4], [0, 4, 2], [1, 2, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[7, 4, 5, 3, 8], [[0, 2, 2], [4, 2, 4], [2, 13, 1000000000]]] },
    ex1: { name: ["Chỉ một viên kẹo", "A single candy"], input: [[1], [[0, 0, 1], [0, 1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const c = arr(r(1, 5), () => r(1, 6)); return [c, arr(r(1, 5), () => [r(0, c.length - 1), r(0, 9), r(1, 6)])];
  },
  code: [
    ["trước[t] = tổng số kẹo của các loại trước t", "before[t] = candies of all types before t"],
    ["với mỗi câu hỏi (t, ngày, tối đa):", "for each query (t, day, cap):"],
    ["    ít nhất = ngày + 1,     nhiều nhất = (ngày + 1) × tối đa", "    fewest = day + 1,     most = (day + 1) × cap"],
    ["    được nếu ít nhất ≤ trước[t + 1]     và nhiều nhất > trước[t]", "    yes if fewest ≤ before[t + 1]     and most > before[t]"],
    ["trả về các câu trả lời", "return the answers"],
  ],

  record([C, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = C.length, P = [0]; C.forEach((c) => P.push(P[P.length - 1] + c)); const tot = P[n], answer = Q.map(([t, d, k]) => d + 1 <= P[t + 1] && (d + 1) * k > P[t]), sm = tot <= 30 && n <= 6 && Q.length <= 8, ya = answer.map((v) => (v ? "có" : "không")).join(", "), ye = answer.map((v) => (v ? "yes" : "no")).join(", "), ls = Q.length <= 8;
    push(0, ["Ngày đó có ăn được loại đó không?", "Can that candy be eaten that day?"], ["Ăn lần lượt: <b>hết loại này mới sang loại sau</b>. Mỗi ngày từ 1 viên tới mức tối đa. Hỏi: ngày d có thể ăn viên loại t không? (ngày đếm từ 0)", "Types are eaten in order, <b>each finished before the next</b>. Every day eat from 1 up to the cap. Can some type t candy be eaten on day d? (days count from 0)"], {});
    push(0, ["Trả lời từng câu", "One answer per query"], ls ? [`Lần lượt: ${ya}.`, `In order: ${ye}.`] : [`Có ${num(Q.length)} câu hỏi.`, `There are ${numE(Q.length)} queries.`], {});
    push(1, ["Mô phỏng từng ngày?", "Simulate day by day?"], ["Ngày có thể tới <b>1 tỉ</b>, mỗi ngày lại có nhiều cách ăn. Không thể thử hết.", "Days go up to <b>1 billion</b>, each with many ways to eat. Trying them is hopeless."], {});
    push(2, ["Đếm kẹo, đừng đếm ngày", "Count candies, not days"], ["Xếp mọi viên thành một hàng theo thứ tự ăn. Mỗi loại chiếm <b>một đoạn</b> trên hàng đó.", "Line up all candies in eating order. Each type owns <b>one stretch</b> of the line."], { sp: true, lines: [0] });
    if (sm) Q.forEach(([t, d, k], i) => { const a = d + 1, b = (d + 1) * k, ok = answer[i]; push(2, [`Loại ${t}, ngày ${num(d)}, tối đa ${num(k)}: ${ok ? "có" : "không"}`, `Type ${t}, day ${numE(d)}, cap ${numE(k)}: ${ok ? "yes" : "no"}`], [`Hết ngày ${d} đã ăn từ <b>${num(a)}</b> tới <b>${num(b)}</b> viên. ${ok ? "Hai đoạn gặp nhau." : a > P[t + 1] ? "Ăn chậm nhất cũng đã hết loại này." : "Ăn nhanh nhất vẫn chưa tới loại này."}`, `By the end of day ${d}, <b>${numE(a)}</b> to <b>${numE(b)}</b> are eaten. ${ok ? "The stretches meet." : a > P[t + 1] ? "Even the slowest pace has passed this type." : "Even the fastest pace has not reached it."}`], { sp: true, t, a, b, ok, i, lines: [1, 2, 3] }); }); else push(2, ["Mỗi câu hai phép so", "Two comparisons per query"], ["Chậm nhất chưa ăn hết loại t, và nhanh nhất đã chạm tới nó.", "The slowest has not finished type t, and the fastest has reached it."], { sp: true, lines: [1, 2, 3] });
    end([ls ? `Trả lời: <b>${ya}</b>.` : `Đã trả lời ${num(Q.length)} câu.`, ls ? `Answers: <b>${ye}</b>.` : `${numE(Q.length)} queries answered.`], ["Cộng dồn một lần, mỗi câu O(1): <b>O(n + q)</b>.", "One running sum, O(1) per query: <b>O(n + q)</b>."], ["Hai đoạn <b>gặp nhau</b> khi đầu mỗi đoạn không vượt cuối đoạn kia.", "Two stretches <b>meet</b> when each starts no later than the other ends."], { sp: true, i: Q.length, lines: [4] });
    return { answer, steps, C: sm ? C : [], P, tot, sm, ls, answer };
  },

  draw(st, g, { C, P, tot, sm, ls, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều kẹo để vẽ)", "(too many candies to draw)"]); else { const k = Math.min(30, (W - 40) / tot), x0 = W / 2 - (k * tot) / 2 - 4, X = (v) => x0 + (v - 0.5) * k, y0 = y + 42, CC = ["g0", "g1", "g3", "g4", "g0", "g1"], d = Math.min(17, k - 2); C.forEach((c, t) => { const a = P[t], w = c * k, on = st.t === t, xm = x0 + (a + c / 2) * k; g.box("t" + t, xm, y0, w - 2, 28, { t: "", r: 6, c: CC[t], fill: "tint", on, dim: st.t != null && !on }); g.text("tn" + t, xm, y0 - 26, w > 44 ? [`loại ${t}`, `type ${t}`] : String(t), { size: 13, bold: true, c: on ? CC[t] : "soft" }); for (let q = 1; q <= c; q++) g.box(`c${t}_${q}`, X(a + q), y0, d, d, { t: "", r: d / 2, c: CC[t], fill: "solid", layer: 2, dim: st.t != null && !on }); }); const sp = tot > 14 ? 5 : 1; for (let v = 1; v <= tot; v++) if (v === 1 || v % sp === 0) g.text("x" + v, X(v), y0 + 25, String(v), { size: 12, c: "soft" }); y = y0 + 40; if (st.a != null) { const a = Math.min(st.a, tot + 1), over = st.b > tot, b = Math.min(st.b, tot), c = st.ok ? "g2" : "red", ym = y + 12; if (st.a <= tot) { const xa = X(a) - k / 2, xb = over ? W - 8 : X(b) + k / 2; g.box("r", (xa + xb) / 2, ym, Math.max(6, xb - xa - 2), 22, { t: "", r: 6, c, fill: "tint", on: true }); } else g.line("ro", W - 40, ym, W - 8, ym, { c, w: 4, arrow: true }); g.text("rt", W / 2, ym + 24, [`đã ăn từ ${st.a} tới ${st.b > 9999 ? "rất nhiều" : st.b} viên`, `eaten: ${st.a} to ${st.b > 9999 ? "very many" : st.b}`], { size: 14, bold: true, c }); } if (st.sp) y += 46; if (st.i != null && !st.done) cells("an", answer.map((v, i) => (i <= st.i ? (v ? "✓" : "✗") : "")), (v, i) => (i > st.i ? "line~" : (v === "✓" ? "g2" : "red") + (i === st.i ? "!" : "")), { idx: false, max: 34, h: 30, size: 16 }); }
    if (st.done) ans(ls ? answer.map((v) => (v ? "✓" : "✗")).join("  ") : "✓");
    g.text("floor", 0, y, "");
  },
};
