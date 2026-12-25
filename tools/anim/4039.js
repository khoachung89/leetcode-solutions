const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4039, Sum of Decoded Numbers. The last digit says how many leading digits form the base, and the rest are the exponent. Decode each number, then raise to the power by repeated squaring instead of multiplying again and again. Viewers play, pause, step or scrub, switch language, change speed and try random codes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2131, 1252, 231]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2522, 2101]] },
    ex1: { name: ["Số mũ rất lớn", "A huge exponent"], input: [[2301, 99999999995]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => { const x = r(2, 40), e = r(2, 30); return +("" + x + e + String(x).length); })];
  },
  code: [
    ["với mỗi số v:", "for each number v:"],
    ["    rộng = chữ số cuối, d = các chữ số còn lại", "    width = last digit, d = the other digits"],
    ["    x = rộng chữ số đầu của d, y = phần sau", "    x = first width digits of d, y = the rest"],
    ["    tính x^y mod (10⁹ + 7) bằng bình phương liên tiếp:", "    compute x^y mod (10⁹ + 7) by repeated squaring:"],
    ["        y lẻ: kết_quả ·= x;   x = x·x;   y = ⌊y/2⌋", "        y odd: result ·= x;   x = x·x;   y = ⌊y/2⌋"],
    ["    tổng += x^y", "    total += x^y"],
    ["return tổng mod (10⁹ + 7)", "return total mod (10⁹ + 7)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007n; let tot = 0n; const log = A.map((v, q) => { const s = String(v), w = +s.at(-1), x = +s.slice(0, w), e = +s.slice(w, -1), R = []; let b = BigInt(x) % M, k = e, z = 1n; while (k) { const odd = k & 1; if (odd) z = z * b % M; if (A.length < 9) R.push([String(b), k, String(z)]); b = b * b % M; k >>= 1; } tot = (tot + z) % M; return { q, s, w, x, e, R, z: Number(z), tot: Number(tot) }; }), answer = Number(tot), big = log.reduce((a, b) => (b.e > a.e ? b : a)), f = log[0];
    push(0, ["Một số giấu cơ số và số mũ", "A number hides a base and an exponent"], [`Chữ số cuối của ${num(A[0]).replace(/\./g, "")} là <b>${f.w}</b>: lấy ${f.w} chữ số đầu làm cơ số <b>${f.x}</b>, phần còn lại là số mũ <b>${f.e}</b>.`, `The last digit of ${A[0]} is <b>${f.w}</b>: the first ${f.w} digit${es(f.w)} form the base <b>${f.x}</b>, the rest are the exponent <b>${f.e}</b>.`], { q: 0 });
    push(0, ["Cộng mọi lũy thừa", "Add up all the powers"], [`${log.length < 7 ? log.map((l) => `${l.x}^${l.e}`).join(" + ") + " = " : ""}<b>${num(answer)}</b> (lấy dư cho 10⁹ + 7).`, `${log.length < 7 ? log.map((l) => `${l.x}^${l.e}`).join(" + ") + " = " : ""}<b>${numE(answer)}</b> (modulo 10⁹ + 7).`], { q: -1 });
    push(1, ["Nhân đi nhân lại?", "Multiply over and over?"], [`Ở đây số mũ lớn nhất là ${num(big.e)}. Nó có thể gần <b>một tỉ</b>, nhân từng lần thì quá lâu.`, `The largest exponent here is ${numE(big.e)}. It can be close to <b>one billion</b>, far too many multiplications.`], { q: -1 });
    push(1, ["Coi chừng tràn số", "Beware of overflow"], ["Tích của hai số dưới 10⁹ + 7 lên tới 10¹⁸: cần <b>số nguyên 64 bit</b>, và lấy dư sau mỗi phép nhân.", "A product of two numbers below 10⁹ + 7 reaches 10¹⁸: use <b>64-bit integers</b> and reduce after every multiplication."], { q: -1 });
    push(2, ["Bình phương thay vì nhân dần", "Square instead of multiplying"], ["x → x² → x⁴ → x⁸… Mỗi lần bình phương <b>gấp đôi số mũ</b>. Số mũ y viết ở hệ nhị phân cho biết cần nhân những cái nào.", "x → x² → x⁴ → x⁸… Each squaring <b>doubles the exponent</b>. The binary digits of y say which ones to multiply in."], { q: -1, lines: [3, 4] });
    log.slice(0, 6).forEach((l) => { push(2, [`${l.s}: ${l.x} mũ ${num(l.e)}`, `${l.s}: ${l.x} to the ${numE(l.e)}`], [`Rộng = ${l.w}, x = <b>${l.x}</b>, y = <b>${num(l.e)}</b>.`, `Width = ${l.w}, x = <b>${l.x}</b>, y = <b>${numE(l.e)}</b>.`], { q: l.q, lines: [0, 1, 2] }); push(2, [`${l.x}^${num(l.e)} = ${num(l.z)}`, `${l.x}^${numE(l.e)} = ${numE(l.z)}`], [`Chỉ <b>${l.R.length}</b> vòng thay vì ${num(l.e)} phép nhân. Tổng ${num(l.tot)}.`, `Just <b>${l.R.length}</b> round${es(l.R.length)} instead of ${numE(l.e)} multiplication${es(l.e)}. Total ${numE(l.tot)}.`], { q: l.q, pow: true, tot: l.tot, lines: [3, 4, 5] }); });
    end([`Tổng là <b>${num(answer)}</b>.`, `The total is <b>${numE(answer)}</b>.`], ["Khoảng <b>30</b> vòng cho mỗi số, kể cả khi số mũ gần một tỉ.", "About <b>30</b> rounds per number, even for exponents near a billion."], ["Lũy thừa lớn: <b>bình phương liên tiếp</b>, lấy dư sau mỗi bước.", "Large powers: <b>repeated squaring</b>, reducing at every step."], { q: -1, all: true, lines: [6] });
    return { answer, steps, A, log };
  },

  draw(st, g, { A, log, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("a", A, (v, i) => (i === st.q ? "g0!" : "")); const l = st.q >= 0 && log[st.q];
    if (l) { cells("d", [...l.s], (v, i) => (i === l.s.length - 1 ? "red!" : i < l.w ? "g0" : "g1"), { idx: false, max: 40 }); note("lg", ["xanh: cơ số, cam: số mũ, đỏ: độ rộng", "blue: base, orange: exponent, red: width"]); }
    if (st.pow) { const R = l.R.length > 7 ? [...l.R.slice(0, 5), l.R.at(-1)] : l.R; table("p", R, (v, i, j) => (j === 1 ? (R[i][1] % 2 ? "g2" : "") : j === 2 && i === R.length - 1 ? "g2!" : ""), { top: [["x bình phương", "x squared"], ["y chia đôi", "y, halved"], ["kết quả", "result"]], max: 118, h: 28, size: 14 }); note("pn", ["y lẻ (xanh) thì nhân x vào kết quả", "odd y (green) multiplies x into the result"]); }
    if (st.all && log.length < 9) chips("r", log.map((q) => `${q.x}^${q.e} = ${q.z}`), () => "g0", { size: 14 });
    if (st.tot !== undefined) chips("t", [[`tổng ${st.tot}`, `total ${st.tot}`]], () => "g2");
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
