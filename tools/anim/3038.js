const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3038, Maximum Number of Operations With the Same Score I. The first two numbers fix the score, so walk through the pairs from the left and stop at the first pair with another sum. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 1, 4, 2, 2, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 1, 4, 5]] },
    ex1: { name: ["Dừng ngay lượt hai", "Stops at the second turn"], input: [[3, 2, 6, 1, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 9), s = r(4, 9), good = r(1, Math.floor(n / 2)), a = []; while (a.length < n) { const p = r(1, s - 1); a.push(p, a.length / 2 < good ? s - p : r(1, 8)); } return [a.slice(0, n)];
  },
  code: [
    "score = nums[0] + nums[1]",
    "ops = 0",
    "i = 0",
    "while i + 1 < len(nums) and nums[i] + nums[i + 1] == score:",
    "    ops += 1",
    "    i += 2",
    "return ops",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sc = A[0] + A[1], S = []; let i = 0, ops = 0;
    while (i + 1 < n && A[i] + A[i + 1] === sc) { ops++; S.push({ i, ops }); i += 2; }
    const answer = ops, stop = i, left = n - i;
    const sums = Array.from({ length: Math.floor(n / 2) }, (_, k) => A[2 * k] + A[2 * k + 1]), f = sums.findIndex((v) => v !== sums[0]);
    if ((f < 0 ? sums.length : f) !== answer) throw new Error("recorded run differs from listing all pair sums");
    const tot = sums.filter((v) => v === sc).length, cs = sums.slice(0, 8).join(", ") + (sums.length > 8 ? ", …" : "");
    push(0, ["Mỗi lượt xóa hai số đầu, điểm là tổng", "Each turn removes the first two, scoring their sum"], ["Mọi lượt phải có <b>cùng một điểm</b>. Làm được nhiều nhất mấy lượt?", "Every turn must have the <b>same score</b>. How many turns can be made at most?"], { k: 0 });
    push(0, [`Đáp án của ví dụ này: ${answer} lượt`, `This example's answer: ${answer} turn${es(answer)}`], [`${answer} cặp đầu đều có tổng <b>${sc}</b>.`, `The first ${answer === 1 ? "pair has" : `${answer} pairs all have`} the sum <b>${sc}</b>.`], { k: answer, all: 1 });
    push(1, tot > answer ? [`Đếm mọi cặp có tổng ${sc}?`, `Count every pair with sum ${sc}?`] : ["Phải chọn điểm nào cho lợi?", "Which score should we aim for?"], tot > answer ? [`Tổng các cặp: ${cs}. Đếm hết ra <b>${tot}</b>, nhưng muốn tới cặp sau phải xóa cặp tổng <b>${sums[f]}</b> trước. Đáp án chỉ là <b>${answer}</b>.`, `The pair sums are ${cs}. Counting them all gives <b>${tot}</b>, but the pair with sum <b>${sums[f]}</b> stands in the way. The answer is only <b>${answer}</b>.`] : ["Nghe như phải thử nhiều điểm khác nhau. Nhưng lượt nào cũng xóa đúng <b>hai số đầu</b>, ta không được chọn gì cả.", "It sounds as if we should try several scores. But each turn removes exactly the <b>first two</b>, so there is nothing to choose."], tot > answer ? { k: 0, trap: 1 } : { k: 0 });
    push(1, ["Cặp đầu tiên quyết định hết", "The first pair decides everything"], [`Lượt đầu bắt buộc được ${A[0]} + ${A[1]} = <b>${sc}</b>. Đi tiếp từng cặp, gặp tổng khác là <b>dừng hẳn</b>.`, `The first turn has to score ${A[0]} + ${A[1]} = <b>${sc}</b>. Go pair by pair, and <b>stop for good</b> at a different sum.`], { k: 0 });
    push(2, [`Điểm cần giữ: ${sc}`, `The score to keep: ${sc}`], ["Chưa xóa cặp nào.", "No pair is removed yet."], { k: 0, run: 1, ops: 0, lines: [0, 1, 2] });
    S.forEach((q) => push(2, [`${A[q.i]} + ${A[q.i + 1]} = ${sc}: lượt ${q.ops}`, `${A[q.i]} + ${A[q.i + 1]} = ${sc}: turn ${q.ops}`], [`Đúng điểm, xóa cặp này. Số lượt: <b>${q.ops}</b>.`, `The right score, so remove this pair. Turns: <b>${q.ops}</b>.`], { k: q.ops, run: 1, ops: q.ops, now: q.ops - 1, lines: [3, 4, 5] }));
    push(2, left < 2 ? [left ? "Chỉ còn một số: dừng" : "Hết số: dừng", left ? "Only one number left: stop" : "Nothing left: stop"] : [`${A[stop]} + ${A[stop + 1]} = ${sums[f]}, khác ${sc}: dừng`, `${A[stop]} + ${A[stop + 1]} = ${sums[f]}, not ${sc}: stop`], left < 2 ? ["Không đủ hai số để làm thêm lượt nào.", "There are not two numbers for another turn."] : ["Không được bỏ qua cặp này, nên phía sau có gì cũng vô ích.", "This pair cannot be skipped, so whatever comes after does not help."], { k: answer, run: 1, ops: answer, bad: left < 2 ? undefined : answer, lines: [3] });
    end([`Nhiều nhất <b>${answer}</b> lượt.`, `At most <b>${answer}</b> turn${es(answer)}.`], ["Đi qua mảng một lượt: <b>O(n)</b>, chỉ nhớ vài con số.", "One pass over the array: <b>O(n)</b>, remembering a few numbers."], ["Trước khi nghĩ cách tối ưu, hãy hỏi <b>có gì để chọn không</b>. Bài 3040 cho xóa ở cả hai đầu mới cần quy hoạch động.", "Before optimising, ask <b>whether there is any choice</b>. Problem 3040 allows both ends, and that one needs dynamic programming."], { k: answer, all: 1, lines: [6] });
    return { answer, steps, A, n, sc, sums };
  },

  draw(st, g, { A, n, sc, sums, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const m = sums.length, gap = 10, c = Math.min(44, (W - 14 - gap * m) / n), s = c - 4, total = n * c + Math.floor((n - 1) / 2) * gap, X = (i) => W / 2 - total / 2 + (i + .5) * c + Math.floor(i / 2) * gap, h = 40, yy = y + h / 2;
    A.forEach((v, i) => { const p = i >> 1, pair = p < m, done = p < st.k, col = p === st.now ? "g1" : st.bad === p ? "red" : done ? "g2" : st.trap && pair ? (sums[p] === sc ? "g2" : "red") : "g0", solid = p === st.now || st.bad === p; g.box("a" + i, X(i), yy, s, h, { t: v, size: Math.min(20, s * .52), bold: true, r: 7, c: col, fill: solid ? "solid" : "tint", ink: solid ? undefined : "ink" }); });
    y += h + 8;
    sums.forEach((v, p) => { const show = p < st.k || p === st.bad || st.trap, xa = X(2 * p), xb = X(2 * p + 1), col = v === sc ? (p === st.now ? "g1" : "g2") : "red"; if (!show) return; g.line("u" + p, xa - s / 2, y, xb + s / 2, y, { c: col, w: 2.5 }); g.text("t" + p, (xa + xb) / 2, y + 15, v, { size: 17, bold: true, c: col }); });
    y += 32;
    if (st.k || st.trap) note("cap", ["số dưới gạch: tổng của cặp", "under each line: the sum of the pair"], { size: 13.5 });
    if (st.run) note("sc", [`điểm: ${sc}   số lượt: ${st.ops}`, `score: ${sc}   turns: ${st.ops}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans([`${answer} lượt`, `${answer} turn${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
