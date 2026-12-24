const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 992, Subarrays with K Different Integers. Two sliding windows, at most k and at most k minus one distinct values, move together, and the gap between their left ends counts the exact subarrays. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a sliding window visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 2, 1, 3, 3], 2] },
    three: { name: ["k = 3", "k = 3"], input: [[1, 2, 1, 3, 4, 3], 3] },
    same: { name: ["Toàn số giống nhau", "All the same"], input: [[4, 4, 4, 4], 1] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 5 + R(3); return [Array.from({ length: n }, () => 1 + R(4)), 1 + R(3)]; },
  code: [
    "def at_most(k):",
    "    left = total = 0; count = {}",
    "    for right, x in enumerate(nums):",
    "        count[x] += 1",
    "        while distinct(count) > k:",
    "            count[nums[left]] -= 1; left += 1",
    "        total += right - left + 1",
    "    return total",
    "return at_most(k) - at_most(k - 1)",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, kinds = (i, j) => new Set(nums.slice(i, j + 1)).size;
    const run = (k) => { const cnt = new Map(), out = []; let L = 0; nums.forEach((x, r) => { cnt.set(x, (cnt.get(x) || 0) + 1); while (cnt.size > k) { const y = nums[L++]; cnt.set(y, cnt.get(y) - 1); if (!cnt.get(y)) cnt.delete(y); } out.push(L); }); return out; };
    const A = run(k), B = run(k - 1), add = A.map((a, r) => B[r] - a), answer = add.reduce((x, y) => x + y, 0), sum = (L) => L.reduce((t, l, r) => t + r - l + 1, 0);
    let slow = 0; for (let i = 0; i < n; i++) for (let j = i; j < n; j++) if (kinds(i, j) === k) slow++;
    if (slow !== answer || sum(A) - sum(B) !== answer) throw new Error("brute force says " + slow);
    const all = n * (n + 1) / 2, r0 = add.reduce((b, v, r) => v > add[b] ? r : b, 0);

    push(0, ["Một dãy số và số k", "An array and a number k"], [`Mỗi giá trị một màu. Xét các <b>đoạn liền nhau</b> trong dãy, ở đây k = ${k}.`, `Each value has its own colour. We look at <b>stretches of neighbours</b>, with k = ${k} here.`]);
    push(0, ["Đúng k giá trị khác nhau", "Exactly k different values"], add[r0] ? [`Đoạn từ vị trí ${A[r0]} tới ${r0} có <b>đúng ${k} giá trị khác nhau</b>. Đếm mọi đoạn như vậy.`, `Positions ${A[r0]} to ${r0} hold <b>exactly ${s(k, "distinct value", "distinct values")}</b>. Count every such stretch.`] : [`Đếm các đoạn có <b>đúng ${k} giá trị khác nhau</b>.`, `Count the stretches holding <b>exactly ${s(k, "distinct value", "distinct values")}</b>.`], add[r0] ? { show: [A[r0], r0] } : {});
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], [`Dãy này có ${all} đoạn. Đề cho tới 20 000 số, là <b>200 triệu đoạn</b>, quá chậm.`, `This array has ${s(all, "stretch", "stretches")}. With up to 20,000 numbers there are <b>200 million</b>, far too many.`]);
    push(1, ["Một cửa sổ trượt là đủ?", "Is one sliding window enough?"], add[r0] > 1 ? [`Chưa. Với đầu phải ở ${r0}, có <b>${add[r0]} đầu trái</b> đều đúng, từ ${A[r0]} tới ${B[r0] - 1}. Một cửa sổ chỉ nhớ được một đầu trái.`, `Not quite. With the right end at ${r0}, <b>${add[r0]} left ends</b> work, from ${A[r0]} to ${B[r0] - 1}. One window remembers only one.`] : ["Chưa. Với một đầu phải có thể có <b>cả một dải đầu trái</b> đều đúng, mà một cửa sổ chỉ nhớ được một.", "Not quite. One right end can have <b>a whole range of left ends</b>, and one window remembers only one."], add[r0] > 1 ? { r: r0, good: [A[r0], B[r0] - 1], bare: true } : {});
    push(2, ["Đổi “đúng k” thành “nhiều nhất k”", "Turn “exactly” into “at most”"], [`Đúng ${k} = (nhiều nhất ${k}) trừ (nhiều nhất ${k - 1}). Mỗi vế chỉ cần <b>một cửa sổ</b>. Ta cho cả hai chạy cùng lúc.`, `Exactly ${k} = (at most ${k}) minus (at most ${k - 1}). Each side needs just <b>one window</b>. We run both together.`], { bars: true, done: 0, lines: [0, 1, 8] });
    if (n <= 12) nums.forEach((x, r) => {
      const a = A[r], b = B[r], pa = r ? A[r - 1] : 0, pb = r ? B[r - 1] : 0, m = [], e = [];
      if (a > pa) { m.push(`Cửa sổ ≤ ${k} bỏ bớt, đầu trái tới ${a}.`); e.push(`The ≤ ${k} window drops some, left end now ${a}.`); }
      if (b > r) { m.push(`Cửa sổ ≤ ${k - 1} <b>rỗng</b>.`); e.push(`The ≤ ${k - 1} window is <b>empty</b>.`); } else if (b > pb) { m.push(`Cửa sổ ≤ ${k - 1} co lại, đầu trái tới ${b}.`); e.push(`The ≤ ${k - 1} window shrinks, left end now ${b}.`); }
      if (!m.length) { m.push("Không cửa sổ nào phải co."); e.push("Neither window has to shrink."); }
      m.push(add[r] ? `Lệch nhau <b>${add[r]} đầu trái</b>, thêm ${add[r]} đoạn.` : "Hai đầu trái <b>trùng nhau</b>, không thêm đoạn nào."); e.push(add[r] ? `They differ by <b>${s(add[r], "left end", "left ends")}</b>: add ${add[r]}.` : "Both left ends <b>agree</b>, so nothing is added.");
      push(2, [`Đầu phải ở ${r} (số ${x})`, `Right end at ${r} (value ${x})`], [m.join(" "), e.join(" ")], { r, bars: true, a, b, good: add[r] ? [a, b - 1] : null, done: r + 1, lines: [2, 3, 4, 5, 6] });
    });
    const end = { bars: true, done: n, sum: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Nhiều nhất ${k}: ${sum(A)} đoạn. Nhiều nhất ${k - 1}: ${sum(B)} đoạn. Hiệu là <b>${answer} đoạn đúng ${k} giá trị</b>.`, `At most ${k}: ${sum(A)}. At most ${k - 1}: ${sum(B)}. The difference is <b>${s(answer, "stretch", "stretches")} with exactly ${k}</b>.`], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi đầu trái chỉ đi tới, tối đa n bước, nên thời gian là <b>O(n)</b>. Bộ nhớ <b>O(n)</b> cho bảng đếm.", "Each left end only moves forward, n steps at most, so time is <b>O(n)</b>. Memory is <b>O(n)</b> for the counts."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Đúng k” khó trượt, “nhiều nhất k” thì dễ. Hãy <b>trừ hai lần đếm “nhiều nhất”</b>.", "“Exactly k” is hard to slide, “at most k” is easy. <b>Subtract two “at most” counts</b>."], end);
    return { answer, steps, nums, k, add, A, B };
  },

  draw(st, g, { nums, k, add }) {
    const { W } = g, side = W > 640, n = nums.length, lab = st.bars ? (side ? 90 : 50) : 0, p = Math.min(side ? 80 : 52, (W - 8 - lab) / n), cw = p - 7, x0 = W / 2 - (n * p - lab) / 2, X = (i) => x0 + (i + .5) * p, Y = 76, uniq = [...new Set(nums)], CO = (v) => ["g0", "g1", "g2", "g3", "g4"][uniq.indexOf(v) % 5];
    g.text("floor", 0, 262, "");
    nums.forEach((v, i) => {
      const inn = st.show ? i >= st.show[0] && i <= st.show[1] : st.r !== undefined ? i <= st.r : true, good = st.good && i >= st.good[0] && i <= st.good[1];
      g.box("v" + i, X(i), Y, cw, 40, { t: v, size: 19, bold: true, c: CO(v), fill: "tint", on: st.r === i || !!st.show && inn, dim: inn ? undefined : .35 });
      g.text("i" + i, X(i), Y + 33, i, { size: 14, c: good ? "g2" : "soft", bold: !!good });
      if (good) g.text("ar" + i, X(i), Y + 51, "▲", { size: 15, c: "g2" });
      if (st.done > i) g.text("ad" + i, X(i), Y - 38, `+${add[i]}`, { size: 16, bold: true, c: add[i] ? "g2" : "soft", dim: st.r === i || st.sum ? undefined : .7 });
    });
    if (st.good && st.bare) g.text("gl", W / 2, Y + 82, ["▲ đầu trái đúng", "▲ left ends that work"], { size: 15, c: "g2", bold: true });
    if (!st.bars) return;
    if (st.r !== undefined) [[k, st.a, "g0", 154], [k - 1, st.b, "g3", 194]].forEach(([q, l, c, y], j) => {
      g.text("bl" + j, x0 - lab + 2, y, `≤ ${q}`, { a: "start", size: 16, bold: true, c });
      if (l <= st.r) g.box("bar" + j, (X(l) + X(st.r)) / 2, y, X(st.r) - X(l) + cw, 26, { t: "", c, fill: "tint", r: 5 });
      else g.text("em" + j, X(st.r), y, ["rỗng", "empty"], { size: 14, c: "soft" });
    });
    if (st.done) { const t = add.slice(0, st.done).reduce((a, b) => a + b, 0); g.text("tot", W / 2, st.sum ? 160 : 240, [`Tổng: ${t} đoạn`, `Total: ${t}`], { size: 19, bold: true, c: "g2" }); }
  },
};
