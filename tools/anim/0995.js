const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 995, Minimum Number of K Consecutive Bit Flips. Scanning from the left, every bit that reads 0 forces one flip, and a small counter of covering flips replaces rewriting the bits. Viewers play, pause, step or scrub, switch language, change speed and try random bits. It reads like a greedy bit flip visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 1, 1, 0, 1, 0, 0], 3] },
    pairs: { name: ["k = 2", "k = 2"], input: [[0, 1, 0, 1, 0, 1, 0], 2] },
    never: { name: ["Không làm được", "Impossible"], input: [[1, 0, 1, 1, 0], 2] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), n = 5 + R(4), k = 2 + R(3), a = Array(n).fill(1);
    for (let i = 0; i + k <= n; i++) if (R(2)) for (let j = i; j < i + k; j++) a[j] ^= 1;
    if (!R(4)) a[n - 1] ^= 1; return [a, k];
  },
  code: [
    "ends = [0] * (n + 1)",
    "active = flips = 0",
    "for i in range(n):",
    "    active -= ends[i]",
    "    if (nums[i] + active) % 2 == 0:   # reads 0",
    "        if i + k > n: return -1",
    "        active += 1; flips += 1",
    "        ends[i + k] += 1",
    "return flips",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, now = [...nums], flips = [];
    const bin = (a) => parseInt(a.join(""), 2);
    push(0, ["Một dãy bit", "A row of bits"], [`Dãy có <b>${n} bit</b>. Ta muốn biến <b>tất cả thành 1</b>.`, `There are <b>${s(n, "bit", "bits")}</b>. The goal is to turn <b>all of them into 1</b>.`], { now: [...now] });
    push(0, [`Mỗi lần lật ${k} bit liền nhau`, `Each flip covers ${s(k, "neighbour", "neighbours")}`], [`Một lần lật đổi 0 thành 1 và 1 thành 0 trong <b>đúng ${k} ô liền nhau</b>. Tìm số lần lật ít nhất, hoặc −1 nếu không thể.`, `A flip swaps 0 and 1 in <b>exactly ${s(k, "cell", "cells")} in a row</b>. Find the fewest flips, or −1 if it cannot be done.`], { now: nums.map((v, i) => i < k && k <= n ? 1 - v : v), bars: k <= n ? [0] : [], demo: true });
    push(1, ["Thử mọi cách lật?", "Try every set of flips?"], k > n ? [`Dãy ngắn hơn ${k} ô nên không lật được lần nào.`, `The row is shorter than ${k}, so no flip fits at all.`] : [`Có ${n - k + 1} chỗ đặt, mỗi chỗ lật hoặc không: <b>${(2 ** Math.min(n - k + 1, 40)).toLocaleString("en-US").replaceAll(",", " ")} cách</b>. Dãy dài 100 000 thì không thể thử.`, `There are ${s(n - k + 1, "place", "places")} to flip, each used or not: <b>${s(2 ** Math.min(n - k + 1, 40), "way", "ways")}</b>. Hopeless for 100,000 bits.`], { now: [...nums] });
    push(1, ["Lật thật từng ô?", "Rewrite every cell?"], [`Mỗi lần lật phải sửa k ô. Khi n và k đều lớn, tổng cộng tới <b>hàng tỉ lần sửa</b>.`, `Each flip rewrites k cells. When n and k are both large, that adds up to <b>billions of writes</b>.`], { now: [...nums] });
    push(2, ["Số 0 ngoài cùng bên trái", "The leftmost 0"], ["Khi mọi thứ bên trái đã xong, chỉ còn <b>một cách</b> sửa số 0 đó: lật đoạn <b>bắt đầu ngay tại nó</b>. Không phải chọn gì cả.", "Once everything to its left is settled, only <b>one flip</b> can fix that 0: the one <b>starting right there</b>. There is no choice."], { now: [...now], bars: [], lines: [0, 1], count: true });
    let bad = -1;
    for (let i = 0; i < n; i++) {
      const cover = flips.filter((f) => f + k > i).length, ended = flips.includes(i - k), read = (nums[i] + cover) % 2, seen = cover ? [`Gốc là ${nums[i]}, đang bị phủ <b>${cover} lần lật</b>, nên đọc là ${read}.`, `It started as ${nums[i]} and <b>${s(cover, "flip covers", "flips cover")}</b> it, so it reads ${read}.`] : [`Không lần lật nào phủ lên, đọc đúng <b>${read}</b>.`, `No flip covers it, so it reads <b>${read}</b>.`], off = ended ? ["Một lần lật vừa hết tầm. ", "One flip has just ended. "] : ["", ""];
      if (read !== now[i]) throw new Error("reading differs from the real bit");
      if (!read && i + k > n) { bad = i; if (n <= 12) push(2, [`Bit ${i}: kẹt`, `Bit ${i}: stuck`], [`${off[0]}${seen[0]} Từ đây chỉ còn ${n - i} ô, <b>không đủ ${k} ô</b> để lật.`, `${off[1]}${seen[1]} Only ${s(n - i, "cell is", "cells are")} left, <b>not the ${k} a flip needs</b>.`], { now: [...now], bars: [...flips], i, bad: true, count: true, lines: [3, 4, 5] }); break; }
      if (!read) { flips.push(i); for (let j = i; j < i + k; j++) now[j] ^= 1; }
      if (n <= 12) push(2, read ? [`Bit ${i}: đã là 1`, `Bit ${i}: already 1`] : [`Bit ${i}: phải lật`, `Bit ${i}: must flip`], [`${off[0]}${seen[0]} ${read ? "Đi tiếp." : `Lật từ ô ${i} tới ô ${i + k - 1}.`}`, `${off[1]}${seen[1]} ${read ? "Move on." : `Flip cells ${i} to ${i + k - 1}.`}`], { now: [...now], bars: [...flips], i, fresh: !read, count: true, lines: read ? [3, 4] : [3, 4, 6, 7] });
    }
    const answer = bad >= 0 ? -1 : flips.length;
    if (n <= 10 && k <= n) { let best = -1; for (let m = 0; m < 1 << (n - k + 1); m++) { const a = [...nums]; let c = 0; for (let i = 0; i + k <= n; i++) if (m >> i & 1) { c++; for (let j = i; j < i + k; j++) a[j] ^= 1; } if (a.every(Boolean) && (best < 0 || c < best)) best = c; } if (best !== answer) throw new Error("brute force says " + best); }
    const end = { now: [...now], bars: [...flips], done: true, i: undefined, badAt: bad };
    push(3, [`Kết quả: ${answer < 0 ? "−1" : answer}`, `Result: ${answer < 0 ? "−1" : answer}`], answer < 0 ? [`Bit ${bad} đọc là 0 mà không còn chỗ lật. Các bước trước đều bắt buộc, nên <b>không có cách nào</b>.`, `Bit ${bad} reads 0 and no flip fits. Every earlier step was forced, so <b>there is no way</b>.`] : answer ? [`<b>${answer} lần lật</b>, bắt đầu ở ô ${flips.join(", ")}. Lần nào cũng bắt buộc nên không thể ít hơn.`, `<b>${s(answer, "flip", "flips")}</b>, starting at ${flips.join(", ")}. Each one was forced, so fewer is impossible.`] : ["Mọi bit đã là 1 sẵn, <b>không cần lật</b>.", "Every bit is already 1, so <b>no flip is needed</b>."], { ...end, lines: [answer < 0 ? 5 : 8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô chỉ xem một lần với vài phép tính: <b>O(n)</b>, không phụ thuộc k. Bộ nhớ <b>O(n)</b> để ghi chỗ mỗi lần lật kết thúc.", "Each cell is seen once with a few operations: <b>O(n)</b>, whatever k is. Memory is <b>O(n)</b> to note where each flip ends."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng sửa cả đoạn. Hãy đếm <b>bao nhiêu đoạn đang phủ lên ô này</b>, cộng ở đầu đoạn và trừ ở cuối đoạn.", "Do not rewrite whole ranges. Count <b>how many ranges cover this cell</b>, adding at the start and subtracting at the end."], end);
    return { answer, steps, nums, k, n };
  },

  draw(st, g, { nums, k, n }) {
    const { W } = g, side = W > 640, lab = side ? 90 : 54, p = Math.min(side ? 74 : 50, (W - 8 - lab) / n), cw = p - 6, x0 = W / 2 - (n * p - lab) / 2, X = (i) => x0 + (i + .5) * p;
    g.text("floor", 0, 262, "");
    g.text("l1", x0 - lab + 2, 46, ["gốc", "start"], { a: "start", size: 14, c: "soft" }); g.text("l2", x0 - lab + 2, 98, ["bây giờ", "now"], { a: "start", size: 14, c: "soft" });
    for (let i = 0; i < n; i++) {
      const on = st.i === i, fin = st.i !== undefined && i < st.i || st.done, bad = st.bad && on || st.badAt === i;
      g.text("i" + i, X(i), 14, i, { size: 14, c: on ? "g1" : "soft", bold: on });
      g.box("a" + i, X(i), 46, cw, 30, { t: nums[i], size: 16, c: "line", fill: "pane", ink: "soft" });
      g.box("b" + i, X(i), 98, cw, 40, { t: st.now[i], size: 20, bold: true, c: bad ? "red" : on ? "g1" : st.now[i] ? "g2" : "g0", fill: "tint", on: on || bad, dim: !on && !fin && st.i !== undefined ? .75 : undefined });
    }
    const free = [];
    (st.bars || []).forEach((f, j) => {
      let r = free.findIndex((e) => e <= f); if (r < 0) r = free.length; free[r] = f + k;
      const live = st.demo || st.done || st.i !== undefined && f + k > st.i, last = st.fresh && j === st.bars.length - 1;
      g.box("f" + f, (X(f) + X(f + k - 1)) / 2, 140 + r * 25, (k - 1) * p + cw, 20, { t: st.demo ? "" : [`lật ${j + 1}`, `flip ${j + 1}`], size: 13, c: last ? "g1" : "g3", fill: "tint", on: last, r: 5, dim: live ? undefined : .35 });
    });
    if (st.count || st.done) g.text("tot", W / 2, 250, [`Đã lật ${(st.bars || []).length} lần`, `Flips so far: ${(st.bars || []).length}`], { size: 18, bold: true, c: st.badAt >= 0 ? "red" : "g2" });
  },
};
