const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2873, Maximum Value of an Ordered Triplet I. Scan left to right keeping the largest number so far and the largest drop so far, so each new number can be tried as the last, the middle and then the first of the triplet. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 10, 3, 6, 12, 4, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[12, 6, 1, 2, 7]] },
    ex1: { name: ["Tăng dần nên không có gì", "Increasing, so nothing"], input: [[1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 15))];
  },
  code: [
    "best = max_i = max_diff = 0",
    "for x in nums:",
    "    best = max(best, max_diff * x)",
    "    max_diff = max(max_diff, max_i - x)",
    "    max_i = max(max_i, x)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let brute = 0, bt = null; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) if ((A[i] - A[j]) * A[k] > brute) { brute = (A[i] - A[j]) * A[k]; bt = [i, j, k]; }
    const srt = [...A].sort((x, y) => y - x), fake = (srt[0] - srt[n - 1]) * srt[1], cnt = n * (n - 1) * (n - 2) / 6;
    const f = (F) => (bt ? `(${F(A[bt[0]])} − ${F(A[bt[1]])}) × ${F(A[bt[2]])}` : "0");
    push(0, ["Chọn ba số theo thứ tự từ trái sang phải", "Pick three numbers, left to right"], ["Giá trị của bộ ba là <b>(số đầu − số giữa) × số cuối</b>. Tìm giá trị lớn nhất; nếu bộ nào cũng âm thì trả về 0.", "A triplet is worth <b>(first − middle) × last</b>. Find the largest value; if every triplet is negative, return 0."], { i: -1 });
    push(0, brute ? [`Tốt nhất: ${num(brute)}`, `The best: ${numE(brute)}`] : ["Không bộ nào dương: 0", "No triplet is positive: 0"], brute ? [`${f(num)} = <b>${num(brute)}</b>.`, `${f(numE)} = <b>${numE(brute)}</b>.`] : ["Không có số nào đứng trước một số nhỏ hơn mà sau đó còn số nữa, nên không có hiệu dương.", "No number is followed by a smaller one with another number after it, so no difference is positive."], { i: -1, B: bt });
    push(1, ["Lấy số lớn nhất trừ số nhỏ nhất?", "Largest minus smallest?"], fake > brute ? [`(${num(srt[0])} − ${num(srt[n - 1])}) × ${num(srt[1])} = <b>${num(fake)}</b>, nhưng ba số đó <b>không đứng đúng thứ tự</b>. Còn thử hết ba số thì ${num(cnt)} bộ; với 100 số là 161.700 bộ.`, `(${numE(srt[0])} − ${numE(srt[n - 1])}) × ${numE(srt[1])} = <b>${numE(fake)}</b>, but those three are <b>not in the right order</b>. Trying every triplet means ${numE(cnt)} here, and 161,700 for 100 numbers.`] : [`Ở đây ra đúng nhờ may, vì thứ tự tình cờ hợp. Còn thử hết thì ${num(cnt)} bộ; với 100 số là <b>161.700 bộ</b>.`, `It works here by luck, because the order happens to fit. Trying every triplet means ${numE(cnt)} here, and <b>161,700</b> for 100 numbers.`], { i: -1, F: 1 });
    push(1, ["Chỉ cần nhớ hai điều về bên trái", "Remember two things about the left"], ["Khi số cuối đã định, ta cần <b>hiệu lớn nhất</b> phía trước. Khi số giữa đã định, ta cần <b>số lớn nhất</b> phía trước.", "Once the last number is fixed, we need the <b>largest difference</b> before it. Once the middle is fixed, we need the <b>largest number</b> before it."], { i: -1 });
    push(2, ["Bắt đầu, mọi thứ là 0", "Start with everything at 0"], ["Mỗi số lần lượt thử làm số <b>cuối</b>, số <b>giữa</b>, rồi số <b>đầu</b>. Làm theo thứ tự này thì ba số luôn khác chỗ nhau.", "Each number is tried as the <b>last</b>, then the <b>middle</b>, then the <b>first</b>. This order keeps the three places distinct."], { i: -1, s: [0, 0, 0], lines: [0] });
    let best = 0, mi = 0, md = 0, B = null, D = null, I = -1; A.forEach((x, i) => { const v = [], e = [], val = md * x, rec = val > best;
    if (md > 0) { v.push(`Làm số cuối: ${num(md)} × ${num(x)} = <b>${num(val)}</b>${rec ? ", kỷ lục mới" : `, không hơn ${num(best)}`}.`); e.push(`As the last: ${numE(md)} × ${numE(x)} = <b>${numE(val)}</b>, ${rec ? "a new best" : `not above ${numE(best)}`}.`); }
    if (rec) { best = val; B = [...D, i]; }
    const dd = mi - x, up = dd > md; if (i) { v.push(dd > 0 ? `Làm số giữa: ${num(mi)} − ${num(x)} = ${num(dd)}${up ? ", hiệu lớn nhất mới" : `, không hơn ${num(md)}`}.` : `Làm số giữa: không nhỏ hơn ${num(mi)}, bỏ qua.`); e.push(dd > 0 ? `As the middle: ${numE(mi)} − ${numE(x)} = ${numE(dd)}, ${up ? "the largest difference yet" : `not above ${numE(md)}`}.` : `As the middle: not below ${numE(mi)}, skip.`); }
    if (up) { md = dd; D = [I, i]; } if (x > mi) { mi = x; I = i; v.push(`Làm số đầu: số lớn nhất nay là ${num(x)}.`); e.push(`As the first: the largest is now ${numE(x)}.`); }
    push(2, rec ? [`Số ${num(x)}: kỷ lục mới ${num(best)}`, `${numE(x)}: a new best, ${numE(best)}`] : up ? [`Số ${num(x)}: hiệu lớn nhất thành ${num(md)}`, `${numE(x)}: the largest difference is now ${numE(md)}`] : I === i ? [`Số ${num(x)}: số lớn nhất mới`, `${numE(x)}: a new largest number`] : [`Số ${num(x)}: không đổi gì`, `${numE(x)}: nothing changes`], [v.join(" "), e.join(" ")], { i, s: [mi, md, best], ch: [I === i, up, rec], lines: [1, 2, 3, 4] }); });
    const answer = best; if (answer !== brute) throw new Error("recorded run differs from trying every triplet");
    end(brute ? [`(${num(A[B[0]])} − ${num(A[B[1]])}) × ${num(A[B[2]])} = <b>${num(best)}</b>.`, `(${numE(A[B[0]])} − ${numE(A[B[1]])}) × ${numE(A[B[2]])} = <b>${numE(best)}</b>.`] : ["Không bộ nào dương: <b>0</b>.", "No triplet is positive: <b>0</b>."], ["Mỗi số một lần, nhớ ba con số: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "Each number once, with three numbers to remember: <b>O(n)</b> time, O(1) memory."], ["Bộ nhiều phần tử theo thứ tự? <b>Cố định phần tử cuối</b> và nhớ thứ tốt nhất phía trước. Bài 2874 giống hệt với mảng dài; bài 121 cũng nhớ như vậy.", "Several elements in order? <b>Fix the last one</b> and remember the best of what came before. Problem 2874 is the same with long arrays; problem 121 uses the same memory."], { i: -1, s: [mi, md, best], B, lines: [5] });
    return { answer, steps, A, n, hiI: A.indexOf(srt[0]), loI: A.lastIndexOf(srt[n - 1]), seI: A.findIndex((v, i) => v === srt[1] && i !== A.indexOf(srt[0])) };
  },

  draw(st, g, { A, n, hiI, loI, seI, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const F = st.F && [hiI, loI, seI], B = st.B, role = (i) => (B ? B.indexOf(i) : F ? F.indexOf(i) : -1), R = bars("a", A, 100, (v, i) => (B && role(i) >= 0 ? "g2#" : F && role(i) >= 0 ? "red#" : i === st.i ? "g1#" : st.i >= 0 && i > st.i ? "g0-" : "g0"), { max: 46 });
    const nm = [["đầu", "first"], ["giữa", "mid"], ["cuối", "last"]]; A.forEach((v, i) => { if (role(i) >= 0) g.text("r" + i, R.X(i), y + 4, nm[role(i)], { size: 12.5, bold: true, c: B ? "g2" : "red" }); }); y += 22;
    if (st.s) { const lab = [["số lớn nhất", "largest number"], ["hiệu lớn nhất", "largest diff"], ["tốt nhất", "best"]], w = Math.min(130, (W - 10) / 3); st.s.forEach((v, j) => { const x = W / 2 + (j - 1) * w; g.text("sl" + j, x, y + 8, lab[j], { size: 12.5, c: "ink" }); g.box("sb" + j, x, y + 34, w - 10, 32, { t: String(v), size: Math.min(17, (w - 16) / String(v).length * 1.7), bold: true, r: 7, c: st.ch && st.ch[j] ? (j === 2 ? "g2" : "g1") : j === 2 && st.done ? "g2" : "line", fill: st.ch && st.ch[j] ? "solid" : "pane", ink: st.ch && st.ch[j] ? undefined : "ink" }); }); } y += 58;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
