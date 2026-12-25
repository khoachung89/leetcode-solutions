const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2070, Most Beautiful Item for Each Query. Sorted by price, what a budget can buy is always a beginning of the list. So keep the best beauty of every beginning and binary search how far the budget reaches. Viewers play, pause, step or scrub, switch language, change speed and try random items and budgets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 4], [1, 3], [8, 9], [3, 7], [6, 2], [4, 5]], [4, 7, 9, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [3, 2], [2, 4], [5, 6], [3, 5]], [1, 2, 3, 4, 5, 6]] },
    ex1: { name: ["Không mua được gì", "Nothing affordable"], input: [[[10, 1000]], [5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => [r(1, 12), r(1, 15)]), arr(r(1, 5), () => r(0, 13))];
  },
  code: [
    ["sắp các món theo giá tăng dần", "sort the items by price"],
    ["đẹp[i] = độ đẹp lớn nhất trong i + 1 món rẻ nhất", "best[i] = largest beauty among the i + 1 cheapest items"],
    ["với mỗi ngân sách q:", "for each budget q:"],
    ["    k = số món có giá ≤ q          (tìm nhị phân)", "    k = number of items with price ≤ q          (binary search)"],
    ["    trả lời  đẹp[k − 1],     hoặc 0 nếu k = 0", "    the answer is  best[k − 1],     or 0 if k = 0"],
  ],

  record([I, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = I.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), n = S.length, M = []; let m = 0; S.forEach((e) => { m = Math.max(m, e[1]); M.push(m); }); const K = Q.map((q) => S.filter((e) => e[0] <= q).length), answer = K.map((k) => (k ? M[k - 1] : 0)), sm = n <= 8 && Q.length <= 7 && Math.max(...S.flat()) <= 9999 && Math.max(...Q) <= 99999, li = answer.length <= 6;
    push(0, ["Món đẹp nhất trong tầm tiền", "The most beautiful item you can afford"], ["Mỗi món có <b>giá</b> và <b>độ đẹp</b>. Với mỗi ngân sách, độ đẹp lớn nhất mua được là bao nhiêu?", "Each item has a <b>price</b> and a <b>beauty</b>. For each budget, what is the greatest beauty it can buy?"], { raw: true });
    push(0, ["Trả lời cho từng ngân sách", "One answer per budget"], ["Không mua được món nào thì ghi 0.", "If nothing is affordable, the answer is 0."], { raw: true, u: Q.length });
    push(1, ["Mỗi ngân sách xem lại mọi món?", "Check every item per budget?"], [`${num(100000)} món × ${num(100000)} ngân sách = <b>10¹⁰</b> lần xem.`, `${numE(100000)} items × ${numE(100000)} budgets = <b>10¹⁰</b> looks.`], { raw: true });
    push(2, ["Sắp theo giá", "Sort by price"], ["Mua được với ngân sách q luôn là <b>một đoạn đầu</b> của danh sách.", "What a budget q can buy is always <b>a beginning</b> of the list."], { lines: [0] });
    push(2, ["Độ đẹp lớn nhất tính tới mỗi món", "The best beauty so far"], ["Đi từ rẻ tới đắt, giữ số lớn nhất đã gặp.", "Go from cheap to expensive, keeping the largest seen."], { b: true, lines: [1] });
    if (sm) Q.forEach((q, i) => push(2, [`Ngân sách ${num(q)}: mua được ${K[i]} món`, `Budget ${numE(q)}: ${K[i]} item${es(K[i])}`], K[i] ? [`Độ đẹp lớn nhất trong ${K[i]} món đó là <b>${num(answer[i])}</b>.`, `The best beauty among ${K[i] === 1 ? "it" : "them"} is <b>${numE(answer[i])}</b>.`] : ["Món rẻ nhất cũng đắt hơn: ghi <b>0</b>.", "Even the cheapest costs more: <b>0</b>."], { b: true, q: i, h: K[i], u: i + 1, lines: [2, 3, 4] })); else push(2, ["Tìm nhị phân cho mỗi ngân sách", "Binary search per budget"], ["Khoảng 17 bước mỗi câu.", "About 17 steps each."], { lines: [2, 3, 4] });
    end(li ? [`Đáp án: <b>${answer.map((v) => num(v)).join(", ")}</b>.`, `Answers: <b>${answer.map((v) => numE(v)).join(", ")}</b>.`] : [`Đã trả lời <b>${num(Q.length)}</b> ngân sách.`, `<b>${numE(Q.length)}</b> budgets answered.`], ["Sắp xếp rồi tìm nhị phân: <b>O((n + q) log n)</b>.", "Sort, then binary search: <b>O((n + q) log n)</b>."], ["“Tốt nhất trong các món ≤ q”? Sắp xếp + <b>lớn nhất của đoạn đầu</b> + tìm nhị phân.", "“Best among those ≤ q”? Sort + <b>prefix maximum</b> + binary search."], { b: true, u: Q.length, lines: [4] });
    return { answer, steps, I: sm ? I : [], S: sm ? S : [], M, Q: sm ? Q : [], n, sm, li: answer.length <= 7 ? answer.map((v) => num(v)).join(", ") : "…", liE: answer.length <= 7 ? answer.map((v) => numE(v)).join(", ") : "…", answer };
  },

  draw(st, g, { I, S, M, Q, n, sm, li, liE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const T = st.raw ? I : S, on = (j) => st.h != null && j < st.h; table("t", [T.map((e) => e[0]), T.map((e) => e[1])], (v, i, j) => (st.h != null ? (on(j) ? (i ? "g0" : "g2!") : "soft") : i ? "g0" : "line"), { side: [["giá", "price"], ["độ đẹp", "beauty"]], sw: 56, max: 46, h: 32, size: T.flat().some((v) => v > 999) ? 12 : 15 }); y += 2; table("m", [T.map((_, j) => (st.b ? M[j] : ""))], (v, i, j) => (st.b ? (st.h === j + 1 ? "g1#" : st.h != null && !on(j) ? "soft" : "g1") : "soft~"), { side: [["lớn nhất", "best"]], sw: 56, max: 46, h: 32, size: M.some((v) => v > 999) ? 12 : 15 }); y += 12; table("q", [Q, Q.map((_, j) => (st.u != null && j < st.u ? answer[j] : ""))], (v, i, j) => (i ? (j < (st.u || 0) ? "g2" + (st.q === j ? "#" : "") : "soft~") : st.q === j ? "g3#" : "g3"), { side: [["ngân sách", "budget"], ["trả lời", "answer"]], sw: 60, max: 46, h: 32, size: Math.max(...Q, ...answer) > 999 ? 12 : 15 }); }
    if (st.done) ans([li, liE]);
    g.text("floor", 0, y, "");
  },
};
