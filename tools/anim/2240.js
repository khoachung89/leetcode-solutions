const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2240, Number of Ways to Buy Pens and Pencils. Fix the number of pens. The money left then tells at once how many pencil counts are possible, zero included, so one loop is enough. Viewers play, pause, step or scrub, switch language, change speed and try random a small budget and two prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [17, 5, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [20, 10, 5] },
    ex1: { name: ["Không đủ tiền mua gì", "Too little money"], input: [5, 10, 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(3, 20), r(1, 9), r(1, 9)];
  },
  code: [
    ["cách = 0", "ways = 0"],
    ["với số bút mực p = 0, 1, …, total / cost1:", "for pens p = 0, 1, …, total / cost1:"],
    ["    còn = total − p × cost1", "    left = total − p × cost1"],
    ["    cách += còn / cost2 (làm tròn xuống) + 1          (+1 là không mua bút chì nào)", "    ways += left / cost2 (rounded down) + 1          (+1 is buying no pencil)"],
    ["trả về cách", "return ways"],
  ],

  record([N, a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const k = Math.floor(N / a), sm = N <= 24 && k <= 7 && N / b <= 24, T = []; let answer = 0; for (let p = 0; p <= k; p++) { const l = N - p * a, q = Math.floor(l / b); answer += q + 1; if (sm) T.push({ p, l, q, t: answer }); } const q0 = Math.floor(N / b);
    push(0, ["Mua bút với số tiền cho trước", "Buy pens and pencils on a budget"], [`Có <b>${num(N)}</b> đồng. Bút mực giá ${num(a)}, bút chì giá ${num(b)}. Có bao nhiêu cách mua? Không cần tiêu hết, mua 0 cái cũng được.`, `We have <b>${numE(N)}</b>. A pen costs ${numE(a)}, a pencil ${numE(b)}. How many ways to buy? No need to spend it all, and buying none is fine.`], { up: 0 });
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} way${es(answer)}`], ["Mỗi hàng là một số bút mực, cuối hàng là số cách chọn bút chì.", "Each row is a number of pens, with the pencil choices at its end."], { up: k + 1 });
    push(1, ["Thử mọi cặp số lượng?", "Try every pair of counts?"], [`Ở đây là ${num((k + 1) * (q0 + 1))} cặp. Nhưng với một triệu đồng và giá 1 thì tới <b>10¹² cặp</b>.`, `That is ${numE((k + 1) * (q0 + 1))} pairs here. With a budget of a million and prices of 1, it is <b>10¹² pairs</b>.`], { up: 0 });
    push(2, ["Cố định số bút mực", "Fix the number of pens"], [`Tiền còn lại chia cho ${num(b)} là số bút chì <b>nhiều nhất</b>. Mua từ 0 tới đó đều được, nên cộng thêm 1.`, `The money left divided by ${numE(b)} is the <b>most</b> pencils. Any count from 0 up to it works, hence the +1.`], { up: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${t.p} bút mực: ${t.q + 1} cách`, `${t.p} pen${t.p === 1 ? "" : "s"}: ${t.q + 1} way${es(t.q + 1)}`], [`Còn ${N} − ${t.p} × ${a} = ${t.l}. ${t.l} / ${b} → ${t.q}, cộng 1 là <b>${t.q + 1}</b>. Tổng <b>${t.t}</b>.`, `Left: ${N} − ${t.p} × ${a} = ${t.l}. ${t.l} / ${b} → ${t.q}, plus 1 is <b>${t.q + 1}</b>. Total <b>${t.t}</b>.`], { up: t.p + 1, cur: t.p, lines: [1, 2, 3] })); else push(2, ["Một vòng lặp là đủ", "One loop is enough"], [`${num(k + 1)} lựa chọn số bút mực, mỗi lựa chọn một phép chia.`, `${numE(k + 1)} choices for the pens, one division each.`], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Một vòng theo số bút mực: <b>O(total / cost1)</b>.", "One loop over the pens: <b>O(total / cost1)</b>."], ["Hai biến? Duyệt một biến, <b>tính thẳng</b> biến kia.", "Two variables? Loop over one and <b>compute</b> the other."], { up: k + 1, lines: [4] });
    return { answer, steps, N, a, b, k0: k, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, a, b, k0, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const sw = 26, rw = 34, s = (Math.min(W, 460) - sw - rw - 16) / N, x0 = W / 2 - (sw + s * N + rw) / 2 + sw, h = 28, rh = 34, y0 = y + 8; g.text("h1", x0 - sw / 2 - 2, y0, ["mực", "pens"], { size: 12, c: "soft" }); g.text("h2", x0 + s * N + rw / 2 + 2, y0, ["cách", "ways"], { size: 12, c: "soft" }); g.text("h3", x0 + (s * N) / 2, y0, [`${N} đồng`, `budget ${N}`], { size: 12, c: "soft" }); for (let p = 0; p <= k0; p++) { const Y = y0 + 28 + p * rh, on = p < st.up, cur = st.cur === p, l = N - p * a, q = Math.floor(l / b); g.text("p" + p, x0 - sw / 2 - 2, Y, String(p), { size: 14, bold: true, c: cur ? "g1" : on ? "ink" : "soft" }); g.box("r" + p, x0 + (s * N) / 2, Y, s * N, h, { t: "", r: 4, c: cur ? "g1" : "line", fill: "pane", on: cur, layer: 0 }); if (on) { for (let z = 0; z < p; z++) g.box(`m${p}_${z}`, x0 + (z + 0.5) * a * s, Y, a * s - 3, h - 6, { t: a * s > 16 ? String(a) : "", size: 13, bold: true, r: 4, c: "g0", fill: "solid" }); for (let z = 0; z < q; z++) g.box(`c${p}_${z}`, x0 + (p * a + (z + 0.5) * b) * s, Y, b * s - 3, h - 6, { t: b * s > 16 ? String(b) : "", size: 13, bold: true, r: 4, c: "g1", fill: "tint" }); g.box("w" + p, x0 + s * N + rw / 2 + 2, Y, rw - 6, h - 2, { t: String(q + 1), size: 14, bold: true, r: 5, c: "g2", fill: "tint", on: cur }); } } y = y0 + 28 + k0 * rh + 22; note("lg", ["xanh: bút mực, cam: bút chì có thể mua", "blue: pens, orange: possible pencils"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} cách`, `${outE} way${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
