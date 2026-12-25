const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2317, Maximum XOR After Operations. One operation can only switch bits off, never on. So in every column of bits keep exactly one 1 and switch the others off. Any column with a 1 gives a 1, and that is the OR of all numbers. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 6, 3, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 4, 6]] },
    ex1: { name: ["Ba số giống nhau", "Three equal numbers"], input: [[7, 7, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(0, 31))];
  },
  code: [
    ["kết quả = 0", "result = 0"],
    ["với mỗi số x:     kết quả = kết quả OR x", "for each number x:     result = result OR x"],
    ["trả về kết quả          (cột nào có ít nhất một bit 1 thì được 1)", "return result          (a column with at least one 1 gives 1)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, or = A.reduce((a, b) => a | b, 0), x0 = A.reduce((a, b) => a ^ b, 0), answer = or, B = Math.max(1, or.toString(2).length), sm = n <= 8 && B <= 8, bit = (v, j) => (v >> (B - 1 - j)) & 1, G = A.map((v) => Array.from({ length: B }, (_, j) => bit(v, j))), T = [], S = G.map((q) => [...q]); if (sm) for (let j = 0; j < B; j++) { const w = S.map((q, i) => (q[j] ? i : -1)).filter((i) => i >= 0); w.slice(1).forEach((i) => { S[i][j] = 0; }); T.push({ j, w, S: S.map((q) => [...q]), v: 2 ** (B - 1 - j) }); }
    push(0, ["Làm cho XOR lớn nhất", "Make the XOR as large as possible"], ["Mỗi lần được đổi một số a thành <b>a AND (a XOR x)</b> với x tuỳ ý. Bao nhiêu lần cũng được.", "An operation replaces a by <b>a AND (a XOR x)</b> for any x. Use as many as you like."], { S: G });
    push(0, [`Từ ${num(x0)} lên ${num(answer)}`, `From ${numE(x0)} up to ${numE(answer)}`], ["XOR của một cột bằng 1 khi cột có <b>số lẻ</b> bit 1.", "A column of the XOR is 1 when it holds an <b>odd</b> number of 1s."], { S: G, x: B });
    push(1, ["Thử nhiều giá trị x?", "Try many values of x?"], ["Có vô số x. Hãy hỏi: <b>phép này làm gì với từng bit</b>?", "There are endless choices. Ask instead: <b>what does it do to each bit</b>?"], { S: G });
    push(2, ["Chỉ tắt được bit, không bật được", "Bits can be switched off, never on"], ["Bit 0 thì AND vẫn ra <b>0</b>. Bit 1 thì giữ hoặc tắt <b>tuỳ ta chọn</b> x.", "A 0 stays <b>0</b> after AND. A 1 is kept or switched off, <b>as we choose</b> x."], { S: G, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.w.length ? [`Cột ${t.v}: giữ đúng một bit 1`, `Column ${t.v}: keep exactly one 1`] : [`Cột ${t.v}: toàn số 0`, `Column ${t.v}: all zeros`], !t.w.length ? ["Không bật lên được, cột này ra <b>0</b>.", "Nothing can be switched on, so it gives <b>0</b>."] : t.w.length === 1 ? ["Vốn đã chỉ có một bit 1: ra <b>1</b>.", "There is just one 1 already: it gives <b>1</b>."] : [`Có ${t.w.length} bit 1: tắt ${t.w.length - 1}, còn một. Cột này ra <b>1</b>.`, `${t.w.length} ones: switch off ${t.w.length - 1}, keep one. It gives <b>1</b>.`], { S: t.S, j: t.j, off: t.w.slice(1), x: t.j + 1, lines: [1] })); else push(2, ["Xét từng cột bit", "Look at each bit column"], ["Cột nào có bit 1 thì ra 1.", "Any column holding a 1 gives 1."], { lines: [1] });
    end([`Lớn nhất: <b>${num(answer)}</b>, chính là <b>OR</b> của cả mảng.`, `The largest: <b>${numE(answer)}</b>, simply the <b>OR</b> of all.`], ["Một phép OR cho mỗi số: <b>O(n)</b>.", "One OR per number: <b>O(n)</b>."], ["Phép toán rắc rối? Xem nó làm gì với <b>từng bit</b>.", "A strange operation? See what it does to <b>each bit</b>."], { S: sm ? T[B - 1].S : G, x: B, fin: true, lines: [2] });
    return { answer, steps, A: sm ? A : [], B, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, B, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ từng bit)", "(numbers too large to draw their bits)"]); else { const sw = 54, cw = Math.min(42, (W - sw - 66) / B), h = 34, x0 = W / 2 - (sw + cw * B) / 2 + sw - 10, X = (j) => x0 + (j + 0.5) * cw, y0 = y + 10, val = (q) => q.reduce((a, b) => a * 2 + b, 0); for (let j = 0; j < B; j++) g.text("w" + j, X(j), y0, String(2 ** (B - 1 - j)), { size: 12.5, c: st.j === j ? "g1" : "soft", bold: st.j === j }); const n = A.length, Y = (i) => y0 + 30 + i * h; if (st.j != null) g.box("col", X(st.j), (Y(0) + Y(n - 1)) / 2, cw + 2, n * h + 2, { c: "g1", fill: "none", r: 7, layer: 0, dash: true }); A.forEach((v, i) => { const nv = val(st.S[i]), ch = nv !== v; g.text("a" + i, x0 - 26, Y(i), ch ? `${v} → ${nv}` : String(v), { size: ch ? 13 : 15, bold: true, c: ch ? "g3" : "ink" }); st.S[i].forEach((b, j) => { const was = (v >> (B - 1 - j)) & 1, off = was && !b, now = off && st.j === j; g.box(`b${i}_${j}`, X(j), Y(i), cw - 5, h - 6, { t: String(b), size: 15, bold: true, r: 5, c: off ? "red" : b ? "g0" : "line", ink: b || off ? undefined : "soft", fill: b ? "tint" : off ? "tint" : "none", dash: !!off, on: now || (st.j === j && !!b) }); }); }); const yx = Y(n) + 8; g.line("sep", x0 - 40, yx - 21, x0 + cw * B + 6, yx - 21, { c: "soft", w: 1.6 }); g.text("xl", x0 - 26, yx, "XOR", { size: 14, bold: true, c: "g2" }); for (let j = 0; j < B; j++) { const sh = j < (st.x || 0), b = st.S.reduce((a, q) => a ^ q[j], 0); g.box("x" + j, X(j), yx, cw - 5, h - 6, { t: sh ? String(b) : "", size: 15, bold: true, r: 5, c: sh ? (b ? "g2" : "soft") : "line", fill: sh ? (b ? "tint" : "pane") : "none", dash: !sh, on: sh && st.j === j }); } if ((st.x || 0) === B) g.text("xv", x0 + cw * B + 24, yx, "= " + val(st.S[0].map((_, j) => st.S.reduce((a, q) => a ^ q[j], 0))), { size: 14, bold: true, c: "g2" }); y = yx + 24; }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
