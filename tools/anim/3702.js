const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3702, Longest Subsequence With Non-Zero Bitwise XOR. Ask how few elements must go. If the XOR of everything is not zero, none. If it is zero, dropping any single non-zero element is enough, and only an all-zero array fails. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 0, 12, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3]] },
    ex1: { name: ["XOR đã khác 0", "XOR is not zero already"], input: [[2, 3, 4]] },
    ex2: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(1, 5), () => r(0, 15)); if (r(0, 1)) A.push(A.reduce((a, b) => a ^ b, 0)); return [A];
  },
  code: [
    ["T = XOR của mọi phần tử", "T = XOR of all elements"],
    ["nếu T ≠ 0:   return n", "if T ≠ 0:   return n"],
    ["nếu mọi phần tử đều bằng 0:   return 0", "if every element is 0:   return 0"],
    ["return n − 1   (bỏ một phần tử khác 0)", "return n − 1   (drop one non-zero element)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = A.reduce((a, b) => a ^ b, 0), z = A.findIndex((v) => v), answer = T ? n : z < 0 ? 0 : n - 1, P = []; let t = 0; for (let i = 0; i < Math.min(n, 9); i++) { t ^= A[i]; P.push(t); }
    push(0, ["Dãy con dài nhất có XOR khác 0", "Longest subsequence with XOR not zero"], ["XOR cột nào có <b>số lẻ</b> bit 1 thì ra 1, chẵn thì ra 0. Dãy con không cần liên tiếp.", "In XOR a column with an <b>odd</b> number of ones gives 1, otherwise 0. A subsequence need not be contiguous."], { t: 0 });
    push(0, [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`], answer === n ? ["Lấy <b>cả mảng</b>.", "Take <b>the whole array</b>."] : answer ? [`Bỏ đúng một số, ví dụ <b>${num(A[z])}</b>.`, `Drop just one number, for instance <b>${numE(A[z])}</b>.`] : ["Không cách nào cho XOR khác 0.", "No choice gives a non-zero XOR."], { t: n, x: answer && answer < n ? z : null });
    push(1, ["Thử mọi dãy con?", "Try every subsequence?"], ["Có <b>2ⁿ</b> dãy con, vô vọng với 100.000 phần tử.", "There are <b>2ⁿ</b>, hopeless for 100,000 elements."], { t: 0 });
    push(1, ["Hỏi ngược lại", "Turn the question around"], ["Thay vì chọn những gì, hãy hỏi <b>phải bỏ ít nhất mấy số</b>.", "Instead of what to choose, ask <b>how few must be dropped</b>."], { t: 0 });
    P.forEach((v, i) => push(2, [`XOR thêm ${num(A[i])}`, `XOR in ${numE(A[i])}`], [i ? `${num(P[i - 1])} xor ${num(A[i])} = <b>${num(v)}</b>.` : `Bắt đầu với <b>${num(v)}</b>.`, i ? `${numE(P[i - 1])} xor ${numE(A[i])} = <b>${numE(v)}</b>.` : `Start with <b>${numE(v)}</b>.`], { t: i + 1, at: i, lines: [0] }));
    if (n > 9) push(2, [`XOR cả mảng: ${num(T)}`, `XOR of everything: ${numE(T)}`], ["Tiếp tục tới hết.", "Go on to the end."], { t: n, lines: [0] });
    if (T) push(2, [`T = ${num(T)}, khác 0`, `T = ${numE(T)}, not zero`], ["Cả mảng đã đạt, <b>không phải bỏ gì</b>.", "The whole array works: <b>nothing to drop</b>."], { t: n, lines: [1] });
    else { push(2, ["T = 0: cả mảng không được", "T = 0: the whole array fails"], ["Phải bỏ <b>ít nhất một</b> số.", "<b>At least one</b> number must go."], { t: n, lines: [1, 2] });
    if (z >= 0) { push(2, [`Bỏ số ${num(A[z])}`, `Drop ${numE(A[z])}`], [`XOR còn lại là 0 xor ${num(A[z])} = <b>${num(A[z])}</b>, khác 0.`, `What remains is 0 xor ${numE(A[z])} = <b>${numE(A[z])}</b>, not zero.`], { t: n, x: z, lines: [3] }); const zz = A.indexOf(0); if (zz >= 0 && zz < 9) push(2, ["Bỏ số 0 thì vô ích", "Dropping a 0 is useless"], ["XOR vẫn là 0. Phải bỏ một số <b>khác 0</b>.", "The XOR stays 0. It must be a <b>non-zero</b> number."], { t: n, x: zz, lines: [3] }); }
    else push(2, ["Mọi số đều là 0", "Every number is 0"], ["Chọn thế nào XOR cũng là 0. Đáp án <b>0</b>.", "Any choice has XOR 0. The answer is <b>0</b>."], { t: n, lines: [2] }); }
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Một lượt XOR: <b>thời gian tuyến tính</b>.", "One XOR pass: <b>linear time</b>."], ["Tìm dài nhất? Thử hỏi <b>phải bỏ ít nhất bao nhiêu</b>.", "Looking for the longest? Ask <b>how few must be dropped</b>."], { t: n, x: answer && answer < n ? z : null, lines: [answer === n ? 1 : answer ? 3 : 2] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = Math.min(n, 9), B = Math.max(1, ...A.map((v) => v.toString(2).length)), c = Math.min(38, (W - 96) / B), x0 = 74 + (W - 96 - c * B) / 2, X = (b) => x0 + (B - 1 - b + 0.5) * c; let t = 0; note("n", ["mỗi số viết theo bit", "each number in binary"], { size: 13 });
    for (let i = 0; i < R; i++) { const yy = y + 16 + i * 32, out = i === st.x, seen = !st.t || i < st.t; if (seen && !out && st.t) t ^= A[i]; g.box("v" + i, 34, yy, 46, 27, { t: A[i], size: 15, bold: true, r: 6, ...look(out ? "red~" : i === st.at ? "g1!" : st.t && !seen ? "-" : "g0") }); for (let b = 0; b < B; b++) { const on = (A[i] >> b) & 1; g.box(`b${i}_${b}`, X(b), yy, c - 4, 26, { t: on, size: Math.min(15, c * 0.6), bold: !!on, r: 5, ...look(out ? "red~" : st.t && !seen ? "-" : (on ? "g0" : "") + (i === st.at ? "!" : "")) }); } } y += R * 32 + 6;
    if (st.t) { const yy = y + 18; g.text("xl", 34, yy, "XOR", { size: 14, bold: true }); for (let b = 0; b < B; b++) { const on = (t >> b) & 1; g.box("x" + b, X(b), yy, c - 4, 30, { t: on, size: Math.min(17, c * 0.6), bold: true, r: 5, ...look(on ? "g2!" : st.t >= n ? "red" : "") }); } g.text("xv", W - 14, yy, "= " + t, { size: 15, bold: true, c: t ? "g2" : "red" }); y += 40; }
    if (st.done) ans([`độ dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
