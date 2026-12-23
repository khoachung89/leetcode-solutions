const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 327, Count of Range Sum. Prefix sums become points at different heights, merge sort slides them into order, and a horizontal band catches the points that form a valid range sum. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a merge sort visualizer on prefix sums.",
  limit: 300,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-2, 5, -1, 3, -4, 2], -1, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-2, 5, -1], -2, 2] },
    pos: { name: ["Toàn số dương", "All positive"], input: [[3, 1, 2, 4], 3, 6] },
  },
  random() {
    const low = Math.floor(Math.random() * 7) - 4;
    return [Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => Math.floor(Math.random() * 13) - 5), low, low + 1 + Math.floor(Math.random() * 4)];
  },
  code: [
    "pre = [0]",
    "for x in nums: pre.append(pre[-1] + x)",
    "def sort_count(lo, hi):",
    "    if hi - lo <= 1: return 0",
    "    mid = (lo + hi) // 2",
    "    count = sort_count(lo, mid) + sort_count(mid, hi)",
    "    a = b = mid",
    "    for i in range(lo, mid):",
    "        while a < hi and pre[a] - pre[i] < lower: a += 1",
    "        while b < hi and pre[b] - pre[i] <= upper: b += 1",
    "        count += b - a",
    ["    pre[lo:hi] = sorted(pre[lo:hi])    # trộn hai nửa", "    pre[lo:hi] = sorted(pre[lo:hi])    # merge the halves"],
    "    return count",
  ],

  record([nums, lower, upper]) {
    const n = nums.length, P = [0], steps = [];
    for (const x of nums) P.push(P[P.length - 1] + x);
    let order = P.map((_, i) => i), total = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order: [...order], ...extra });
    const tally = () => [{ c: "g2", t: [`Đếm được: <strong>${total}</strong>`, `Counted: <strong>${total}</strong>`] }], ok = (d) => d >= lower && d <= upper;

    // One example pair, a valid one if there is any.
    let pair = [0, 1];
    outer: for (let i = 0; i < n; i++) for (let j = i + 1; j <= n; j++) if (ok(P[j] - P[i]) && (j > i + 1 || n === 1 || j === n)) { pair = [i, j]; break outer; }
    const [pi, pj] = pair, d = P[pj] - P[pi], part = nums.slice(pi, pj);
    push(0, ["Đếm các đoạn có tổng vừa ý", "Count the ranges with a good sum"], [`Lấy một đoạn liền nhau rồi cộng lại. Có bao nhiêu đoạn cho tổng nằm <b>từ ${lower} đến ${upper}</b>?`, `Take neighbouring numbers and add them up. How many such ranges have a sum <b>from ${lower} to ${upper}</b>?`], { nums: true });
    const shown = part.length > 6 ? part.slice(0, 5).join(", ") + ", …" : part.join(", ");
    push(0, ["Ví dụ một đoạn", "One range"], [`Đoạn <b>${shown}</b> có tổng <b>${d}</b>, ${ok(d) ? "nằm trong khoảng nên được đếm." : "nằm ngoài khoảng nên không được đếm."}`, `The range <b>${shown}</b> adds up to <b>${d}</b>, which is ${ok(d) ? "inside the limits, so it counts." : "outside the limits, so it does not count."}`], { nums: true, slice: pair });
    push(0, ["Tổng dồn: mỗi điểm một độ cao", "Running totals become heights"], [`P là tổng từ đầu tới đó. Tổng của đoạn vừa rồi là <b>chênh lệch độ cao</b> giữa hai điểm: ${P[pj]} − ${P[pi] < 0 ? `(${P[pi]})` : P[pi]} = <b>${d}</b>.`, `P is the total so far. The sum of that range is just the <b>difference in height</b> of two points: ${P[pj]} − ${P[pi] < 0 ? `(${P[pi]})` : P[pi]} = <b>${d}</b>.`], { nums: true, points: true, slice: pair, lines: [0, 1] });

    const all = n * (n + 1) / 2;
    push(1, ["Xét mọi cặp điểm?", "Check every pair of points?"], [`${n + 1} điểm có <b>${all}</b> cặp, còn dễ. Nhưng 100.000 số thì khoảng <b>5 tỉ</b> cặp: O(n²), quá chậm.`, `${n + 1} points make <b>${all}</b> pair${all === 1 ? "" : "s"}, which is easy. But 100,000 numbers make about <b>5 billion</b>: O(n²), too slow.`], { points: true, nums: true, web: true });
    const neg = nums.find((x) => x < 0);
    push(1, ["Cửa sổ trượt cũng không được", "A sliding window fails too"], neg !== undefined
      ? [`Kéo cửa sổ dài ra thì tổng phải tăng mới trượt được. Ở đây có số âm: thêm <b>${neg}</b> là tổng lại <b>giảm</b>, nên không biết nên kéo hay nên co.`, `A sliding window needs the sum to grow as it gets longer. Here we have negatives: adding <b>${neg}</b> makes the sum <b>drop</b>, so we cannot tell whether to stretch or shrink.`]
      : ["Kéo cửa sổ dài ra thì tổng phải tăng mới trượt được. Dãy này không có số âm, nhưng đề cho phép: gặp số âm là tổng lại <b>giảm</b> và cách này hỏng.", "A sliding window needs the sum to grow as it gets longer. This array has no negatives, but the task allows them: then the sum may <b>drop</b> and the idea breaks."], { points: true, nums: true, neg: true });

    push(2, ["Với một điểm: một dải ngang", "For one point: a horizontal band"], [`Điểm bên trái cao h thì cần điểm <b>bên phải</b> nằm trong dải từ h + (${lower}) đến h + (${upper}). Đếm những điểm lọt vào dải là xong.`, `For a left point at height h, we need points <b>to its right</b> between h + (${lower}) and h + (${upper}). Just count the points inside that band.`], { points: true, eye: 0, band: [P[0] + lower, P[0] + upper], range: [1, n + 1], hit: order.filter((j) => j > 0 && ok(P[j] - P[0])) });
    push(2, ["Chia đôi rồi xếp từng nửa", "Split, then sort each half"], ["Cặp có hai điểm ở hai nửa: điểm bên phải <b>luôn đứng sau</b>, dù ta xếp lại trong từng nửa. Mà xếp theo độ cao rồi thì những điểm lọt dải <b>đứng liền nhau</b>.", "For pairs across the two halves, the right point <b>always comes later</b>, even if each half is reordered. And once sorted by height, the points in the band <b>stand together</b>."], { points: true, block: [0, (n + 1) >> 1, n + 1], lines: [2, 3, 4, 5] });

    const label = (p) => `P${p}`;
    const sortCount = (lo, hi) => {
      if (hi - lo <= 1) return;
      const mid = (lo + hi) >> 1;
      sortCount(lo, mid); sortCount(mid, hi);
      let a = mid, b = mid;
      const block = [lo, mid, hi];
      for (let i = lo; i < mid; i++) {
        const h = P[order[i]];
        while (a < hi && P[order[a]] - h < lower) a++;
        while (b < hi && P[order[b]] - h <= upper) b++;
        total += b - a;
        const got = order.slice(a, b), names = got.length > 6 ? `${got.length}` : got.map((x) => P[x]).join(", ");
        push(2, [`Điểm ${label(order[i])}, cao ${h}`, `Point ${label(order[i])}, height ${h}`], [`Dải cần tìm ở nửa phải: từ <b>${h + lower}</b> đến <b>${h + upper}</b>. ${b > a ? `Có ${b - a} điểm lọt vào (${names}): <b>+${b - a}</b>.` : "Không điểm nào lọt vào: +0."}${i > lo ? " Dải chỉ đi lên nên a và b không bao giờ lùi." : ""}`,
          `The band in the right half: from <b>${h + lower}</b> to <b>${h + upper}</b>. ${b > a ? `${b - a} point${b - a === 1 ? " is" : "s are"} inside (${names}): <b>+${b - a}</b>.` : "No point is inside: +0."}${i > lo ? " The band only moves up, so a and b never go back." : ""}`],
          { points: true, block, eye: i, band: [h + lower, h + upper], range: [mid, hi], hit: got, ab: [a, b], calc: tally(), lines: i === lo ? [6, 7, 8, 9, 10] : [7, 8, 9, 10] });
      }
      const sorted = order.slice(lo, hi).sort((x, y) => P[x] - P[y] || order.indexOf(x) - order.indexOf(y));
      if (sorted.some((x, q) => x !== order[lo + q])) {
        order = [...order.slice(0, lo), ...sorted, ...order.slice(hi)];
        push(2, ["Trộn hai nửa theo độ cao", "Merge the halves by height"], [`${hi - lo} điểm này đã đếm xong với nhau. Trộn chúng thành dãy <b>thấp đến cao</b>${hi - lo > n ? "" : " để dùng cho lần chia lớn hơn"}. Độ cao không đổi, chỉ đổi chỗ đứng.`, `These ${hi - lo} points are done with each other. Merge them from <b>low to high</b>${hi - lo > n ? "" : " for the next larger split"}. Heights stay, only places change.`], { points: true, block: [lo, hi, hi], calc: tally(), lines: [11, 12] });
      }
    };
    sortCount(0, n + 1);

    const look = { points: true, calc: tally() };
    push(3, [`Có ${total} đoạn`, `${total} range${total === 1 ? "" : "s"}`], [`Mỗi cặp điểm được đếm đúng một lần, ở lần chia mà hai điểm nằm ở <b>hai nửa khác nhau</b>. Kết quả: <b>${total}</b>.`, `Every pair of points is counted exactly once, at the split where the two are in <b>different halves</b>. The result is <b>${total}</b>.`], look);
    push(3, ["Chi phí", "Cost"], ["Có log n tầng chia. Mỗi tầng, a và b chỉ tiến nên tốn O(n), trộn cũng O(n). Tổng <b>O(n log n)</b> thời gian, <b>O(n)</b> bộ nhớ.", "There are log n levels of splitting. On each level a and b only move forward, which costs O(n), and merging is O(n) too. Total: <b>O(n log n)</b> time, <b>O(n)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi về tổng một đoạn, hãy đổi sang <b>hiệu hai tổng dồn</b>. Cần đếm cặp (trước, sau) theo giá trị thì <b>vừa sắp xếp trộn vừa đếm</b>.", "For sums of ranges, switch to <b>differences of running totals</b>. To count (earlier, later) pairs by value, <b>count while you merge sort</b>."], look);
    return { nums, P, n, lower, upper, answer: total, steps };
  },

  draw(st, g, { nums, P, n }) {
    const { W } = g, phone = W < 500, lab = 26, pitch = Math.min(phone ? 60 : 100, (W - lab - 4) / (n + 1)), x0 = (W - lab - pitch * (n + 1)) / 2 + lab, X = (q) => x0 + (q + .5) * pitch, d = Math.min(phone ? 34 : 42, pitch - 6);
    const max = Math.max(...P), min = Math.min(...P), H = phone ? 150 : 190, unit = Math.min(phone ? 26 : 34, H / Math.max(1, max - min)), top = 38 + d / 2, base = top + (max - min) * unit, Y = (v) => top + (max - v) * unit, foot = base + d / 2 + 6;
    const pos = {};
    st.order.forEach((p, q) => { pos[p] = q; });
    if (st.points) {
      g.line("zero", x0 - 4, Y(0), x0 + pitch * (n + 1), Y(0), { c: "line", w: 1.5, dash: true });
      g.text("z", x0 - 14, Y(0), "0", { size: 14 });
    }
    // Halves of the current split.
    if (st.block) {
      const [lo, mid, hi] = st.block, half = (key, a, b, c, words) => {
        if (b <= a) return;
        g.box(key, (X(a) + X(b - 1)) / 2, (25 + foot) / 2, (b - a) * pitch - 4, foot - 25, { layer: 0, c, fill: "none", r: 10, edge: 1.5 });
        g.text(key + "t", (X(a) + X(b - 1)) / 2, 9, words, { c, bold: true, size: 14 });
      };
      if (hi > mid) { half("hl", lo, mid, "g0", ["trái", "left"]); half("hr", mid, hi, "g1", ["phải", "right"]); }
      else half("hl", lo, mid, "g3", ["đã trộn", "merged"]);
    }
    if (st.band) {
      const pad = Math.min(unit * .45, 12), y1 = Math.max(29, Y(st.band[1]) - pad), y2 = Math.min(foot - 3, Y(st.band[0]) + pad), [a, b] = st.range, xa = X(a) - pitch / 2 + 4, xb = X(b - 1) + pitch / 2 - 4;
      if (y2 - y1 > 3) g.box("band", (xa + xb) / 2, (y1 + y2) / 2, xb - xa, y2 - y1, { layer: 0, c: "g2", fill: "tint", r: 5, edge: 1.5, dash: true });
      const e = X(st.eye) + d / 2, h = P[st.order[st.eye]];
      g.line("look", e, Y(h), xa, Math.max(29, Math.min(foot - 3, (y1 + y2) / 2)), { c: "g2", w: 2, dash: true });
    }
    if (st.web) for (let i = 0; i <= n; i++) for (let j = i + 1; j <= n; j++) g.line(`w${i}-${j}`, X(i), Y(P[i]), X(j), Y(P[j]), { c: "g3", w: 1 });
    else if (st.points && st.nums) for (let i = 0; i < n; i++) g.line("s" + i, X(i), Y(P[i]), X(i + 1), Y(P[i + 1]), { c: st.neg && nums[i] < 0 ? "red" : "soft", w: st.neg && nums[i] < 0 ? 3 : 1.5 });
    if (st.points && st.slice) {
      const [i, j] = st.slice, x = X(j);
      if (P[i] !== P[j]) {
        g.line("lv", X(i), Y(P[i]), x, Y(P[i]), { c: "g2", dash: true });
        g.line("df", x, Y(P[i]), x, Y(P[j]) + (P[j] > P[i] ? 1 : -1) * (d / 2 + 2), { c: "g2", w: 4, arrow: true });
      }
    }
    if (st.points) P.forEach((v, p) => {
      const q = pos[p], hit = st.hit?.includes(p), eye = st.eye === q, ends = st.slice?.includes(p), inside = !st.block || q >= st.block[0] && q < st.block[2], c = eye ? "red" : hit || ends ? "g2" : !st.block || !inside ? "soft" : st.block[2] === st.block[1] ? "g3" : q < st.block[1] ? "g0" : "g1";
      g.box("p" + p, X(q), Y(v), d, d, { t: v, size: Math.min(d * .46, d * 1.4 / String(v).length), r: d / 2, c, fill: hit || eye ? "solid" : "tint", on: eye || hit || ends, dim: inside ? false : .4 });
      g.text("i" + p, X(q), foot + 12, "P" + p, { size: 13, c: eye ? "red" : hit ? "g2" : "soft", bold: eye || hit });
    });
    if (st.ab) {
      const [a, b] = st.ab, at = (k) => X(k) - pitch / 2;
      if (a === b) g.text("a", Math.min(W - 24, at(a)), foot + 30, "a = b", { size: 14, c: "g2", bold: true });
      else { g.text("a", at(a), foot + 30, "a", { size: 15, c: "g2", bold: true }); g.text("b", Math.min(W - 6, at(b)), foot + 30, "b", { size: 15, c: "g2", bold: true }); }
    }
    if (st.nums) {
      const c = Math.min(phone ? 40 : 50, pitch - 6), y = st.points ? foot + 44 : (top + base) / 2;
      nums.forEach((v, i) => {
        const on = st.slice && i >= st.slice[0] && i < st.slice[1], bad = st.neg && v < 0;
        g.box("n" + i, (X(i) + X(i + 1)) / 2, y, c, st.points ? 28 : c, { t: v, size: 16, c: on ? "g2" : bad ? "red" : "line", fill: on || bad ? "tint" : "pane", on: on || bad });
      });
    }
    g.text("floor", 0, foot + 50, "");
  },
};
