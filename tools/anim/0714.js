const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 714, Best Time to Buy and Sell Stock with Transaction Fee. At the end of a day only one thing matters for the future: do we hold a share or not. Keep the best profit for both cases and update them each day by resting, buying or selling. Viewers play, pause, step or scrub, switch language, change speed and try random one to nine prices and a small fee.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 4, 9, 6, 7, 3, 8], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 8, 4, 9], 2] },
    ex1: { name: ["Phí nuốt hết lãi", "The fee eats every gain"], input: [[1, 2, 1, 2, 1, 2], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 12)), r(0, 4)];
  },
  code: [
    ["không cầm = 0,     đang cầm = −giá[0]", "free = 0,     holding = −price[0]"],
    ["với mỗi ngày sau đó, giá p:", "for each later day, price p:"],
    ["    không cầm mới = max(không cầm,     đang cầm + p − phí)", "    new free = max(free,     holding + p − fee)"],
    ["    đang cầm mới = max(đang cầm,     không cầm − p)", "    new holding = max(holding,     free − p)"],
    ["trả về không cầm", "return free"],
  ],

  record([P, fee]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, C = [0], H = [-P[0]]; for (let i = 1; i < n; i++) { C[i] = Math.max(C[i - 1], H[i - 1] + P[i] - fee); H[i] = Math.max(H[i - 1], C[i - 1] - P[i]); } const answer = C[n - 1], tr = []; { let i = n - 1, hd = false, sl = 0; while (i >= 0) { if (!hd) { if (i && C[i] !== C[i - 1]) { sl = i; hd = true; } i--; } else { if (!i || H[i] !== H[i - 1]) { tr.unshift([i, sl]); hd = false; } i--; } } } let gr = 0; for (let i = 0; i < n;) { let j = i; while (j + 1 < n && P[j + 1] >= P[j]) j++; gr += Math.max(0, P[j] - P[i] - fee); i = j + 1; } const sm = n <= 11 && Math.max(...P) < 1000, w = (v) => num(v), wE = (v) => numE(v);
    push(0, ["Mua bán có phí", "Trading with a fee"], [`Đường gấp khúc là giá từng ngày. Mua rồi bán mất phí <b>${num(fee)}</b> một lần, và mỗi lúc chỉ cầm <b>một</b> cổ phiếu. Lãi nhiều nhất bao nhiêu?`, `The line shows the price of each day. Buying and selling once costs a fee of <b>${numE(fee)}</b>, and you hold at most <b>one</b> share. What is the best profit?`], { i: -1 });
    push(0, [`Lãi nhiều nhất ${num(answer)}`, `The best profit is ${numE(answer)}`], tr.length ? [sm ? `Mua bán ${tr.length} lần: ${tr.map(([a, b]) => `${P[a]} → ${P[b]}`).join(", ")}.` : `Mua bán ${num(tr.length)} lần.`, sm ? `${tr.length} trade${es(tr.length)}: ${tr.map(([a, b]) => `${P[a]} → ${P[b]}`).join(", ")}.` : `${numE(tr.length)} trades.`] : ["Tốt nhất là không mua gì.", "It is best not to buy at all."], { i: -1, tr: 1 });
    push(1, ["Cứ mỗi đợt giá lên là ăn?", "Cash in on every rise?"], gr !== answer ? [`Được <b>${num(gr)}</b>, kém ${num(answer - gr)}. Giữ qua một lần giảm nhỏ thì chỉ phải <b>trả phí một lần</b>.`, `That earns <b>${numE(gr)}</b>, ${numE(answer - gr)} less. Holding through a small dip <b>pays the fee only once</b>.`] : ["Ở đây trùng nhau, nhưng giữ qua một lần giảm nhỏ có thể lợi hơn vì chỉ phải <b>trả phí một lần</b>.", "It agrees here, but holding through a small dip may be better, as it <b>pays the fee only once</b>."], { i: -1 });
    push(2, ["Cuối ngày chỉ có hai tình trạng", "Each evening there are just two states"], ["<b>Không cầm</b>: nghỉ, hoặc hôm nay vừa bán (cộng giá, trừ phí). <b>Đang cầm</b>: giữ tiếp, hoặc hôm nay vừa mua (trừ giá). Chỉ cần nhớ mức lãi tốt nhất của mỗi tình trạng.", "<b>Free</b>: rest, or sell today (add the price, take off the fee). <b>Holding</b>: keep it, or buy today (take off the price). Just remember the best profit for each state."], { i: 0, lines: [0] });
    if (sm) for (let i = 1; i < n; i++) { const s = H[i - 1] + P[i] - fee, b = C[i - 1] - P[i], S = s > C[i - 1], B = b > H[i - 1]; push(2, [`Ngày ${i}, giá ${P[i]}: ${S && B ? "bán và mua đều có lợi" : S ? "bán có lợi" : B ? "mua có lợi" : "nghỉ"}`, `Day ${i}, price ${P[i]}: ${S && B ? "both sell and buy help" : S ? "selling helps" : B ? "buying helps" : "rest"}`], [`Không cầm: max(${w(C[i - 1])}, ${w(H[i - 1])} + ${P[i]} − ${fee}) = <b>${w(C[i])}</b>. Đang cầm: max(${w(H[i - 1])}, ${w(C[i - 1])} − ${P[i]}) = <b>${w(H[i])}</b>.`, `Free: max(${wE(C[i - 1])}, ${wE(H[i - 1])} + ${P[i]} − ${fee}) = <b>${wE(C[i])}</b>. Holding: max(${wE(H[i - 1])}, ${wE(C[i - 1])} − ${P[i]}) = <b>${wE(H[i])}</b>.`], { i, S, B, lines: [1, 2, 3] }); } else push(2, ["Đi qua từng ngày", "Day by day"], [`${num(n)} ngày.`, `${numE(n)} days.`], { i: n - 1, lines: [1, 2, 3] });
    end([`Lãi nhiều nhất: <b>${num(answer)}</b>.`, `The best profit: <b>${numE(answer)}</b>.`], ["Một lượt, hai số cần nhớ: <b>O(n)</b>.", "One pass, two numbers to remember: <b>O(n)</b>."], ["Hỏi <b>tình trạng nào quyết định tương lai</b>, rồi giữ kết quả tốt nhất cho từng tình trạng.", "Ask <b>which state decides the future</b> and keep the best result for each."], { i: n - 1, tr: 1 });
    return { answer, steps, P: sm ? P : [], C: sm ? C : [], H: sm ? H : [], tr: sm ? tr : [], sm, as: num(answer), answer };
  },

  draw(st, g, { P, C, H, tr, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const n = P.length, u = Math.min(46, (W - 84) / n), x0 = (W - 72 - n * u) / 2 + 72, X = (i) => x0 + (i + 0.5) * u, lo = Math.min(...P), hi = Math.max(...P), Hh = 96, t0 = y + 30, Y = (v) => t0 + Hh - (hi > lo ? ((v - lo) / (hi - lo)) * Hh : Hh / 2), sg = (v) => String(v).replace("-", "−"); const inT = (i) => st.tr && tr.some(([a, b]) => i > a && i <= b); for (let i = 1; i < n; i++) g.line("l" + i, X(i - 1), Y(P[i - 1]), X(i), Y(P[i]), { c: inT(i) ? "g2" : "soft", w: inT(i) ? 5 : 2, layer: 0 }); P.forEach((v, i) => { const by = st.tr && tr.some((t) => t[0] === i), sl = st.tr && tr.some((t) => t[1] === i), cur = st.i === i && !st.done; g.box("p" + i, X(i), Y(v), 11, 11, { r: 5.5, c: by ? "g0" : sl ? "g1" : cur ? "g1" : "ink", fill: "solid", layer: 1 }); g.text("v" + i, X(i), Y(v) + (n > 1 && (!i || P[i - 1] >= v) && (i === n - 1 || P[i + 1] >= v) ? 17 : -16), String(v), { size: 14, bold: true, c: by ? "g0" : sl ? "g1" : cur ? "g1" : "ink" }); g.text("d" + i, X(i), t0 + Hh + 36, String(i), { size: 12, c: "soft" }); }); const y1 = t0 + Hh + 64, y2 = y1 + 33; g.text("dd", x0 - 6, t0 + Hh + 36, g.t(["ngày", "day"]), { size: 12, c: "soft", a: "end" }); g.text("k1", x0 - 6, y1, g.t(["không cầm", "free"]), { size: 12.5, c: "soft", a: "end" }); g.text("k2", x0 - 6, y2, g.t(["đang cầm", "holding"]), { size: 12.5, c: "soft", a: "end" }); P.forEach((_, i) => { const s = i <= st.i, cur = i === st.i && !st.done, pv = i === st.i - 1 && !st.done; [[C, y1, "c", st.S], [H, y2, "h", st.B]].forEach(([A, cy, k, q]) => { const wn = st.done && i === n - 1 && k === "c"; g.box(k + i, X(i), cy, u - 5, 28, { t: s ? sg(A[i]) : "", size: Math.min(13.5, u * 0.42), bold: true, r: 5, c: wn ? "g2" : cur ? (q ? "g1" : "g0") : "line", fill: wn || cur ? "tint" : "pane", on: wn || (cur && !!q) }); }); if (cur && st.S) g.line("as", X(i - 1) + 8, y2 - 13, X(i) - 8, y1 + 15, { c: "g1", w: 2.6, arrow: true, layer: 2 }); if (cur && st.B) g.line("ab", X(i - 1) + 8, y1 + 13, X(i) - 8, y2 - 15, { c: "g1", w: 2.6, arrow: true, layer: 2 }); }); y = y2 + 22; note("lg", st.tr && tr.length ? ["chấm xanh: mua, chấm cam: bán", "blue dot: buy, orange dot: sell"] : [" ", " "], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`lãi ${as}`, `profit ${as.replace(/\./g, ",")}`]);
    g.text("floor", 0, y, "");
  },
};
