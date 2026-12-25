const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1217, Minimum Cost to Move Chips to The Same Position. Moves of two are free, so only even and odd piles remain. Viewers play, pause, step or scrub, switch language, change speed and try random chips. It reads like a parity argument visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 2, 2, 3, 3]] },
    three: { name: ["Ba vị trí", "Three places"], input: [[1, 2, 3]] },
    free: { name: ["Không mất gì", "Free of charge"], input: [[2, 4, 6, 8]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 + f(5) }, () => 1 + f(9))]; },
  code: [
    "odd = 0",
    "for p in position:",
    "    odd += p % 2",
    "even = len(position) - odd",
    "return min(odd, even)",
  ],

  record([pos]) {
    const n = pos.length, steps = [];
    // Reference answer: try every target near the chips.
    const plain = Math.min(...pos.flatMap((t) => [t, t + 1]).map((t) => pos.reduce((s, p) => s + Math.abs(p - t) % 2, 0)));
    let odd = 0;
    const calc = () => [{ c: "g1", t: [`lẻ <strong>${odd}</strong>`, `odd <strong>${odd}</strong>`] }], big = (v) => v > 9999 ? "…" + String(v).slice(-3) : String(v);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, placed: 0, ...extra });

    push(0, ["Dồn hết xu về một chỗ", "Bring all chips together"], ["Số trên xu là vị trí. Dời <b>2 ô thì miễn phí</b>, dời <b>1 ô tốn 1</b>. Tìm chi phí nhỏ nhất.", "The number on a chip is its place. Moving <b>2 steps is free</b>, <b>1 step costs 1</b>. Find the least cost."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], plain ? [`${plain} đồng xu phải trả 1 để đổi nhóm.`, `${plain} chip${plain === 1 ? "" : "s"} pay${plain === 1 ? "s" : ""} 1 to change group.`] : ["Mọi đồng đều dời miễn phí.", "Every chip moves for free."], { placed: n, pay: true });
    push(1, ["Thử từng điểm đến?", "Try every destination?"], ["Vị trí có thể tới <b>1.000.000.000</b>: quá nhiều chỗ.", "Places go up to <b>1,000,000,000</b>: far too many."]);
    push(1, ["Dời 2 ô miễn phí: chỉ còn chẵn và lẻ", "Free steps of 2: only even and odd remain"], ["Mọi đồng ở vị trí chẵn tụ về một chỗ <b>không tốn gì</b>, đồng lẻ cũng vậy. Hai đống đó <b>cách nhau 1 ô</b>.", "All even chips gather <b>for free</b>, and so do the odd ones. The two piles end up <b>1 step apart</b>."]);

    push(2, ["Chưa xem đồng nào", "Nothing looked at yet"], ["Đếm số đồng ở vị trí lẻ.", "Count the chips on odd places."], { calc: calc(), lines: [0] });
    pos.forEach((p, i) => { odd += p % 2; push(2, p % 2 ? [`Vị trí ${big(p)}: lẻ`, `Place ${big(p)}: odd`] : [`Vị trí ${big(p)}: chẵn`, `Place ${big(p)}: even`], ["Về đống của nó, miễn phí.", "It joins its pile for free."], { placed: i + 1, now: i, calc: calc(), lines: [1, 2] }); });
    const even = n - odd, best = Math.min(odd, even);
    push(2, [`Chẵn ${even}, lẻ ${odd}`, `Even ${even}, odd ${odd}`], best ? [`Dời đống <b>nhỏ hơn</b> sang 1 ô: tốn <b>${best}</b>.`, `Move <b>the smaller</b> pile by 1: cost <b>${best}</b>.`] : ["Chỉ có một đống: <b>không tốn gì</b>.", "There is just one pile: <b>free</b>."], { placed: n, pay: true, calc: calc(), lines: [3, 4] });
    if (best !== plain) throw new Error("recorded run differs from trying destinations");

    push(3, ["Xong", "Done"], [`Trả về <b>${best}</b>.`, `Return <b>${best}</b>.`], { placed: n, pay: true, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time, <b>O(1)</b> memory."], { placed: n });
    push(3, ["Điều nên nhớ", "What to remember"], ["Có bước đi <b>miễn phí</b> thì gộp mọi trạng thái nối với nhau bằng nó. Ở đây còn lại đúng <b>tính chẵn lẻ</b>.", "When some moves are <b>free</b>, merge every state they connect. Here only <b>parity</b> is left."], { placed: n });
    return { pos, even, odd, best, big, answer: best, steps };
  },

  draw(st, g, { pos, even, odd, best, big }) {
    const { W } = g, n = pos.length, s = Math.min(44, (W - 12) / n - 5), p = s + 5, y1 = 14 + s / 2, half = Math.min(W / 2, 240), q = Math.min(p, (half - 22) / 4), rows = Math.max(1, Math.ceil(Math.max(even, odd) / 4)), y2 = y1 + s / 2 + 62, k = [0, 0];
    pos.forEach((v, i) => { const o = v % 2, in2 = i < st.placed, j = in2 ? k[o]++ : 0, size = o ? odd : even, inRow = Math.min(4, size - Math.floor(j / 4) * 4), x = in2 ? W / 2 + (o ? .5 : -.5) * half + (j % 4 - (inRow - 1) / 2) * q : W / 2 + (i - (n - 1) / 2) * p, y = in2 ? y2 + Math.floor(j / 4) * (s + 4) : y1, pay = st.pay && best && (o ? odd <= even : even < odd), t = big(v), d = in2 ? Math.min(s, q - 3) : s; g.box("c" + i, x, y, d, d, { t, r: d / 2, size: Math.min(20, d * .5, (d - 6) / t.length * 1.7), c: pay ? "red" : o ? "g1" : "g0", fill: "tint", on: st.now === i }); });
    if (st.placed || st.part === 2) { const b = y2 + (rows - 1) * (s + 4) + s / 2 + 8; [["e", -.5, ["chẵn", "even"], "g0"], ["o", .5, ["lẻ", "odd"], "g1"]].forEach(([id, d, w, c]) => { g.line("l" + id, W / 2 + d * half - half / 2 + 8, b, W / 2 + d * half + half / 2 - 8, b, { c, w: 3 }); g.text("t" + id, W / 2 + d * half, b + 18, w, { size: 17, c }); }); if (st.pay && best) { const d = odd <= even ? 1 : -1; g.line("go", W / 2 + d * half / 2, b + 38, W / 2 - d * half / 2, b + 38, { arrow: true, c: "red", w: 3 }); g.text("gt", W / 2, b + 56, [`${best} đồng × 1`, `${best} × 1`], { size: 17, bold: true, c: "red" }); } }
    g.text("floor", 0, y2 + (rows - 1) * (s + 4) + s / 2 + 78, "");
  },
};
