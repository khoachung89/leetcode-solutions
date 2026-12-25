const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 492, Construct the Rectangle. The search starts at the square root and walks down, so the first width that divides the area gives the most square shape. Viewers play, pause, step or scrub, switch language, change speed and try random areas. It reads like a divisor search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [28] },
    square: { name: ["Hình vuông", "A square"], input: [36] },
    prime: { name: ["Số nguyên tố", "A prime"], input: [37] },
  },
  random() { return [1 + Math.floor(Math.random() * 90)]; },
  code: [
    "w = math.isqrt(area)",
    "while area % w != 0:",
    "    w -= 1",
    "return [area // w, w]",
  ],

  record([area]) {
    let plain = 1;
    for (let w = 1; w * w <= area; w++) if (area % w === 0) plain = w;
    const root = Math.floor(Math.sqrt(area)), steps = [], tried = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, tried: [...tried], ...extra }), L = area / plain, long = area > 1e4;

    push(0, [`Hình chữ nhật diện tích ${area}`, `A rectangle of area ${area}`], ["Dài L và rộng W là số nguyên, L ≥ W, và <b>chênh lệch L − W nhỏ nhất</b>.", "Length L and width W are whole, L ≥ W, and <b>L − W is as small as possible</b>."]);
    push(0, [`Ở đây là ${L} × ${plain}`, `Here it is ${L} × ${plain}`], [`Chênh lệch <b>${L - plain}</b>.${plain === 1 && area > 2 ? " Đây là số nguyên tố, nên không còn cách nào khác." : ""}`, `The difference is <b>${L - plain}</b>.${plain === 1 && area > 2 ? " The area is prime, so there is no other way." : ""}`], { w: plain, ok: true });
    push(1, ["Thử W từ 1 trở lên?", "Try W from 1 upwards?"], ["Tìm được ngay 1, nhưng đó là hình <b>dẹt nhất</b>. Phải đi hết mới biết cái nào tốt nhất.", "It finds 1 at once, but that is the <b>flattest</b> shape. We would have to go all the way to know the best."], { w: 1, flat: true });
    push(1, ["Bắt đầu từ hình vuông", "Start from the square"], ["Hình vuông có chênh lệch 0. W không thể lớn hơn <b>căn bậc hai</b>, nên bắt đầu ở đó rồi <b>đi xuống</b>: số đầu tiên chia hết là tốt nhất.", "A square has difference 0. W cannot exceed the <b>square root</b>, so start there and <b>go down</b>: the first divisor is the best."]);

    push(2, [`Căn bậc hai làm tròn xuống: ${root}`, `Square root rounded down: ${root}`], [`${root} × ${root} = ${root * root}, còn ${root + 1} × ${root + 1} = ${(root + 1) ** 2} thì quá ${area}.`, `${root} × ${root} = ${root * root}, while ${root + 1} × ${root + 1} = ${(root + 1) ** 2} is over ${area}.`], { w: root, start: true, lines: [0] });
    let w = root, count = 0;
    while (area % w) {
      count++;
      tried.push(w);
      const far = count > 4 && w - plain > 4;
      if (!far) push(2, [`${w}: dư ${area % w}`, `${w}: remainder ${area % w}`], [`${area} không chia hết cho ${w}. Giảm xuống <b>${w - 1}</b>.`, `${w} does not divide ${area}. Go down to <b>${w - 1}</b>.`], { w, lines: [1, 2] });
      else if (count === 5) push(2, ["Cứ thế đi xuống", "Keep going down"], [`Bỏ qua các số từ ${w} tới ${plain + 5}: <b>không số nào chia hết</b>.`, `Skipping ${w} down to ${plain + 5}: <b>none of them divides</b>.`], { w, lines: [1, 2] });
      w--;
    }
    if (w !== plain) throw new Error("recorded run differs from trying every width");
    push(2, [`${w}: chia hết!`, `${w}: it divides!`], [`${area} = <b>${L} × ${w}</b>. Số đầu tiên gặp được, nên <b>gần vuông nhất</b>.`, `${area} = <b>${L} × ${w}</b>. The first one met, so <b>the closest to a square</b>.`], { w, ok: true, lines: [1, 3] });

    push(3, ["Xong", "Done"], [`Trả về <b>[${L}, ${w}]</b>.`, `Return <b>[${L}, ${w}]</b>.`], { w, ok: true, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất √area lần thử: thời gian <b>O(√area)</b>. Bộ nhớ <b>O(1)</b>.", "At most √area tries: <b>O(√area)</b> time. <b>O(1)</b> memory."], { w, ok: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Ước số luôn đi theo cặp, một số <b>không vượt quá căn</b>. Muốn cặp gần nhau nhất, hãy bắt đầu từ căn.", "Divisors come in pairs, one of them <b>no larger than the root</b>. For the closest pair, start at the root."], { w, ok: true });
    return { area, root, long, answer: [L, w], steps };
  },

  draw(st, g, { area, root }) {
    const { W } = g, small = area <= 100, y0 = 14, H = 210, w = st.w;
    if (small && w !== undefined) {
      // Unit squares laid out w to a column; a remainder shows as a ragged last column.
      const cols = Math.ceil(area / w), s = Math.min(26, (W - 16) / cols, H / Math.max(w, 6)), x0 = W / 2 - cols * s / 2, mid = y0 + H / 2 - w * s / 2;
      for (let k = 0; k < area; k++) { const c = Math.floor(k / w), r = k % w, last = area % w && c === cols - 1; g.box("u" + k, x0 + (c + .5) * s, mid + (r + .5) * s, s - Math.min(2, s * .2), s - Math.min(2, s * .2), { t: "", r: 2, c: last ? "red" : st.ok ? "g2" : st.flat ? "g1" : "g0", fill: "tint" }); }
    } else if (small) {
      const cols = Math.ceil(Math.sqrt(area * 2)), s = Math.min(26, (W - 16) / cols), x0 = W / 2 - cols * s / 2;
      for (let k = 0; k < area; k++) g.box("u" + k, x0 + (k % cols + .5) * s, y0 + H / 2 - Math.ceil(area / cols) * s / 2 + (Math.floor(k / cols) + .5) * s, s - Math.min(2, s * .2), s - Math.min(2, s * .2), { t: "", r: 2, c: "g0", fill: "tint" });
    } else {
      const v = w ?? root, len = area / v, k = Math.max(.02, v / len), bw = Math.min(W - 40, H / k, 420), bh = Math.max(10, Math.min(H, bw * k));
      g.box("rect", W / 2, y0 + H / 2, bw, bh, { t: "", c: w === undefined ? "soft" : st.ok ? "g2" : area % v ? "red" : "g1", fill: "tint", r: 2 });
    }
    const q = w === undefined ? [`diện tích ${area}`, `area ${area}`] : area % w ? [`${area} = ${w} × ${Math.floor(area / w)} + ${area % w}`, `${area} = ${w} × ${Math.floor(area / w)} + ${area % w}`] : [`${area / w} × ${w}`, `${area / w} × ${w}`];
    g.text("eq", W / 2, y0 + H + 26, q, { size: 20, bold: true, c: w === undefined ? "soft" : area % w ? "red" : st.ok ? "g2" : "g1" });
    g.text("floor", 0, y0 + H + 42, "");
  },
};
