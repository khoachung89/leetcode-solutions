const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 724, Find Pivot Index. Knowing the total, the right side follows from the left side at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a prefix sum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 7, 3, 6, 5, 6]] },
    no: { name: ["Không có", "There is none"], input: [[1, 2, 3]] },
    first: { name: ["Ngay đầu mảng", "At the very start"], input: [[2, 1, -1]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), a = Array.from({ length: 1 + f(4) }, () => f(10) - 2), b = Array.from({ length: 1 + f(4) }, () => f(10) - 2), s = (l) => l.reduce((x, y) => x + y, 0); if (f(4)) b.push(s(a) - s(b)); return [[...a, f(10), ...b]]; },
  code: [
    "total, left = sum(nums), 0",
    "for i, x in enumerate(nums):",
    "    if left == total - left - x:",
    "        return i",
    "    left += x",
    "return -1",
  ],

  record([nums]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v), sum = (l) => l.reduce((a, b) => a + b, 0), total = sum(nums);
    // Reference answer: add up both sides for every place.
    const plain = nums.findIndex((_, i) => sum(nums.slice(0, i)) === sum(nums.slice(i + 1)));
    let left = 0, answer = -1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Vị trí nào chia đều hai bên?", "Which place balances both sides?"], ["Tổng các số <b>bên trái</b> phải bằng tổng các số <b>bên phải</b>, không tính số ở giữa. Lấy vị trí đầu tiên như vậy.", "The sum on its <b>left</b> must equal the sum on its <b>right</b>, leaving out the number itself. Take the first such place."]);
    push(0, plain < 0 ? ["Ở đây không có: −1", "Here there is none: −1"] : [`Ở đây là vị trí ${plain}`, `Here it is place ${plain}`], plain < 0 ? ["Không vị trí nào cân bằng.", "No place is balanced."] : [`Mỗi bên có tổng <b>${show(sum(nums.slice(0, plain)))}</b>.`, `Each side adds up to <b>${show(sum(nums.slice(0, plain)))}</b>.`], plain < 0 ? {} : { i: plain, sides: [sum(nums.slice(0, plain)), sum(nums.slice(plain + 1))], ok: true });
    push(1, ["Mỗi vị trí cộng lại hai bên?", "Add up both sides at every place?"], [`${n} vị trí, mỗi vị trí cộng gần ${n} số: <b>O(n²)</b>.`, `${n} place${n === 1 ? "" : "s"}, each adding about ${n}: <b>O(n²)</b>.`]);
    push(1, ["Biết tổng cả mảng là đủ", "The grand total is enough"], ["Bên phải = <b>tổng − bên trái − chính nó</b>. Bên trái thì chỉ cần <b>cộng dồn</b> khi đi tới.", "Right = <b>total − left − itself</b>. And the left side just <b>grows</b> as we walk."]);

    push(2, [`Tổng cả mảng: ${show(total)}`, `The total is ${show(total)}`], ["Bên trái vị trí 0 chưa có gì: 0.", "Nothing lies left of place 0: 0."], { lines: [0] });
    for (let i = 0; i < n; i++) {
      const x = nums[i], right = total - left - x, ok = left === right;
      push(2, [`Vị trí ${i}: trái ${show(left)}, phải ${show(right)}`, `Place ${i}: left ${show(left)}, right ${show(right)}`], [`Phải = ${show(total)} − ${par(left)} − ${par(x)} = ${show(right)}. ${ok ? "<b>Cân bằng!</b>" : `Lệch. Cộng ${show(x)} vào bên trái.`}`, `Right = ${show(total)} − ${par(left)} − ${par(x)} = ${show(right)}. ${ok ? "<b>Balanced!</b>" : `Not equal. Add ${show(x)} to the left.`}`], { i, sides: [left, right], ok, lines: ok ? [1, 2, 3] : [1, 2, 4] });
      if (ok) { answer = i; break; }
      left += x;
    }
    if (answer !== plain) throw new Error("recorded run differs from adding both sides");

    const end = answer < 0 ? {} : { i: answer, sides: [left, left], ok: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${show(answer)}</b>.`, `Return <b>${show(answer)}</b>.`], { ...end, lines: [answer < 0 ? 5 : 3] });
    push(3, ["Chi phí", "Cost"], ["Một lượt tính tổng, một lượt tìm: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass for the total, one to search: <b>O(n)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Biết <b>tổng</b> và <b>một phần</b> thì suy ra ngay phần kia. Có số âm nên <b>không được dừng sớm</b> khi bên trái đã lớn hơn.", "From <b>the total</b> and <b>one part</b> the other part follows. With negatives, <b>do not stop early</b> when the left gets larger."], end);
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, show = (v) => String(v).replace("-", "−"), p = Math.min(64, (W - 14) / Math.max(n, 5)), c = p - Math.min(8, p * .16), y = 40, X = (i) => W / 2 + (i - (n - 1) / 2) * p, on = st.i !== undefined, by = y + c / 2 + 96, arm = Math.min(150, W * .3);
    nums.forEach((v, i) => { const t = show(v), mid = st.i === i; g.box("n" + i, X(i), y, c, c, { t, size: Math.min(c * .48, (c - 5) / t.length * 1.7), c: mid ? st.ok ? "g2" : "g3" : !on ? "soft" : i < st.i ? "g0" : "g1", fill: on ? "tint" : "pane", on: mid }); g.text("i" + i, X(i), y + c / 2 + 14, String(i), { size: Math.min(14, p * .4), c: "soft" }); });
    // A pair of scales: the heavier side hangs lower.
    if (on) {
      const [a, b] = st.sides, tilt = a === b ? 0 : a > b ? 12 : -12;
      g.line("beam", W / 2 - arm, by + tilt, W / 2 + arm, by - tilt, { c: st.ok ? "g2" : "soft", w: 4 });
      g.line("post", W / 2, by, W / 2, by + 50, { c: st.ok ? "g2" : "soft", w: 4 });
      [["trái", "left", a, -1, "g0"], ["phải", "right", b, 1, "g1"]].forEach(([vi, en, v, s, col]) => { const t = show(v), yy = by - s * tilt; g.box("s" + s, W / 2 + s * arm, yy - 24, 70, 40, { t, size: Math.min(22, 64 / t.length * 1.7), c: st.ok ? "g2" : col, fill: "tint", on: st.ok }); g.text("t" + s, W / 2 + s * arm, yy + 18, [vi, en], { size: 15, c: col }); });
    }
    g.text("floor", 0, by + 60, "");
  },
};
