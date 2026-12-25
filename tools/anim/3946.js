const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3946, Maximum Number of Items From Sale I. Only the first copy of a kind brings gifts, so choose first copies with a 0/1 knapsack and turn whatever money remains into plain copies of the cheapest kind. Viewers play, pause, step or scrub, switch language, change speed and try random shops.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 3], [4, 4], [3, 2], [6, 5]], 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[6, 2], [2, 6], [3, 4]], 9] },
    ex1: { name: ["Không đủ tiền", "Not enough money"], input: [[[5, 3]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5); return [arr(n, () => [r(1, 8), r(1, 9)]), r(1, 12)];
  },
  code: [
    ["quà[i] = số loại (kể cả nó) có hệ số là bội của hệ số i", "gain[i] = kinds (itself included) whose factor is a multiple of factor i"],
    ["dp[0 … B] = 0", "dp[0 … B] = 0"],
    ["với mỗi loại (giá p, được g món):   (bản đầu tiên, mua một lần)", "for each kind (price p, gain g):   (first copy, bought once)"],
    ["    với c = B … p:   dp[c] = max(dp[c], dp[c − p] + g)", "    for c = B … p:   dp[c] = max(dp[c], dp[c − p] + g)"],
    ["m = giá rẻ nhất", "m = the lowest price"],
    ["return max theo c của  dp[c] + ⌊(B − c) / m⌋", "return max over c of  dp[c] + ⌊(B − c) / m⌋"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, G = A.map(([f]) => A.filter(([x]) => x % f === 0).length), m = Math.min(...A.map((t) => t[1])); let dp = Array(B + 1).fill(0); const T = [[...dp]]; A.forEach(([, p], i) => { for (let c = B; c >= p; c--) dp[c] = Math.max(dp[c], dp[c - p] + G[i]); if (B < 16) T.push([...dp]); });
    const F = dp.map((v, c) => v + Math.floor((B - c) / m)), answer = Math.max(...F), at = F.lastIndexOf(answer), naive = Math.floor(B / m), pick = []; if (B < 16) for (let i = n, c = at; i > 0; i--) if (T[i][c] !== T[i - 1][c]) { pick.unshift(i - 1); c -= A[i - 1][1]; } const paid = pick.reduce((s, i) => s + A[i][1], 0), e = G.findIndex((g) => g > 1);
    push(0, ["Mua một loại, được tặng các loại bội", "Buy a kind, get its multiples free"], [e >= 0 ? `Mua loại ${e + 1} (hệ số ${A[e][0]}) lần đầu thì được tặng mỗi loại khác có hệ số là <b>bội của ${A[e][0]}</b> một món.` : "Mua một loại lần đầu thì được tặng mỗi loại khác có hệ số là <b>bội</b> của nó. Ở đây không có bội nào.", e >= 0 ? `The first purchase of kind ${e + 1} (factor ${A[e][0]}) gives one free item of every other kind whose factor is <b>a multiple of ${A[e][0]}</b>.` : "The first purchase of a kind gives one free item of every other kind whose factor is <b>a multiple</b>. There are none here."], { b: true });
    push(0, ["Mang về nhiều món nhất", "Take home as many as possible"], [`Với ${num(B)} đồng, nhiều nhất là <b>${num(answer)}</b> món.`, `With ${numE(B)} to spend, the most is <b>${numE(answer)}</b> item${es(answer)}.`], { b: true });
    push(1, ["Mua toàn món rẻ nhất?", "Only the cheapest kind?"], naive < answer ? [`Món rẻ nhất giá ${m}, trả tiền cho ${num(naive)} món, <b>chưa tính quà</b>. Loại đắt hơn có thể kèm nhiều quà hơn.`, `The cheapest costs ${m}: ${numE(naive)} paid item${es(naive)}, <b>before gifts</b>. A dearer kind may bring more of them.`] : ["Loại đắt hơn có thể <b>kèm nhiều quà hơn</b>. Ở đây thì vậy là đủ.", "A dearer kind may <b>bring more gifts</b>. Here the cheapest is enough."], { b: true });
    push(1, ["Thử mọi tập loại?", "Try every set of kinds?"], ["1.000 loại có <b>2¹⁰⁰⁰</b> tập. Nhưng ngân sách chỉ tới 1.500.", "1,000 kinds have <b>2¹⁰⁰⁰</b> sets. But the budget is only up to 1,500."], { b: true });
    push(2, ["Chỉ bản đầu tiên có quà", "Only the first copy brings gifts"], [`Bản đầu của mỗi loại đáng giá ${G.slice(0, 8).join(", ")} món. Từ bản thứ hai, món nào cũng chỉ <b>đáng giá 1</b>.`, `First copies are worth ${G.slice(0, 8).join(", ")} item${G.length === 1 && G[0] === 1 ? "" : "s"}. From the second on, each is <b>worth just 1</b>.`], { g: true, b: true, lines: [0] });
    push(2, ["Bản đầu: ba lô 0/1", "First copies: a 0/1 knapsack"], ["dp[c] là số món nhiều nhất từ các bản đầu khi tiêu <b>không quá c</b> đồng. Ban đầu toàn 0.", "dp[c] is the most items from first copies while spending <b>at most c</b>. It starts at 0."], { g: true, r: 0, lines: [1] });
    if (B < 16) A.slice(0, 6).forEach(([f, p], i) => { const ch = T[i + 1].map((v, c) => (v !== T[i][c] ? c : -1)).filter((c) => c >= 0); push(2, [`Loại ${i + 1}: giá ${p}, được ${G[i]} món`, `Kind ${i + 1}: price ${p}, worth ${G[i]}`], p > B ? ["Đắt hơn cả ngân sách, <b>bỏ qua</b>.", "It costs more than the budget, <b>skip</b>."] : ch.length ? [`Có <b>${ch.length}</b> ô tốt hơn nhờ loại này, từ mức ${ch[0]} đồng. Mỗi ô nhìn lại ô cách ${p}.`, `<b>${ch.length}</b> cell${es(ch.length)} improve${ch.length === 1 ? "s" : ""}, starting at ${ch[0]}. Each looks back ${p} cell${es(p)}.`] : ["Không ô nào tốt hơn.", "No cell improves."], { g: true, i, r: i + 1, ch, lines: [2, 3] }); });
    push(2, ["Tiền dư mua món rẻ nhất", "Leftover money buys the cheapest"], [`Tiêu c đồng cho bản đầu, còn lại mua lẻ giá ${m}. Cộng lại, tốt nhất ở c = ${at}: <b>${num(answer)}</b>.`, `Spend c on first copies and the rest on copies at ${m}. The best sum is at c = ${at}: <b>${numE(answer)}</b>.`], { g: true, r: n, fin: true, pick, lines: [4, 5] });
    end(answer ? [`Nhiều nhất <b>${num(answer)}</b> món.`, `The most is <b>${numE(answer)}</b> item${es(answer)}.`] : ["Không mua được gì: <b>0</b>.", "Nothing can be bought: <b>0</b>."], ["1.000 loại × 1.500 mức tiền: <b>1,5 triệu</b> bước.", "1,000 kinds × 1,500 amounts: <b>1.5 million</b> steps."], ["Tách riêng <b>bản đầu tiên đặc biệt</b> với các bản giống hệt nhau phía sau.", "Separate <b>the special first copy</b> from the identical ones after it."], { g: true, r: n, fin: true, pick, lines: [5] });
    return { answer, steps, A, B, G, m, T, F, at, n };
  },

  draw(st, g, { A, B, G, m, T, F, at, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const rows = [A.map((t) => t[0]), A.map((t) => t[1])], side = [["hệ số", "factor"], ["giá", "price"]]; if (st.g) { rows.push(G); side.push(["đáng giá", "worth"]); }
    table("t", rows, (v, i, j) => (j === st.i ? "g0!" : st.pick && st.pick.includes(j) ? "g2" : i === 2 ? "g0" : st.fin && i === 1 && v === m ? "g1" : ""), { top: A.map((_, i) => [`loại ${i + 1}`, `kind ${i + 1}`]), side, sw: 58, max: 58, h: 34 });
    if (st.b) chips("b", [[`ngân sách ${B}`, `budget ${B}`]], () => "g3");
    if (st.r !== undefined && B < 16) { const N = T[0].map((_, i) => i); note("dn", ["số đồng đã tiêu cho các bản đầu", "money spent on first copies"], { size: 13 }); const R = [T[st.r]], S = ["dp"]; if (st.fin) { R.push(N.map((c) => Math.floor((B - c) / m)), F); S.push(["lẻ", "plain"], ["tổng", "sum"]); } else if (st.r) { R.unshift(T[st.r - 1]); S.unshift(["trước", "before"]); S[1] = ["sau", "after"]; }
      table("d", R, (v, i, j) => (st.fin ? (j === at ? (i === 2 ? "g2!" : "g2") : i === 1 ? "g1" : "") : st.r && i === 1 ? (st.ch.includes(j) ? "g2!" : "") : st.r && st.ch.some((c) => c - A[st.i][1] === j) ? "g0" : ""), { top: N, side: S, sw: 42, max: 42, h: 32, size: 15 }); if (st.fin) note("fn", [`lẻ: tiền dư mua được mấy món giá ${m}`, `plain: how many at ${m} the rest buys`], { size: 13 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
