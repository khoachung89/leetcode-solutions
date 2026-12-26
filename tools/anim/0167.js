const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 167, Two Sum II - Input Array Is Sorted. In a sorted array, a sum that is too small rules out the smallest number and a sum that is too large rules out the largest. Two pointers close in from both ends. Viewers play, pause, step or scrub, switch language, change speed and try random sorted arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 4, 8, 9, 12, 15], 17] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 7, 11, 15], 9] },
    ex1: { name: ["Có số âm", "With negatives"], input: [[-10, -8, -2, 1, 2, 5, 6], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    for (;;) { const A = arr(r(4, 9), () => r(-9, 20)).sort((a, b) => a - b), i = r(0, A.length - 2), j = r(i + 1, A.length - 1), t = A[i] + A[j]; let k = 0; for (let a = 0; a < A.length; a++) for (let b = a + 1; b < A.length; b++) if (A[a] + A[b] === t) k++; if (k === 1) return [A, t]; }
  },
  code: [
    "lo, hi = 0, len(numbers) - 1",
    "while lo < hi:",
    "    s = numbers[lo] + numbers[hi]",
    "    if s == target: return [lo + 1, hi + 1]",
    "    if s < target: lo += 1",
    "    else: hi -= 1",
  ],

  record([A, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, toy = n <= 10 && A.every((v) => Math.abs(v) < 1000), S = [], P = (x) => (x < 0 ? `(${num(x)})` : num(x));
    let lo = 0, hi = n - 1; while (lo < hi) { const s = A[lo] + A[hi]; S.push({ lo, hi, s }); if (s === T) break; if (s < T) lo++; else hi--; }
    const answer = [lo + 1, hi + 1];
    // Independent check: every pair, counting them for the trap.
    let tried = 0, plain = null; for (let i = 0; i < n && !plain; i++) for (let j = i + 1; j < n && !plain; j++) { tried++; if (A[i] + A[j] === T) plain = [i + 1, j + 1]; } if (String(plain) !== String(answer)) throw new Error("differs from every pair");
    push(0, [`Hai số nào cộng lại bằng ${num(T)}?`, `Which two numbers add up to ${numE(T)}?`], ["Mảng <b>đã sắp xếp</b>. Trả về hai vị trí, đếm từ 1. Chỉ được dùng thêm O(1) bộ nhớ.", "The array is <b>sorted</b>. Return the two positions, counted from 1. Only O(1) extra memory is allowed."]);
    push(0, [`Vị trí ${num(answer[0])} và ${num(answer[1])}`, `Positions ${numE(answer[0])} and ${numE(answer[1])}`], [`${num(A[lo])} + ${P(A[hi])} = <b>${num(T)}</b>.`, `${numE(A[lo])} + ${P(A[hi])} = <b>${numE(T)}</b>.`], { hit: true });
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`Ở đây mất ${num(tried)} lần thử. Với 30.000 số có tới <b>450 triệu</b> cặp. Bảng băm như bài 1 thì nhanh, nhưng tốn O(n) bộ nhớ.`, `Here that takes ${numE(tried)} ${tried === 1 ? "try" : "tries"}. With 30,000 numbers there are <b>450 million</b> pairs. A hash map, as in problem 1, is fast but takes O(n) memory.`]);
    push(1, ["Một tổng loại được cả một số", "One sum rules out a whole number"], ["Lấy số nhỏ nhất cộng số lớn nhất. <b>Thiếu</b> thì số nhỏ nhất hết hy vọng, <b>thừa</b> thì số lớn nhất hết hy vọng.", "Add the smallest and the largest. <b>Too little</b>: the smallest has no hope. <b>Too much</b>: the largest has no hope."], { ends: true });
    if (!toy) push(2, ["Hai đầu tiến vào giữa", "The two ends close in"], [`${num(S.length)} lần cộng.`, `${numE(S.length)} sum${es(S.length)}.`], { lines: [1, 2, 3, 4, 5] });
    else {
      push(2, ["lo ở đầu, hi ở cuối", "lo at the start, hi at the end"], ["Đáp án luôn nằm từ lo tới hi.", "The answer always lies from lo to hi."], { lo: 0, hi: n - 1, lines: [0] });
      for (const q of S) { const a = A[q.lo], b = A[q.hi], d = Math.abs(q.s - T), eq = q.s === T, low = q.s < T; push(2, eq ? [`${num(a)} + ${P(b)} = ${num(T)}: tìm thấy`, `${numE(a)} + ${P(b)} = ${numE(T)}: found`] : low ? [`Tổng ${num(q.s)}, thiếu ${num(d)}: bỏ ${num(a)}`, `Sum ${numE(q.s)}, ${numE(d)} short: drop ${numE(a)}`] : [`Tổng ${num(q.s)}, thừa ${num(d)}: bỏ ${num(b)}`, `Sum ${numE(q.s)}, ${numE(d)} over: drop ${numE(b)}`], eq ? ["Vị trí đếm từ 1 nên cộng thêm 1 vào lo và hi.", "Positions count from 1, so add 1 to lo and hi."] : low ? [`${num(b)} là số lớn nhất còn lại mà vẫn không đủ, nên ${num(a)} <b>không thể</b> có trong đáp án.`, `Even ${numE(b)}, the largest left, is not enough, so ${numE(a)} <b>cannot</b> be in the answer.`] : [`${num(a)} là số nhỏ nhất còn lại mà vẫn thừa, nên ${num(b)} <b>không thể</b> có trong đáp án.`, `Even ${numE(a)}, the smallest left, is too much, so ${numE(b)} <b>cannot</b> be in the answer.`], { ...q, go: true, hit: eq, drop: eq ? -1 : low ? q.lo : q.hi, lines: eq ? [1, 2, 3] : low ? [1, 2, 4] : [1, 2, 5] }); }
    }
    end([`<b>[${num(answer[0])}, ${num(answer[1])}]</b>.`, `<b>[${numE(answer[0])}, ${numE(answer[1])}]</b>.`], ["Mỗi lần cộng bỏ được một số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Each sum drops one number: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Mảng đã sắp xếp và tìm một cặp? Cho <b>hai con trỏ đi từ hai đầu</b>. Bài 15 dùng lại đúng bước này.", "A sorted array and a pair to find? Send <b>two pointers in from the ends</b>. Problem 15 reuses exactly this step."], { hit: true });
    return { answer, steps, A, T, n, toy, at: [lo, hi] };
  },

  draw(st, g, { A, T, n, toy, at, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const neg = (v) => String(v).replace("-", "−");
    if (!toy) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else {
      y += 4;
      const live = st.lo !== undefined, R = cells("a", A.map(neg), (v, i) => (st.hit && at.includes(i) ? "g2#" : live && (i < st.lo || i > st.hi) ? "line-" : i === st.drop ? "red#" : st.go && (i === st.lo || i === st.hi) || st.ends && (i === 0 || i === n - 1) ? "g1" : "g0"), { base: 1, h: 38, max: 50 });
      if (live) { g.tag("lo", R.X(st.lo), R.y + 43, R.y + 58, "lo", "g3"); g.tag("hi", R.X(st.hi), R.y + 43, R.y + 58, "hi", "g3"); }
      y = R.y + 88;
      if (st.go) {
        const w = Math.min(66, (W - 60) / 4), c = st.hit ? "g2" : "red", x = (i) => W / 2 + (i - 1) * (w + 26);
        [[neg(A[st.lo]), "g1"], [neg(A[st.hi]), "g1"], [neg(st.s), c]].forEach(([t, k], i) => g.box("f" + i, x(i), y + 8, w, 36, { t, size: 17, bold: true, r: 7, c: k, ink: st.hit && i === 2 ? undefined : "ink", fill: st.hit && i === 2 ? "solid" : "tint" }));
        g.text("p", (x(0) + x(1)) / 2, y + 8, "+", { size: 18, bold: true }); g.text("e", (x(1) + x(2)) / 2, y + 8, "=", { size: 18, bold: true });
      }
      y += 34;
      g.text("tg", W / 2, y + 8, g.t(["cần tổng ", "target "]) + neg(T), { size: 14.5, bold: true, c: "g2" });
      y += 24;
    }
    if (st.done) ans(`[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
