const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 108, Convert Sorted Array to Binary Search Tree. The middle number of each range becomes a root, and the two halves become its subtrees. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a divide and conquer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-10, -3, 0, 5, 9]] },
    full: { name: ["Bảy số", "Seven numbers"], input: [[1, 2, 3, 4, 5, 6, 7]] },
    two: { name: ["Hai số", "Two numbers"], input: [[1, 3]] },
  },
  random() {
    let v = Math.floor(Math.random() * 6) - 6;
    return [Array.from({ length: 3 + Math.floor(Math.random() * 7) }, () => v += 1 + Math.floor(Math.random() * 4))];
  },
  code: [
    "def build(lo, hi):",
    "    if lo > hi:",
    "        return None",
    "    mid = (lo + hi) // 2",
    "    return TreeNode(nums[mid],",
    "                    build(lo, mid - 1),",
    "                    build(mid + 1, hi))",
    "return build(0, len(nums) - 1)",
  ],

  record([nums]) {
    // tree[k]: depth and parent index of the node made from nums[k]
    const n = nums.length, tree = {}, steps = [], show = (v) => String(v).replace("-", "−"), row = (a, b) => nums.slice(a, b + 1).map(show).join(", ");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, made: Object.keys(tree).map(Number), ...extra });
    const mids = [], plan = (lo, hi, d, p) => { if (lo > hi) return; const m = (lo + hi) >> 1; mids.push([m, d, p]); plan(lo, m - 1, d + 1, m); plan(m + 1, hi, d + 1, m); };
    plan(0, n - 1, 0, -1);
    const deep = Math.max(...mids.map((m) => m[1])) + 1;

    push(0, ["Biến mảng đã sắp xếp thành cây tìm kiếm", "Turn a sorted array into a search tree"], ["Ở mỗi nút: bên trái <b>nhỏ hơn</b>, bên phải <b>lớn hơn</b>. Và cây phải <b>cân bằng</b>: hai bên lệch nhau nhiều nhất một tầng.", "At every node: smaller values on the <b>left</b>, larger on the <b>right</b>. And the tree must be <b>balanced</b>: the two sides differ by at most one level."]);
    push(0, [`Ở đây chỉ cần ${deep} tầng`, `Here ${deep} level${deep === 1 ? " is" : "s are"} enough`], [`Đây là một đáp án đúng cho ${n} số. Có thể có nhiều đáp án khác.`, `This is one valid answer for ${n} number${n === 1 ? "" : "s"}. There may be others.`], { goal: true });
    push(1, ["Chèn lần lượt từ trái sang?", "Insert them from left to right?"], n > 2 ? [`Số sau luôn lớn hơn nên cứ đi về bên phải: thành một <b>đường thẳng ${n} tầng</b>, không cân bằng.`, `Each number is larger, so it always goes right: a <b>straight line of ${n} levels</b>, not balanced.`] : ["Mảng dài thì mọi số cứ nối về bên phải thành <b>một đường thẳng</b>, không cân bằng.", "In a long array every number would hang to the right: <b>a straight line</b>, not balanced."], { chain: n > 2 });
    push(1, ["Ai nên làm gốc?", "Who should be the root?"], ["<b>Số ở giữa</b>. Khi đó hai bên có số lượng gần bằng nhau. Mỗi bên lại là một mảng đã sắp xếp: <b>làm y như vậy</b>.", "<b>The middle number</b>. Then both sides hold almost the same amount. Each side is again a sorted array: <b>do the same</b>."], { mid: (n - 1) >> 1, lo: 0, hi: n - 1 });

    const build = (lo, hi, d, p) => {
      if (lo > hi) return null;
      const m = Math.floor((lo + hi) / 2);
      tree[m] = { d, p };
      const side = p < 0 ? ["gốc", "the root"] : m < p ? [`con trái của ${show(nums[p])}`, `left child of ${show(nums[p])}`] : [`con phải của ${show(nums[p])}`, `right child of ${show(nums[p])}`];
      push(2, [`${show(nums[m])} làm ${side[0]}`, `${show(nums[m])} is ${side[1]}`], lo === hi ? ["Đoạn chỉ còn <b>một số</b>, nên nó là lá.", "The range holds <b>one number</b>, so it is a leaf."] : [`Giữa đoạn <b>${row(lo, hi)}</b>. ${m > lo ? `Trái: ${row(lo, m - 1)}` : "Trái: trống"}. ${m < hi ? `Phải: ${row(m + 1, hi)}` : "Phải: trống"}.`, `The middle of <b>${row(lo, hi)}</b>. ${m > lo ? `Left: ${row(lo, m - 1)}` : "Left: empty"}. ${m < hi ? `Right: ${row(m + 1, hi)}` : "Right: empty"}.`], { lo, hi, mid: m, calc: [{ c: "g0", t: `lo <strong>${lo}</strong>` }, { c: "g1", t: `hi <strong>${hi}</strong>` }, { c: "red", t: `mid <strong>${m}</strong>` }], lines: [0, 3, 4, 5, 6] });
      return { m, l: build(lo, m - 1, d + 1, m), r: build(m + 1, hi, d + 1, m) };
    };
    const root = build(0, n - 1, 0, -1), answer = [], q = [root];
    while (q.length) { const x = q.shift(); answer.push(x ? nums[x.m] : null); if (x) q.push(x.l, x.r); }
    while (answer[answer.length - 1] === null) answer.pop();
    const tall = (x) => { if (!x) return 0; const a = tall(x.l), b = tall(x.r); if (Math.abs(a - b) > 1) throw new Error("not balanced"); return 1 + Math.max(a, b); }, flat = (x) => x ? [...flat(x.l), nums[x.m], ...flat(x.r)] : [];
    tall(root);
    if (flat(root).join() !== nums.join()) throw new Error("not a search tree of the numbers");

    const end = { end: true };
    push(3, ["Xong", "Done"], [`Cây có ${deep} tầng, đọc từ trái sang phải vẫn ra <b>${row(0, n - 1)}</b>.`, `The tree has ${deep} level${deep === 1 ? "" : "s"}, and from left to right it still reads <b>${row(0, n - 1)}</b>.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số thành một nút đúng một lần: thời gian <b>O(n)</b>. Mỗi lần chia đôi nên đệ quy chỉ sâu <b>O(log n)</b>.", "Each number becomes a node once: <b>O(n)</b> time. Halving keeps the recursion <b>O(log n)</b> deep."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn cân bằng thì <b>lấy phần tử giữa</b>, rồi làm lại với hai nửa. Đây là tư duy chia để trị.", "To get balance, <b>take the middle</b> and repeat on both halves. This is divide and conquer."], end);
    return { nums, place: Object.fromEntries(mids.map(([m, d, p]) => [m, { d, p }])), deep, answer, steps };
  },

  draw(st, g, { nums, place, deep }) {
    const { W } = g, n = nums.length, pitch = Math.min(82, (W - 6) / Math.max(3, n)), c = Math.min(52, pitch - 4), X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, y = 34, lh = 66, top = y + 88, d = Math.min(46, pitch + 2), show = (v) => String(v).replace("-", "−"), size = (v, w) => Math.min(20, w * .46, (w - 6) / show(v).length * 1.7);
    nums.forEach((v, k) => {
      const inside = st.lo === undefined || k >= st.lo && k <= st.hi, mid = st.mid === k, col = mid ? "red" : st.lo === undefined ? "line" : !inside ? "line" : k < st.mid ? "g0" : "g1";
      g.box("a" + k, X(k), y, c, c, { t: show(v), size: size(v, c), c: col, fill: col === "line" ? "pane" : "tint", on: mid, dim: !inside && .35 });
    });
    const step = st.chain ? Math.min(lh, (deep * lh) / n) : lh, Y = (k) => top + (st.chain ? k * step : place[k].d * lh);
    nums.forEach((v, k) => {
      if (!st.goal && !st.chain && !st.made.includes(k)) return;
      const p = st.chain ? k - 1 : place[k].p, now = st.mid === k && st.part === 2, w = st.chain ? Math.min(d, step * 1.25, 34) : d, col = st.chain ? "red" : now ? "red" : "g2";
      if (p >= 0) g.line("e" + k, X(p), Y(p), X(k), Y(k), { layer: 1, w: 2, c: st.chain ? "red" : "line" });
      g.box("n" + k, X(k), Y(k), w, w, { t: show(v), size: size(v, w), r: w / 2, layer: 2, c: col, fill: "tint", on: now, from: now ? [X(k), y] : undefined });
    });
    g.text("floor", 0, top + (deep - 1) * lh + d / 2 + 10, "");
  },
};
