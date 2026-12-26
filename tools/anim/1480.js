const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1480, Running Sum of 1d Array. The sum up to here is the sum up to the previous place plus one more number. Reuse it instead of adding from the start. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers from −9 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 10, 1]] },
    ex1: { name: ["Có số âm", "With negatives"], input: [[4, -6, 0, 5]] },
    ex2: { name: ["Một số", "One number"], input: [[-5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(-9, 9))];
  },
  code: [
    "for i in range(1, len(nums)):",
    "    nums[i] += nums[i - 1]    # sum up to i - 1",
    "return nums",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = [A[0]], toy = n <= 8, N = (v) => num(v).replace("-", "−"), E = (v) => numE(v).replace("-", "−"); for (let i = 1; i < n; i++) answer.push(answer[i - 1] + A[i]);
    if (answer.some((v, i) => A.slice(0, i + 1).reduce((a, b) => a + b, 0) !== v)) throw new Error("differs from adding from the start"); const slow = n * (n - 1) / 2;
    push(0, ["Tổng từ đầu tới mỗi vị trí", "The sum from the start up to each place"], ["Ô thứ i của kết quả là tổng <b>mọi số từ đầu tới i</b>.", "Cell i of the result is the sum of <b>all numbers from the start up to i</b>."]);
    push(0, [`Tổng cuối cùng: ${N(answer[n - 1])}`, `The last sum: ${E(answer[n - 1])}`], ["Hàng dưới là đáp án.", "The lower row is the answer."], { upto: n - 1 });
    push(1, ["Mỗi vị trí cộng lại từ đầu?", "Add from the start for every place?"], [n > 1 ? `Mất <b>${num(slow)}</b> phép cộng cho ${num(n)} số. Với 1.000 số là gần 500.000 phép.` : "Một số thì không cần cộng. Nhưng với 1.000 số là gần <b>500.000</b> phép cộng.", n > 1 ? `That takes <b>${numE(slow)}</b> addition${es(slow)} for ${numE(n)} numbers. For 1,000 numbers it is nearly 500,000.` : "One number needs no addition. But 1,000 numbers would take nearly <b>500,000</b>."], n > 1 ? { again: n - 1 } : {});
    push(1, ["Tổng trước đó đã có sẵn", "The sum before it is already known"], [`Tổng mới = <b>tổng ngay trước</b> + số ở đây. Mỗi ô một phép cộng, tổng cộng <b>${num(n - 1)}</b>.`, `New sum = <b>the sum just before</b> + this number. One addition per cell, <b>${numE(n - 1)}</b> in all.`]);
    if (toy) { push(2, [`Ô đầu tiên giữ nguyên: ${N(A[0])}`, `The first cell stays ${E(A[0])}`], ["Trước nó không có gì để cộng.", "There is nothing before it."], { upto: 0, now: 0 });
      for (let i = 1; i < n; i++) push(2, [`${N(answer[i - 1])} + ${A[i] < 0 ? "(" + N(A[i]) + ")" : N(A[i])} = ${N(answer[i])}`, `${E(answer[i - 1])} + ${A[i] < 0 ? "(" + E(A[i]) + ")" : E(A[i])} = ${E(answer[i])}`], [`Tổng tới ô ${num(i - 1)}, cộng thêm số ở ô ${num(i)}.`, `The sum up to cell ${numE(i - 1)} plus the number in cell ${numE(i)}.`], { upto: i, now: i, lines: [0, 1] }); }
    else push(2, ["Cộng dồn từ trái sang", "Add along from the left"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [0, 1] });
    end([`Tổng cuối cùng là <b>${N(answer[n - 1])}</b>.`, `The last sum is <b>${E(answer[n - 1])}</b>.`], ["Mỗi số một phép cộng: <b>O(n)</b>. Ghi ngay vào mảng cũ thì chỉ thêm O(1) bộ nhớ.", "One addition per number: <b>O(n)</b>. Written into the same array, it needs only O(1) extra memory."], ["Đây là <b>tổng tiền tố</b>. Có nó rồi, tổng một đoạn bất kỳ chỉ là <b>một phép trừ</b>, như bài 303 và 560.", "This is a <b>prefix sum</b>. With it, the sum of any stretch is <b>one subtraction</b>, as in problems 303 and 560."], { upto: n - 1 });
    return { answer, steps, A, n, toy };
  },

  draw(st, g, { A, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      const f = (v) => String(v).replace("-", "−"), i = st.now;
      note("h1", ["mảng đã cho", "the array"], { size: 13 });
      const R = cells("a", A.map(f), (v, k) => (k === i ? "g1#" : st.again !== undefined ? "red" : "g0"), { h: 38, max: 54 });
      y += 34;
      const U = cells("s", answer.map((v, k) => (st.upto !== undefined && k <= st.upto ? f(v) : "")), (v, k) => (k === i ? "g2#" : i && k === i - 1 ? "g3#" : st.upto !== undefined && k <= st.upto ? "g2" : "line~"), { idx: false, h: 38, max: 54 });
      if (i !== undefined) { g.line("d", R.X(i), R.y + 43, R.X(i), U.y - 23, { c: "g1", w: 2.2, arrow: true }); if (i) g.line("l", U.X(i - 1) + 4, U.y + 23, U.X(i) - 4, U.y + 23, { c: "g3", w: 2.2, bend: -10, arrow: true }); }
      y += 14; note("h2", ["tổng tới từng ô", "sum up to each cell"], { size: 13 });
    }
    if (st.done) ans(answer.length <= 7 ? "[" + answer.map((v) => String(v).replace("-", "−")).join(", ") + "]" : answer.length + " …");
    g.text("floor", 0, y, "");
  },
};
