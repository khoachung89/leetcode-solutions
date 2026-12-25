const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2162, Minimum Cost to Set Cooking Time. A length of time can be read in at most two ways, the usual one or with a minute less and sixty seconds more. Type each without leading zeros, add up moves and presses, and take the cheaper one. Viewers play, pause, step or scrub, switch language, change speed and try random random costs and times.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1, 3, 1, 148] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 2, 1, 600] },
    ex1: { name: ["Chỉ một cách đọc", "Only one reading"], input: [5, 3, 7, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 9), r(1, 9), r(1, 9), r(0, 4) ? r(1, 700) : r(1, 6039)];
  },
  code: [
    ["giá(phút, giây):     các chữ số của phút × 100 + giây,     không gõ số 0 ở đầu", "cost(min, sec):     the digits of min × 100 + sec,     no leading zeros"],
    ["    mỗi chữ số:   khác chỗ ngón tay thì + moveCost;     luôn + pushCost", "    each digit:   + moveCost if the finger is elsewhere;     always + pushCost"],
    ["với mỗi số phút mà 0 ≤ giây còn lại ≤ 99:     thử giá(phút, giây)", "for each number of minutes with 0 ≤ remaining seconds ≤ 99:     try cost(min, sec)"],
    ["trả về giá nhỏ nhất", "return the smallest cost"],
  ],

  record([s, mv, ps, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const R = []; for (let m = 0; m < 100; m++) { const c = T - 60 * m; if (c >= 0 && c <= 99) { const d = String(m * 100 + c); let f = s, t = 0; const L = [...d].map((x) => { const w = +x, mo = w !== f; t += (mo ? mv : 0) + ps; f = w; return { w, mo, t }; }); R.push({ m, c, d, L, t }); } } R.reverse(); const answer = Math.min(...R.map((q) => q.t)), bi = R.findIndex((q) => q.t === answer), std = R[0], sh = R.map((q) => ({ m: q.m, c: q.c, d: q.d })), all = R.map((q) => [num(q.t), numE(q.t)]);
    push(0, [`Đặt lò ${num(T)} giây, tốn ít nhất`, `Set ${numE(T)} seconds, as cheaply as possible`], [`Ngón tay đang ở <b>${s}</b>. Chuyển sang phím khác tốn ${num(mv)}, bấm một lần tốn ${num(ps)}. Hai số cuối là giây, phía trước là phút.`, `The finger rests on <b>${s}</b>. Moving to another key costs ${numE(mv)}, each press ${numE(ps)}. The last two digits are seconds, the rest minutes.`], { f: s, k: 0 });
    push(0, [`Rẻ nhất: bấm ${R[bi].d}`, `Cheapest: type ${R[bi].d}`], [`Tức ${R[bi].m} phút ${R[bi].c} giây. Tốn <b>${num(answer)}</b>.`, `That is ${R[bi].m} min ${R[bi].c} s. Cost <b>${numE(answer)}</b>.`], { f: +R[bi].d.slice(-1), k: R.length, b: bi, tr: bi });
    push(1, ["Cứ đổi ra phút và giây dưới 60?", "Always use fewer than 60 seconds?"], std.t > answer ? [`${std.m} phút ${std.c} giây tốn <b>${num(std.t)}</b>. Lò cho nhập giây <b>tới 99</b>, và cách kia rẻ hơn.`, `${std.m} min ${std.c} s costs <b>${numE(std.t)}</b>. The oven takes <b>up to 99</b> seconds, and the other way is cheaper.`] : ["Lần này đúng. Nhưng lò cho nhập giây <b>tới 99</b>, nên có khi cách kia rẻ hơn.", "Right this time. But the oven takes <b>up to 99</b> seconds, so the other way may win."], { f: s, k: 0, r: 0, tr: 0, bad: std.t > answer });
    push(2, R.length > 1 ? ["Chỉ có hai cách đọc", "Only two readings"] : ["Chỉ có một cách đọc", "Only one reading"], R.length > 1 ? ["Cách thường, hoặc <b>bớt 1 phút, thêm 60 giây</b>. Gõ số 0 ở đầu chỉ tốn thêm.", "The usual one, or <b>one minute less and 60 seconds more</b>. Leading zeros only add cost."] : ["Bớt một phút nữa thì giây vượt 99, hoặc không còn phút để bớt.", "Another minute less would exceed 99 seconds, or there is no minute to take."], { f: s, k: 0, lines: [2] });
    R.forEach((q, r0) => q.L.forEach((x, i) => push(2, x.mo ? [`Bấm ${x.w}: chuyển rồi bấm`, `Press ${x.w}: move, then press`] : [`Bấm ${x.w}: không phải chuyển`, `Press ${x.w}: no move`], [`Thêm ${x.mo ? `${num(mv)} + ` : ""}${num(ps)}, tổng <b>${num(x.t)}</b>.`, `Add ${x.mo ? `${numE(mv)} + ` : ""}${numE(ps)}, total <b>${numE(x.t)}</b>.`], { f: x.w, pr: i ? q.L[i - 1].w : s, mo: x.mo, k: r0 + (i === q.L.length - 1 ? 1 : 0), r: r0, i, lines: [0, 1] })));
    end([`Rẻ nhất là <b>${num(answer)}</b>.`, `The cheapest is <b>${numE(answer)}</b>.`], ["Tối đa hai cách đọc, mỗi cách 4 chữ số: <b>O(1)</b>.", "Two readings at most, four digits each: <b>O(1)</b>."], ["Trước khi thử hết, đếm xem có <b>bao nhiêu lựa chọn thật sự</b>.", "Before trying everything, count how many <b>real choices</b> there are."], { f: +R[bi].d.slice(-1), k: R.length, b: bi, tr: bi, lines: [3] });
    return { answer, steps, s0: s, sh, all, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s0, sh, all, out, outE }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const kw = Math.min(38, (W - 180) / 3.6), kx = W / 2 - Math.min(150, W / 2 - 12) + kw * 1.5, ky = y + 24, P = (d) => (d === 0 ? [kx, ky + 3 * kw] : [kx + (((d - 1) % 3) - 1) * kw, ky + Math.floor((d - 1) / 3) * kw]); for (let d = 0; d < 10; d++) { const [a, b] = P(d), on = st.f === d; g.box("k" + d, a, b, kw - 5, kw - 5, { t: String(d), size: 16, bold: true, r: 6, c: on ? "g1" : "line", fill: on ? "solid" : "pane" }); } if (st.mo) { const [a, b] = P(st.pr), [c, d] = P(st.f), L = Math.hypot(c - a, d - b), u = (c - a) / L, v = (d - b) / L; g.line("mv", a + u * kw * 0.42, b + v * kw * 0.42, c - u * kw * 0.44, d - v * kw * 0.44, { c: "red", w: 3, arrow: true, layer: 2 }); }
    const x0 = kx + kw * 1.5 + 14, wr = Math.min(W - x0 - 6, 190), cx = x0 + wr / 2; sh.forEach((q, r0) => { const Y = ky + 2 + r0 * 78, cur = st.r === r0 || st.tr === r0, ds = [...q.d], c = Math.min(32, wr / 5.6), best = st.b === r0; g.text("l" + r0, cx, Y - 8, [`${q.m} phút ${q.c} giây`, `${q.m} min ${q.c} s`], { size: 13, bold: cur, c: cur ? "ink" : "soft" }); const lx = x0 + 2; ds.forEach((d, i) => { const dn = r0 < st.k || (st.r === r0 && st.i != null && i <= st.i); g.box(`d${r0}_${i}`, lx + (i + 0.5) * c, Y + 18, c - 4, 32, { t: d, size: 17, bold: true, r: 5, c: st.bad && cur ? "red" : dn ? (best ? "g2" : "g3") : "line", fill: dn || (st.bad && cur) ? "tint" : "pane", on: st.r === r0 && st.i === i }); }); if (r0 < st.k || (st.bad && cur)) { const t = g.t(all[r0]); g.box("t" + r0, lx + ds.length * c + 8 + Math.max(17, t.length * 4.2), Y + 18, Math.max(34, t.length * 8.4), 27, { t, size: t.length > 5 ? 12 : 14, bold: true, r: 5, c: best ? "g2" : st.bad ? "red" : "g3", fill: best ? "solid" : "tint" }); } }); y = ky + 3 * kw + kw / 2 + 8;
    if (st.done) ans([`tốn ${out}`, `cost ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
