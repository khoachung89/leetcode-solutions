const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1046, Last Stone Weight. A max-heap always hands over the two heaviest stones to smash together. Viewers play, pause, step or scrub, switch language, change speed and try random stones. It reads like a heap simulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, 4, 1, 8, 1]] },
    zero: { name: ["Tan hết", "Nothing left"], input: [[9, 3, 2, 10]] },
    same: { name: ["Ba viên bằng nhau", "Three equal stones"], input: [[3, 3, 3]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 + f(4) }, () => 1 + f(15))]; },
  code: [
    "heap = max-heap of stones",
    "while len(heap) > 1:",
    "    a = pop the heaviest",
    "    b = pop the next heaviest",
    "    if a != b:",
    "        push a - b",
    "return heap[0] if heap else 0",
  ],

  record([stones]) {
    const n = stones.length, steps = [];
    // Reference answer: sort the list again before every smash.
    const list = [...stones];
    while (list.length > 1) { list.sort((x, y) => x - y); const a = list.pop(), b = list.pop(); if (a !== b) list.push(a - b); }
    const plain = list[0] ?? 0;
    let w = stones.map((v, id) => ({ id, v }));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, w: w.map((s) => ({ ...s })), ...extra }), order = () => w.sort((x, y) => y.v - x.v || x.id - y.id);

    push(0, ["Đập đá cho tới viên cuối cùng", "Smash stones until one is left"], ["Mỗi lượt lấy <b>hai viên nặng nhất</b> đập vào nhau. Bằng nhau thì cả hai tan. Khác nhau thì viên nặng <b>còn lại phần chênh lệch</b>.", "Each turn, smash <b>the two heaviest</b> together. If equal, both vanish. Otherwise the heavier keeps <b>the difference</b>."]);
    push(0, [`Ở đây còn lại ${plain}`, `Here ${plain} is left`], plain ? ["Đó là cân nặng của viên cuối cùng.", "That is the weight of the last stone."] : ["Không còn viên nào, nên trả về 0.", "No stone is left, so return 0."]);
    push(1, ["Sắp xếp lại sau mỗi lần đập?", "Sort again after every smash?"], ["Đúng, nhưng mỗi lượt tốn <b>O(n log n)</b>, trong khi chỉ có <b>một viên mới</b>.", "Right, but each turn costs <b>O(n log n)</b>, though only <b>one stone is new</b>."]);
    push(1, ["Dùng max-heap", "Use a max-heap"], ["Heap đưa ra viên nặng nhất trong <b>O(log n)</b>, và nhận viên mới cũng <b>O(log n)</b>. Hình vẽ xếp từ nặng tới nhẹ cho dễ nhìn.", "A heap gives the heaviest in <b>O(log n)</b> and takes a new one in <b>O(log n)</b>. The picture lines them up from heavy to light."]);

    order();
    push(2, ["Đưa hết vào heap", "Put them all in the heap"], [`${n} viên đá.`, `${n} stone${n === 1 ? "" : "s"}.`], { lines: [0] });
    while (w.length > 1) {
      const [a, b] = w;
      push(2, [`Lấy ra ${a.v} và ${b.v}`, `Take out ${a.v} and ${b.v}`], ["Hai viên nặng nhất.", "The two heaviest."], { hit: [a.id, b.id], lines: [1, 2, 3] });
      w = w.slice(2);
      const left = a.v - b.v;
      if (left) w.push({ id: a.id, v: left });
      order();
      push(2, left ? [`Còn lại ${a.v} − ${b.v} = ${left}`, `${a.v} − ${b.v} = ${left} remains`] : ["Bằng nhau: tan hết", "Equal: both vanish"], left ? [`Bỏ viên <b>${left}</b> trở lại heap.`, `Put the <b>${left}</b> back into the heap.`] : [`Heap còn ${w.length} viên.`, `The heap has ${w.length} left.`], { back: left ? a.id : undefined, lines: left ? [4, 5] : [4] });
    }
    const answer = w[0]?.v ?? 0;
    if (answer !== plain) throw new Error("recorded run differs from sorting each time");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lượt bớt ít nhất một viên: thời gian <b>O(n log n)</b>, bộ nhớ <b>O(n)</b>.", "Every turn removes at least one stone: <b>O(n log n)</b> time, <b>O(n)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần lấy <b>lớn nhất nhiều lần</b> mà dữ liệu vẫn thay đổi thì dùng heap. Python chỉ có min-heap: <b>đổi dấu</b> để thành max-heap.", "Taking <b>the largest again and again</b> from changing data calls for a heap. Python has only a min-heap: <b>negate the values</b>."]);
    return { stones, n, answer, steps };
  },

  draw(st, g, { stones, n }) {
    const { W } = g, max = Math.max(...stones), p = Math.min(82, (W - 10) / Math.max(n, 4)), D = (v) => p * (.48 + .44 * Math.sqrt(v / max)), hit = st.hit ?? [], rest = st.w.filter((s) => !hit.includes(s.id)), y2 = 146, y1 = 50, X = (i, m) => W / 2 + (i - (m - 1) / 2) * p;
    const put = (s, x, y, extra) => { const d = D(s.v), t = String(s.v); g.box("s" + s.id, x, y, d, d, { t, r: d / 2, size: Math.min(24, d * .46, (d - 8) / t.length * 1.7), fill: "tint", ...extra }); };
    rest.forEach((s, i) => put(s, X(i, rest.length), y2, { c: st.back === s.id ? "g2" : "g0", on: st.back === s.id }));
    hit.forEach((id, k) => put(st.w.find((s) => s.id === id), W / 2 + (k ? 1 : -1) * (p / 2 + 6), y1, { c: "g1", on: true }));
    if (st.hit) g.text("bang", W / 2, 10 + 3, "✦", { size: 18, c: "red" });
    if (!st.w.length) g.text("none", W / 2, y2, ["trống", "empty"], { size: 17, c: "soft" });
    g.text("floor", 0, y2 + 50, "");
  },
};
