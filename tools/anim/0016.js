const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 16, 3Sum Closest. Every sum of three numbers lands as a dot on a number line, and a band between the target and the best sum so far shrinks as two pointers close in on the sorted array. Viewers play, pause, step or scrub, switch language, change speed and try random inputs. It reads like a two pointer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -5, 8, -1, 4, -8], 3] },
    exact: { name: ["Trúng đích", "Exact hit"], input: [[4, 0, 5, -5, 3, -4], -2] },
    far: { name: ["Đích quá xa", "Target out of reach"], input: [[4, 0, 2, 1], 20] },
  },
  random() {
    while (true) {
      const n = 4 + Math.floor(Math.random() * 3), a = Array.from({ length: n }, () => Math.floor(Math.random() * 19) - 9), target = Math.floor(Math.random() * 21) - 10, sums = new Set();
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) sums.add(a[i] + a[j] + a[k]);
      // LeetCode promises that the closest sum is unique.
      const near = Math.min(...[...sums].map((s) => Math.abs(s - target)));
      if ([...sums].filter((s) => Math.abs(s - target) === near).length === 1) return [a, target];
    }
  },
  code: [
    "nums.sort()",
    "best = nums[0] + nums[1] + nums[2]",
    "for i in range(n - 2):",
    "    lo, hi = i + 1, n - 1",
    "    while lo < hi:",
    "        total = nums[i] + nums[lo] + nums[hi]",
    "        if abs(total - target) < abs(best - target):",
    "            best = total",
    "        if total < target: lo += 1",
    "        elif total > target: hi -= 1",
    "        else: return total",
    "return best",
  ],

  record([input, target]) {
    const n = input.length, show = (v) => String(v).replace("-", "−"), sum = (...a) => a.map((v, k) => k ? (v < 0 ? "− " + -v : "+ " + v) : show(v)).join(" ");
    const steps = [], tried = [], T = show(target), off = (s) => Math.abs(s - target);
    let cards = input.map((v, id) => ({ v, id })), best;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cards, tried: [...tried], best, ...extra });

    const all = new Map();
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) { const s = input[a] + input[b] + input[c]; if (!all.has(s)) all.set(s, [a, b, c]); }
    const sums = [...all.keys()].sort((x, y) => x - y), nearest = sums.reduce((x, y) => off(y) < off(x) ? y : x), triples = n * (n - 1) * (n - 2) / 6;

    push(0, ["Tổng ba số gần đích nhất", "The three-number sum nearest a target"], [`Chọn ba số ở ba vị trí khác nhau sao cho tổng <b>gần ${T} nhất</b>. Chỉ cần trả về tổng đó.`, `Pick three numbers from different positions so that their sum is <b>as near to ${T} as possible</b>. Only that sum is returned.`], { axis: true });
    push(0, [`Ở đây đáp án là ${show(nearest)}`, `Here the answer is ${show(nearest)}`], off(nearest)
      ? [`<b>${sum(...all.get(nearest).map((k) => input[k]))} = ${show(nearest)}</b>, chỉ lệch ${off(nearest)} so với đích. Không bộ ba nào khác cho tổng gần hơn.`, `<b>${sum(...all.get(nearest).map((k) => input[k]))} = ${show(nearest)}</b>, only ${off(nearest)} away from the target. No other triple gets nearer.`]
      : [`<b>${sum(...all.get(nearest).map((k) => input[k]))} = ${show(nearest)}</b>, đúng bằng đích. Không gì gần hơn được nữa.`, `<b>${sum(...all.get(nearest).map((k) => input[k]))} = ${show(nearest)}</b>, exactly the target. Nothing can be nearer.`], { axis: true, mark: all.get(nearest), best: nearest });

    push(1, ["Thử mọi bộ ba?", "Try every triple?"], [`Mỗi chấm là một tổng (tổng bằng nhau thì chung chấm). Ở đây có <b>${triples}</b> bộ ba, nhưng với 500 số là hơn <b>20 triệu</b> bộ, tăng theo n³.`, `Each dot is one sum (equal sums share a dot). There ${triples === 1 ? "is" : "are"} <b>${triples}</b> triple${triples === 1 ? "" : "s"} here, but 500 numbers give over <b>20 million</b>, growing like n³.`], { axis: true, tried: sums });
    push(1, [`Hay tìm đúng tổng ${T}?`, `Or look up the exact sum ${T}?`], off(nearest)
      ? [`Tra bảng chỉ trả lời “có tổng ${T} hay không”. Ở đây là <b>không có</b>, và ta chẳng biết thêm tổng nào gần nhất.`, `A lookup table only answers “is there a sum of ${T}?”. Here the answer is <b>no</b>, and it says nothing about which sum is nearest.`]
      : [`Ở đây may mắn có tổng ${T}. Nhưng khi <b>không có</b>, tra bảng không cho biết tổng nào gần nhất.`, `Luckily a sum of ${T} exists here. But when there is <b>none</b>, a lookup table says nothing about which sum is nearest.`], { axis: true, tried: sums });

    cards = [...cards].sort((a, b) => a.v - b.v);
    const a = cards.map((x) => x.v);
    push(2, ["Sắp xếp để biết hướng đi", "Sort, so we know which way to go"], ["Trên mảng tăng dần, đi sang phải thì tổng <b>không giảm</b>, đi sang trái thì <b>không tăng</b>. Vậy ta lái được tổng về phía đích.", "In sorted order, moving right <b>never lowers</b> the sum and moving left <b>never raises</b> it. So we can steer the sum towards the target."], { sorted: true, axis: true, lines: [0] });
    best = a[0] + a[1] + a[2];
    tried.push(best);
    push(2, ["Tổng tốt nhất ban đầu", "A first best sum"], [`Lấy ba số đầu: <b>${sum(a[0], a[1], a[2])} = ${show(best)}</b>. Dải màu là <b>độ lệch</b> tới đích, ta muốn nó càng ngắn càng tốt.`, `Take the first three: <b>${sum(a[0], a[1], a[2])} = ${show(best)}</b>. The coloured band is the <b>distance</b> to the target, and we want it as short as possible.`], { sorted: true, axis: true, mark: [0, 1, 2], lines: [1] });
    let looks = 0, exact = false, low = 0, high = 0;
    for (let i = 0; i < n - 2 && !exact; i++) {
      let lo = i + 1, hi = n - 1;
      push(2, [`Cố định ${show(a[i])}`, `Fix ${show(a[i])}`], i ? [`Đổi sang số cố định kế tiếp. lo và hi lại đứng ở hai đầu phần bên phải.`, "Go on to the next fixed number. lo and hi start again at both ends of what lies to its right."] : [`Giữ yên số này và chọn hai số bên phải. <b>lo</b> đứng ở số nhỏ nhất, <b>hi</b> ở số lớn nhất.`, "Keep this number and choose two on its right. <b>lo</b> starts at the smallest, <b>hi</b> at the largest."], { sorted: true, axis: true, i, lo, hi, lines: [2, 3] });
      while (lo < hi) {
        const total = a[i] + a[lo] + a[hi], better = off(total) < off(best), old = best, x = show(a[lo]), y = show(a[hi]);
        looks++;
        if (better) best = total;
        const judge = better ? [`Lệch ${off(total)}, <b>gần hơn</b> mức ${off(old)} cũ.`, `It is ${off(total)} away, <b>nearer</b> than the old ${off(old)}.`] : [`Lệch ${off(total)}, không gần hơn mức ${off(old)}.`, `It is ${off(total)} away, no nearer than ${off(old)}.`];
        const at = { sorted: true, axis: true, i, lo, hi, total, old: better ? old : undefined, calc: [{ c: "red", t: `${sum(a[i], a[lo], a[hi])} = <strong>${show(total)}</strong>` }, { c: "g1", t: [`gần nhất: <strong>${show(best)}</strong>`, `best: <strong>${show(best)}</strong>`] }] };
        let move, lines;
        if (total < target) {
          move = low++ ? [`Còn thiếu, nên <b>lo sang phải</b>.`, `Still too small: <b>lo moves right</b>.`] : [`Tổng còn thiếu mà hi đã lớn nhất. Giữ ${x} thì chỉ có thể lệch thêm, nên <b>lo sang phải</b>.`, `The sum is too small although hi is already the largest. Keeping ${x} cannot get nearer, so <b>lo moves right</b>.`];
          lines = [8]; at.drop = "lo"; lo++;
        } else if (total > target) {
          move = high++ ? [`Đang thừa, nên <b>hi sang trái</b>.`, `Too big: <b>hi moves left</b>.`] : [`Tổng đang thừa mà lo đã nhỏ nhất. Giữ ${y} thì không gần hơn được, nên <b>hi sang trái</b>.`, `The sum is too big although lo is already the smallest. Keeping ${y} cannot get nearer, so <b>hi moves left</b>.`];
          lines = [9]; at.drop = "hi"; hi--;
        } else {
          exact = true;
          move = ["Trúng đích thì không thể gần hơn nữa: <b>trả về ngay</b>.", "Nothing beats an exact hit: <b>return at once</b>."];
          lines = [10];
        }
        push(2, exact ? [`Tổng ${show(total)}: trúng đích`, `Sum ${show(total)}: an exact hit`] : better ? [`Tổng ${show(total)}: gần hơn`, `Sum ${show(total)}: nearer`] : [`Tổng ${show(total)}: không gần hơn`, `Sum ${show(total)}: not nearer`],
          exact ? move : [judge[0] + " " + move[0], judge[1] + " " + move[1]], { ...at, lines: better ? [4, 5, 6, 7, ...lines] : [4, 5, 6, ...lines] });
        if (!tried.includes(total)) tried.push(total);
        if (exact) break;
      }
    }
    if (off(best) !== off(nearest)) throw new Error("recorded run differs from trying every triple");

    push(3, ["Xong", "Done"], exact ? [`Trả về <b>${show(best)}</b>, đúng bằng đích, sau ${looks} lần tính tổng.`, `Return <b>${show(best)}</b>, exactly the target, after ${looks} sum${looks === 1 ? "" : "s"}.`] : [`Tổng gần ${T} nhất là <b>${show(best)}</b>, lệch ${off(best)}. Hai con trỏ chỉ thử ${looks} lần.`, `The sum nearest to ${T} is <b>${show(best)}</b>, ${off(best)} away. The two pointers tried only ${looks} sum${looks === 1 ? "" : "s"}.`], { sorted: true, axis: true, lines: exact ? [10] : [11] });
    push(3, ["Chi phí", "Cost"], ["Với mỗi số cố định, lo và hi chỉ tiến vào nhau: O(n). Cả thảy <b>O(n²)</b> thay vì O(n³). Ngoài việc sắp xếp, bộ nhớ thêm là <b>O(1)</b>.", "For each fixed number, lo and hi only move towards each other: O(n). In total <b>O(n²)</b> instead of O(n³). Apart from the sort, extra memory is <b>O(1)</b>."], { sorted: true, axis: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Giống 3Sum, chỉ khác là <b>mọi tổng đi qua đều là ứng viên</b>: giữ lại tổng gần nhất, còn hướng đi thì so với đích.", "It is 3Sum with one change: <b>every sum on the way is a candidate</b>. Keep the nearest, and let the target tell you which way to move."], { sorted: true, axis: true });
    return { n, target, answer: best, steps, from: Math.min(target, sums[0]), to: Math.max(target, sums[sums.length - 1]) };
  },

  draw(st, g, { n, target, from, to }) {
    const { W } = g, pitch = Math.min(92, (W - 6) / n), c = Math.min(60, pitch - 6), y = 62, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−");
    const active = st.i !== undefined;
    g.text("cap", W / 2, 13, st.sorted ? ["đã sắp xếp tăng dần", "sorted, smallest first"] : ["mảng ban đầu", "the array as given"], { size: 14 });
    if (active) g.box("range", (X(st.lo) + X(st.hi)) / 2, y, X(st.hi) - X(st.lo) + c + 6, c + 12, { layer: 0, c: "g0", fill: "tint", r: 10 });
    st.cards.forEach(({ v, id }, k) => {
      const isI = active && k === st.i, ptr = active && (k === st.lo || k === st.hi), mark = st.mark?.includes(k), bad = st.drop && k === st[st.drop];
      g.box("v" + id, X(k), y, c, c, { t: show(v), size: Math.min(26, c * .46), c: mark ? "g1" : bad ? "red" : isI ? "g3" : ptr ? "g0" : "line", fill: mark || isI ? "tint" : "pane", on: isI || ptr || mark, dim: active && !isI && (k < st.lo || k > st.hi) && .3 });
    });
    const under = y + c / 2 + 3, name = under + 32;
    if (active) { g.tag("i", X(st.i), under, name, "i", "g3"); g.tag("lo", X(st.lo), under, name, "lo", "g0"); g.tag("hi", X(st.hi), under, name, "hi", "g0"); }

    // The number line of sums: dots already tried, the target, and a band as long as the best distance.
    const gy = name + 66, half = Math.min(440, W / 2 - 24), wide = to - from || 1, G = (v) => W / 2 + ((v - from) / wide * 2 - 1) * half, clamp = (x, m) => Math.max(m, Math.min(W - m, x));
    const tx = G(target);
    if (st.best !== undefined) g.box("band", (G(st.best) + tx) / 2, gy, Math.abs(G(st.best) - tx), 20, { layer: 0, c: "g1", fill: "tint", r: 2 });
    g.line("axis", W / 2 - half - 14, gy, W / 2 + half + 14, gy, { c: "soft", w: 2 });
    st.tried.forEach((s) => g.box("d" + s, G(s), gy, 9, 9, { r: 5, c: "soft", fill: "solid" }));
    g.line("goal", tx, gy - 16, tx, gy + 16, { c: "g2", w: 5, layer: 1 });
    g.text("goalt", clamp(tx, 42), gy + 29, [`đích ${show(target)}`, `target ${show(target)}`], { c: "g2", bold: true, size: 15 });
    if (st.best !== undefined) {
      const away = Math.abs(st.best - target);
      g.box("best", G(st.best), gy, 16, 16, { r: 2, c: "g1", fill: "solid", layer: 2 });
      g.text("bestt", clamp(G(st.best), 78), gy + 54, [`gần nhất ${show(st.best)}, lệch ${away}`, `best ${show(st.best)}, off by ${away}`], { c: "g1", bold: true, size: 15 });
    }
    if (st.total !== undefined) {
      g.box("sum", G(st.total), gy, 26, 26, { r: 13, c: "red", fill: "none", on: true, layer: 2 });
      g.text("sumt", clamp(G(st.total), 42), gy - 33, [`tổng ${show(st.total)}`, `sum ${show(st.total)}`], { c: "red", bold: true, size: 15 });
      const way = Math.sign(target - st.total);
      if (Math.abs(tx - G(st.total)) > 48) g.line("way", G(st.total) + way * 17, gy - 14, G(st.total) + way * 41, gy - 14, { arrow: true, c: "red", w: 3, layer: 2 });
    } else g.text("axt", W / 2, gy - 30, ["trục số của các tổng", "number line of the sums"], { size: 14 });
    g.text("floor", 0, gy + 62, "");
  },
};
