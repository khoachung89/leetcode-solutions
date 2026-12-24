const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1359, Count All Valid Pickup and Delivery Options. One order at a time is slipped into the line, and a triangle counts its places. Viewers play, pause, step or scrub, switch language, change speed and try random counts. It reads like a counting and combinatorics visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3] },
    four: { name: ["Bốn đơn", "Four orders"], input: [4] },
    big: { name: ["500 đơn", "500 orders"], input: [500] },
  },
  random() { return [1 + Math.floor(Math.random() * 9)]; },
  code: [
    "ans = 1",
    "for i in 2 .. n:",
    ["    # chèn đơn i vào hàng đang có 2(i-1) việc", "    # slip order i into a line of 2(i-1) events"],
    "    ans = ans * i * (2*i - 1) % MOD",
    "return ans",
  ],

  record([n]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), M = 1000000007, grp = (x, s) => (x < 10000 ? String(x) : String(x).replace(/\B(?=(\d{3})+$)/g, s)), vi = (x) => grp(x, "\u00a0"), en = (x) => grp(x, ",");
    const f = [0, 1]; for (let i = 2; i <= n; i++) f.push((f[i - 1] * i * (2 * i - 1)) % M); const ans = f[n], fact = (k) => (k < 2 ? 1 : k * fact(k - 1)), wrap = n > 7;
    if (n <= 5) { const go = (open, un) => (open + un === 0 ? 1 : (un ? un * go(open + 1, un - 1) : 0) + (open ? open * go(open - 1, un) : 0)); const b = go(0, n); if (b !== ans) throw new Error(`counting event by event gives ${b}, not ${ans}`); }

    push(0, ["Lấy trước, giao sau", "Pick up, then deliver"], [`Có <b>${n} đơn</b>. Mỗi đơn có một lần <b>lấy (L)</b> và một lần <b>giao (G)</b>, giao phải sau lấy. Xếp được bao nhiêu thứ tự?`, `There ${n === 1 ? "is" : "are"} <b>${n} ${n === 1 ? "order" : "orders"}</b>. Each has a <b>pickup (P)</b> and a <b>delivery (D)</b>, and delivery comes later. How many orderings are there?`], { row: Math.min(n, 4) });
    push(1, ["Liệt kê hết?", "List them all?"], n <= 4 ? [`${2 * n} việc xếp bừa có <b>${vi(fact(2 * n))} thứ tự</b>, rồi còn phải bỏ những thứ tự sai. Số đơn có thể tới 500: <b>không liệt kê nổi</b>.`, `${2 * n} events can be lined up in <b>${en(fact(2 * n))} ways</b>, and the wrong ones must go. There may be 500 orders: <b>no way to list them</b>.`] : [`${2 * n} việc xếp bừa thì có <b>quá nhiều thứ tự</b> để liệt kê. Chỉ 10 đơn đã hơn <b>hai tỉ tỉ</b>.`, `${2 * n} events have <b>far too many orderings</b> to list. Just 10 orders already have over <b>two billion billion</b>.`], { row: Math.min(n, 4) });
    push(2, ["Bắt đầu với một đơn", "Start with one order"], ["Một đơn thì chỉ có <b>một cách</b>: lấy rồi giao. Sau đó <b>chèn thêm từng đơn</b> vào hàng đã có.", "One order has only <b>one way</b>: pick up, then deliver. After that, <b>slip in one order at a time</b>."], { row: 1, upto: 1, lines: [0] });
    for (let i = 2; i <= Math.min(n, 4); i++) { const c = i * (2 * i - 1), adds = Array.from({ length: 2 * i - 1 }, (_, k) => 2 * i - 1 - k);
      push(2, [`Chèn đơn ${i} vào`, `Slip in order ${i}`], i === 2 ? [`Hàng mới có <b>${2 * i} chỗ</b>. L${i} đứng đầu thì G${i} có ${2 * i - 1} chỗ phía sau, đứng thứ hai thì còn ${2 * i - 2}, cứ thế giảm dần.`, `The new line has <b>${2 * i} places</b>. With P${i} first, D${i} has ${2 * i - 1} places behind it. With P${i} second there are ${2 * i - 2}, and so on.`] : [`Mỗi ô là một cặp chỗ cho L${i} và G${i}. Cộng cả tam giác được <b>${c} cách</b>, dù hàng cũ xếp thế nào.`, `Each cell is a pair of places for P${i} and D${i}. The triangle adds up to <b>${c} ways</b>, whatever the old line was.`], { row: i, i, upto: i, tri: true, calc: [{ t: `${adds.join(" + ")} = ${c}`, c: "g3" }, { t: [`${vi(f[i - 1])} × ${c} = ${vi(f[i])}`, `${en(f[i - 1])} × ${c} = ${en(f[i])}`], c: "g2" }], lines: [1, 2, 3] }); }
    if (n > 4) push(2, ["Các đơn sau cũng vậy", "The rest work the same"], [`Đơn thứ i luôn có <b>i × (2i − 1) cách</b> chèn. Nhân dần tới đơn ${n}${wrap ? ", và chỉ giữ <b>phần dư khi chia cho 10⁹ + 7</b>" : ""}.`, `Order i always has <b>i × (2i − 1) ways</b> in. Keep multiplying up to order ${n}${wrap ? ", keeping only <b>the remainder by 10⁹ + 7</b>" : ""}.`], { upto: n, calc: [{ t: [`đơn ${n}: ${n} × ${2 * n - 1} = ${vi(n * (2 * n - 1))}`, `order ${n}: ${n} × ${2 * n - 1} = ${en(n * (2 * n - 1))}`], c: "g3" }], lines: [1, 2, 3] });
    const E = { upto: n, end: true, ...(n <= 4 ? { row: n } : {}) };
    push(3, [`Kết quả: ${vi(ans)}`, `Result: ${en(ans)}`], [`Có <b>${vi(ans)}</b> thứ tự hợp lệ${wrap ? " (đã lấy dư)" : ""}.`, `There ${ans === 1 ? "is" : "are"} <b>${en(ans)}</b> valid ${ans === 1 ? "ordering" : "orderings"}${wrap ? " (after the remainder)" : ""}.`], { ...E, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi đơn một phép nhân: <b>n bước</b>, không cần thêm bộ nhớ.", "One multiplication per order: <b>n steps</b> and no extra memory."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm số cách xếp thì thử <b>thêm từng món một</b>: nếu món mới luôn có <b>số chỗ như nhau</b>, chỉ việc nhân lại.", "To count arrangements, try <b>adding one item at a time</b>: if a new item always has <b>the same number of places</b>, just multiply."], E);
    return { answer: ans, steps, n, f, vi, en };
  },

  draw(st, g, { n, f, vi, en }) {
    const { W } = g, side = W > 640, cs = ["g0", "g4", "g1", "g3"], cx = W / 2;
    if (st.row) { const i = st.row, m = 2 * i, w = Math.min(50, (W - 4) / m); let seq = [["L", 1], ["G", 1]]; for (let k = 2; k <= i; k++) { seq.splice(1, 0, ["L", k]); seq.splice(3, 0, ["G", k]); } seq.forEach(([t, k], j) => g.box(`e${t}${k}`, cx + (j - (m - 1) / 2) * w, 20, w - 7, 33, { t: [t + k, (t === "L" ? "P" : "D") + k], size: 16, bold: true, c: cs[k - 1], fill: "tint", on: st.tri && k === i, r: 5 })); if (st.tri) seq.forEach((_, j) => g.text("e" + j, cx + (j - (m - 1) / 2) * w, 50, String(j + 1), { size: 14 })); }
    const U = Math.min(st.upto || 0, side ? 5 : 4), top = 92; if (st.upto) { const more = st.upto > U, cnt = U + (more ? 1 : 0), w = Math.min(side ? 118 : 76, (W + 14) / cnt), X = (k) => cx + (k - (cnt - 1) / 2) * w; for (let i = 1; i <= U; i++) { const z = i === U && !more && (st.end || i === st.i); g.box("f" + i, X(i - 1), top + 4, w - 16, 31, { t: [vi(f[i]), en(f[i])], size: f[i] > 99999 && !side ? 14 : 17, bold: true, c: z ? "g2" : "g0", fill: "tint", on: z, r: 4 }); g.text("fl" + i, X(i - 1), top + 33, [`${i} đơn`, `${i} ${i === 1 ? "order" : "orders"}`], { size: 14 }); if (i > 1) g.text("fm" + i, (X(i - 2) + X(i - 1)) / 2, top - 23, `×${i * (2 * i - 1)}`, { size: 14, bold: true, c: "g3" }); } if (more) { g.text("fd", X(U) - w / 2 + 14, top + 4, "…", { size: 20, bold: true, a: "start" }); if (st.end) g.box("fe", cx, top + 76, 150, 36, { t: [vi(f[n]), en(f[n])], size: 18, bold: true, c: "g2", fill: "tint", on: true, r: 5 }); } }
    if (st.tri) { const i = st.i, m = 2 * i - 1, s = Math.min(24, 154 / m), x0 = cx - (m * s) / 2 + 10, y0 = top + 91; g.text("tg", x0 + (m * s) / 2, y0 - 28, [`chỗ của G${i}`, `place of D${i}`], { size: 14 }); g.text("tp", x0 - 26, y0 + (m * s) / 2, [`chỗ của L${i}`, `place of P${i}`], { size: 14, a: "end" }); for (let p = 1; p <= m; p++) { g.text("tr" + p, x0 - 12, y0 + (p - 0.5) * s, String(p), { size: 14 }); g.text("tc" + p, x0 + (p - 0.5) * s, y0 - 10, String(p + 1), { size: 14 }); g.text("ts" + p, x0 + m * s + 10, y0 + (p - 0.5) * s, String(2 * i - p), { size: 14, a: "start", bold: true, c: "g3" }); for (let q = p + 1; q <= m + 1; q++) g.box(`t${p}_${q}`, x0 + (q - 1.5) * s, y0 + (p - 0.5) * s, s - 3, s - 3, { t: "", c: p === 2 && q === 4 ? "g1" : "g3", fill: p === 2 && q === 4 ? "solid" : "tint", r: 3 }); } }
    g.text("floor", 0, n >= 2 ? top + 91 + Math.min(24 * (2 * Math.min(n, 4) - 1), 154) + 4 : top + 60, "");
  },
};
