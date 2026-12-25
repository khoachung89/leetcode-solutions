const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1184, Distance Between Bus Stops. On a ring there are only two ways round; add one and subtract it from the full loop. Viewers play, pause, step or scrub, switch language, change speed and try random rings. It reads like a circular route visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4], 0, 3] },
    big: { name: ["Tám trạm", "Eight stops"], input: [[7, 10, 1, 12, 11, 14, 5, 0], 7, 2] },
    same: { name: ["Đứng yên", "Already there"], input: [[5, 9, 4], 1, 1] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 4 + f(5); return [Array.from({ length: n }, () => 1 + f(12)), f(n), f(n)]; },
  code: [
    "lo, hi = sorted((start, destination))",
    "one_way = sum(distance[lo:hi])",
    "other = sum(distance) - one_way",
    "return min(one_way, other)",
  ],

  record([D, from, to]) {
    const n = D.length, steps = [], lo = Math.min(from, to), hi = Math.max(from, to), total = D.reduce((a, b) => a + b, 0);
    // Reference answer: really walk both ways round.
    let fwd = 0, back = 0;
    for (let i = from; i !== to; i = (i + 1) % n) fwd += D[i];
    for (let i = from; i !== to; i = (i + n - 1) % n) back += D[(i + n - 1) % n];
    const plain = Math.min(fwd, back), A = D.map((_, i) => i).filter((i) => i >= lo && i < hi), B = D.map((_, i) => i).filter((i) => i < lo || i >= hi);
    const one = A.reduce((s, i) => s + D[i], 0), other = total - one, best = Math.min(one, other), end = from === to ? {} : one <= other ? { a: A } : { b: B };
    if (best !== plain) throw new Error("recorded run differs from walking both ways");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, a: [], b: [], ...extra });

    push(0, ["Đi xe buýt vòng tròn", "A circular bus line"], [`Từ trạm <b>${from}</b> tới trạm <b>${to}</b>. Xe chạy được <b>cả hai chiều</b>. Tìm quãng đường ngắn nhất.`, `From stop <b>${from}</b> to stop <b>${to}</b>. Buses run <b>both ways</b>. Find the shortest distance.`]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], from === to ? ["Đã ở đúng trạm rồi.", "We are already there."] : ["Đường được tô màu.", "The coloured way."], end);
    push(1, ["Có cần thuật toán tìm đường?", "Do we need a path-finding algorithm?"], ["Không. Trên một vòng tròn chỉ có <b>đúng hai đường đi</b>.", "No. On a ring there are <b>exactly two routes</b>."]);
    push(1, ["Hai đường cộng lại là cả vòng", "Together they make the full loop"], ["Nên chỉ cần tính <b>một đường</b>. Đường kia bằng <b>cả vòng trừ đi</b>.", "So add up <b>one route</b> only. The other is <b>the loop minus it</b>."]);

    push(2, [`Sắp hai trạm: ${lo} và ${hi}`, `Order the stops: ${lo} and ${hi}`], ["Đi xuôi hay ngược thì quãng đường cũng như nhau.", "Either direction covers the same distance."], { lines: [0] });
    push(2, [`Đường thứ nhất: ${one}`, `First route: ${one}`], A.length ? [`${A.map((i) => D[i]).join(" + ")}, từ trạm ${lo} tới trạm ${hi}.`, `${A.map((i) => D[i]).join(" + ")}, from stop ${lo} to stop ${hi}.`] : ["Hai trạm trùng nhau nên không có đoạn nào.", "The stops coincide, so there is nothing to add."], { a: A, lines: [1] });
    push(2, [`Đường thứ hai: ${total} − ${one} = ${other}`, `Second route: ${total} − ${one} = ${other}`], [`Cả vòng dài ${total}.`, `The full loop is ${total}.`], { a: A, b: B, lines: [2] });
    push(2, [`Lấy số nhỏ hơn: ${best}`, `Take the smaller: ${best}`], [`min(${one}, ${other}) = <b>${best}</b>.`, `min(${one}, ${other}) = <b>${best}</b>.`], { ...end, lines: [3] });

    push(3, ["Xong", "Done"], [`Trả về <b>${best}</b>.`, `Return <b>${best}</b>.`], { ...end, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Cộng mỗi đoạn một lần: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Each stretch is added once: <b>O(n)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trên vòng tròn, phần còn lại = <b>tổng trừ một đoạn liền</b>. Bài 918 dùng đúng ý này.", "On a ring, the rest = <b>the total minus one stretch</b>. 918 rests on the same idea."], end);
    return { D, from, to, answer: best, steps };
  },

  draw(st, g, { D, from, to }) {
    const { W } = g, n = D.length, R = Math.min(112, W / 2 - 60), cx = W / 2, cy = R + 50, at = (k, r) => { const t = -Math.PI / 2 + k * 2 * Math.PI / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }, two = n === 2;
    D.forEach((d, i) => { const [x1, y1] = at(i, R), [x2, y2] = at(i + 1, R), a = st.a.includes(i), b = st.b.includes(i), c = a ? "g2" : b ? "g1" : "line"; g.line("e" + i, x1, y1, x2, y2, { c, w: a || b ? 6 : 3, bend: two ? 34 : 0, layer: 0 }); const [lx, ly] = at(i + .5, two ? 54 : R * Math.cos(Math.PI / n) + 25); g.text("d" + i, lx, ly, String(d), { size: 18, bold: true, c: a || b ? c : "soft" }); });
    D.forEach((_, i) => { const [x, y] = at(i, R), s = i === from, t = i === to; g.box("s" + i, x, y, 36, 36, { t: String(i), size: 17, r: 18, c: s ? "g0" : t ? "g3" : "soft", fill: s || t ? "solid" : "pane", on: s || t }); });
    g.text("k1", cx, cy - (from === to ? 0 : 12), from === to ? ["cùng một trạm", "same stop"] : [`đi: ${from}`, `from ${from}`], { size: 16, c: "g0" });
    if (from !== to) g.text("k2", cx, cy + 12, [`đến: ${to}`, `to ${to}`], { size: 16, c: "g3" });
    g.text("floor", 0, cy + R + 44, "");
  },
};
