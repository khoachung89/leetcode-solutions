const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 164, Maximum Gap. Numbers sit on a number line cut into equal buckets, each bucket keeps only its smallest and largest value, and the widest gap is read between buckets. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bucket sort and pigeonhole visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[20, 3, 47, 1, 33, 8, 24, 5]] },
    small: { name: ["Bốn số", "Four numbers"], input: [[3, 6, 9, 1]] },
    same: { name: ["Các số bằng nhau", "All equal"], input: [[5, 5, 5, 5]] },
  },
  random() {
    for (;;) {
      const a = Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 90)), r = Math.max(...a) - Math.min(...a), size = Math.max(1, Math.floor(r / (a.length - 1)));
      if (r && Math.floor(r / size) < 8) return [a];
    }
  },
  code: [
    "if n < 2 or lo == hi: return 0",
    ["# trung bình một khoảng rộng (hi - lo) / (n - 1)", "# the average gap is (hi - lo) / (n - 1)"],
    "size = max(1, (hi - lo) // (n - 1))",
    "for x in nums:",
    "    b = (x - lo) // size",
    "    bmin[b] = min(bmin[b], x)",
    "    bmax[b] = max(bmax[b], x)",
    "best, prev = 0, lo",
    "for b in range(count):",
    "    if bucket b is empty: continue",
    "    best = max(best, bmin[b] - prev)",
    "    prev = bmax[b]",
    "return best",
  ],

  record([a]) {
    const n = a.length, lo = Math.min(...a), hi = Math.max(...a), order = a.map((_, i) => i).sort((p, q) => a[p] - a[q] || p - q), S = order.map((i) => a[i]);
    const diff = S.slice(1).map((v, i) => v - S[i]), truth = Math.max(0, ...diff), wide = diff.indexOf(truth), given = a.slice(1).map((v, i) => Math.abs(v - a[i])), wrong = Math.max(0, ...given);
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const flat = n < 2 || lo === hi, span = hi - lo, size = flat ? 1 : Math.max(1, Math.floor(span / (n - 1))), count = flat ? 1 : Math.floor(span / size) + 1;
    const G = truth ? { gap: [S[wide], S[wide + 1]] } : {};

    push(0, ["Hai số liền nhau cách nhau xa nhất?", "Which neighbours are farthest apart?"], [`Có <b>${n}</b> số lộn xộn. Tưởng tượng xếp chúng tăng dần, rồi tìm <b>khoảng cách lớn nhất</b> giữa hai số đứng cạnh nhau.`, `Here ${n === 1 ? "is" : "are"} <b>${n}</b> number${n === 1 ? "" : "s"} in no order. Imagine them sorted, then find the <b>largest difference</b> between two that stand side by side.`]);
    push(0, n < 2 ? ["Chỉ có một số", "Just one number"] : [`Ở đây đáp án là ${truth}`, `Here the answer is ${truth}`], n < 2 ? ["Không có cặp nào đứng cạnh nhau, nên đề quy định đáp án là <b>0</b>.", "There is no pair of neighbours, so the problem says the answer is <b>0</b>."] : truth ? [`Khi đã xếp, chỗ trống rộng nhất nằm giữa <b>${S[wide]}</b> và <b>${S[wide + 1]}</b>.`, `Once sorted, the widest empty stretch lies between <b>${S[wide]}</b> and <b>${S[wide + 1]}</b>.`] : ["Mọi số bằng nhau, nên không có khoảng cách nào.", "All the numbers are equal, so there is no distance at all."], { sorted: true, gaps: "sorted", ...G });
    push(1, ["Lấy hiệu theo thứ tự đã cho?", "Subtract in the given order?"], n < 2 ? ["Với một số thì chẳng có gì để trừ. Với nhiều số, hai số <b>cạnh nhau trong mảng</b> chưa chắc cạnh nhau khi đã xếp.", "With one number there is nothing to subtract. With more, two that touch <b>in the array</b> need not touch once sorted."] : wrong !== truth ? [`Hiệu lớn nhất của các số đang đứng cạnh nhau là <b>${wrong}</b>, sai: còn những số khác <b>nằm lọt ở giữa</b>.`, `The largest difference in the array as given is <b>${wrong}</b>, which is wrong: other numbers <b>lie in between</b>.`] : [`Lần này ra ${wrong}, đúng nhưng chỉ <b>nhờ may mắn</b>: đổi thứ tự các số khác nhau là có thể sai.`, `This time it gives ${wrong}, right <b>only by luck</b>: with different numbers in another order it can fail.`], { gaps: "given" });
    push(1, ["Sắp xếp thì đúng, nhưng chưa đủ nhanh", "Sorting works but is too slow"], ["Sắp xếp bằng so sánh tốn <b>O(n log n)</b>: một triệu số là khoảng 20 triệu phép so sánh. Đề yêu cầu <b>O(n)</b>. Có cần biết hết thứ tự không?", "Sorting by comparing costs <b>O(n log n)</b>: about 20 million comparisons for a million numbers. We are asked for <b>O(n)</b>. Do we need the full order?"], { sorted: true, gaps: "sorted" });

    let best = 0;
    if (flat) push(2, ["Trả về 0 ngay", "Return 0 right away"], n < 2 ? ["Ít hơn hai số thì không có khoảng cách nào.", "With fewer than two numbers there is no gap."] : [`Nhỏ nhất và lớn nhất đều là <b>${lo}</b>, nên mọi số bằng nhau và mọi khoảng cách là 0.`, `The smallest and the largest are both <b>${lo}</b>, so all numbers are equal and every gap is 0.`], { lines: [0] });
    else {
      const avg = span / (n - 1), shown = Number.isInteger(avg) ? String(avg) : avg.toFixed(1), need = Math.ceil(avg), about = Number.isInteger(avg) ? "" : "≈ ";
      push(2, [`Chia đều được ${shown} mỗi khoảng`, `An even share is ${shown} per gap`], [`Từ ${lo} đến ${hi} dài ${span}, gồm ${n - 1} khoảng. Trung bình là ${span} / ${n - 1} ${about || "= "}${shown}, nên khoảng lớn nhất <b>ít nhất là ${need}</b>.`, `From ${lo} to ${hi} is ${span}, made of ${n - 1} gaps. The average is ${span} / ${n - 1} ${about || "= "}${shown}, so the largest gap is <b>at least ${need}</b>.`], { even: true, lines: [0, 1] });
      const lows = Array(count).fill(null), highs = Array(count).fill(null), done = [], now = () => ({ buckets: true, lows: [...lows], highs: [...highs], done: [...done] }), range = (b) => size === 1 ? `${lo + b}` : `${lo + b * size}–${lo + b * size + size - 1}`;
      push(2, [`Cắt trục số thành ngăn rộng ${size}`, `Cut the line into buckets of ${size}`], [`Hai số cùng ngăn cách nhau nhiều nhất <b>${size - 1}</b>, nhỏ hơn ${need}. Vậy đáp án <b>không bao giờ nằm trong một ngăn</b>.`, `Two numbers in one bucket differ by at most <b>${size - 1}</b>, less than ${need}. So the answer is <b>never inside a bucket</b>.`], { ...now(), lines: [2] });
      push(2, ["Mỗi ngăn chỉ nhớ hai số", "Each bucket keeps two numbers"], ["Khoảng lớn nhất đi từ <b>số lớn nhất</b> của một ngăn tới <b>số nhỏ nhất</b> của ngăn có số tiếp theo. Các số ở giữa bỏ qua được.", "The largest gap runs from the <b>max</b> of one bucket to the <b>min</b> of the next bucket that has numbers. Anything in between can be ignored."], { ...now(), lines: [5, 6] });
      a.forEach((x, i) => {
        const b = Math.floor((x - lo) / size), l = lows[b], h = highs[b];
        lows[b] = l === null ? x : Math.min(l, x);
        highs[b] = h === null ? x : Math.max(h, x);
        done.push(i);
        push(2, [`${x} vào ngăn ${range(b)}`, `${x} goes to bucket ${range(b)}`], l === null ? [`Số thứ tự ngăn: (${x} − ${lo}) // ${size} = ${b}. Ngăn đang trống, nên ${x} vừa là <b>min</b> vừa là <b>max</b>.`, `Bucket number: (${x} − ${lo}) // ${size} = ${b}. It was empty, so ${x} is both its <b>min</b> and its <b>max</b>.`]
          : x < l ? [`(${x} − ${lo}) // ${size} = ${b}. ${x} nhỏ hơn ${l}, nên thành <b>min mới</b>.`, `(${x} − ${lo}) // ${size} = ${b}. ${x} is below ${l}, so it is the <b>new min</b>.`]
          : x > h ? [`(${x} − ${lo}) // ${size} = ${b}. ${x} lớn hơn ${h}, nên thành <b>max mới</b>.`, `(${x} − ${lo}) // ${size} = ${b}. ${x} is above ${h}, so it is the <b>new max</b>.`]
          : [`(${x} − ${lo}) // ${size} = ${b}. ${x} không vượt ra ngoài ${l} và ${h}, nên <b>không cần nhớ</b>.`, `(${x} − ${lo}) // ${size} = ${b}. ${x} does not go beyond ${l} and ${h}, so <b>nothing to keep</b>.`], { ...now(), at: i, b, lines: [3, 4, 5, 6] });
      });
      let prev = lo, from = -1, skipped = 0;
      for (let b = 0; b < count; b++) {
        if (lows[b] === null) { skipped++; continue; }
        const gap = lows[b] - prev, old = best, p = prev, hop = skipped;
        best = Math.max(best, gap);
        prev = highs[b];
        const calc = [{ c: "g3", t: `prev <strong>${prev}</strong>` }, { c: "red", t: `best <strong>${best}</strong>` }];
        if (from < 0) push(2, [`Bắt đầu ở ngăn ${range(b)}`, `Start at bucket ${range(b)}`], [`Đi từ trái sang phải. Ngăn đầu luôn chứa ${lo}. Nhớ số lớn nhất của nó: <b>prev = ${prev}</b>.`, `Walk from left to right. The first bucket always holds ${lo}. Remember its largest number: <b>prev = ${prev}</b>.`], { ...now(), b, calc, lines: [7, 8, 10, 11] });
        else push(2, [`${lows[b]} − ${p} = ${gap}`, `${lows[b]} − ${p} = ${gap}`], [`${hop ? `Bỏ qua ${hop} ngăn trống. ` : ""}Từ max ${p} của ngăn trước tới min ${lows[b]} của ngăn này: ${gap > old ? `<b>${gap}</b>, lớn nhất tới giờ` : `${gap}, không hơn ${old}`}.`, `${hop ? `Skip ${hop} empty bucket${hop === 1 ? "" : "s"}. ` : ""}From the last max, ${p}, to this min, ${lows[b]}: ${gap > old ? `<b>${gap}</b>, the largest so far` : `${gap}, not above ${old}`}.`], { ...now(), b, from, gap: [p, lows[b]], calc, lines: hop ? [8, 9, 10, 11] : [8, 10, 11] });
        from = b; skipped = 0;
      }
      if (best !== truth) throw new Error("buckets differ from sorting");
      Object.assign(G, now());
    }
    push(3, ["Xong", "Done"], [`Khoảng cách lớn nhất là <b>${best}</b>.`, `The largest gap is <b>${best}</b>.`], { ...G, lines: [flat ? 0 : 12] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số vào ngăn một lần, và có <b>chưa tới 2n</b> ngăn: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "Each number is placed once and there are <b>fewer than 2n</b> buckets: <b>O(n)</b> time, <b>O(n)</b> memory."], G);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trung bình cho biết đáp án <b>ít nhất</b> bằng bao nhiêu. Nhờ đó chọn được ngăn đủ hẹp để <b>bỏ qua mọi thứ bên trong</b>.", "The average tells how big the answer must <b>at least</b> be. That lets us pick buckets narrow enough to <b>ignore everything inside</b>."], G);
    return { a, order, S, diff, given, lo, hi, size, count, flat, answer: best, steps };
  },

  draw(st, g, { a, order, S, diff, given, lo, hi, size, count, flat }) {
    const { W } = g, n = a.length, cp = Math.min(68, (W - 4) / Math.max(n, 5)), cw = Math.min(50, cp - 6), CX = (k) => W / 2 + (k - (n - 1) / 2) * cp;
    a.forEach((v, i) => {
      const k = st.sorted ? order.indexOf(i) : i, on = st.at === i;
      g.box("c" + i, CX(k), 22, cw, 34, { t: String(v), size: 18, c: on ? "red" : "g0", on, fill: on ? "tint" : "pane", dim: st.done && !on && st.done.includes(i) && .5 });
    });
    if (st.gaps) {
      const d = st.gaps === "sorted" ? diff : given, top = Math.max(...d);
      d.forEach((v, k) => {
        const big = v === top && top > 0 && (st.gaps === "given" || st.part === 0);
        g.line("a" + k, CX(k) + 5, 42, CX(k + 1) - 5, 42, { bend: -7, c: big ? "red" : "soft", w: big ? 3 : 2 });
        g.text("d" + k, (CX(k) + CX(k + 1)) / 2, 64, String(v), { size: big ? 18 : 15, bold: big, c: big ? "red" : "soft" });
      });
    }
    // The number line, on the same scale as the buckets under it.
    const lab = 36, left = lab, wide = Math.min(W - lab - 2, 920), x0 = left + (W - lab - 2 - wide) / 2, bw = wide / count, X = (v) => flat ? W / 2 : x0 + (v - lo + .5) / (count * size) * wide, y = 130;
    g.line("axis", x0, y, x0 + wide, y, { c: "soft", w: 2 });
    new Set(S).forEach((v) => {
      const cur = st.at !== undefined && a[st.at] === v, faint = st.done && st.at !== undefined && !st.done.some((i) => a[i] === v);
      g.box("p" + v, X(v), y, 12, 12, { r: 6, c: cur ? "red" : "g0", fill: "solid", pop: cur, dim: faint });
    });
    if (st.gap) {
      const [p, q] = st.gap;
      g.line("gap", X(p), y, X(q), y, { c: "red", w: 6 });
      g.text("gapn", (X(p) + X(q)) / 2, y - 21, String(q - p), { size: 20, bold: true, c: "red" });
    }
    if (st.even) {
      for (let k = 0; k < n; k++) { const x = X(lo) + (X(hi) - X(lo)) * k / (n - 1); g.line("e" + k, x, y - 24, x, y - 10, { c: "g4", w: 3 }); }
      g.line("ev", X(lo), y - 17, X(hi), y - 17, { c: "g4", w: 2 });
      g.text("evt", (X(lo) + X(hi)) / 2, y - 38, [`${n - 1} phần bằng nhau`, n === 2 ? "1 part" : `${n - 1} equal parts`], { c: "g4", bold: true });
    }
    if (st.buckets) {
      const ch = 34, thin = bw < 48 && size > 1, r1 = y + (thin ? 72 : 60), r2 = r1 + 42, end = r2 + 26;
      g.text("ln", x0 - 6, r1, "min", { a: "end", c: "g1", bold: true, size: 14 });
      g.text("lx", x0 - 6, r2, "max", { a: "end", c: "g3", bold: true, size: 14 });
      for (let b = 0; b < count; b++) {
        const x = x0 + (b + .5) * bw, empty = st.lows[b] === null, on = st.b === b, w = Math.min(60, bw - 8), s = lo + b * size;
        g.box("k" + b, x, (y + 12 + end) / 2, bw - 2, end - y - 12, { c: on ? "red" : "line", on, fill: "pane", dash: empty, layer: 0 });
        // Narrow buckets write their range on two lines.
        g.text("r" + b, x, y + (thin ? 24 : 27), size === 1 ? `${s}` : thin ? `${s}–` : `${s}–${s + size - 1}`, { size: 13, c: on ? "red" : "ink", bold: on });
        if (thin) g.text("q" + b, x, y + 40, String(s + size - 1), { size: 13, c: on ? "red" : "ink", bold: on });
        if (empty) g.text("em" + b, x, (r1 + r2) / 2, st.done.length === n ? ["trống", bw < 48 ? "none" : "empty"] : "", { size: 13 });
        else {
          g.box("mi" + b, x, r1, w, ch, { t: String(st.lows[b]), size: 18, c: "g1", fill: "tint", on: on && !!st.gap || on && st.at !== undefined && a[st.at] === st.lows[b] });
          g.box("mx" + b, x, r2, w, ch, { t: String(st.highs[b]), size: 18, c: "g3", fill: "tint", on: st.from === b || on && st.at !== undefined && a[st.at] === st.highs[b] });
        }
      }
    } else { g.text("lo", X(lo), y + 20, String(lo), { c: "ink" }); if (!flat) g.text("hi", X(hi), y + 20, String(hi), { c: "ink" }); }
    g.text("floor", 0, y + 146, "");
  },
};
