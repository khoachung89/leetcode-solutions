const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2016, Maximum Difference Between Increasing Elements. For each element the best partner on its left is the smallest value seen so far, so one running minimum turns all pairs into a single pass. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 3, 6, 1, 5, 2, 4]] },
    ex1: { name: ["Chỉ giảm dần", "Only going down"], input: [[9, 4, 3, 2]] },
    ex2: { name: ["Toàn số bằng nhau", "All equal"], input: [[5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 8), () => r(1, 12))];
  },
  code: [
    ["tốt nhất = −1,     thấp nhất = nums[0]", "best = −1,     lowest = nums[0]"],
    ["với x trong nums[1:]:", "for x in nums[1:]:"],
    ["    nếu x > thấp nhất:", "    if x > lowest:"],
    ["        tốt nhất = max(tốt nhất, x − thấp nhất)", "        best = max(best, x − lowest)"],
    ["    không thì thấp nhất = x", "    else lowest = x"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let answer = -1, lo = 0, bp = null; for (let j = 1; j < n; j++) { const q = { j, x: A[j], lo, lv: A[lo] }; if (A[j] > A[lo]) { q.d = A[j] - A[lo]; q.up = q.d > answer; if (q.up) { answer = q.d; bp = [lo, j]; } } else { q.eq = A[j] === A[lo]; lo = j; q.nl = j; } q.best = answer; q.bp = bp; S.push(q); }
    let plain = -1; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i] < A[j]) plain = Math.max(plain, A[j] - A[i]); if (plain !== answer) throw new Error("recorded run differs from trying every pair");
    const mx = Math.max(...A), mn = Math.min(...A), im = A.indexOf(mx), il = A.lastIndexOf(mn), wide = mx - mn, s = (x) => (x < 0 ? "−1" : num(x)), sE = (x) => (x < 0 ? "−1" : numE(x)), none = { j: -1, lo: -1, bp: null };
    push(0, ["Số nhỏ đứng trước, số lớn đứng sau", "A smaller number first, a larger one later"], ["Chọn hai vị trí i < j với nums[i] < nums[j] sao cho hiệu <b>lớn nhất</b>. Không có cặp nào thì trả về −1.", "Pick positions i < j with nums[i] < nums[j] and the <b>largest</b> difference. If there is no such pair, return −1."], none);
    push(0, [`Đáp án: ${s(answer)}`, `The answer: ${sE(answer)}`], bp ? [`Từ ${num(A[bp[0]])} lên ${num(A[bp[1]])}: ${num(A[bp[1]])} − ${num(A[bp[0]])} = <b>${num(answer)}</b>.`, `From ${numE(A[bp[0]])} up to ${numE(A[bp[1]])}: ${numE(A[bp[1]])} − ${numE(A[bp[0]])} = <b>${numE(answer)}</b>.`] : ["Không số nào lớn hơn một số đứng trước nó.", "No number is larger than one before it."], { ...none, bp });
    push(1, ["Lấy lớn nhất trừ nhỏ nhất?", "Take the largest minus the smallest?"], wide === 0 ? ["Ra 0, nhưng hai số phải <b>khác nhau</b>: 0 không được tính.", "That gives 0, but the two numbers must <b>differ</b>: 0 does not count."] : wide !== answer ? [`${num(mx)} − ${num(mn)} = <b>${num(wide)}</b>, nhưng ${num(mx)} đứng <b>trước</b> ${num(mn)}. Thứ tự này không được phép.`, `${numE(mx)} − ${numE(mn)} = <b>${numE(wide)}</b>, but ${numE(mx)} comes <b>before</b> ${numE(mn)}. That order is not allowed.`] : ["Ở đây tình cờ đúng, vì số nhỏ nhất đứng trước số lớn nhất. Thường thì <b>không</b> như vậy.", "It works here by luck, as the smallest comes before the largest. In general that is <b>not</b> so."], { ...none, bad: wide !== answer ? [im, il] : null });
    push(1, ["Cố định số đứng sau", "Fix the later number"], ["Với mỗi số, bạn ghép tốt nhất là <b>số nhỏ nhất bên trái nó</b>. Đi từ trái sang thì chỉ cần nhớ đúng một số đó.", "For each number the best partner is the <b>smallest one on its left</b>. Going from the left, that is all there is to remember."], none);
    push(2, [`Bắt đầu: thấp nhất là ${num(A[0])}`, `Start: the lowest is ${numE(A[0])}`], ["Chưa có cặp nào, tốt nhất = −1.", "No pair yet, so best = −1."], { ...none, lo: 0, g: 1, best: -1, lines: [0] });
    for (const q of S) push(2, q.d ? [`${num(q.x)} − ${num(q.lv)} = ${num(q.d)}`, `${numE(q.x)} − ${numE(q.lv)} = ${numE(q.d)}`] : q.eq ? [`${num(q.x)} bằng số thấp nhất: không tính`, `${numE(q.x)} equals the lowest: no pair`] : [`${num(q.x)} là số thấp nhất mới`, `${numE(q.x)} is the new lowest`], q.d ? (q.up ? [`Tốt nhất tới giờ: <b>${num(q.best)}</b>.`, `The best so far: <b>${numE(q.best)}</b>.`] : [`Không hơn ${num(q.best)}, giữ nguyên.`, `Not better than ${numE(q.best)}, so keep that.`]) : q.eq ? ["Hiệu bằng 0 thì chưa phải là tăng.", "A difference of 0 is not an increase."] : [`Từ đây các số sau ghép với <b>${num(q.x)}</b> thì lợi hơn.`, `From here on, pairing with <b>${numE(q.x)}</b> pays off more.`], { j: q.j, lo: q.nl ?? q.lo, d: q.d || 0, up: q.up, bp: null, g: 1, best: q.best, lines: q.d ? [1, 2, 3] : [1, 4] });
    end(answer < 0 ? ["Không có cặp nào tăng: <b>−1</b>.", "There is no increasing pair: <b>−1</b>."] : [`Hiệu lớn nhất: <b>${num(answer)}</b>.`, `The largest difference: <b>${numE(answer)}</b>.`], ["Một lượt đi: <b>O(n)</b> thời gian, O(1) bộ nhớ. Thử mọi cặp là O(n²).", "One pass: <b>O(n)</b> time, O(1) memory. Trying every pair is O(n²)."], ["Tìm cặp tốt nhất có thứ tự: cố định bên phải, <b>nhớ giá trị nhỏ nhất bên trái</b>. Giống bài 121, mua bán cổ phiếu một lần.", "For the best ordered pair, fix the right side and <b>remember the smallest on the left</b>. Same as 121, buying and selling a stock once."], { ...none, bp, g: 1, best: answer, lines: [5] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 24; const pr = st.bp || (st.d ? [st.lo, st.j] : st.bad), col = st.bad ? "red" : st.bp ? "g2" : st.up ? "g2" : "g1";
    const R = bars("a", A, 120, (v, i) => (st.bad && st.bad.includes(i) ? "red#" : st.bp && st.bp.includes(i) ? "g2#" : i === st.lo ? "g3#" : i === st.j ? "g1#" : st.g && st.j >= 0 && i < st.j ? "soft" : "g0"), { max: 46, idx: true });
    if (pr) { const [a, b] = pr, lo = A[a] < A[b] ? a : b, hi = lo === a ? b : a, side = hi > lo ? -1 : 1, x = R.X(hi) + side * R.c / 2; if (st.bad ? hi !== lo : true) { g.line("lv", R.X(lo) + (hi > lo ? 1 : -1) * R.c / 2, R.Y(A[lo]), x, R.Y(A[lo]), { c: col, w: 2, dash: true, layer: 2 }); g.line("ar", x, R.Y(A[lo]), x, R.Y(A[hi]), { c: col, w: 3, arrow: true, layer: 2 }); g.text("df", R.X(hi), R.Y(A[hi]) - 13, String(A[hi] - A[lo]), { size: 16, bold: true, c: col }); } }
    if (st.g && !st.done) { note("l", [`thấp nhất bên trái: ${A[st.lo]}`, `lowest on the left: ${A[st.lo]}`], { size: 15, bold: true, c: "g3" }); note("b", [`tốt nhất: ${st.best < 0 ? "−1" : st.best}`, `best: ${st.best < 0 ? "−1" : st.best}`], { size: 16, bold: true, c: "g2" }); }
    if (st.done) ans(answer < 0 ? "−1" : String(answer));
    g.text("floor", 0, y, "");
  },
};
