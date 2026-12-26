const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3736, Minimum Moves to Equal Array Elements III. Numbers may only go up, so the common value cannot be below the largest one, and aiming higher costs one extra move for every number. Aim at the maximum and add up the gaps. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 7, 5, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3]] },
    ex1: { name: ["Đã bằng nhau sẵn", "Already equal"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 10))];
  },
  code: [
    "top = max(nums)",
    "moves = 0",
    "for x in nums:",
    "    moves += top - x",
    "return moves",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, top = Math.max(...A), low = Math.min(...A), sum = A.reduce((a, v) => a + v, 0), avg = Math.floor(sum / n), cost = (t) => A.reduce((a, v) => a + t - v, 0);
    const B = [...A]; let slow = 0; while (Math.min(...B) < Math.max(...B)) { B[B.indexOf(Math.min(...B))]++; slow++; }
    let moves = 0; const S = A.map((x, i) => { moves += top - x; return { x, i, gap: top - x, moves }; }), answer = moves; if (answer !== slow) throw new Error("recorded run differs from raising the smallest again and again");
    const high = A.filter((v) => v > avg).length;
    push(0, ["Chỉ được tăng, làm sao cho bằng nhau?", "Only going up: make them all equal"], ["Mỗi bước tăng <b>một số</b> thêm 1. Cần ít nhất bao nhiêu bước để mọi số bằng nhau?", "One move adds 1 to <b>one number</b>. What is the fewest moves until all are equal?"]);
    push(0, [`Đáp án của ví dụ này là ${answer}`, `The answer here is ${answer}`], answer ? [`Mọi số lên tới ${top}, tốn tổng cộng <b>${answer} bước</b>.`, `Everything rises to ${top}, <b>${answer} move${es(answer)}</b> in total.`] : ["Các số đã bằng nhau sẵn, không cần bước nào.", "They are equal already, no moves needed."], { tg: top, fill: n });
    push(1, high ? [`Nhắm vào mức trung bình ${avg}?`, `Aim near the average, ${avg}?`] : ["Tăng dần số nhỏ nhất?", "Keep raising the smallest?"], high ? [`Có ${high} số cao hơn ${avg}, mà ta <b>không được giảm</b>. Mức này không dùng được.`, `${high} number${high > 1 ? "s are" : " is"} above ${avg}, and going <b>down is not allowed</b>. That level is impossible.`] : ["Mô phỏng từng bước vẫn đúng, nhưng có thể phải lặp rất nhiều lần.", "Simulating every move is right, but it can take very many rounds."], high ? { tg: avg, bad: true } : {});
    push(1, [`Cao hơn số lớn nhất thì thừa ${n} bước`, `One above the largest wastes ${n} moves`], [`Nhắm ${top + 1} tốn ${cost(top + 1)} bước, nhắm ${top} chỉ tốn ${cost(top)}: cao thêm 1 thì <b>cả ${n} số</b> cùng phải tăng thêm 1. Vậy đích tốt nhất là <b>số lớn nhất</b>.`, `Aiming at ${top + 1} costs ${cost(top + 1)}, at ${top} only ${cost(top)}: one level more makes <b>all ${n} numbers</b> rise once more. The best target is <b>the largest number</b>.`], { tg: top + 1, fill: n, over: true });
    push(2, [`Số lớn nhất là ${top}: đó là đích`, `The largest is ${top}: that is the target`], ["Giờ mỗi số được tính <b>riêng</b>: nó thiếu bao nhiêu thì tốn bấy nhiêu bước.", "Now each number stands <b>alone</b>: it needs as many moves as it is short."], { tg: top, fill: 0, m: 0, lines: [0, 1] });
    const say = (q) => push(2, q.gap ? [`${q.x} thiếu ${q.gap} để tới ${top}`, `${q.x} is ${q.gap} short of ${top}`] : [`${q.x} đã tới đích`, `${q.x} is at the target`], q.gap ? [`Tổng số bước: ${q.moves - q.gap} + ${q.gap} = <b>${q.moves}</b>.`, `Moves so far: ${q.moves - q.gap} + ${q.gap} = <b>${q.moves}</b>.`] : [`Không tốn bước nào, tổng vẫn là ${q.moves}.`, `No moves needed, the total stays ${q.moves}.`], { tg: top, fill: q.i + 1, i: q.i, m: q.moves, lines: [2, 3] });
    if (n <= 12) S.forEach(say); else push(2, ["Cộng khoảng thiếu của mọi số", "Add every number's gap"], [`${n} số, tổng <b>${num(moves)}</b> bước.`, `${n} numbers, <b>${numE(moves)}</b> moves.`], { tg: top, fill: n, m: moves, lines: [2, 3] });
    end([`Cần <b>${answer} bước</b>, mọi số bằng ${top}.`, `<b>${answer} move${es(answer)}</b>, everything becomes ${top}.`], ["Đọc mảng hai lượt: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "Two passes over the array: <b>O(n)</b> time, O(1) memory."], ["Chỉ được tăng? Đích là <b>số lớn nhất</b>, đáp án là tổng khoảng thiếu. Nếu được cả tăng lẫn giảm (bài 462) thì đích là <b>trung vị</b>.", "Only up? The target is <b>the largest</b> and the answer is the sum of gaps. If going down is allowed too (problem 462), aim at <b>the median</b>."], { tg: top, fill: n, m: moves, lines: [4] });
    return { answer, steps, A, top, n };
  },

  draw(st, g, { A, top, n, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const H = 170, u = H / (top + 1), c = Math.min(58, (W - 60) / n), X = (i) => W / 2 + 12 + (i - (n - 1) / 2) * c, base = 24 + H, bw = c - (c > 24 ? 10 : 3), fs = Math.min(17, c * .45), col = st.bad || st.over ? "red" : "g2";
    A.forEach((v, i) => { const now = i === st.i, h = v * u; g.box("v" + i, X(i), base - h / 2, bw, h, { t: "", r: 4, c: st.bad && v > st.tg ? "red" : now ? "g1" : "g0", fill: "tint", on: now }); if (st.fill > i && st.tg > v) { const q = (st.tg - v) * u; g.box("p" + i, X(i), base - h - q / 2, bw, q - 2, { t: "+" + (st.tg - v), size: Math.max(11, Math.min(fs, q * .7, (bw - 6) / (String(st.tg - v).length + 1) * 1.6)), bold: true, r: 4, c: now ? "g1" : col, fill: "tint", dash: true }); } g.text("n" + i, X(i), base + 14, v, { size: fs, bold: true, c: now ? "g1" : "ink" }); });
    g.line("base", X(0) - c / 2, base, X(n - 1) + c / 2, base, { c: "line" });
    if (st.tg) { const ty = base - st.tg * u; g.line("tg", X(0) - c / 2 - 2, ty, X(n - 1) + c / 2, ty, { c: col, w: 2.5, dash: true, layer: 2 }); g.text("tt", X(0) - c / 2 - 8, ty, st.tg, { size: 15, bold: true, c: col, a: "end" }); }
    y = base + 30;
    if (st.over) note("m", ["thừa một nấc ở mọi cột", "one extra level on every bar"], { size: 14.5, bold: true, c: "red" }); else if (st.m !== undefined && !st.done) note("m", [`tổng số bước: ${st.m}`, `moves so far: ${st.m}`], { size: 14.5, bold: true, c: "g2" }); else if (!st.done) note("m", [" ", " "], { size: 14.5 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
