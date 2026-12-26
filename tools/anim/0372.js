const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 372, Super Pow. Reading one more digit of the exponent means raising to the tenth power and multiplying by a small power. With the remainder taken at every step, no number ever grows large. Viewers play, pause, step or scrub, switch language, change speed and try random bases up to 50 and exponents of two to five digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, [2, 0, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, [1, 0]] },
    ex1: { name: ["Số mũ mười chữ số", "A ten-digit exponent"], input: [7, [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [r(2, 50), [r(1, 9), ...arr(r(1, 4), () => r(0, 9))]];
  },
  code: [
    ["a = a mod 1337,     r = 1", "a = a mod 1337,     r = 1"],
    ["với mỗi chữ số d của số mũ, từ trái sang phải:", "for each digit d of the exponent, left to right:"],
    ["    r = r¹⁰ × aᵈ     mod 1337          (lấy dư sau mỗi phép nhân)", "    r = r¹⁰ × aᵈ     mod 1337          (remainder after each product)"],
    ["trả về r", "return r"],
  ],

  record([A, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1337, pw = (x, e) => { let q = 1; for (let i = 0; i < e; i++) q = (q * x) % M; return q; }, a = A % M, n = D.length, S = [], sup = (s) => [...String(s)].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join(""); let q = 1; D.forEach((d, i) => { const t = pw(q, 10), p = pw(a, d), z = (t * p) % M; S.push({ i, d, was: q, t, p, z, e: D.slice(0, i + 1).join("") }); q = z; }); const answer = q, sm = n <= 10, E = D.length <= 14 ? D.join("") : D.slice(0, 12).join("") + "…", dg = n <= 12 ? Math.floor(Number(D.join("")) * Math.log10(A)) + 1 : null;
    push(0, [`${num(A)} mũ ${E}, lấy dư cho 1.337`, `${numE(A)} to the power ${E}, mod 1,337`], ["Số mũ cho dưới dạng <b>mảng chữ số</b>, có thể dài tới 2.000 chữ số. Chỉ cần <b>số dư</b> khi chia cho 1.337.", "The exponent comes as <b>an array of digits</b>, up to 2,000 of them. Only the <b>remainder</b> modulo 1,337 is wanted."], { k: 0 });
    push(0, [`Số dư là ${num(answer)}`, `The remainder is ${numE(answer)}`], ["Luôn nằm từ 0 tới 1.336.", "It always lies between 0 and 1,336."], { k: n, fi: 1 });
    push(1, ["Tính lũy thừa rồi mới chia?", "Compute the power, then divide?"], [dg && dg > 15 ? `Kết quả có tới <b>${num(dg)}</b> chữ số ngay ở ví dụ nhỏ này. Với số mũ dài 2.000 chữ số thì cả vũ trụ cũng không chứa nổi.` : "Ở đây còn nhỏ, nhưng số mũ dài 2.000 chữ số thì cả vũ trụ cũng không chứa nổi kết quả.", dg && dg > 15 ? `Even in this small example the power has <b>${numE(dg)}</b> digits. With a 2,000-digit exponent the universe could not hold it.` : "It is still small here, but with a 2,000-digit exponent the universe could not hold the result."], { k: 0 });
    push(2, ["Lấy dư lúc nào cũng được", "Take the remainder at any time"], ["Nhân rồi lấy dư, hay lấy dư từng thừa số trước, <b>kết quả như nhau</b>. Nên mọi số giữ được dưới 1.337. Số 1.337 = 7 × 191.", "Multiplying first or reducing each factor first <b>gives the same remainder</b>. So every number stays below 1,337, which is 7 × 191."], { k: 0, lines: [0] });
    push(2, ["Thêm một chữ số vào số mũ", "Add one digit to the exponent"], ["Số mũ e thành <b>10 × e + d</b>, nên lũy thừa cũ được <b>mũ 10 lên</b>, rồi nhân thêm a mũ d.", "The exponent e becomes <b>10 × e + d</b>, so the old power is <b>raised to the 10th</b> and then multiplied by a to the d."], { k: 0, fm: 1, lines: [1, 2] });
    if (sm) S.forEach((t) => push(2, [`Chữ số ${t.d}: r = ${num(t.z)}`, `Digit ${t.d}: r = ${numE(t.z)}`], [`${num(t.was)}${sup(10)} ≡ ${num(t.t)}, và ${num(a)}${sup(t.d)} ≡ ${num(t.p)}. Tích ${num(t.t * t.p)} chia 1.337 dư <b>${num(t.z)}</b>.`, `${numE(t.was)}${sup(10)} ≡ ${numE(t.t)}, and ${numE(a)}${sup(t.d)} ≡ ${numE(t.p)}. The product ${numE(t.t * t.p)} leaves <b>${numE(t.z)}</b>.`], { k: t.i + 1, fm: 1, c: t.i, lines: [1, 2] })); else push(2, ["Đọc từng chữ số", "Read digit by digit"], [`${num(n)} chữ số.`, `${numE(n)} digits.`], { k: 0, fm: 1, lines: [1, 2] });
    end([`Số dư: <b>${num(answer)}</b>.`, `The remainder: <b>${numE(answer)}</b>.`], ["Mỗi chữ số nhiều nhất khoảng 20 phép nhân: <b>O(số chữ số)</b>.", "At most about 20 products per digit: <b>O(number of digits)</b>."], ["Đọc số từng chữ số: <b>e → 10e + d</b>. Quy tắc này đi được cả vào số mũ.", "Read a number digit by digit: <b>e → 10e + d</b>. The rule works inside an exponent too."], { k: n, fi: 1 });
    return { answer, steps, a, D: sm ? D : [], S: sm ? S : [], sm, as: num(answer), answer };
  },

  draw(st, g, { a, D, S, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số mũ quá dài để vẽ)", "(exponent too long to draw)"]); else { const n = D.length, lc = (v) => { const s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return g.t([s, s.replace(/\./g, ",")]); }, cw = Math.min(38, (W - 70) / n), x0 = (W + 48 - n * cw) / 2, ya = y + 26; g.box("a", x0 - 32, ya + 8, 48, 40, { t: lc(a), size: a > 99 ? 16 : 20, bold: true, r: 7, c: "g3", fill: "tint" }); D.forEach((d, i) => { const on = st.c === i, dn = i < st.k; g.box("d" + i, x0 + (i + 0.5) * cw, ya - 4, cw - 5, 30, { t: String(d), size: 16, bold: true, r: 5, c: on ? "g1" : dn ? "g2" : "g0", fill: on ? "solid" : "tint" }); }); y = ya + 44; const t = st.c != null ? S[st.c] : null; if (st.fm) { const bw = Math.min(78, (W - 74) / 4), gx = [0, 1, 2, 3].map((q) => W / 2 + (q - 1.5) * (bw + 22)), lb = [["r cũ", "old r"], ["r¹⁰", "r¹⁰"], ["aᵈ", "aᵈ"], ["r mới", "new r"]], vs = t ? [t.was, t.t, t.p, t.z] : [null, null, null, null], cs = ["g0", "g0", "g3", "g2"]; vs.forEach((v, q) => { g.text("l" + q, gx[q], y + 8, g.t(lb[q]), { size: 14, bold: true, c: cs[q] }); g.box("f" + q, gx[q], y + 34, bw, 32, { t: v == null ? "" : lc(v), size: 16, bold: true, r: 6, c: cs[q], fill: q === 3 && v != null ? "solid" : v == null ? "none" : "tint" }); }); ["→", "×", "="].forEach((s, q) => g.text("o" + q, (gx[q] + gx[q + 1]) / 2, y + 34, s, { size: 16, bold: true, c: "soft" })); } y += 62; const rh = n > 6 ? 22 : 27; g.text("hh", W / 2, y + 6, st.k ? g.t(["phần số mũ đã đọc và số dư", "exponent read so far and the remainder"]) : " ", { size: 13, c: "soft" }); S.forEach((s, i) => { if (i >= st.k) return; const yy = y + 30 + i * rh, last = i === st.k - 1; g.text("e" + i, W / 2 + 6, yy, s.e, { size: 14, a: "end", bold: last, c: last ? "g1" : "soft" }); g.text("ar" + i, W / 2 + 22, yy, "→", { size: 13, c: "soft" }); g.text("z" + i, W / 2 + 38, yy, lc(s.z), { size: 14.5, a: "start", bold: last, c: last ? "g2" : "soft" }); }); y += 30 + n * rh; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
