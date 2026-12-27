const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1822, Sign of the Product of an Array. The sign of a product depends only on whether a zero is present and on how many negatives there are, so flip one sign per negative and never multiply. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-89, 52, 89, -75, 94, 85, 63, 82, 85, -97]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, -2, -3, -4, 3, 2, 1]] },
    ex1: { name: ["Có số 0", "There is a zero"], input: [[1, 5, 0, 2, -3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => (r(1, 14) === 1 ? 0 : r(1, 99) * (r(0, 1) ? 1 : -1)))];
  },
  code: [
    "sign = 1",
    "for x in nums:",
    "    if x == 0:",
    "        return 0",
    "    if x < 0:",
    "        sign = -sign",
    "return sign",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], z = A.indexOf(0); let sign = 1, neg = 0;
    for (let i = 0; i < n; i++) { if (A[i] === 0) { sign = 0; S.push({ i, x: 0, sign, neg }); break; } if (A[i] < 0) { sign = -sign; neg++; } S.push({ i, x: A[i], sign, neg }); }
    const answer = sign, P = A.reduce((a, v) => a * BigInt(v), 1n), plain = P > 0n ? 1 : P < 0n ? -1 : 0; if (answer !== plain) throw new Error("recorded run differs from the exact product");
    const MAX = 2n ** 63n, W = BigInt.asIntN(64, P), over = P >= MAX || P < -MAX, wrong = over && (W > 0n) !== (P > 0n), sv = (v) => (v > 0 ? "+" : v < 0 ? "−" : "0"), show = String(P).length < 40;
    const R = A.map((_, i) => (S[i] ? sv(S[i].sign) : "")), last = { upto: S.length, R };
    push(0, ["Tích mang dấu gì?", "What sign does the product have?"], ["Trả về <b>1</b> nếu tích của mọi số là dương, <b>−1</b> nếu âm, <b>0</b> nếu bằng 0. Không ai hỏi tích bằng bao nhiêu.", "Return <b>1</b> if the product of all numbers is positive, <b>−1</b> if negative, <b>0</b> if zero. Nobody asks for the product itself."]);
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], answer ? [`Có ${neg} số âm, là số ${neg % 2 ? "lẻ" : "chẵn"}, nên tích ${answer > 0 ? "dương" : "âm"}.`, `There ${neg === 1 ? "is" : "are"} ${neg} negative number${es(neg)}, an ${neg % 2 ? "odd" : "even"} count, so the product is ${answer > 0 ? "positive" : "negative"}.`] : ["Trong mảng có số 0, nên cả tích bằng 0.", "The array contains a 0, so the whole product is 0."], { ...last, show: 1 });
    push(1, ["Nhân hết rồi xem dấu?", "Multiply everything, then look?"], over && show ? [`Tích thật là ${num(P)}, vượt giới hạn của số nguyên 64 bit (khoảng 9,2 tỉ tỉ). Kết quả bị tràn thành ${num(W)}: ` + (wrong ? "<b>sai cả dấu</b>." : "sai hẳn giá trị, dấu đúng chỉ là may."), `The true product is ${numE(P)}, past the limit of a 64-bit integer (about 9.2 × 10¹⁸). It overflows to ${numE(W)}: ` + (wrong ? "<b>even the sign is wrong</b>." : "a wrong value, and the sign survives only by luck.")] : [`Ở đây tích là ${show ? num(P) : "một số rất dài"}, vẫn tính được. Nhưng mảng có thể tới <b>1.000 số</b>: chỉ mười số 100 nhân nhau đã vượt số nguyên 64 bit, và dấu có thể sai.`, `Here the product is ${show ? numE(P) : "a very long number"}, which is still fine. But there may be <b>1,000 numbers</b>: ten 100s already overflow a 64-bit integer, and the sign can come out wrong.`], over ? { mul: 1 } : {});
    push(1, ["Mỗi số âm lật dấu một lần", "Each negative flips the sign once"], ["Nhân với số dương: dấu giữ nguyên. Nhân với số âm: dấu <b>lật</b>. Gặp số 0: hết, tích bằng 0. Chỉ cần nhớ <b>một dấu</b>.", "Times a positive: the sign stays. Times a negative: it <b>flips</b>. A zero: finished, the product is 0. All we keep is <b>one sign</b>."], { hue: 1 });
    push(2, ["Bắt đầu với dấu cộng", "Start with a plus sign"], ["Chưa nhân số nào, coi như tích đang là 1.", "Nothing multiplied yet, so take the product as 1."], { upto: 0, sg: 1, R, lines: [0] });
    S.forEach((q) => push(2, q.x === 0 ? ["Gặp số 0: dừng", "A zero: stop"] : q.x < 0 ? [`${num(q.x)} là số âm: lật thành ${sv(q.sign)}`, `${numE(q.x)} is negative: flip to ${sv(q.sign)}`] : [`${num(q.x)} là số dương: vẫn ${sv(q.sign)}`, `${numE(q.x)} is positive: still ${sv(q.sign)}`], q.x === 0 ? ["Nhân với 0 là bằng 0, các số còn lại không cứu được. Trả về <b>0</b> ngay.", "Anything times 0 is 0, and no later number can change that. Return <b>0</b> at once."] : q.x < 0 ? [`Đây là số âm thứ ${q.neg}. Dấu đổi từ ${sv(-q.sign)} sang <b>${sv(q.sign)}</b>.`, `Negative number ${q.neg} so far. The sign goes from ${sv(-q.sign)} to <b>${sv(q.sign)}</b>.`] : ["Số dương không ảnh hưởng tới dấu, lớn bao nhiêu cũng vậy.", "A positive number does not affect the sign, however large it is."], { i: q.i, upto: q.i + 1, sg: q.sign, R, lines: q.x === 0 ? [1, 2, 3] : q.x < 0 ? [1, 4, 5] : [1, 4] }));
    end(answer ? [`Dấu cuối cùng là ${sv(answer)}: trả về <b>${num(answer)}</b>.`, `The final sign is ${sv(answer)}: return <b>${numE(answer)}</b>.`] : ["Có số 0 trong mảng: trả về <b>0</b>.", "There is a zero: return <b>0</b>."], ["Mỗi số xem một lần: <b>O(n)</b>. Chỉ nhớ một dấu, không bao giờ tràn số.", "Each number is looked at once: <b>O(n)</b>. Only a sign is kept, so nothing can overflow."], ["Đề chỉ hỏi <b>một tính chất</b> của kết quả thì hãy theo dõi riêng tính chất đó: dấu, chẵn lẻ, chữ số cuối, …", "When only <b>one property</b> of the result is asked for, track just that property: the sign, the parity, the last digit, …"], { ...last, lines: answer ? [6] : [2, 3] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("k", ["đỏ: số âm, xanh: số dương", "red: negative, blue: positive"], { size: 13 });
    const per = A.length > 7 ? 5 : 7, txt = A.map((v) => String(v).replace("-", "−"));
    if (st.R) note("c", ["hàng dưới: dấu của tích tính tới số đó", "lower row: sign of the product so far"], { size: 13 });
    for (let a = 0; a < A.length; a += per) {
      const row = txt.slice(a, a + per), w = Math.min(54, (W - 14) / Math.min(per, A.length)) * row.length, x = W / 2;
      cells("a" + a + "_", row, (v, j) => { const i = a + j, c = A[i] < 0 ? "red" : A[i] === 0 ? "g3" : "g0"; return i === st.i ? c + "#" : st.i !== undefined && i > st.i ? c + "-" : c; }, { idx: false, w, x });
      if (st.R) { y -= 6; cells("r" + a + "_", st.R.slice(a, a + per).map((v, j) => (a + j < st.upto ? v : "")), (v, j) => { const i = a + j; return i >= st.upto ? "line~" : i === st.i || (st.i === undefined && i === st.upto - 1) ? "g2#" : "g2"; }, { idx: false, h: 30, size: 22, w, x }); y += 8; }
    }
    if (st.sg !== undefined) note("s", [`dấu đang giữ: ${st.sg > 0 ? "+" : st.sg < 0 ? "−" : "0"}`, `sign kept: ${st.sg > 0 ? "+" : st.sg < 0 ? "−" : "0"}`], { size: 17, bold: true, c: "g2" });
    if (st.done || st.show) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
