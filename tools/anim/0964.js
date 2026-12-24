const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 964, Least Operators to Express Number. Powers of x become coins priced in operators, and two running costs, paying exactly or overpaying, walk over the base x digits. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a digit dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 64] },
    over: { name: ["Trả dư rồi bớt lại", "Overpay, then subtract"], input: [5, 118] },
    exact: { name: ["Trả đúng là rẻ nhất", "Exact is cheapest"], input: [4, 21] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a);
    for (;;) { const x = 3 + R(5), t = 5 + R(300); if (t < x ** 4) return [x, t]; }
  },
  code: [
    ["pos = neg = 0; k = 0     # đủ, dư", "pos = neg = 0; k = 0     # exact, over"],
    "while target:",
    "    target, d = divmod(target, x)",
    ["    # đồng x^k tốn c dấu: 2 nếu k = 0, còn lại là k", "    # coin x^k costs c: 2 if k == 0, else k"],
    "    pos, neg = min(d*c + pos, (d+1)*c + neg), \\",
    "               min((x-d)*c + pos, (x-d-1)*c + neg)",
    "    k += 1",
    ["return min(pos, k + neg) - 1   # bỏ dấu đầu tiên", "return min(pos, k + neg) - 1   # drop the first sign"],
  ],

  record([x, target]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), digits = [];
    for (let t = target; t; t = Math.floor(t / x)) digits.push(t % x);
    const K = digits.length, price = (k) => k || 2, neg = (c) => c.map((v) => v ? -v : 0), coins = [...Array(K + 1).keys()].map((k) => x ** k), cost = (c) => c.reduce((s, v, k) => s + Math.abs(v) * price(k), 0), value = (c) => c.reduce((s, v, k) => s + v * coins[k], 0);
    let P = { v: 0, c: [], path: [] }, N = null;
    const log = digits.map((d, k) => {
      const p = price(k), a = P, b = N, one = (n, from, name, coef) => from && { n, name, was: from.v, v: n * p + from.v, c: coef, path: [...from.path, name] };
      const pos = [one(d, a, "P", [...a.c, d]), b && one(d + 1, b, "N", [...neg(b.c), d + 1])], ng = [one(x - d, a, "P", [...neg(a.c), x - d]), b && one(x - d - 1, b, "N", [...b.c, x - d - 1])];
      const pick = (l) => l[1] && l[1].v < l[0].v ? l[1] : l[0];
      P = pick(pos); N = pick(ng);
      return { d, k, pos, neg: ng, P, N };
    });
    const top = { v: N.v + K, c: [...neg(N.c), 1], path: [...N.path, "N"] }, exact = P.v <= top.v, fin = exact ? { ...P, c: [...P.c, 0], path: [...P.path, "P"] } : top, answer = fin.v - 1;
    if (value(fin.c) !== target || cost(fin.c) !== fin.v) throw new Error("the coins do not add up");
    if (target <= 500) {
      const M = 2 * x * target + 5, best = new Map([[0, 0]]), q = [[0]];
      for (let c = 0; c <= fin.v && best.get(target) === undefined; c++) for (const v of q[c] || []) if (best.get(v) === c) for (let k = 0; k <= K; k++) for (const s of [1, -1]) {
        const w = v + s * coins[k], t = c + price(k);
        if (Math.abs(w) <= M && !(best.get(w) <= t)) { best.set(w, t); (q[t] ||= []).push(w); }
      }
      if (best.get(target) !== fin.v) throw new Error("shortest walk disagrees");
    }
    const term = (k) => k ? Array(k).fill(x).join("*") : `${x}/${x}`, write = (c) => { let s = ""; for (let k = c.length - 1; k >= 0; k--) for (let i = 0; i < Math.abs(c[k]); i++) s += (s ? c[k] > 0 ? " + " : " − " : "") + term(k); return s; };
    const plain = [...digits, 0], round = []; let carry = 0;
    digits.forEach((d) => { const e = d + carry; if (2 * e > x) { round.push(e - x || 0); carry = 1; } else { round.push(e); carry = 0; } });
    round.push(carry);
    const pc = cost(plain) - 1, rc = cost(round) - 1, S = (n) => n === 1 ? "1 operator" : `${n} operators`, coin = (n, k) => [`${n} đồng ${coins[k]}`, `${n} coin${n === 1 ? "" : "s"} of ${coins[k]}`];

    push(0, [`Chỉ được dùng số ${x}`, `Only the number ${x}`], [`Viết một biểu thức bằng <b>${target}</b>, chỉ gồm số ${x} và các dấu + − * /. Không có ngoặc và không có dấu trừ ở đầu.`, `Write an expression equal to <b>${target}</b> using only the number ${x} and + − * /. No brackets, and no minus sign in front.`], { goal: true });
    push(0, ["Dùng ít dấu nhất", "Use the fewest operators"], [`Ví dụ ${x}*${x} + ${x}/${x} = ${x * x + 1} tốn 3 dấu. Với ${target}, hãy tìm <b>số dấu ít nhất</b>.`, `For example ${x}*${x} + ${x}/${x} = ${x * x + 1} takes 3 operators. For ${target}, find the <b>fewest operators</b>.`], { goal: true });
    push(1, [`Viết theo hệ ${x}?`, `Write it in base ${x}?`], [`Đổi sang hệ ${x} rồi cộng đúng từng ấy lũy thừa: tốn <b>${pc} dấu</b>. ${pc > answer ? "Có cách ít dấu hơn." : "Lần này đó đã là ít nhất, nhưng trừ bớt có khi rẻ hơn."}`, `Take the base ${x} digits and add exactly that many powers: <b>${S(pc)}</b>. ${pc > answer ? "Fewer is possible." : "Here that is already the least, but subtracting can be cheaper."}`], { table: true, coef: plain });
    push(1, ["Làm tròn từng chữ số?", "Round every digit?"], [`Chữ số quá nửa thì trả dư một đồng lớn hơn rồi trừ lại: tốn <b>${rc} dấu</b>. ${rc > answer ? `Vẫn chưa phải ít nhất, vì làm tròn <b>đổi cả chữ số kế tiếp</b>.` : "Lần này đúng, nhưng làm tròn đổi cả chữ số kế tiếp nên không phải lúc nào cũng lợi."}`, `Past half, pay one larger coin and subtract back: <b>${S(rc)}</b>. ${rc > answer ? `Still not the least, because rounding <b>changes the next digit too</b>.` : "Right this time, but rounding changes the next digit too, so it does not always pay."}`], { table: true, coef: round });
    push(2, ["Lũy thừa là đồng xu", "Powers are coins"], [`Tính cả dấu cộng trừ đứng trước, đồng ${x} tốn 1 dấu, đồng ${x}*${x} tốn 2 dấu, cứ thế tăng lên. Riêng đồng 1 là ${x}/${x}, tốn <b>2 dấu</b>.`, `Counting the plus or minus in front, a coin of ${x} costs 1, a coin of ${x}*${x} costs 2, and so on. The coin 1 is ${x}/${x} and costs <b>2</b>.`], { table: true, prices: true, lines: [3] });
    push(2, ["Mỗi chữ số nhớ hai giá", "Two prices per digit"], ["Đi từ chữ số thấp nhất. <b>Đủ</b>: trả đúng phần đã xét. <b>Dư</b>: phần còn thiếu để tròn một đồng kế tiếp, sẽ trừ đi sau.", "Go from the lowest digit. <b>Exact</b>: pay the part seen so far. <b>Over</b>: what is missing up to the next coin, to be subtracted later."], { table: true, upto: -1, lines: [0] });
    log.forEach(({ d, k, pos, neg: ng }, i) => [["P", pos, d], ["N", ng, x - d]].forEach(([to, l, n]) => {
      const win = l[1] && l[1].v < l[0].v ? 1 : 0, c0 = coin(l[0].n, k), c1 = l[1] && coin(l[1].n, k);
      const chip = (o, j) => ({ t: [`${o.n} × ${price(k)}${k ? ` + ${o.was}` : ""} = ${o.v}`, `${o.n} × ${price(k)}${k ? ` + ${o.was}` : ""} = ${o.v}`], c: j === win ? to === "P" ? "g0" : "g1" : "line" });
      push(2, to === "P" ? [`Chữ số ${d}, đồng ${coins[k]}: trả đủ`, `Digit ${d}, coin ${coins[k]}: exact`] : [`Chữ số ${d}, đồng ${coins[k]}: trả dư`, `Digit ${d}, coin ${coins[k]}: over`],
        !k ? to === "P" ? [`Phần này là ${d}, trả đúng bằng <b>${c0[0]}</b>.`, `This part is ${d}, paid exactly with <b>${c0[1]}</b>.`] : [`Còn thiếu ${n} mới tròn ${coins[1]}, nên cần <b>${c0[0]}</b> để trừ lại.`, `It is ${n} short of ${coins[1]}, so <b>${c0[1]}</b> ${n === 1 ? "is" : "are"} needed to subtract back.`]
          : to === "P" ? [`Phần thấp đủ thì thêm ${c0[0]}. Phần thấp dư thì thêm ${c1[0]}. Chọn <b>${win ? "từ dư" : "từ đủ"}</b>.`, `After exact, add ${c0[1]}. After over, add ${c1[1]}. Take <b>${win ? "the over side" : "the exact side"}</b>.`]
            : [`Muốn tròn ${coins[k + 1]}: từ đủ cần ${c0[0]}, từ dư chỉ cần ${c1[0]}. Chọn <b>${win ? "từ dư" : "từ đủ"}</b>.`, `To round up to ${coins[k + 1]}: ${c0[1]} from exact, only ${c1[1]} from over. Take <b>${win ? "the over side" : "the exact side"}</b>.`], {
          table: true, upto: i, half: to === "P", to, opts: l.map((o) => o && o.name), win, lines: to === "P" ? [2, 3, 4] : [3, 5], calc: l.filter(Boolean).map(chip),
        });
    }));
    const E = { table: true, upto: K - 1 };
    push(2, ["Chốt ở đồng lớn nhất", "Settle at the largest coin"], [`Dừng ở đủ tốn ${P.v}. Hoặc trả một đồng ${coins[K]} rồi trừ phần dư: ${K} + ${N.v} = ${top.v}. Chọn <b>${exact ? "đủ" : "dư"}</b>.`, `Stopping at exact costs ${P.v}. Or pay one coin of ${coins[K]} and subtract the rest: ${K} + ${N.v} = ${top.v}. Take <b>${exact ? "exact" : "over"}</b>.`], { ...E, close: true, path: fin.path, calc: [{ t: [`đủ: ${P.v}`, `exact: ${P.v}`], c: exact ? "g0" : "line" }, { t: [`dư: ${top.v}`, `over: ${top.v}`], c: exact ? "line" : "g1" }] });
    const end = { ...E, close: true, path: fin.path, coef: fin.c };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Số hạng đầu không cần dấu phía trước nên bớt 1: ${fin.v} − 1 = ${answer}. Biểu thức: <b>${write(fin.c)}</b>.`, `The first term needs no sign in front, so take off 1: ${fin.v} − 1 = ${answer}. The expression: <b>${write(fin.c)}</b>.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], [`Mỗi chữ số hệ x chỉ xét một lần: <b>O(log target)</b>. Bộ nhớ O(1), vì chỉ giữ hai giá.`, `Each base x digit is visited once: <b>O(log target)</b>. Memory O(1), since only two prices are kept.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi được cả cộng lẫn trừ, hãy đi từng chữ số và giữ hai trạng thái: <b>vừa đủ</b> và <b>dư một đơn vị</b> sang chữ số sau.", "When both adding and subtracting are allowed, walk the digits with two states: <b>exact</b> and <b>one unit over</b> into the next digit."], end);
    return { answer, steps, x, target, digits, coins, K, log, price };
  },

  draw(st, g, { x, target, digits, coins, K, log, price }) {
    const { W } = g, side = W > 640, lab = side ? 84 : 56, n = K + 2, u = Math.min(side ? 92 : 66, (W - lab) / (n - .45)), x0 = (W - lab - u * (n - .45)) / 2 + lab, X = (k) => x0 + (K - k + .5) * u, end = x0 - 12, cw = Math.min(46, u - 10);
    g.text("floor", 0, 268, "");
    if (st.goal) { g.box("goal", W / 2, 60, 120, 64, { t: String(target), size: 34, bold: true, c: "g2", fill: "tint", r: 10 }); g.box("num", W / 2 - 60, 150, 52, 44, { t: String(x), size: 22, bold: true }); ["+", "−", "*", "/"].forEach((o, i) => g.box("op" + i, W / 2 + 4 + i * 34, 150, 28, 32, { t: o, size: 18, c: "g1", fill: "tint" })); return; }
    g.text("l1", end, 14, ["đồng", "coin"], { a: "end", size: 14 }); g.text("l2", end, 40, ["giá", "price"], { a: "end", size: 14 }); g.text("l3", end, 72, ["chữ số", "digit"], { a: "end", size: 14 });
    const now = st.to ? st.upto : -1;
    for (let k = 0; k <= K; k++) {
      g.text("v" + k, X(k), 14, String(coins[k]), { size: side ? 17 : 15, bold: true, c: k === now ? "ink" : "soft" });
      if (st.prices) g.box("p" + k, X(k), 40, 26, 24, { t: String(price(k)), size: 15, bold: true, c: "g1", fill: "tint", r: 12 });
      else g.text("q" + k, X(k), 40, String(price(k)), { size: 15, bold: true, c: "g1" });
      if (k < K) g.box("d" + k, X(k), 72, cw, 30, { t: String(digits[k]), size: 17, bold: true, on: k === now, fill: k === now ? "tint" : "pane", r: 5 });
    }
    const yp = 128, yn = 196, Y = (s) => s === "P" ? yp : yn, col = { P: "g0", N: "g1" };
    if (st.upto !== undefined) {
      g.text("lp", end, yp, ["đủ", "exact"], { a: "end", size: 15, bold: true, c: "g0" }); g.text("ln", end, yn, ["dư", "over"], { a: "end", size: 15, bold: true, c: "g1" });
      const sx = X(0) + u * .85, r = side ? 40 : 34, link = (key, k, from, to, o) => { const ax = k ? X(k - 1) : sx, ay = k ? Y(from) : (yp + yn) / 2, bx = X(k), by = Y(to), L = Math.hypot(bx - ax, by - ay), a = (k ? r / 2 + 1 : 9) / L, b = 1 - (r / 2 + 1) / L; g.line(key, ax + (bx - ax) * a, ay + (by - ay) * a, ax + (bx - ax) * b, ay + (by - ay) * b, o); };
      g.box("s", sx, (yp + yn) / 2, 18, 18, { t: "", r: 9, c: "ink", fill: "solid" });
      for (let k = 0; k <= st.upto; k++) for (const s of ["P", "N"]) {
        if (k === st.upto && st.half && s === "N") continue;
        const o = s === "P" ? log[k].P : log[k].N, hot = st.to === s && k === st.upto, src = o.path.at(-1), after = st.path?.[k + 1], good = st.path && after === s;
        const dim = st.path && !good ? .3 : undefined;
        if (hot) [0, 1].forEach((j) => { const f = "PN"[j]; if (k || !j) link(`e${k}${s}${f}`, k, f, s, j === st.win ? { c: col[s], w: 3.5, arrow: true } : { c: "line", w: 2, arrow: true }); });
        else link(`e${k}${s}${src}`, k, src, s, { c: good ? col[s] : "soft", w: good ? 3.5 : 1.6, arrow: true, dim: dim ?? (good ? undefined : .7) });
        g.box(`n${k}${s}`, X(k), Y(s), r, r, { t: String(o.v), size: 16, bold: true, r: r / 2, c: col[s], fill: "tint", on: hot || good, pop: hot, dim });
      }
      if (st.close) {
        const from = st.path.at(-1), v = from === "P" ? log[K - 1].P.v : log[K - 1].N.v + K;
        link("fin", K, from, "P", { c: "g2", w: 3.5, arrow: true });
        g.box("end", X(K), yp, r, r, { t: String(v), size: 16, bold: true, r: 5, c: "g2", fill: "tint", on: true, pop: !st.coef });
      }
    }
    if (st.coef) {
      const y = st.upto === undefined ? 128 : 248;
      g.text("lc", end, y, ["dùng", "use"], { a: "end", size: 14 });
      st.coef.forEach((c, k) => g.box("c" + k, X(k), y, cw, 30, { t: c > 0 ? `+${c}` : c < 0 ? `−${-c}` : "0", size: 16, bold: true, c: c > 0 ? "g2" : c < 0 ? "red" : "line", fill: c ? "tint" : "none", r: 5 }));
    }
  },
};
