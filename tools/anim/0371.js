const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 371, Sum of Two Integers. Adding means two things at once, the digits without carries and the carries moved one place left. Do both for all columns together and repeat until no carry is left. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of numbers from -60 to 60.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [13, 11] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 2] },
    ex1: { name: ["Có số âm", "With a negative number"], input: [17, -3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(-60, 60), r(-60, 60)];
  },
  code: [
    ["khi b ≠ 0:", "while b ≠ 0:"],
    ["    nhớ = (a AND b) dịch trái 1          (cột nào cả hai cùng là 1)", "    carry = (a AND b) shifted left by 1          (columns where both are 1)"],
    ["    a = a XOR b          (cộng mà bỏ qua nhớ)", "    a = a XOR b          (add but ignore the carries)"],
    ["    b = nhớ", "    b = carry"],
    ["trả về a", "return a"],
  ],

  record([A, B0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sum = (A + B0) | 0, fit = Math.max(Math.abs(A), Math.abs(B0), Math.abs(sum)), w = fit < 120 ? 8 : 12, mk = 2 ** w - 1, S = []; let a = A, b = B0; while (b) { const c = (a & b) << 1, x = a ^ b; a = x; b = c; } const answer = a; let p = A & mk, q = B0 & mk; while (q) { const x = p ^ q, c = ((p & q) << 1) & mk; S.push({ p, q, x, c }); p = x; q = c; } const sm = fit < 2000 && S.length <= 12, neg = A < 0 || B0 < 0, bn = (v) => v.toString(2).padStart(w, "0"), df = answer !== (A ^ B0);
    push(0, [`${num(A)} cộng ${num(B0)}, không dùng dấu +`, `${numE(A)} plus ${numE(B0)}, without a + sign`], ["Không được viết phép <b>+</b> hay <b>−</b>. Chỉ có các phép trên bit: AND, XOR, dịch trái.", "Neither <b>+</b> nor <b>−</b> may be written. Only bit operations: AND, XOR and shifts."], { k: 0 });
    push(0, [`Kết quả là ${num(answer)}`, `The result is ${numE(answer)}`], [S.length ? `Sau ${num(S.length)} vòng.` : "Không phải làm vòng nào vì b = 0.", S.length ? `After ${numE(S.length)} round${es(S.length)}.` : "No rounds at all, since b = 0."], { k: 0, fi: 1 });
    push(1, ["Chỉ XOR là đủ?", "Is XOR alone enough?"], df ? [`XOR cộng từng cột mà <b>bỏ quên số nhớ</b>: được ${num(A ^ B0)}, thiếu các cột có 1 và 1.`, `XOR adds each column but <b>forgets the carries</b>: it gives ${numE(A ^ B0)}, wrong wherever both digits are 1.`] : ["Ở đây tình cờ đủ vì không cột nào có 1 và 1. Khi có, XOR <b>bỏ quên số nhớ</b>.", "It is enough here because no column has 1 and 1. Otherwise XOR <b>forgets the carries</b>."], { k: 0 });
    push(2, ["Tách phép cộng làm hai phần", "Split the addition in two"], ["<b>XOR</b>: cộng mà bỏ số nhớ. <b>AND rồi dịch trái</b>: đúng các số nhớ. Tổng thật bằng hai phần ấy cộng lại, nên <b>lặp tới khi hết nhớ</b>.", "<b>XOR</b>: add without carrying. <b>AND, then shift left</b>: exactly the carries. The true sum is the two parts together, so <b>repeat until no carry is left</b>."], { k: 0, lines: [0] });
    if (neg) push(2, ["Số âm: dạng bù hai", "Negative numbers: two's complement"], [`${num(Math.min(A, B0))} được viết là <b>${bn(Math.min(A, B0) & mk)}</b> (hình vẽ ${w} bit, máy dùng 32). Cách làm không đổi gì.`, `${numE(Math.min(A, B0))} is written <b>${bn(Math.min(A, B0) & mk)}</b> (${w} bits drawn, the machine uses 32). The method stays the same.`], { k: 0, lines: [0] });
    if (sm) S.forEach((t, k) => { const cc = bn(t.p & t.q).split("1").length - 1, lost = ((t.p & t.q) >> (w - 1)) & 1; push(2, t.c ? [`Vòng ${k + 1}: ${cc} cột có 1 và 1`, `Round ${k + 1}: ${cc} column${es(cc)} with 1 and 1`] : [`Vòng ${k + 1}: không còn số nhớ`, `Round ${k + 1}: no carry left`], t.c ? [`Các cột ấy nhớ 1 sang <b>cột bên trái</b>. Dòng XOR và dòng nhớ thành a và b của vòng sau.`, `They carry 1 into <b>the column to the left</b>. The XOR row and the carry row become a and b of the next round.`] : [lost ? "Số nhớ cuối cùng rơi ra ngoài bên trái. b = 0 nên dừng." : "Không cột nào có 1 và 1, nên b = 0 và dừng.", lost ? "The last carry falls off the left edge. b = 0, so stop." : "No column has 1 and 1, so b = 0 and we stop."], { k: k + 1, lines: t.c ? [0, 1, 2, 3] : [0, 1, 2, 3, 4] }); }); else push(2, ["Lặp tới khi hết số nhớ", "Repeat until no carry is left"], [`${num(S.length)} vòng.`, `${numE(S.length)} rounds.`], { k: 0, lines: [0, 1, 2, 3] });
    end([`${num(A)} và ${num(B0)} cộng lại là <b>${num(answer)}</b>.`, `${numE(A)} and ${numE(B0)} add up to <b>${numE(answer)}</b>.`], ["Số nhớ mỗi vòng dịch sang trái: nhiều nhất <b>32 vòng</b>.", "The carries move left every round: at most <b>32 rounds</b>."], ["Mạch cộng trong máy tính cũng làm thế. Với Python phải <b>cắt còn 32 bit</b>, nếu không số âm sẽ lặp mãi.", "Adder circuits do just this. In Python <b>cut to 32 bits</b>, or negative numbers loop forever."], { k: sm ? S.length : 0, fi: 1 });
    return { answer, steps, A, B0, S: sm ? S : [], w, sm, as: num(answer), res: answer & mk, answer };
  },

  draw(st, g, { A, B0, S, w, sm, as, res }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(quá nhiều vòng để vẽ)", "(too many rounds to draw)"]); else { const cw = Math.min(32, (W - 66) / w), x0 = (W + 48 - w * cw) / 2, X = (j) => x0 + (j + 0.5) * cw, bn = (v) => v.toString(2).padStart(w, "0"), k = st.k, t = S[Math.max(0, k - 1)], mk = 2 ** w - 1, a = t ? t.p : A & mk, b = t ? t.q : 0, both = k && !st.fi ? a & b : 0; const row = (key, v, yy, lb, c, hl, sh) => { g.text("l" + key, x0 - 8, yy, lb, { size: 14, a: "end", bold: true, c }); if (sh) [...bn(v)].forEach((d, j) => { const h = hl && (hl >> (w - 1 - j)) & 1; g.box(key + j, X(j), yy, cw - 3, 29, { t: d, size: Math.max(11, Math.min(16, cw * 0.55)), bold: d === "1", r: 4, c: h ? "red" : d === "1" ? c : "soft", fill: d === "1" ? (h ? "solid" : "tint") : "pane" }); }); }; let yy = y + 18; if (!st.fi) { row("a", a, yy, k > 1 ? "a" : "a", "g0", both, true); row("b", b, yy + 35, "b", "g3", both, true); } yy += 78; g.line("ln", x0 - 40, yy - 22, x0 + w * cw, yy - 22, { c: "ink", w: 1.6 }); if (k && !st.fi) { row("x", t.x, yy + 2, "XOR", "g2", 0, true); row("c", t.c, yy + 37, ["nhớ", "carry"], "g1", 0, true); for (let j = 1; j < w; j++) if ((t.c >> (w - j)) & 1) g.line("sh" + j, X(j), yy - 28 + 2, X(j - 1) + 3, yy + 20, { c: "g1", w: 1.8, arrow: true, layer: 2, dash: true }); } if (st.fi) row("x", res, yy + 2, ["tổng", "sum"], "g2", 0, true); y = yy + 60; note("ab", [`${mi(A)} và ${mi(B0)}${k && !st.fi ? `, vòng ${k}` : ""}`, `${mi(A)} and ${mi(B0)}${k && !st.fi ? `, round ${k}` : ""}`], { size: 14, c: "soft" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
