const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 703, Kth Largest Element in a Stream. Only the k largest values are kept, and the smallest of them guards the door. Viewers play, pause, step or scrub, switch language, change speed and try random streams. It reads like a heap visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["KthLargest", "add", "add", "add", "add", "add"], [[3, [4, 5, 8, 2]], [3], [5], [10], [9], [4]]] },
    one: { name: ["k = 1", "k = 1"], input: [["KthLargest", "add", "add", "add"], [[1, []], [-3], [-2], [-4]]] },
    short: { name: ["Chưa đủ k số", "Fewer than k at first"], input: [["KthLargest", "add", "add"], [[2, [0]], [-1], [1]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), k = 2 + f(3), m = 2 + f(3); return [["KthLargest", ...Array(m).fill("add")], [[k, Array.from({ length: k - 1 + f(3) }, () => 1 + f(20))], ...Array.from({ length: m }, () => [1 + f(24)])]]; },
  code: [
    "def __init__(self, k, nums):",
    "    self.k, self.heap = k, []",
    "    for x in nums: self.add(x)",
    "def add(self, val):",
    "    if len(self.heap) < self.k: heappush(self.heap, val)",
    "    elif val > self.heap[0]: heapreplace(self.heap, val)",
    "    return self.heap[0]",
  ],

  record([ops, args]) {
    const [k, nums] = args[0], adds = args.slice(1).map((a) => a[0]), all = [...nums, ...adds], show = (v) => String(v).replace("-", "−"), steps = [];
    // Reference answer: sort everything seen so far, every time.
    const plain = [null, ...adds.map((_, i) => all.slice(0, nums.length + i + 1).sort((a, b) => b - a)[k - 1])], answer = [null];
    let heap = [], seen = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, heap: [...heap], seen, ...extra }), out = () => [{ c: "g2", t: [`kết quả <strong>${answer.slice(1).map(show).join(", ") || "–"}</strong>`, `answers <strong>${answer.slice(1).map(show).join(", ") || "–"}</strong>`] }], th = k === 1 ? "" : k === 2 ? "2nd " : k === 3 ? "3rd " : `${k}th `;

    push(0, [`Luôn biết số lớn thứ ${k === 1 ? "nhất" : k}`, `Always know the ${th}largest`], [`Đã có sẵn ${nums.length} số. Mỗi lần <b>add</b> một số mới, trả về số lớn thứ <b>${k === 1 ? "nhất" : k}</b> trong <b>tất cả</b> các số tới lúc đó.`, `There ${nums.length === 1 ? "is 1 number" : `are ${nums.length} numbers`} at the start. After each <b>add</b>, return the <b>${th}largest</b> of <b>all</b> numbers so far.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [`Các lần add trả về <b>${plain.slice(1).map(show).join(", ")}</b>.`, `The adds return <b>${plain.slice(1).map(show).join(", ")}</b>.`]);
    push(1, ["Sắp xếp lại sau mỗi lần thêm?", "Sort again after every add?"], ["Đúng, nhưng tốn <b>O(n log n) mỗi lần</b>, mà dòng số cứ dài thêm mãi.", "Right, but it costs <b>O(n log n) each time</b>, and the stream keeps growing."]);
    push(1, [`Chỉ cần giữ ${k} số lớn nhất`, k === 1 ? "Keep only the largest" : `Keep only the ${k} largest`], ["Số nằm ngoài nhóm đó <b>không bao giờ quay lại được</b>. <b>Số nhỏ nhất trong nhóm</b> chính là đáp án, nên dùng heap có số nhỏ nhất ở đỉnh.", "A number outside that group <b>can never return</b>. <b>The smallest of the group</b> is the answer, so use a heap with the smallest on top."]);

    push(2, ["Heap còn trống", "The heap is empty"], [nums.length ? "Đưa các số ban đầu vào trước." : "Không có số ban đầu nào.", nums.length ? "First put in the starting numbers." : "There are no starting numbers."], { calc: out(), lines: [0, 1] });
    const insert = (i) => { const v = all[i], full = heap.length === k, low = heap[0]; let kind = "in", lost; if (!full) heap.push(i); else if (v > all[low]) { lost = heap.shift(); heap.push(i); kind = "swap"; } else { lost = i; kind = "no"; } heap.sort((a, b) => all[a] - all[b] || a - b); seen = i + 1; return { kind, lost, low }; };
    const say = ({ kind, low }, v) => kind === "in" ? ["Heap còn chỗ: cho vào.", "There is room: put it in."] : kind === "swap" ? [`Lớn hơn ${show(all[low])}: vào thay, <b>${show(all[low])} bị loại</b>.`, `Larger than ${show(all[low])}: it enters and <b>${show(all[low])} is out</b>.`] : [`Không lớn hơn ${show(all[low])}: <b>bỏ luôn</b>.`, `Not larger than ${show(all[low])}: <b>drop it</b>.`];
    if (nums.length > 7) { nums.forEach((_, i) => insert(i)); push(2, [`Đưa vào ${nums.length} số ban đầu`, `Put in the ${nums.length} starting numbers`], [`Chỉ ${heap.length} số lớn nhất ở lại.`, `Only the ${heap.length} largest stay.`], { calc: out(), lines: [2] }); }
    else nums.forEach((v, i) => { const r = insert(i); push(2, [`Số ban đầu ${show(v)}`, `Starting number ${show(v)}`], say(r, v), { i, ...r, calc: out(), lines: [2, 3, r.kind === "in" ? 4 : 5] }); });
    adds.forEach((v, q) => { const i = nums.length + q, r = insert(i), a = all[heap[0]], [vi, en] = say(r, v); answer.push(a); push(2, [`add(${show(v)}) trả về ${show(a)}`, `add(${show(v)}) returns ${show(a)}`], [`${vi} Đỉnh heap là <b>${show(a)}</b>.`, `${en} The top is <b>${show(a)}</b>.`], { i, ...r, ret: true, calc: out(), lines: [3, r.kind === "in" ? 4 : 5, 6] }); });
    if (JSON.stringify(answer) !== JSON.stringify(plain)) throw new Error("recorded run differs from sorting");

    push(3, ["Xong", "Done"], [`Các lần add trả về <b>${answer.slice(1).map(show).join(", ")}</b>.`, `The adds return <b>${answer.slice(1).map(show).join(", ")}</b>.`], { ret: true, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần add tốn <b>O(log k)</b>, dù dòng số dài bao nhiêu. Bộ nhớ <b>O(k)</b>.", "Each add costs <b>O(log k)</b>, however long the stream. Memory is <b>O(k)</b>."], { ret: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần <b>k số lớn nhất</b> thì dùng heap <b>nhỏ nhất ở đỉnh</b>: nó cho biết ngay ai yếu nhất để loại. Bài 215 cũng vậy.", "For <b>the k largest</b>, use a heap with <b>the smallest on top</b>: it shows at once who is weakest. 215 does the same."], { ret: true });
    return { all, k, first: nums.length, answer, steps };
  },

  draw(st, g, { all, k, first }) {
    const { W } = g, n = all.length, show = (v) => String(v).replace("-", "−"), fit = (t, w, m) => Math.min(m, (w - 6) / t.length * 1.7), p = Math.min(54, (W - 12) / Math.max(n, 5)), X = (i) => W / 2 + (i - (n - 1) / 2) * p, y = 50, q = Math.min(72, (W - 20) / Math.max(k, 3)), y2 = 172, H = (r) => W / 2 + (r - (k - 1) / 2) * q;
    g.text("ls", W / 2, 12, ["dòng số (cam: các lần add)", "the stream (orange: adds)"], { size: 14, c: "soft" });
    all.forEach((v, i) => { const t = show(v), kept = st.heap.includes(i), dead = i < st.seen && !kept; g.box("s" + i, X(i), y, p - 6, p - 6, { t, size: fit(t, p - 6, 20), c: st.i === i ? st.kind === "no" ? "red" : "g2" : i < first ? "g0" : "g1", fill: kept || st.i === i ? "tint" : "pane", on: st.i === i, dim: dead && st.i !== i && .35 }); });
    if (st.part < 2) { g.text("floor", 0, y2 + 74, ""); return; }
    g.text("lh", W / 2, y2 - q / 2 - 18, [`heap: ${k} số lớn nhất`, k === 1 ? "heap: the largest" : `heap: the ${k} largest`], { size: 15, c: "g2" });
    for (let r = 0; r < k; r++) g.box("h" + r, H(r), y2, q - 8, q - 8, { t: "", c: "line", fill: "none", dash: true, layer: 0 });
    st.heap.forEach((i, r) => { const t = show(all[i]); g.box("k" + i, H(r), y2, q - 8, q - 8, { t, size: fit(t, q - 8, 24), c: r === 0 ? "g3" : "g2", fill: "tint", on: r === 0 && st.ret || st.i === i, layer: 2, from: [X(i), y] }); });
    if (st.heap.length) g.tag("top", H(0), y2 + q / 2, y2 + q / 2 + 24, ["đỉnh", "top"], "g3");
    g.text("floor", 0, y2 + 74, "");
  },
};
