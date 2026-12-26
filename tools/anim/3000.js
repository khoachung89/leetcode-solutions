const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3000, Maximum Area of Longest Diagonal Rectangle. Compare squared diagonals, which are whole numbers, and keep the largest. When two are equal, keep the larger area. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 or 4 rectangles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[6, 5], [8, 1], [7, 4], [5, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[9, 3], [8, 6]]] },
    ex1: { name: ["Hai đường chéo bằng nhau", "Two equal diagonals"], input: [[[1, 7], [5, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 4), () => [r(1, 9), r(1, 9)])];
  },
  code: [
    "best_diag = best_area = 0",
    "for l, w in dimensions:",
    "    diag = l * l + w * w",
    "    area = l * w",
    "    if diag > best_diag or (diag == best_diag",
    "                            and area > best_area):",
    "        best_diag, best_area = diag, area",
    "return best_area",
  ],

  record([D]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = D.length, dg = D.map(([l, w]) => l * l + w * w), ar = D.map(([l, w]) => l * w), top = Math.max(...dg), plain = Math.max(...ar.filter((_, i) => dg[i] === top)), wi = ar.findIndex((a, i) => a === plain && dg[i] === top), bigA = Math.max(...ar), bi = ar.indexOf(bigA), nm = (i) => `${D[i][0]} × ${D[i][1]}`, tie = dg.filter((d) => d === top).length > 1;
    push(0, ["Đường chéo dài nhất thì diện tích bao nhiêu?", "The longest diagonal: what is its area?"], ["Tìm hình có <b>đường chéo dài nhất</b>. Nếu bằng nhau thì lấy hình có diện tích lớn hơn.", "Find the rectangle with the <b>longest diagonal</b>. If several tie, take the larger area."], { i: -1, k: 0 });
    push(0, [`Đáp án: ${plain}`, `The answer: ${plain}`], [`Đó là hình ${nm(wi)}, diện tích <b>${plain}</b>.`, `It is the ${nm(wi)} rectangle, with area <b>${plain}</b>.`], { i: -1, k: 0, w: wi });
    push(1, ["Lấy luôn diện tích lớn nhất?", "Just take the largest area?"], bigA !== plain ? [`Sẽ chọn ${nm(bi)}, diện tích ${bigA}. Nhưng hình <b>dẹt mà dài</b> mới có đường chéo dài hơn.`, `That picks ${nm(bi)} with area ${bigA}. But a <b>long, thin</b> rectangle can have the longer diagonal.`] : ["Lần này trùng đáp án, nhưng hình <b>dẹt mà dài</b> có thể thắng dù diện tích nhỏ.", "It matches this time, but a <b>long, thin</b> rectangle can win with a small area."], { i: -1, k: 0, bad: bi });
    push(1, ["So bình phương, khỏi lấy căn", "Compare squares, no square roots"], ["Đường chéo là √(l² + w²). Căn lớn hơn khi số bên trong lớn hơn, nên <b>so l² + w² là đủ</b>, không lo sai số.", "The diagonal is √(l² + w²). A larger number has a larger root, so <b>comparing l² + w² is enough</b>, with no rounding error."], { i: -1, k: 0 });
    push(2, ["Chưa có hình nào tốt nhất", "No best rectangle yet"], ["Cả hai kỷ lục bắt đầu từ 0.", "Both records start at 0."], { i: -1, k: 0, bd: 0, ba: 0, lines: [0] });
    let bd = 0, ba = 0, b = -1;
    D.forEach(([l, w], i) => { const d = l * l + w * w, a = l * w, eq = d === bd, up = d > bd || (eq && a > ba), o = [bd, ba]; if (up) { bd = d; ba = a; b = i; } push(2, d > o[0] ? [`${d} > ${o[0]}: chéo dài hơn`, `${d} > ${o[0]}: a longer diagonal`] : eq ? [`Bằng nhau ${d}: so diện tích`, `A tie at ${d}: compare areas`] : [`${d} < ${o[0]}: bỏ qua`, `${d} < ${o[0]}: skip it`], [`${l}² + ${w}² = ${d}, diện tích ${a}. ` + (d > o[0] ? "Giữ hình này." : eq ? (up ? `<b>${a} > ${o[1]}</b> nên đổi sang hình này.` : `${a} không hơn ${o[1]}, giữ hình cũ.`) : a > o[1] ? "Diện tích lớn hơn cũng <b>không tính</b>." : "Giữ hình cũ."), `${l}² + ${w}² = ${d}, area ${a}. ` + (d > o[0] ? "Keep this one." : eq ? (up ? `<b>${a} > ${o[1]}</b>, so switch to this one.` : `${a} is not above ${o[1]}, so keep the old one.`) : a > o[1] ? "Its larger area <b>does not matter</b>." : "Keep the old one.")], { i, k: i + 1, b, bd, ba, lines: up ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5] }); });
    const answer = ba; if (answer !== plain) throw new Error("wrong area");
    end([`Hình ${nm(b)}: diện tích <b>${answer}</b>.`, `The ${nm(b)} rectangle: area <b>${answer}</b>.`], ["Mỗi hình xét một lần: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Each rectangle is seen once: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Chỉ cần <b>so</b> độ dài thì so bình phương, tránh số lẻ. Có luật phá hòa thì so theo <b>cặp</b> (chéo, diện tích).", "To <b>compare</b> lengths, compare their squares and avoid decimals. With a tie-break, compare <b>pairs</b> (diagonal, area)."], { i: -1, k: n, w: b, lines: [7] });
    return { answer, steps, D, n, dg, ar };
  },

  draw(st, g, { D, n, dg, ar, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(110, (W - 8) / n), sc = Math.min((c - 12) / Math.max(...D.map((d) => d[0])), 100 / Math.max(...D.map((d) => d[1]))), H = Math.max(...D.map((d) => d[1])) * sc, base = y + H + 4, X = (i) => W / 2 + (i - (n - 1) / 2) * c;
    D.forEach(([l, w], i) => { const win = i === st.w || i === st.b, col = i === st.bad ? "red" : win ? "g2" : i === st.i ? "g1" : "g0", a = l * sc / 2, h = w * sc;
    g.box("r" + i, X(i), base - h / 2, 2 * a, h, { t: "", r: 2, c: col, fill: "tint", on: win || i === st.i || i === st.bad });
    g.line("d" + i, X(i) - a, base, X(i) + a, base - h, { c: col, w: 2.6, layer: 2 });
    g.text("n" + i, X(i), base + 15, `${l} × ${w}`, { size: 15, bold: true });
    if (i < st.k) { g.text("q" + i, X(i), base + 35, g.t(["chéo² ", "diag² "]) + dg[i], { size: 13.5, c: win ? "g2" : i === st.i ? "g1" : "ink", bold: win || i === st.i }); }
    if (i < st.k || i === st.bad || (st.k === 0 && i === st.w)) g.text("a" + i, X(i), base + (st.k ? 54 : 35), g.t(["d.tích ", "area "]) + ar[i], { size: 13.5, c: i === st.bad ? "red" : win ? "g2" : i === st.i ? "g1" : "ink", bold: win || i === st.i || i === st.bad }); });
    y = base + (st.bd !== undefined || st.k ? 68 : 48);
    if (st.bd !== undefined) note("b", [`tốt nhất: chéo² ${st.bd}, diện tích ${st.ba}`, `best: diag² ${st.bd}, area ${st.ba}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
