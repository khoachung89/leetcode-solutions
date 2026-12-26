const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3427, Sum of Variable Length Subarrays. The sum of a stretch is the difference of two prefix sums, so one pass builds the prefix sums and one more pass adds up every stretch. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 1]] },
    ex1: { name: ["Luôn chạm đầu mảng", "Every stretch reaches the start"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 5))];
  },
  code: [
    "prefix = [0]",
    "for x in nums:",
    "    prefix.append(prefix[-1] + x)",
    "total = 0",
    "for i, x in enumerate(nums):",
    "    start = max(0, i - x)",
    "    total += prefix[i + 1] - prefix[start]",
    "return total",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [0]; for (const x of A) P.push(P.at(-1) + x);
    const from = A.map((x, i) => Math.max(0, i - x)), S = A.map((x, i) => P[i + 1] - P[from[i]]), answer = S.reduce((a, b) => a + b, 0);
    let plain = 0, wrong = 0; A.forEach((x, i) => { for (let j = i; j >= 0 && j >= i - x; j--) plain += A[j]; for (let j = i; j >= 0 && j > i - x; j--) wrong += A[j]; });
    if (plain !== answer) throw new Error("prefix sums differ from adding by hand");
    let li = n - 1; for (let i = n - 1; i >= 0; i--) if (i - A[i] >= 0) { li = i; break; }
    const lost = li - A[li] >= 0;
    push(0, ["Mỗi vị trí kéo theo một đoạn", "Every position brings a stretch"], [`Đoạn của i kết thúc tại i và bắt đầu lùi về trước <b>nums[i]</b> bước, không vượt quá đầu mảng. Ở đây i = ${li}, lùi ${num(A[li])} bước.`, `The stretch of i ends at i and starts <b>nums[i]</b> steps earlier, never before the start of the array. Here i = ${li}, going back ${numE(A[li])} step${es(A[li])}.`], { i: li });
    push(0, [`Cộng mọi đoạn: ${num(answer)}`, `All the stretches add up to ${numE(answer)}`], ["Hàng dưới là tổng của từng đoạn. Đáp án là <b>tổng của hàng đó</b>.", "The lower row holds the sum of each stretch. The answer is <b>the total of that row</b>."], { i: -1, k: n, tot: answer });
    push(1, wrong === answer ? ["nums[i] không phải độ dài", "nums[i] is not the length"] : [`Coi nums[i] là độ dài: ra ${num(wrong)}, sai`, `Taking nums[i] as the length gives ${numE(wrong)}, wrong`], [`Lùi x bước thì đoạn có tới <b>x + 1</b> số, vì tính cả số ở vị trí i. ${lost ? "Coi x là độ dài thì <b>thiếu mất ô đỏ</b>." : "Ở đây các đoạn đều chạm đầu mảng nên không lộ."}`, `Going back x steps covers up to <b>x + 1</b> numbers, because position i counts too. ${lost ? "Taking x as the length <b>loses the red cell</b>." : "Here every stretch reaches the start, so it does not show."}`], { i: li, miss: 1 });
    push(1, ["Cộng tay thì lặp lại nhiều", "Adding by hand repeats work"], ["Các đoạn đè lên nhau, cộng từng số tốn tới <b>O(n²)</b>. Ý chính: tổng một đoạn = <b>tổng dồn ở mép phải − tổng dồn ở mép trái</b>.", "The stretches overlap, so adding number by number costs up to <b>O(n²)</b>. Key idea: the sum of a stretch = <b>the running total at its right edge − the one at its left edge</b>."], { i: -1 });
    push(2, ["Tính sẵn các tổng dồn", "Prepare the running totals"], ["Số đặt ở mỗi <b>vạch ngăn</b> là tổng của mọi số bên trái vạch. Vạch đầu tiên là 0.", "The number at each <b>border</b> is the sum of everything to its left. The first border has 0."], { i: -1, p: 1, k: 0, tot: 0, lines: [0, 1, 2, 3] });
    let tot = 0; for (let i = 0; i < n; i++) { tot += S[i]; const a = P[i + 1], b = P[from[i]]; push(2, [`i = ${i}: ${num(a)} − ${num(b)} = ${num(S[i])}`, `i = ${i}: ${numE(a)} − ${numE(b)} = ${numE(S[i])}`], [`${i - A[i] < 0 ? `Lùi ${num(A[i])} bước là quá đầu mảng, nên bắt đầu từ 0.` : `Lùi ${num(A[i])} bước, bắt đầu từ ${from[i]}.`} Tổng chung: <b>${num(tot)}</b>.`, `${i - A[i] < 0 ? `Going back ${numE(A[i])} step${es(A[i])} would leave the array, so start at 0.` : `Going back ${numE(A[i])} step${es(A[i])}, start at ${from[i]}.`} Total so far: <b>${numE(tot)}</b>.`], { i, p: 1, k: i + 1, tot, lines: [4, 5, 6] }); }
    end([`Tổng của mọi đoạn: <b>${num(answer)}</b>.`, `The sum of all the stretches: <b>${numE(answer)}</b>.`], ["Dựng tổng dồn một lượt, trừ một lượt: <b>O(n)</b> thời gian, O(n) bộ nhớ.", "One pass for the running totals, one for the subtractions: <b>O(n)</b> time, O(n) memory."], ["Phải hỏi tổng của <b>nhiều đoạn liền nhau</b>? Dựng tổng dồn trước, mỗi câu hỏi chỉ còn một phép trừ. Giống bài 303.", "Many questions about <b>sums of contiguous stretches</b>? Build prefix sums first, then each question is one subtraction. Like problem 303."], { i: -1, p: 1, k: n, tot: answer, lines: [7] });
    return { answer, steps, A, P, S, from };
  },

  draw(st, g, { A, P, S, from, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = A.length, i = st.i, v0 = i >= 0 ? A[i] : 0, lo = i >= 0 ? from[i] : -1, c = Math.min(54, (W - 10) / (n + 1));
    note("la", "nums", { size: 13, c: "soft" });
    const R = cells("a", A, (v, j) => (i >= 0 && j >= lo && j <= i ? (j === i ? "g1#" : st.miss && j === i - v0 ? "red#" : "g1") : "g0"), { max: c, w: c * n + 1, h: 40 });
    if (st.p) { note("lp", ["tổng dồn, đặt tại vạch ngăn", "running totals, one per border"], { size: 13, c: "soft" }); const yy = y + 18, B = (j) => R.X(0) - c / 2 + j * c; P.forEach((v, j) => { const hot = i >= 0 && (j === i + 1 || j === lo); g.box("p" + j, B(j), yy, c - 6, 30, { t: v, size: Math.min(16, (c - 12) / String(v).length * 1.75), bold: true, r: 6, c: hot ? (j === lo ? "red" : "g2") : "line", fill: hot ? "tint" : "pane", ink: "ink", on: hot }); }); y += 42; }
    if (st.k !== undefined) { note("ls", ["tổng của từng đoạn", "sum of each stretch"], { size: 13, c: "soft" }); cells("s", S.map((v, j) => (j < st.k ? v : "")), (v, j) => (j < st.k ? (j === i ? "g2#" : "g2") : "line~"), { max: c, w: c * n + 1, h: 34, idx: false }); if (!st.done) note("tt", [`tổng chung: ${st.tot}`, `total: ${st.tot}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
