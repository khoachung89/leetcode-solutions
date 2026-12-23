const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 410, Split Array Largest Sum. A limit on the piece sums is guessed, a greedy pass counts the pieces it needs, and binary search closes in on the smallest limit that works. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 5, 10, 8], 2] },
    three: { name: ["Ba đoạn", "Three pieces"], input: [[3, 9, 2, 6, 4, 7, 5], 3] },
    single: { name: ["Mỗi số một đoạn", "One number each"], input: [[5, 2, 8, 3], 4] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 10)), 2 + Math.floor(Math.random() * 3)];
  },
  code: [
    "def pieces_needed(limit):",
    "    count, current = 1, 0",
    "    for x in nums:",
    ["        if current + x > limit:      # đầy: mở đoạn mới", "        if current + x > limit:      # full: open a new piece"],
    "            count, current = count + 1, 0",
    "        current += x",
    "    return count",
    "lo, hi = max(nums), sum(nums)",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if pieces_needed(mid) <= k: hi = mid",
    "    else: lo = mid + 1",
    "return lo",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], lo0 = Math.max(...nums), hi0 = nums.reduce((a, b) => a + b, 0);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cuts: [], ...extra }), s = (x) => (x === 1 ? "" : "s");
    // cuts = the indexes where a new piece starts.
    const greedy = (limit) => { const cuts = []; let cur = 0; nums.forEach((x, i) => { if (cur + x > limit) { cuts.push(i); cur = 0; } cur += x; }); return cuts; };
    const sums = (cuts) => [0, ...cuts].map((a, q) => nums.slice(a, cuts[q] ?? n).reduce((x, y) => x + y, 0));
    let lo = lo0, hi = hi0;
    while (lo < hi) { const mid = Math.floor((lo + hi) / 2); if (greedy(mid).length + 1 <= k) hi = mid; else lo = mid + 1; }
    const answer = lo;
    if (n * n * k <= 200000) {
      // Independent answer: best[j] for the first j numbers, one more piece each round.
      const pre = [0]; nums.forEach((x) => pre.push(pre[pre.length - 1] + x));
      let best = pre.map((x, j) => (j ? Infinity : 0));
      for (let p = 0; p < k; p++) best = best.map((_, j) => { let b = Infinity; for (let i = 0; i < j; i++) b = Math.min(b, Math.max(best[i], pre[j] - pre[i])); return b; });
      if (best[n] !== answer) throw new Error("binary search differs from the table");
    }
    // The greedy cut may use fewer than k pieces; more cuts never raise the largest sum.
    const ours = greedy(answer), best = [...ours];
    for (let i = 1; i < n && best.length < k - 1; i++) if (!best.includes(i)) { best.push(i); best.sort((a, b) => a - b); }

    push(0, [`Cắt ${n} số thành ${k} đoạn`, `Cut ${n} number${s(n)} into ${k} piece${s(k)}`], [`Các đoạn phải <b>liền nhau và không rỗng</b>, giữ nguyên thứ tự. Mỗi đoạn có một tổng.`, `The pieces are <b>unbroken and not empty</b>, and the order stays. Every piece has a sum.`]);
    push(0, ["Tổng lớn nhất phải nhỏ nhất", "Make the largest sum small"], [`Cắt thế này, các tổng là ${sums(best).join(", ")}, lớn nhất là <b>${answer}</b>. Không cách cắt nào cho số nhỏ hơn, nên đáp án là ${answer}.`, `Cut like this, the sums are ${sums(best).join(", ")} and the largest is <b>${answer}</b>. No other way to cut gives less, so the answer is ${answer}.`], { cuts: best, big: true });

    const avg = hi0 / k, even = [];
    let cur = 0;
    nums.forEach((x, i) => { if (i && cur >= avg && even.length < k - 1) { even.push(i); cur = 0; } cur += x; });
    const worst = Math.max(...sums(even)), show = Number.isInteger(avg) ? avg : avg.toFixed(1);
    push(1, ["Cứ đủ trung bình thì cắt?", "Cut whenever the average is reached?"], worst > answer ? [`Trung bình mỗi đoạn là ${hi0} / ${k} = ${show}. Cắt ngay khi một đoạn đạt mức đó thì tổng lớn nhất là <b>${worst}</b>, tệ hơn ${answer}.`, `The average piece is ${hi0} / ${k} = ${show}. Cutting as soon as a piece reaches it makes the largest sum <b>${worst}</b>, worse than ${answer}.`] : [`Trung bình mỗi đoạn là ${hi0} / ${k} = ${show}. Ở đây cách này <b>tình cờ đúng</b>. Với 7, 2, 5, 10, 8 và k = 2, nó cho 24 trong khi đáp án là 18.`, `The average piece is ${hi0} / ${k} = ${show}. Here this <b>happens to be right</b>. With 7, 2, 5, 10, 8 and k = 2 it gives 24, while the answer is 18.`], { cuts: even, big: true, bad: worst > answer });
    let ways = 1;
    for (let i = 1; i < k; i++) ways = Math.round(ways * (n - i) / i);
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], [`Có ${n - 1} khe giữa các số, chọn ${k - 1} khe để cắt: ở đây là <b>${ways}</b> cách. Nhưng với 1000 số và 50 đoạn, số cách có tới 84 chữ số.`, `There ${n === 2 ? "is 1 gap" : `are ${n - 1} gaps`} between the numbers and we choose ${k - 1}: <b>${ways}</b> way${s(ways)} here. But for 1000 numbers and 50 pieces, the count has 84 digits.`], { gaps: true });

    push(2, ["Hỏi ngược lại cho dễ", "Turn the question around"], ["Đừng hỏi cắt ở đâu. Hãy <b>đoán một giới hạn</b>, rồi hỏi: nếu không đoạn nào được vượt giới hạn, cần ít nhất mấy đoạn?", "Do not ask where to cut. <b>Guess a limit</b>, then ask: if no piece may go over it, how many pieces do we need at least?"], { lines: [0] });
    const range = (extra) => ({ lo, hi, tried: [...tried], calc: [{ c: "ink", t: `k = <strong>${k}</strong>` }, { c: "g0", t: `lo = <strong>${lo}</strong>` }, { c: "g0", t: `hi = <strong>${hi}</strong>` }], ...extra }), tried = [];
    lo = lo0; hi = hi0;
    push(2, [`Đáp án nằm từ ${lo0} tới ${hi0}`, `The answer is from ${lo0} to ${hi0}`], [`Giới hạn không thể dưới số lớn nhất, <b>${lo0}</b>. Còn ${hi0}, tổng tất cả, thì luôn đủ vì một đoạn là xong.`, `The limit cannot be under the largest number, <b>${lo0}</b>. And ${hi0}, the sum of all, always works because one piece is enough.`], range({ lines: [7] }));
    if (lo < hi) push(2, ["Nới giới hạn không bao giờ hại", "A higher limit never hurts"], [`Giới hạn càng cao, số đoạn cần <b>chỉ giảm hoặc giữ nguyên</b>. Nên các giới hạn chia làm hai phía: quá chật, rồi đủ rộng. Ta tìm ranh giới bằng nhị phân.`, `As the limit grows, the pieces needed <b>only drop or stay the same</b>. So the limits form two sides: too tight, then wide enough. Binary search finds the border.`], range({ lines: [8] }));
    else push(2, ["Chỉ còn một giới hạn", "Only one limit is possible"], ["lo đã bằng hi, nên không cần đoán lần nào.", "lo already equals hi, so no guess is needed."], range({ lines: [8, 12] }));
    for (let round = 0; lo < hi; round++) {
      const mid = Math.floor((lo + hi) / 2), cuts = greedy(mid), count = cuts.length + 1, fits = count <= k;
      push(2, [`Đoán giới hạn ${mid}`, `Guess the limit ${mid}`], [`Lấy giữa ${lo} và ${hi}: <b>${mid}</b>. ${round ? "Lại gom" : "Gom"} từ trái sang, mỗi đoạn lấy nhiều số nhất có thể.`, `Take the middle of ${lo} and ${hi}: <b>${mid}</b>. Pack from the left${round ? " again" : ""}, each piece taking as many numbers as it can.`], range({ mid, upto: 0, lines: [9, 10] }));
      if (!round && n <= 8) {
        let sum = 0, at = [];
        nums.forEach((x, i) => {
          const over = sum + x > mid, old = sum;
          if (over) { at.push(i); sum = 0; }
          sum += x;
          push(2, over ? [`${old} + ${x} vượt ${mid}: mở đoạn mới`, `${old} + ${x} is over ${mid}: new piece`] : [`Thêm ${x}: tổng ${sum}`, `Add ${x}: sum ${sum}`], over ? [`${old} + ${x} = ${old + x} &gt; ${mid}, nên <b>buộc phải cắt</b> trước số ${x}. Cắt sớm hơn cũng chẳng bớt được đoạn nào.`, `${old} + ${x} = ${old + x} &gt; ${mid}, so we <b>have to cut</b> before ${x}. Cutting earlier would not save any piece.`] : [i ? `${old} + ${x} = <b>${sum}</b>, chưa vượt ${mid}, nên ${x} vào chung đoạn.` : `Đoạn đầu tiên bắt đầu với <b>${x}</b>, chưa vượt ${mid}.`, i ? `${old} + ${x} = <b>${sum}</b>, not over ${mid}, so ${x} joins the piece.` : `The first piece starts with <b>${x}</b>, not over ${mid}.`], range({ mid, cuts: [...at], upto: i + 1, now: i, lines: over ? [2, 3, 4, 5] : i ? [2, 3, 5] : [1, 2, 3, 5] }));
        });
      }
      const was = [lo, hi];
      if (fits) hi = mid; else lo = mid + 1;
      tried.push([mid, count, fits]);
      push(2, fits ? [`Cần ${count} đoạn: đủ rộng`, `Needs ${count} piece${s(count)}: it works`] : [`Cần ${count} đoạn: quá chật`, `Needs ${count} pieces: too tight`], fits ? [`${count} ≤ ${k}, nên ${mid} dùng được. Có thể còn số nhỏ hơn, vậy giữ ${mid} và bỏ mọi số lớn hơn: <b>hi = ${mid}</b>.`, `${count} ≤ ${k}, so ${mid} works. Something smaller may work too, so keep ${mid} and drop all above it: <b>hi = ${mid}</b>.`] : [`${count} &gt; ${k}, nên ${mid} và mọi số nhỏ hơn đều không được. Bỏ hết: <b>lo = ${lo}</b>.`, `${count} &gt; ${k}, so ${mid} fails, and everything below it too. Drop them all: <b>lo = ${lo}</b>.`], range({ mid, cuts, was, verdict: fits, lines: fits ? [6, 10] : [6, 10, 11] }));
    }
    if (tried.length) push(2, [`lo = hi = ${answer}: dừng`, `lo = hi = ${answer}: stop`], [`Chỉ còn <b>${answer}</b>. ${answer > lo0 ? `Giới hạn ${answer - 1} đã quá chật, nên đây là số nhỏ nhất dùng được.` : "Nó bằng số lớn nhất trong mảng, nên không thể nhỏ hơn nữa."}`, `Only <b>${answer}</b> is left. ${answer > lo0 ? `The limit ${answer - 1} is too tight, so this is the smallest that works.` : "It equals the largest number in the array, so nothing smaller is possible."}`], range({ cuts: ours, lines: [8, 12] }));
    if (lo !== answer) throw new Error("two runs differ");
    const extra = k - ours.length - 1;
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], extra ? [`Gom tham lam chỉ cần ${ours.length + 1} đoạn. Cắt thêm ${extra} lần cho đủ ${k} đoạn không làm tổng nào tăng, nên đáp án vẫn là <b>${answer}</b>.`, `Greedy packing needs only ${ours.length + 1} piece${s(ours.length + 1)}. Cutting ${extra} more time${s(extra)} to get ${k} pieces makes no sum larger, so the answer is still <b>${answer}</b>.`] : [`Với giới hạn ${answer}, ta cắt được đúng ${k} đoạn có tổng ${sums(best).join(", ")}. Trả về <b>${answer}</b>.`, `With the limit ${answer} we get exactly ${k} piece${s(k)}, with sum${s(k)} ${sums(best).join(", ")}. Return <b>${answer}</b>.`], { cuts: best, big: true, lines: [12] });
    push(3, ["Chi phí", "Cost"], [`Ở đây đoán ${tried.length} lần, mỗi lần đi qua ${n} số. Tổng quát: thời gian <b>O(n·log S)</b> với S là tổng mảng, bộ nhớ O(1).`, `Here ${tried.length} guess${tried.length === 1 ? "" : "es"}, each walking over ${n} number${s(n)}. In general <b>O(n·log S)</b> time, where S is the sum of the array, and O(1) memory.`], { cuts: best, big: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp bài làm cho <b>cái lớn nhất nhỏ nhất</b>, hãy thử đoán đáp án. Nếu kiểm tra dễ và chỉ đổi từ sai sang đúng một lần, tìm nhị phân trên đáp án.", "When asked to make <b>the largest as small as possible</b>, try guessing the answer. If checking is easy and flips from no to yes only once, binary search on it."], { cuts: best, big: true });
    return { nums, k, n, lo0, hi0, answer, steps };
  },

  draw(st, g, { nums, k, n, lo0, hi0 }) {
    const { W } = g, side = W >= 640, gap = side ? 22 : 11, cw = Math.min(side ? 78 : 58, (W - 10 - (n - 1) * gap) / n), ch = side ? 62 : 48, y = side ? 66 : 60, search = st.lo !== undefined, from = [0, ...st.cuts], piece = (i) => st.cuts.filter((c) => c <= i).length;
    const x0 = W / 2 - (n * cw + st.cuts.length * gap) / 2, X = (i) => x0 + (i + .5) * cw + piece(i) * gap, upto = st.upto ?? n, fits = (t, size, w) => Math.min(size, w / (String(t).length * .62));
    g.text("limit", W / 2, 14, st.mid !== undefined ? [`giới hạn mỗi đoạn: ${st.mid}`, `limit for each piece: ${st.mid}`] : "", { size: side ? 17 : 15, bold: true, c: "g3" });
    nums.forEach((x, i) => g.box("n" + i, X(i), y, cw - 6, ch - 6, { t: x, size: fits(x, side ? 24 : 19, cw - 8), c: st.now === i ? "red" : "line", fill: "pane", on: st.now === i, dim: i >= upto && .5, r: 6 }));
    const cutUp = st.cuts.length > 0 || st.upto > 0 || st.verdict !== undefined || st.big, totals = from.map((a, q) => nums.slice(a, Math.min(upto, from[q + 1] ?? n)).reduce((p, v) => p + v, 0)), top = Math.max(...totals);
    if (cutUp) from.forEach((a, q) => {
      const end = Math.min(upto, from[q + 1] ?? n) - 1, xa = X(a) - cw / 2, xb = X(end) + cw / 2, big = st.big && totals[q] === top, c = big ? (st.bad ? "red" : "g1") : "g0", mid = (xa + xb) / 2;
      g.box("p" + q, mid, y, xb - xa + 4, ch + 4, { c, fill: "tint", on: big, edge: big ? 3 : 2, r: 9, layer: 0 });
      g.text("ps" + q, mid, y + ch / 2 + 18, totals[q], { size: fits(totals[q], side ? 20 : 17, xb - xa), c, bold: true });
    });
    const legend = y + ch / 2 + 42;
    if (cutUp) g.text("pl", W / 2, legend, st.big ? (st.bad ? ["tổng mỗi đoạn, khung đỏ là lớn nhất", "sum of each piece, the red frame is the largest"] : ["tổng mỗi đoạn, khung cam là lớn nhất", "sum of each piece, the orange frame is the largest"]) : ["tổng mỗi đoạn", "sum of each piece"], { size: 14 });
    if (st.gaps) for (let i = 1; i < n; i++) g.line("gap" + i, X(i) - cw / 2, y - ch / 2 - 10, X(i) - cw / 2, y + ch / 2 + 10, { c: "red", dash: true, w: 2 });
    if (st.gaps) g.text("gl", W / 2, legend, ["nét đứt: những chỗ có thể cắt", "dashed: places where we may cut"], { size: 14 });

    const ty = legend + (side ? 62 : 58), wide = Math.min(W - 8, 820), count = hi0 - lo0 + 1, u = wide / count, left = W / 2 - wide / 2, T = (v) => left + (v - lo0 + .5) * u, bar = (key, a, b, c, t) => { if (b >= a) g.box(key, (T(a) + T(b)) / 2, ty, (b - a + 1) * u, 24, { c, fill: "tint", edge: 1, r: 4 }); };
    if (search) {
      const { lo, hi } = st;
      g.box("track", W / 2, ty, wide, 24, { c: "line", fill: "pane", r: 4, layer: 0 });
      bar("low", lo0, lo - 1, "red"); bar("high", hi, hi0, "g2");
      if (count <= 60) for (let v = lo0 + 1; v <= hi0; v++) g.line("tick" + v, T(v) - u / 2, ty - 11, T(v) - u / 2, ty + 11, { c: "line", w: 1, layer: 1 });
      const keep = (x, w) => Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, x));
      if (st.mid !== undefined) {
        g.box("mid", T(st.mid), ty, Math.max(6, u), 28, { c: "g3", fill: "solid", r: 3, layer: 2 });
        g.text("midt", keep(T(st.mid), 64), ty - 26, `mid ${st.mid}`, { size: 14, bold: true, c: "g3" });
      } else g.text("name", W / 2, ty - 26, [`các giới hạn từ ${lo0} tới ${hi0}`, `the limits from ${lo0} to ${hi0}`], { size: 14 });
      const w = 34 + String(hi0).length * 8;
      if (lo === hi) g.text("lot", keep(T(lo), w + 40), ty + 26, `lo = hi = ${lo}`, { size: 14, bold: true, c: "g0" });
      else {
        let a = T(lo), b = T(hi);
        if (b - a < w + 8) { const m = Math.max(w + 6, Math.min(W - w - 6, (a + b) / 2)); a = m - w / 2 - 4; b = m + w / 2 + 4; }
        g.text("lot", keep(a, w), ty + 26, `lo ${lo}`, { size: 14, bold: true, c: "g0" });
        g.text("hit", keep(b, w), ty + 26, `hi ${hi}`, { size: 14, bold: true, c: "g0" });
      }
      g.text("red", W / 2 - 8, ty + 50, ["đỏ: quá chật", "red: too tight"], { size: 14, c: "red", a: "end" });
      g.text("green", W / 2 + 8, ty + 50, ["xanh: đủ rộng", "green: it works"], { size: 14, c: "g2", a: "start" });
      const tw = Math.min(side ? 112 : 64, W / Math.max(1, st.tried.length));
      if (st.tried.length) g.text("tl", W / 2, ty + 80, ["đã thử: giới hạn → số đoạn cần", "tried: limit → pieces needed"], { size: 14 });
      st.tried.forEach(([v, c, ok], q) => g.box("t" + q, W / 2 + (q - (st.tried.length - 1) / 2) * tw, ty + 106, tw - 6, 28, { t: `${v} → ${c}`, size: fits(`${v} → ${c}`, 15, tw - 6), c: ok ? "g2" : "red", fill: "tint", on: q === st.tried.length - 1 && st.verdict !== undefined, dash: !ok }));
    }
    g.text("floor", 0, ty + 114, "");
  },
};
