const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 836, Rectangle Overlap. Two rectangles overlap exactly when their shadows overlap on both axes. Viewers play, pause, step or scrub, switch language, change speed and try random rectangles. It reads like a geometry visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 5, 4], [3, 2, 8, 6]] },
    touch: { name: ["Chỉ chạm cạnh", "Only touching"], input: [[0, 0, 3, 3], [3, 0, 6, 3]] },
    side: { name: ["Chỉ trùng một trục", "One axis only"], input: [[0, 0, 5, 1], [1, 2, 3, 4]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), r = () => { const x = f(7), y = f(5); return [x, y, x + 1 + f(5), y + 1 + f(4)]; }; return [r(), r()]; },
  code: [
    "left, right = max(rec1[0], rec2[0]), min(rec1[2], rec2[2])",
    "low, high = max(rec1[1], rec2[1]), min(rec1[3], rec2[3])",
    "return left < right and low < high",
  ],

  record([A, B]) {
    const steps = [], num = (v) => String(v).replace("-", "−"), l = Math.max(A[0], B[0]), r = Math.min(A[2], B[2]), b = Math.max(A[1], B[1]), t = Math.min(A[3], B[3]), okX = l < r, okY = b < t, answer = okX && okY;
    // Reference answer: list the ways of lying apart.
    const plain = !(A[2] <= B[0] || B[2] <= A[0] || A[3] <= B[1] || B[3] <= A[1]);
    if (answer !== plain) throw new Error("recorded run differs from the ways of lying apart");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Hai hình chữ nhật có chồng nhau?", "Do the two rectangles overlap?"], ["Phần chung phải có <b>diện tích lớn hơn 0</b>. Chỉ chạm cạnh hay chạm góc thì không tính.", "The shared part must have <b>an area above 0</b>. Touching at an edge or a corner does not count."]);
    push(0, answer ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], answer ? ["Phần chung được tô đậm.", "The shared part is filled."] : ["Không có phần chung nào có diện tích.", "No shared part has any area."], { both: true });
    push(1, ["Xét từng kiểu chồng nhau?", "List every way to overlap?"], ["Chồng góc, chồng cạnh, lồng vào nhau, cắt thành chữ thập… <b>rất dễ sót</b>.", "Corner over corner, side over side, one inside, a cross… <b>easy to miss one</b>."]);
    push(1, ["Nhìn bóng trên hai trục", "Look at the shadows on both axes"], ["Chiếu hai hình xuống trục x và trục y, mỗi hình thành <b>hai đoạn thẳng</b>. Hai hình chồng nhau đúng khi bóng chồng nhau <b>trên cả hai trục</b>.", "Project both onto the x axis and the y axis: each becomes <b>two segments</b>. They overlap exactly when the shadows overlap <b>on both axes</b>."], { x: true, y: true });

    push(2, ["Bóng trên trục x", "Shadows on the x axis"], [`Phần chung từ <b>max trái = ${num(l)}</b> tới <b>min phải = ${num(r)}</b>. ${okX ? "Có chiều rộng." : l === r ? "Chỉ là một điểm." : "Không có gì chung."}`, `Shared from <b>max left = ${num(l)}</b> to <b>min right = ${num(r)}</b>. ${okX ? "It has a width." : l === r ? "Just a point." : "Nothing shared."}`], { x: true, okX, lines: [0] });
    push(2, ["Bóng trên trục y", "Shadows on the y axis"], [`Phần chung từ <b>max dưới = ${num(b)}</b> tới <b>min trên = ${num(t)}</b>. ${okY ? "Có chiều cao." : b === t ? "Chỉ là một điểm." : "Không có gì chung."}`, `Shared from <b>max bottom = ${num(b)}</b> to <b>min top = ${num(t)}</b>. ${okY ? "It has a height." : b === t ? "Just a point." : "Nothing shared."}`], { x: true, y: true, okX, okY, lines: [1] });
    push(2, answer ? ["Cả hai trục đều có phần chung", "Both axes share something"] : ["Có trục không có phần chung", "An axis shares nothing"], answer ? ["Vậy hai hình <b>chồng nhau</b>.", "So the rectangles <b>overlap</b>."] : ["Vậy hai hình <b>không chồng nhau</b>.", "So the rectangles <b>do not overlap</b>."], { x: true, y: true, okX, okY, both: true, lines: [2] });

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { x: true, y: true, okX, okY, both: true, lines: [2] });
    push(3, ["Chi phí", "Cost"], ["Vài phép so sánh: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>.", "A few comparisons: <b>O(1)</b> time, <b>O(1)</b> memory."], { x: true, y: true, okX, okY, both: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Tách bài hai chiều thành <b>hai bài một chiều</b>. Hai đoạn chồng nhau khi <b>max(đầu) &lt; min(cuối)</b>, dấu &lt; thật sự. Bài 223 dùng tiếp ý này.", "Split a flat task into <b>two tasks on a line</b>. Segments overlap when <b>max(start) &lt; min(end)</b>, strictly. 223 builds on this."], { x: true, y: true, okX, okY, both: true });
    return { A, B, l, r, b, t, answer, steps };
  },

  draw(st, g, { A, B, l, r, b, t, answer }) {
    const { W } = g, x1 = Math.min(A[0], B[0]), x2 = Math.max(A[2], B[2]), y1 = Math.min(A[1], B[1]), y2 = Math.max(A[3], B[3]), left = 66, u = Math.min((W - left - 24) / (x2 - x1), 230 / (y2 - y1), 60), w = (x2 - x1) * u, x0 = W / 2 - (w + left) / 2 + left, base = 12 + (y2 - y1) * u, X = (x) => x0 + (x - x1) * u, Y = (y) => base - (y - y1) * u, rect = (key, [a, c, d, e], o) => g.box(key, (X(a) + X(d)) / 2, (Y(c) + Y(e)) / 2, Math.max(3, (d - a) * u), Math.max(3, (e - c) * u), { t: "", r: 4, ...o });
    rect("A", A, { c: "g0", fill: "tint", layer: 0 });
    rect("B", B, { c: "g1", fill: "tint", layer: 0 });
    if (st.both && answer) rect("both", [l, b, r, t], { c: "g2", fill: "solid", layer: 1 });
    const ink = (key, a, c, d, e, col, o = {}) => g.line(key, a, c, d, e, { c: col, w: 4, ...o }), ya = base + 18, yb = base + 34, xa = x0 - 18, xb = x0 - 34;
    if (st.x) { ink("ax", X(A[0]), ya, X(A[2]), ya, "g0"); ink("bx", X(B[0]), yb, X(B[2]), yb, "g1"); }
    if (st.y) { ink("ay", xa, Y(A[1]), xa, Y(A[3]), "g0"); ink("by", xb, Y(B[1]), xb, Y(B[3]), "g1"); }
    if (st.okX !== undefined) { if (st.okX) { ink("sx", X(l), base + 50, X(r), base + 50, "g2"); [l, r].forEach((v, k) => g.line("dx" + k, X(v), base + 50, X(v), Y(y2), { c: "g2", w: 1, dash: true, layer: 0 })); } g.text("nx", Math.max(12, Math.min(W - 12, st.okX ? (X(l) + X(r)) / 2 : (X(l) + X(r)) / 2)), base + 68, st.okX ? "✓" : "✗", { size: 18, bold: true, c: st.okX ? "g2" : "red" }); }
    if (st.okY !== undefined) { if (st.okY) ink("sy", x0 - 50, Y(b), x0 - 50, Y(t), "g2"); else g.text("ny", x0 - 50, Math.max(12, (Y(b) + Y(t)) / 2), "✗", { size: 18, bold: true, c: "red" }); }
    g.text("floor", 0, base + 82, "");
  },
};
