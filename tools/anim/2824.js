const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2824, Count Pairs Whose Sum is Less than Target. Pairs have no order, so sort first; when the smallest plus the largest is below the target, the smallest pairs with everything in between, and a whole batch is counted at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers from -5 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -1, 1, 5, 2, 0], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-6, 2, 5, -2, -7, -1, 3], -2] },
    ex1: { name: ["Không cặp nào", "No pair at all"], input: [[10, 20, 30], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(-5, 9)), r(0, 9)];
  },
  code: [
    "a = sorted(nums)",
    "lo, hi, count = 0, len(a) - 1, 0",
    "while lo < hi:",
    "    if a[lo] + a[hi] < target:",
    "        count += hi - lo",
    "        lo += 1",
    "    else:",
    "        hi -= 1",
    "return count",
  ],

  record([A, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let brute = 0, le = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (A[i] + A[j] < T) brute++; if (A[i] + A[j] <= T) le++; }
    const I = A.map((_, i) => i), O = [...I].sort((a, b) => A[a] - A[b] || a - b), v = O.map((i) => A[i]), all = n * (n - 1) / 2, par = (x) => (x < 0 ? `(${num(x)})` : num(x)), sg = (a, b) => `${num(a)} ${b < 0 ? "−" : "+"} ${num(Math.abs(b))} = ${num(a + b)}`;
    push(0, [`Đếm các cặp có tổng nhỏ hơn ${num(T)}`, `Count the pairs with a sum below ${numE(T)}`], [`Mỗi cặp gồm hai số ở hai vị trí khác nhau. Tổng phải <b>nhỏ hơn hẳn</b> ${num(T)}.`, `A pair is two numbers at different positions. The sum must be <b>strictly less</b> than ${numE(T)}.`], { o: I });
    push(0, [`Đáp án: ${brute} cặp`, `The answer: ${brute} pair${es(brute)}`], [`Trong tất cả ${all} cặp có <b>${brute}</b> cặp thỏa.`, `Out of all ${all} pair${es(all)}, <b>${brute}</b> qualif${brute === 1 ? "ies" : "y"}.`], { o: I, c: brute });
    push(1, ["Thử từng cặp một?", "Try every pair?"], le > brute ? [`Có ${all} cặp, với 50 số là <b>1.225 cặp</b>. Và coi chừng dấu: đếm cả tổng <b>bằng</b> ${num(T)} thì ra ${le}, sai.`, `That is ${all} pairs, or <b>1,225</b> for 50 numbers. And mind the sign: also counting sums <b>equal</b> to ${numE(T)} gives ${le}, wrong.`] : [`Có ${all} cặp, với 50 số là <b>1.225 cặp</b>. Mỗi cặp phải tính một lần, dù nhiều cặp rõ ràng cùng một kết quả.`, `That is ${all} pair${es(all)}, or <b>1,225</b> for 50 numbers. Each one is computed separately, though many obviously give the same verdict.`], { o: I });
    push(1, ["Sắp xếp thì đếm được cả loạt", "Sorted, whole batches can be counted"], ["Cặp không có thứ tự nên sắp xếp không làm đổi số cặp. Nếu số nhỏ cộng số <b>lớn nhất</b> còn chưa tới ngưỡng, thì cộng với <b>số nào ở giữa</b> cũng thế.", "Pairs have no order, so sorting keeps their number. If the small one plus the <b>largest</b> is below the target, so is the small one plus <b>anything in between</b>."], { o: I });
    push(2, ["Sắp xếp từ nhỏ tới lớn", "Sort from small to large"], ["Đặt <b>lo</b> ở đầu nhỏ, <b>hi</b> ở đầu lớn.", "Put <b>lo</b> at the small end and <b>hi</b> at the large end."], { o: O, lo: 0, hi: n - 1, c: 0, lines: [0, 1] });
    let lo = 0, hi = n - 1, answer = 0; while (lo < hi) { const q = v[lo] + v[hi], ok = q < T; if (ok) answer += hi - lo; push(2, ok ? [`${sg(v[lo], v[hi])} < ${num(T)}: đếm ${hi - lo} cặp`, `${sg(v[lo], v[hi])} < ${numE(T)}: count ${hi - lo} pair${es(hi - lo)}`] : [`${sg(v[lo], v[hi])}${q === T ? ", không nhỏ hơn" : " >"} ${num(T)}: bỏ ${num(v[hi])}`, `${sg(v[lo], v[hi])}${q === T ? ", not below" : " >"} ${numE(T)}: drop ${numE(v[hi])}`], ok ? [`${num(v[lo])} ghép được với ${hi - lo === 1 ? "số còn lại" : `cả ${hi - lo} số còn lại bên phải`}. Tổng cộng <b>${answer}</b>. Xong số ${num(v[lo])}.`, `${numE(v[lo])} works with ${hi - lo === 1 ? "the one number left" : `all ${hi - lo} numbers left on its right`}. Total <b>${answer}</b>. We are done with ${numE(v[lo])}.`] : ["Nó quá lớn ngay cả với <b>số nhỏ nhất</b> còn lại, nên không ghép được với ai.", "It is too large even for the <b>smallest</b> number left, so it pairs with nobody."], { o: O, lo, hi, c: answer, ok, no: !ok, lines: ok ? [2, 3, 4, 5] : [2, 3, 6, 7] }); if (ok) lo++; else hi--; }
    if (answer !== brute) throw new Error("recorded run differs from trying every pair");
    end([`<b>${answer}</b> cặp.`, `<b>${answer}</b> pair${es(answer)}.`], ["Sắp xếp <b>O(n log n)</b>, rồi mỗi bước bỏ hẳn một số nên chỉ đi một lượt O(n).", "Sorting takes <b>O(n log n)</b>; after that each step drops one number for good, a single O(n) pass."], ["Đếm cặp theo tổng? Sắp xếp rồi đi <b>hai con trỏ</b>, đếm cả loạt. Bài 259 làm như vậy với bộ ba.", "Counting pairs by their sum? Sort, then use <b>two pointers</b> and count in batches. Problem 259 does this with triples."], { o: O, c: answer, lines: [8] });
    return { answer, steps, A, n, T };
  },

  draw(st, g, { A, n, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (x) => String(x).replace("-", "−"), c = Math.min(50, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, yy = 44, act = st.lo !== undefined, b = c - 5;
    A.forEach((x, i) => { const p = st.o.indexOf(i), out = act && (p < st.lo || p > st.hi), s = !act ? "g0" : out ? "line-" : st.ok ? (p === st.lo ? "g1#" : "g2#") : st.no ? (p === st.hi ? "red#" : p === st.lo ? "g1#" : "g0") : p === st.lo || p === st.hi ? "g1" : "g0"; g.box("a" + i, X(p), yy, b, 38, { t: M(x), size: Math.min(18, (b - 6) / Math.max(2, M(x).length) * 1.7), bold: true, r: 7, ...look(s) }); });
    if (act) { g.text("lo", X(st.lo), yy - 30, "lo", { size: 15, bold: true, c: "g1" }); g.text("hi", X(st.hi), yy - 30, "hi", { size: 15, bold: true, c: st.no ? "red" : "g1" }); } if (act && st.ok) { const a = X(st.lo + 1) - b / 2, z = X(st.hi) + b / 2; g.line("br", a, yy + 27, z, yy + 27, { c: "g2", w: 3 }); g.text("bt", Math.max(34, Math.min(W - 34, (a + z) / 2)), yy + 42, [`+${st.hi - st.lo} cặp`, `+${st.hi - st.lo} pair${st.hi - st.lo === 1 ? "" : "s"}`], { size: 14, bold: true, c: "g2" }); }
    y = yy + 60; note("t", [`ngưỡng: ${M(T)}`, `target: ${M(T)}`], { size: 14.5, c: "ink" });
    note("c", st.c === undefined ? [" ", " "] : [`số cặp: ${st.c}`, `pairs: ${st.c}`], { size: 17, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
