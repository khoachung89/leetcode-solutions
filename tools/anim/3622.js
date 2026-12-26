const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3622, Check Divisibility by Digit Sum and Product. Peel the digits off from the right, adding each to a sum that starts at 0 and multiplying each into a product that starts at 1. Then check whether n divides evenly by sum plus product. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 2 to 5 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1144] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [23] },
    ex1: { name: ["Có chữ số 0", "With a digit 0"], input: [2010] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(10, 99999)];
  },
  code: [
    "s, p, x = 0, 1, n",
    "while x > 0:",
    "    d = x % 10",
    "    s += d",
    "    p *= d",
    "    x //= 10",
    "return n % (s + p) == 0",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...String(N)].map(Number), S = D.reduce((a, v) => a + v, 0), P = D.reduce((a, v) => a * v, 1), T = S + P, answer = Number.isInteger(N / T), q = Math.floor(N / T), rem = N - q * T, L = D.length;
    push(0, [`${num(N)} có chia hết cho tổng cộng tích?`, `Does sum plus product divide ${numE(N)}?`], ["Lấy <b>tổng</b> các chữ số cộng với <b>tích</b> các chữ số. Hỏi n có chia hết cho số đó không.", "Take the <b>sum</b> of the digits plus the <b>product</b> of the digits. Does n divide evenly by that?"], { i: L });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`Tổng ${num(S)}, tích ${num(P)}, cộng lại <b>${num(T)}</b>. ${answer ? `${num(N)} = ${num(q)} × ${num(T)}, chia hết.` : `${num(N)} chia ${num(T)} dư ${num(rem)}.`}`, `The sum is ${numE(S)}, the product ${numE(P)}, together <b>${numE(T)}</b>. ${answer ? `${numE(N)} = ${numE(q)} × ${numE(T)}, with nothing left.` : `${numE(N)} divided by ${numE(T)} leaves ${numE(rem)}.`}`], { i: L, s: S, p: P, tot: true });
    const r0 = N % S, wrong = (r0 === 0) !== answer;
    push(1, ["Cho tích bắt đầu từ 0 như tổng?", "Start the product at 0, like the sum?"], [`0 nhân gì cũng ra <b>0</b>, nên chỉ còn lại tổng ${num(S)}. ${num(N)} chia ${num(S)} dư ${num(r0)}, ${wrong ? `kết luận <b>${r0 === 0}</b>, sai.` : "lần này kết luận tình cờ vẫn đúng."}`, `0 times anything is <b>0</b>, so only the sum ${numE(S)} is left. ${numE(N)} divided by ${numE(S)} leaves ${numE(r0)}, ${wrong ? `which says <b>${r0 === 0}</b>. Wrong.` : "and the verdict happens to be right this time."}`], { i: L, s: S, p: 0, tot: true, bad: true });
    push(1, ["Tổng từ 0, tích từ 1", "The sum from 0, the product from 1"], ["Bóc từng chữ số từ <b>bên phải</b>: chia 10 lấy dư là chữ số cuối, chia 10 bỏ dư là xóa nó đi. Mỗi chữ số dùng cho cả hai.", "Peel digits off from the <b>right</b>: the remainder by 10 is the last digit, whole division by 10 drops it. Each digit serves both."], { i: L, s: 0, p: 1, lines: [0] });
    let s = 0, p = 1, x = N, i = L - 1;
    while (x > 0) { const d = x % 10, a = s, b = p; s += d; p *= d; x = Math.floor(x / 10); push(2, [`Chữ số ${d}: tổng ${num(s)}, tích ${num(p)}`, `Digit ${d}: sum ${numE(s)}, product ${numE(p)}`], [`${num(a)} + ${d} = <b>${num(s)}</b> và ${num(b)} × ${d} = <b>${num(p)}</b>. ${d === 0 ? "Có chữ số 0 thì tích thành 0, hợp lệ. " : ""}${x ? `Còn lại ${num(x)}.` : "Hết chữ số."}`, `${numE(a)} + ${d} = <b>${numE(s)}</b> and ${numE(b)} × ${d} = <b>${numE(p)}</b>. ${d === 0 ? "A digit 0 makes the product 0, which is fine. " : ""}${x ? `${numE(x)} is left.` : "No digits left."}`], { i, s, p, lines: [1, 2, 3, 4, 5] }); i--; }
    push(2, [`Cộng lại: ${num(s)} + ${num(p)} = ${num(s + p)}`, `Together: ${numE(s)} + ${numE(p)} = ${numE(s + p)}`], ["Tổng luôn ít nhất là 1, nên không bao giờ chia cho 0.", "The sum is at least 1, so there is never a division by 0."], { i: -1, s, p, tot: true, lines: [6] });
    const ok = N % (s + p) === 0;
    push(2, [`${num(N)} chia ${num(s + p)} dư ${num(rem)}`, `${numE(N)} divided by ${numE(s + p)} leaves ${numE(rem)}`], [`${num(N)} = ${num(q)} × ${num(s + p)} + ${num(rem)}, ${ok ? "nên <b>chia hết</b>." : "nên <b>không chia hết</b>."}`, `${numE(N)} = ${numE(q)} × ${numE(s + p)} + ${numE(rem)}, so it ${ok ? "<b>divides evenly</b>." : "<b>does not divide evenly</b>."}`], { i: -1, s, p, tot: true, div: true, lines: [6] });
    if (ok !== answer) throw new Error("recorded run differs");
    end([`<b>${answer}</b>: ${num(N)} ${answer ? "chia hết" : "không chia hết"} cho ${num(T)}.`, `<b>${answer}</b>: ${numE(N)} ${answer ? "is" : "is not"} divisible by ${numE(T)}.`], ["Một bước cho mỗi chữ số: <b>O(số chữ số)</b>. Bộ nhớ thêm O(1).", "One step per digit: <b>O(number of digits)</b>. Extra memory O(1)."], ["Tổng bắt đầu từ <b>0</b>, tích bắt đầu từ <b>1</b>. Bóc chữ số bằng chia 10 như bài 1281, vốn lấy tích <b>trừ</b> tổng.", "A sum starts at <b>0</b>, a product at <b>1</b>. Peel digits by dividing by 10, as in problem 1281, which takes the product <b>minus</b> the sum."], { i: -1, s: S, p: P, tot: true, div: true, lines: [6] });
    return { answer, steps, D, N, q, rem };
  },

  draw(st, g, { D, N, q, rem, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const loc = (v, s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".")) => [s, s.replace(/\./g, ",")];
    note("h", ["các chữ số của n", "the digits of n"], { size: 13.5 });
    cells("d", D, (v, i) => (i === st.i ? "g1#" : i > st.i ? "g2" : "g0"), { idx: false });
    y += 10;
    const know = st.s !== undefined, cw = Math.min(92, (W - 60) / 3), at = [W / 2 - cw - 26, W / 2, W / 2 + cw + 26], nm = [["tổng", "sum"], ["tích", "product"], ["cộng lại", "together"]], val = [know ? st.s : "", know ? st.p : "", st.tot ? st.s + st.p : ""];
    val.forEach((v, j) => { g.text("n" + j, at[j], y + 8, nm[j], { size: 13.5 }); g.box("v" + j, at[j], y + 38, cw, 36, { t: String(v), size: 17, bold: true, r: 8, ...look(v === "" ? "line~" : st.bad && j ? "red#" : j === 2 ? "g3#" : st.i >= 0 && st.i < D.length ? "g1" : "g0") }); });
    g.text("pl", (at[0] + at[1]) / 2, y + 38, "+", { size: 18, bold: true }); g.text("eq", (at[1] + at[2]) / 2, y + 38, "=", { size: 18, bold: true });
    y += 68;
    note("dv", st.div ? [0, 1].map((k) => `${loc(N)[k]} = ${loc(q)[k]} × ${loc(st.s + st.p)[k]} + ${loc(rem)[k]}`) : " ", { size: 16, bold: true, c: answer ? "g2" : "red" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
