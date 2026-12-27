const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2529, Maximum Count of Positive Integer and Negative Integer. In a sorted array the negatives come first and the positives last, so two binary searches find both borders and the counts follow from the positions. Viewers play, pause, step or scrub, switch language, change speed and try random sorted arrays of 4 to 10 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-9, -6, -4, -1, 0, 0, 0, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-2, -1, -1, 1, 2, 3]] },
    ex1: { name: ["Toàn số 0", "Only zeros"], input: [[0, 0, 0]] },
    ex2: { name: ["Không có số âm", "No negatives"], input: [[5, 20, 66, 131]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 10), () => (r(0, 3) ? r(-9, 9) : 0)).sort((a, b) => a - b)];
  },
  code: [
    "def first_at_least(target):",
    "    lo, hi = 0, len(nums)",
    "    while lo < hi:",
    "        mid = (lo + hi) // 2",
    "        if nums[mid] < target: lo = mid + 1",
    "        else: hi = mid",
    "    return lo",
    "negatives = first_at_least(0)",
    "positives = len(nums) - first_at_least(1)",
    "return max(negatives, positives)",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, neg0 = A.filter((v) => v < 0).length, pos0 = A.filter((v) => v > 0).length, m = (v) => String(v).replace("-", "−"), zeros = n - neg0 - pos0;
    const find = (t) => { let lo = 0, hi = n; const S = []; while (lo < hi) { const mid = (lo + hi) >> 1, up = A[mid] < t; S.push({ lo, hi, mid, up }); if (up) lo = mid + 1; else hi = mid; } return [lo, S]; };
    const [a, S0] = find(0), [b, S1] = find(1), answer = Math.max(a, n - b);
    if (a !== neg0 || n - b !== pos0 || answer !== Math.max(neg0, pos0)) throw new Error("recorded run differs from counting");
    const full = { neg: a, pos: b }, zv = zeros ? `${zeros} số 0 không thuộc bên nào.` : "Mảng này không có số 0.", ze = zeros ? `The ${zeros} zero${es(zeros)} belong${zeros === 1 ? "s" : ""} to neither side.` : "This array has no zeros.";
    push(0, ["Bên nào đông hơn: âm hay dương?", "Which side has more: negative or positive?"], ["Mảng <b>đã sắp xếp tăng dần</b>. Đếm số âm, đếm số dương, trả về con số lớn hơn. Số 0 không tính.", "The array is <b>sorted in increasing order</b>. Count the negatives and the positives, return the larger count. Zeros do not count."], {});
    push(0, [`${a} số âm, ${n - b} số dương: đáp án ${answer}`, `${a} negative, ${n - b} positive: answer ${answer}`], [zv, ze], full);
    push(1, [`Đếm lần lượt: xem cả ${n} số`, `Count one by one: look at all ${n} numbers`], ["Đúng, nhưng <b>O(n)</b> và bỏ phí việc mảng đã sắp xếp.", "Correct, but it is <b>O(n)</b> and wastes the fact that the array is sorted."], { scan: true });
    push(1, zeros ? [`Lấy ${n} − ${a} = ${n - a} làm số dương? Sai`, `Take ${n} − ${a} = ${n - a} as the positives? Wrong`] : ["Số dương không phải lúc nào cũng là phần còn lại", "The positives are not always the rest"], [zeros ? `Như thế đã đếm nhầm ${zeros} số 0. Âm ở đầu, dương ở cuối, số 0 ở giữa: phải tìm <b>hai đường biên</b>.` : "Giữa âm và dương có thể có số 0, nên phải tìm <b>hai đường biên</b>.", zeros ? `That wrongly counts the ${zeros} zero${es(zeros)}. Negatives first, positives last, zeros between: we need <b>two borders</b>.` : "Zeros may sit between them, so we need <b>two borders</b>."], { neg: a, zero: true });
    const run = (S, at, t, ex, L) => { push(2, [`Tìm vị trí đầu tiên có giá trị ≥ ${t}`, `Find the first position with a value ≥ ${t}`], t === 0 ? ["Mọi số đứng trước vị trí đó là số âm. Lúc đầu, nó có thể ở <b>bất cứ đâu</b>.", "Every number before that position is negative. At first it can be <b>anywhere</b>."] : ["Từ vị trí đó tới cuối mảng là số dương. Lại tìm từ đầu, chỉ đổi 0 thành <b>1</b>.", "From that position to the end, all numbers are positive. The same search again, with 0 changed to <b>1</b>."], { ...ex, lo: 0, hi: n, lines: [L, 1] });
    S.forEach((q) => push(2, q.up ? [`Ở giữa là ${m(A[q.mid])} < ${t}: bỏ nửa trái`, `The middle is ${m(A[q.mid])} < ${t}: drop the left half`] : [`Ở giữa là ${m(A[q.mid])} ≥ ${t}: bỏ nửa phải`, `The middle is ${m(A[q.mid])} ≥ ${t}: drop the right half`], q.up ? ["Biên nằm <b>sau</b> số này.", "The border is <b>after</b> this number."] : ["Biên ở <b>ngay đây hoặc trước đó</b>.", "The border is <b>here or earlier</b>."], { ...ex, ...q, lines: q.up ? [2, 3, 4] : [2, 3, 5] })); };
    run(S0, a, 0, {}, 7);
    push(2, [`Biên thứ nhất ở vị trí ${a}: có ${a} số âm`, `The first border is at ${a}: ${a} negative${es(a)}`], [a ? `Các số từ vị trí 0 tới ${a - 1} đều âm.` : "Không có số nào đứng trước biên.", a ? (a === 1 ? "Only the number at position 0 is negative." : `The numbers from position 0 to ${a - 1} are all negative.`) : "No number stands before the border."], { neg: a, lines: [6, 7] });
    run(S1, b, 1, { neg: a }, 8);
    push(2, [`Biên thứ hai ở vị trí ${b}: ${n} − ${b} = ${n - b} số dương`, `The second border is at ${b}: ${n} − ${b} = ${n - b} positive${es(n - b)}`], [zv, ze], { ...full, lines: [6, 8] });
    end(a === n - b ? [`Hai bên bằng nhau: <b>${answer}</b>.`, `Both counts are equal: <b>${answer}</b>.`] : [`Số lớn hơn trong ${a} và ${n - b} là <b>${answer}</b>.`, `The larger of ${a} and ${n - b} is <b>${answer}</b>.`], [`Hai lần tìm nhị phân: <b>O(log n)</b> thời gian, O(1) bộ nhớ.`, `Two binary searches: <b>O(log n)</b> time, O(1) memory.`], ["Đếm trong mảng đã sắp xếp là <b>tìm đường biên</b>. Bài họ hàng: 34, 35.", "Counting in a sorted array means <b>finding a border</b>. Related: 34, 35."], { ...full, win: a > n - b ? 1 : a < n - b ? 2 : 3, lines: [9] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 14; const m = (v) => String(v).replace("-", "−"), sr = st.lo !== undefined;
    const C = cells("a", A.map(m), (_, i) => { const v = A[i]; if (sr) return i === st.mid ? "g1#" : i >= st.lo && i < st.hi ? "g0" : "line-"; if (st.scan) return "g1"; if (st.neg !== undefined && i < st.neg) return st.win & 1 ? "g2#" : "g3#"; if (st.pos !== undefined && i >= st.pos) return st.win & 2 ? "g2#" : "g4#"; if (st.zero && v === 0) return "red#"; return st.pos !== undefined || st.zero ? "line" : "g0"; }, { max: 52, h: 40 });
    const bar = (k, i, c) => { const x = Math.max(3, Math.min(W - 3, C.X(0) + (i - .5) * C.c)); g.line(k, x, C.y - 30, x, C.y + 26, { c, w: 3.4 }); };
    if (st.neg !== undefined && !st.zero) bar("b0", st.neg, "g3"); if (st.pos !== undefined && st.pos !== st.neg) bar("b1", st.pos, "g4");
    y += 4;
    if (sr) note("lg", st.mid === undefined ? ["xanh: biên còn có thể ở đây", "blue: the border may still be here"] : ["cam: ở giữa, xanh: vùng đang tìm", "orange: the middle, blue: still searched"], { size: 13 });
    if (st.zero) note("zz", ["đỏ: số 0, không được đếm", "red: zeros, not to be counted"], { size: 13 });
    if (st.neg !== undefined) note("ng", [`số âm: ${st.neg}`, `negatives: ${st.neg}`], { size: 15.5, bold: true, c: st.win & 1 ? "g2" : "g3" });
    if (st.pos !== undefined) note("ps", [`số dương: ${n - st.pos}`, `positives: ${n - st.pos}`], { size: 15.5, bold: true, c: st.win & 2 ? "g2" : "g4" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
