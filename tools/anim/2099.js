const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2099, Find Subsequence of Length K With the Largest Sum. A subsequence may skip anything, so any k positions are allowed: take the positions of the k largest values, then put those positions back in rising order. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, -1, 9, 2, 7, 3], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, -2, 3, 4], 3] },
    ex1: { name: ["Có số bằng nhau", "With equal values"], input: [[7, -1, 7, -1, 7], 2] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 7); return [arr(n, () => r(-9, 20)), r(2, 4)];
  },
  code: [
    "top = sorted(range(len(nums)), key=lambda i: -nums[i])",
    "top = top[:k]",
    "return [nums[i] for i in sorted(top)]",
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ord = A.map((_, i) => i).sort((a, b) => A[b] - A[a] || a - b), top = ord.slice(0, K), back = [...top].sort((a, b) => a - b), answer = back.map((i) => A[i]);
    const dp = [0, ...Array(K).fill(-Infinity)];
    for (const v of A) for (let j = K; j > 0; j--) dp[j] = Math.max(dp[j], dp[j - 1] + v);
    const sum = answer.reduce((a, v) => a + v, 0);
    if (answer.length !== K || sum !== dp[K]) throw new Error("recorded run differs from the best sum");
    const ways = (() => { let c = 1; for (let i = 0; i < Math.min(K, n - K); i++) c = c * (n - i) / (i + 1); return Math.round(c); })();
    const list = (ids, f) => ids.slice(0, 8).map((i) => f(A[i])).join(", "), mixed = top.some((v, i) => v !== back[i]), txt = A.map(num);
    push(0, [`Chọn ${K} số để tổng lớn nhất`, `Pick ${K} number${es(K)} with the largest sum`], ["Các số được chọn phải <b>giữ nguyên thứ tự</b> như trong mảng.", "The picked numbers must <b>keep the order</b> they have in the array."], { p: [] });
    push(0, [`Đáp án: ${list(back, num)}`, `The answer: ${list(back, numE)}`], [`Tổng là <b>${num(sum)}</b>, không cách chọn nào hơn.`, `The sum is <b>${numE(sum)}</b>, and no other choice beats it.`], { p: [], mark: back });
    push(1, mixed ? [`Lấy ${K} số lớn nhất là xong?`, `Just take the ${K} largest?`] : ["Thử mọi cách chọn?", "Try every choice?"], mixed ? [`Xếp từ lớn xuống được ${list(top, num)}: <b>sai thứ tự</b> của mảng. Còn thử mọi cách chọn thì có tới <b>${num(ways)}</b> cách.`, `Sorted from the largest they read ${list(top, numE)}: <b>not the order</b> of the array. And trying every choice means <b>${numE(ways)}</b> choice${es(ways)}.`] : [`Có <b>${num(ways)}</b> cách chọn ${K} trong ${n} số. Mảng dài thêm thì số này tăng vọt.`, `There ${ways === 1 ? "is" : "are"} <b>${numE(ways)}</b> way${es(ways)} to pick ${K} of ${n} numbers. That explodes for longer arrays.`], { p: mixed ? top : [], bad: mixed });
    push(1, ["Chọn trước, xếp lại sau", "Choose first, restore the order after"], ["Dãy con được bỏ qua số bất kỳ, nên chọn <b>vị trí nào cũng được</b>. Vậy cứ lấy các số lớn nhất, miễn là nhớ <b>vị trí</b> của chúng.", "A subsequence may skip anything, so <b>any positions</b> will do. Take the largest values, but remember their <b>positions</b>."], { p: [] });
    push(2, ["Xếp các vị trí theo giá trị giảm dần", "Rank the positions by value, largest first"], ["Xếp <b>vị trí</b>, không xếp giá trị. Mảng gốc để yên.", "Rank the <b>positions</b>, not the values. The array itself stays put."], { p: [], lines: [0] });
    top.forEach((i, t) => push(2, [`Lớn thứ ${t + 1}: số ${num(A[i])} ở vị trí ${i}`, `Rank ${t + 1}: ${numE(A[i])} at index ${i}`], [t + 1 < K ? `Còn cần ${K - t - 1} số nữa.` : `Đủ ${K} số, bỏ các số còn lại.`, t + 1 < K ? `${K - t - 1} more to pick.` : `That makes ${K}; the rest are dropped.`], { p: top.slice(0, t + 1), i, lines: t + 1 < K ? [0] : [0, 1] }));
    push(2, ["Xếp lại theo vị trí tăng dần", "Put the positions in rising order"], mixed ? [`Vị trí ${top.slice(0, 8).join(", ")} thành <b>${back.slice(0, 8).join(", ")}</b>: đúng thứ tự ban đầu.`, `Positions ${top.slice(0, 8).join(", ")} become <b>${back.slice(0, 8).join(", ")}</b>: the original order again.`] : ["Các vị trí vốn đã tăng dần, không phải đổi chỗ.", "The positions were rising already, so nothing moves."], { p: back, sorted: true, lines: [2] });
    push(2, ["Đọc giá trị tại các vị trí đó", "Read the values at those positions"], [`Được <b>${list(back, num)}</b>, tổng ${num(sum)}.`, `They give <b>${list(back, numE)}</b>, with sum ${numE(sum)}.`], { p: back, sorted: true, mark: back, lines: [2] });
    end([`<b>${list(back, num)}</b>, tổng ${num(sum)}.`, `<b>${list(back, numE)}</b>, with sum ${numE(sum)}.`], ["Chủ yếu là việc sắp xếp: <b>O(n log n)</b>, bộ nhớ O(n).", "Sorting dominates: <b>O(n log n)</b>, with O(n) memory."], ["Cần xếp hạng mà không muốn mất thứ tự gốc? <b>Sắp xếp chỉ số</b>, đừng sắp xếp giá trị.", "Need a ranking without losing the original order? <b>Sort the indexes</b>, not the values."], { p: back, sorted: true, mark: back, lines: [2] });
    return { answer, steps, txt, K };
  },

  draw(st, g, { txt, K }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    note("l1", ["mảng và vị trí", "the array and its indexes"], { size: 13 });
    cells("a", txt, (v, i) => (i === st.i ? "g1#" : st.mark && st.mark.includes(i) ? "g2#" : st.p.includes(i) ? (st.bad ? "red" : "g2") : st.p.length === K ? "line" : "g0"), { max: 48, h: 40 });
    if (st.lines || st.p.length) {
    y += 10;
    note("l2", st.sorted ? ["xếp theo vị trí", "ordered by index"] : ["xếp theo độ lớn", "ordered by value"], { size: 13 });
    const c = Math.min(58, (W - 14) / K), X = (t) => W / 2 + (t - (K - 1) / 2) * c;
    for (let t = 0; t < K; t++) if (t >= st.p.length) g.box("e" + t, X(t), y + 22, c - 6, 40, { t: "", c: "line", dash: true, fill: "none", r: 7, layer: 0 });
    st.p.forEach((i, t) => { g.box("p" + i, X(t), y + 22, c - 6, 40, { t: txt[i], size: 18, bold: true, r: 7, c: st.bad ? "red" : i === st.i ? "g1" : "g2", fill: st.done || i === st.i ? "solid" : "tint", ink: st.done || i === st.i ? undefined : "ink" }); g.text("q" + i, X(t), y + 54, [`vt ${i}`, `at ${i}`], { size: 13, c: "ink" }); });
    y += 66;
    }
    g.text("floor", 0, y, "");
  },
};
