const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 303, Range Sum Query - Immutable. Running totals are stored once, and every query is then the difference of two of them. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and queries. It reads like a prefix sum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["NumArray", "sumRange", "sumRange", "sumRange"], [[[-2, 0, 3, -5, 2, -1]], [0, 2], [2, 5], [0, 5]]] },
    one: { name: ["Hỏi đúng một ô", "A single cell"], input: [["NumArray", "sumRange", "sumRange"], [[[4, 1, 6, 3]], [2, 2], [1, 3]]] },
    plus: { name: ["Toàn số dương", "All positive"], input: [["NumArray", "sumRange", "sumRange"], [[[3, 1, 4, 1, 5]], [1, 3], [3, 4]]] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 5), nums = Array.from({ length: n }, () => Math.floor(Math.random() * 13) - 4), q = Array.from({ length: 3 }, () => { const a = Math.floor(Math.random() * n), b = Math.floor(Math.random() * n); return [Math.min(a, b), Math.max(a, b)]; });
    return [["NumArray", ...q.map(() => "sumRange")], [[nums], ...q]];
  },
  code: [
    "def __init__(self, nums):",
    "    self.prefix = [0] * (len(nums) + 1)",
    "    for i, x in enumerate(nums):",
    "        self.prefix[i + 1] = self.prefix[i] + x",
    "def sumRange(self, left, right):",
    "    return self.prefix[right + 1] - self.prefix[left]",
  ],

  record([ops, args]) {
    const nums = args[0][0], queries = args.slice(1), n = nums.length, prefix = [0], steps = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v), plain = queries.map(([l, r]) => nums.slice(l, r + 1).reduce((a, b) => a + b, 0)), [l0, r0] = queries[0], out = [null];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, known: 0, ...extra });

    push(0, ["Tổng các số từ ô left tới ô right", "Sum the cells from left to right"], [`Mảng <b>không bao giờ thay đổi</b>, nhưng bị hỏi rất nhiều lần. Ở đây có ${queries.length} câu hỏi.`, `The array <b>never changes</b>, but is asked about many times. Here there ${queries.length === 1 ? "is 1 query" : `are ${queries.length} queries`}.`]);
    push(0, [`Ví dụ: từ ô ${l0} tới ô ${r0}`, `For example: cells ${l0} to ${r0}`], [`${nums.slice(l0, r0 + 1).map(par).join(" + ")} = <b>${show(plain[0])}</b>.`, `${nums.slice(l0, r0 + 1).map(par).join(" + ")} = <b>${show(plain[0])}</b>.`], { range: [l0, r0] });
    push(1, ["Cộng lại mỗi lần được hỏi?", "Add them up on every query?"], ["Mỗi câu hỏi tốn <b>O(n)</b>, và cộng đi cộng lại <b>cùng những số đó</b>.", "Each query costs <b>O(n)</b>, adding <b>the same numbers</b> again and again."], { range: [l0, r0] });
    push(1, ["Tổng đoạn là hiệu của hai tổng đầu", "A range is one running total minus another"], ["Tổng từ đầu tới right, <b>trừ đi</b> phần nằm trước left. Chỉ cần tính sẵn các tổng từ đầu.", "Take the total up to right and <b>remove</b> the part before left. So work out the running totals in advance."], { range: [l0, r0], before: l0 });

    push(2, ["Bắt đầu bằng tổng 0", "Start with a total of 0"], ["prefix[0] = 0: tổng của <b>không số nào cả</b>. Nhờ nó mà left = 0 không phải xét riêng.", "prefix[0] = 0: the total of <b>no numbers at all</b>. Thanks to it, left = 0 needs no special case."], { known: 1, hot: [0], lines: [0, 1] });
    for (let i = 0; i < n; i++) {
      prefix.push(prefix[i] + nums[i]);
      push(2, [`Thêm ${show(nums[i])}: tổng là ${show(prefix[i + 1])}`, `Add ${show(nums[i])}: the total is ${show(prefix[i + 1])}`], [`${show(prefix[i])} + ${par(nums[i])} = <b>${show(prefix[i + 1])}</b>.`, `${show(prefix[i])} + ${par(nums[i])} = <b>${show(prefix[i + 1])}</b>.`], { known: i + 2, add: i, lines: [2, 3] });
    }
    queries.forEach(([l, r], k) => {
      const v = prefix[r + 1] - prefix[l];
      out.push(v);
      push(2, [`Hỏi ô ${l} tới ô ${r}: ${show(v)}`, `Cells ${l} to ${r}: ${show(v)}`], [`prefix[${r + 1}] − prefix[${l}] = ${show(prefix[r + 1])} − ${par(prefix[l])} = <b>${show(v)}</b>.`, `prefix[${r + 1}] − prefix[${l}] = ${show(prefix[r + 1])} − ${par(prefix[l])} = <b>${show(v)}</b>.`], { known: n + 1, range: [l, r], minus: l, plus: r + 1, q: k, lines: [4, 5] });
    });
    if (out.slice(1).join() !== plain.join()) throw new Error("recorded run differs from adding each range");

    push(3, ["Xong", "Done"], [`Các câu trả lời: <b>${plain.map(show).join(", ")}</b>.`, `The answers: <b>${plain.map(show).join(", ")}</b>.`], { known: n + 1 });
    push(3, ["Chi phí", "Cost"], ["Chuẩn bị một lần <b>O(n)</b>, rồi mỗi câu hỏi chỉ <b>O(1)</b>. Bộ nhớ thêm <b>O(n)</b>.", "Prepare once in <b>O(n)</b>; then every query is <b>O(1)</b>. Extra memory: <b>O(n)</b>."], { known: n + 1 });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi tổng đoạn nhiều lần trên dữ liệu cố định? Dùng <b>tổng cộng dồn</b>, và để dành <b>một ô 0 ở đầu</b>.", "Many range sums over fixed data? Use <b>prefix sums</b>, with <b>a 0 in front</b>."], { known: n + 1 });
    return { nums, prefix, answer: out, steps };
  },

  draw(st, g, { nums, prefix }) {
    const { W } = g, n = nums.length, pitch = Math.min(80, (W - 6) / Math.max(4, n + 1)), c = Math.min(54, pitch - 5), y = 70, low = y + c / 2 + 78 + c / 2, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, P = (k) => W / 2 + (k - n / 2) * pitch, show = (v) => String(v).replace("-", "−"), size = (v) => Math.min(c * .44, (c - 5) / show(v).length * 1.7);
    nums.forEach((v, k) => {
      const inR = st.range && k >= st.range[0] && k <= st.range[1], cut = st.before !== undefined && k < st.before, now = st.add === k;
      g.box("v" + k, X(k), y, c, c, { t: show(v), size: size(v), c: now ? "g0" : inR ? "g2" : cut ? "red" : "line", fill: inR || cut || now ? "tint" : "pane", on: now || inR, pop: now });
      g.text("i" + k, X(k), y + c / 2 + 14, String(k), { size: 13 });
    });
    if (st.range) { const [a, b] = st.range; g.line("br", X(a) - c / 2, y - c / 2 - 14, X(b) + c / 2, y - c / 2 - 14, { c: "g2", w: 4 }); }
    if (st.known) {
      g.text("lp", W / 2, low - c / 2 - 24, ["prefix (tổng cộng dồn)", "prefix (running totals)"], { size: 15, c: "g3", bold: true });
      for (let k = 0; k <= n; k++) {
        const known = k < st.known, plus = st.plus === k, minus = st.minus === k, fresh = st.add === k - 1 || st.hot?.includes(k), t = known ? show(prefix[k]) : "";
        g.box("p" + k, P(k), low, c, c, { t, size: known ? size(prefix[k]) : 12, c: plus ? "g2" : minus ? "red" : known ? "g3" : "line", fill: known ? "tint" : "none", on: plus || minus || fresh, pop: fresh });
        g.text("s" + k, P(k), low + c / 2 + 18, plus ? "+" : minus ? "−" : "", { size: 24, bold: true, c: plus ? "g2" : "red" });
      }
    }
    g.text("floor", 0, low + c / 2 + 32, "");
  },
};
