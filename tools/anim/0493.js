const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 493, Reverse Pairs. Cells drop down a merge sort tree and rise again sorted, while two forward-only pointers count the pairs that cross each split. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a merge sort visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 1, 8, 3, 2, 9, 4, 1]] },
    negative: { name: ["Có số âm", "Negative numbers"], input: [[2, -3, 1, -4, -4]] },
    none: { name: ["Không có cặp nào", "No pairs"], input: [[1, 3, 4, 2, 5]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 13) - (Math.random() < .2 ? 4 : 0))]; },
  code: [
    "def sort_count(lo, hi):",
    "    if hi - lo <= 1: return 0",
    "    mid = (lo + hi) // 2",
    "    count = sort_count(lo, mid) + sort_count(mid, hi)",
    "    j = mid",
    "    for i in range(lo, mid):",
    "        while j < hi and a[i] > 2 * a[j]:",
    "            j += 1",
    "        count += j - mid",
    ["    # đếm xong rồi mới trộn", "    # merge only after counting"],
    "    a[lo:hi] = merge(a[lo:mid], a[mid:hi])",
    "    return count",
  ],

  record([nums]) {
    const n = nums.length, steps = [], S = (k, one = "pair", many = "pairs") => `${k} ${k === 1 ? one : many}`;
    const pairs = [];
    let exact = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (nums[i] > 2 * nums[j]) { exact++; if (pairs.length < 40) pairs.push([i, j]); }
    // Each cell knows its depth in the merge sort tree and its position.
    let cells = nums.map((v, i) => ({ id: i, v, d: 0, p: i })), deep = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cells: cells.map((c) => ({ ...c })), ...extra });
    const list = (x) => x.length > 6 ? x.slice(0, 6).join(", ") + "…" : x.join(", ");

    push(0, ["Cặp ngược là gì?", "What is a reverse pair?"], [`Số đứng trước phải lớn hơn <b>gấp đôi</b> số đứng sau: i < j và a[i] > 2 × a[j].`.replace("i < j", "i &lt; j"), "The earlier number must be more than <b>twice</b> the later one: i &lt; j and a[i] > 2 × a[j]."]);
    const [f] = pairs;
    push(0, [`Mảng này có ${exact} cặp`, `This array has ${S(exact)}`], f ? [`Ví dụ ${nums[f[0]]} > 2 × ${nums[f[1]]} = ${2 * nums[f[1]]}. Mỗi cung nối một cặp như vậy.`, `For example ${nums[f[0]]} > 2 × ${nums[f[1]]} = ${2 * nums[f[1]]}. Each arc joins one such pair.`] : ["Không có số nào lớn hơn gấp đôi một số đứng sau nó.", "No number is more than twice a number after it."], { arcs: pairs });
    push(1, ["So từng cặp", "Compare every pair"], [`Với ${n} số phải so <b>${n * (n - 1) / 2}</b> lần. Với 50 000 số là khoảng <b>1,25 tỉ</b> lần, quá chậm.`, `${n} number${n === 1 ? " needs" : "s need"} <b>${n * (n - 1) / 2}</b> comparison${n * (n - 1) / 2 === 1 ? "" : "s"}. With 50,000 numbers it is about <b>1.25 billion</b>, too slow.`], { arcs: nums.slice(1).map((_, k) => [0, k + 1]), soft: true });
    let odd = null;
    for (let i = 0; i < n && !odd; i++) for (let j = i + 1; j < n; j++) if (nums[i] > nums[j] && nums[i] <= 2 * nums[j]) { odd = [i, j]; break; }
    push(1, ["Đếm ngay trong lúc trộn?", "Count during the merge?"], odd
      ? [`Phép trộn chỉ hỏi số nào nhỏ hơn. ${nums[odd[0]]} > ${nums[odd[1]]} nên ${nums[odd[1]]} được xếp trước, nhưng ${nums[odd[0]]} ≤ ${2 * nums[odd[1]]} nên đó <b>không phải</b> cặp ngược. Phải đếm riêng.`, `Merging only asks which number is smaller. ${nums[odd[0]]} > ${nums[odd[1]]}, so ${nums[odd[1]]} goes first, yet ${nums[odd[0]]} ≤ ${2 * nums[odd[1]]}, so it is <b>not</b> a reverse pair. Counting needs its own pass.`]
      : ["Phép trộn chỉ hỏi số nào nhỏ hơn, ví dụ 3 > 2. Nhưng 3 ≤ 2 × 2 nên (3, 2) <b>không phải</b> cặp ngược. Hai câu hỏi khác nhau, phải đếm riêng.", "Merging only asks which number is smaller, as in 3 > 2. But 3 ≤ 2 × 2, so (3, 2) is <b>not</b> a reverse pair. The questions differ, so counting needs its own pass."], { arcs: odd ? [odd] : [], bad: true });

    const half = n >> 1, byValue = (x, y) => x.v - y.v || x.id - y.id;
    if (n > 1) {
      const keep = cells;
      cells = [...cells.slice(0, half).sort(byValue), ...cells.slice(half).sort(byValue)].map((c, p) => ({ ...c, d: 1, p }));
      push(2, ["Nếu hai nửa đã sắp xếp", "If both halves were sorted"], ["Số bên trái <b>lớn dần</b>, nên số bên phải nào đã thỏa với nó thì cũng thỏa với mọi số trái sau nó. Con trỏ bên phải <b>chỉ đi tới</b>, không bao giờ lùi.", "Left numbers <b>grow</b>, so a right number that pairs with one of them also pairs with every later left number. The right pointer <b>only moves forward</b>."], { split: half, halves: true, lines: [3] });
      cells = keep;
    }
    // Send every cell to its leaf.
    const leaf = (lo, hi, d) => { deep = Math.max(deep, d); if (hi - lo <= 1) { if (hi > lo) cells[lo].d = d; return; } const m = lo + hi >> 1; leaf(lo, m, d + 1); leaf(m, hi, d + 1); };
    leaf(0, n, 0);
    push(2, n > 1 ? ["Chia đôi đến khi còn từng ô", "Split down to single cells"] : ["Không có gì để chia", "Nothing to split"], n > 1 ? ["Mỗi cặp hoặc nằm trọn trong một nửa, hoặc <b>bắc qua chỗ chia</b>. Từ dưới lên, ở mỗi chỗ chia chỉ đếm cặp bắc qua, rồi trộn cho có thứ tự.", "Each pair lies inside one half or <b>crosses the split</b>. Going up, count only the crossing pairs at each split, then merge to keep things sorted."] : ["Mảng có chưa tới hai số nên không có cặp nào.", "With fewer than two numbers there are no pairs."], { lines: n > 1 ? [0, 1, 2, 3] : [0, 1], calc: [{ c: "g0", t: ["tổng: <strong>0</strong>", "total: <strong>0</strong>"] }] });

    let total = 0;
    const calc = () => [{ c: "g0", t: [`tổng: <strong>${total}</strong>`, `total: <strong>${total}</strong>`] }], show = n <= 12;
    const go = (lo, hi, d) => {
      if (hi - lo <= 1) return;
      const mid = lo + hi >> 1, small = hi - lo === 2 && d > 0;
      go(lo, mid, d + 1); go(mid, hi, d + 1);
      let j = mid;
      for (let i = lo; i < mid; i++) {
        const v = cells[i].v, was = j;
        while (j < hi && v > 2 * cells[j].v) j++;
        const got = j - mid;
        total += got;
        if (!show) continue;
        const passed = cells.slice(was, j).map((c) => c.v), stop = j < hi ? cells[j].v : null, view = { act: [lo, mid, hi, d], i, j, got, calc: calc(), arcs: Array.from({ length: got }, (_, k) => [cells[i].id, cells[mid + k].id]) };
        if (small) push(2, got ? [`${v} > 2 × ${passed[0]}: một cặp`, `${v} > 2 × ${passed[0]}: one pair`] : [`${v} ≤ 2 × ${stop}: không có cặp`, `${v} ≤ 2 × ${stop}: no pair`], got ? ["Cộng 1 vào tổng, rồi trộn hai ô này theo thứ tự tăng.", "Add 1 to the total, then merge these two cells in increasing order."] : ["Không cộng gì. Trộn hai ô này theo thứ tự tăng.", "Nothing to add. Merge these two cells in increasing order."], { ...view, lines: [4, 5, 6, 7, 8, 9, 10] });
        else {
          const vi = [], en = [];
          if (passed.length) { vi.push(`j đi qua ${list(passed)} vì gấp đôi vẫn nhỏ hơn ${v}.`); en.push(`j passes ${list(passed)}: twice ${passed.length === 1 ? "that" : "each"} is still below ${v}.`); }
          else if (got) { vi.push(`${got === 1 ? "Số" : `${got} số`} j đã qua vẫn tính.`); en.push(`The ${got === 1 ? "number" : `${got} numbers`} already passed still count${got === 1 ? "s" : ""}.`); }
          if (stop !== null) { vi.push(`j dừng ở ${stop} vì ${v} ≤ ${2 * stop}.`); en.push(`j stops at ${stop}, since ${v} ≤ ${2 * stop}.`); }
          else { vi.push("j đã hết nửa phải."); en.push("j has used up the right half."); }
          push(2, [`i ở số ${v}: thêm ${got} cặp`, `i on ${v}: ${got} more pair${got === 1 ? "" : "s"}`], [`${vi.join(" ")} Bên trái j có <b>${got}</b> ô.`, `${en.join(" ")} There ${got === 1 ? "is" : "are"} <b>${S(got, "cell", "cells")}</b> before j.`], { ...view, lines: [5, 6, 7, 8] });
        }
      }
      const left = cells.slice(lo, mid), right = cells.slice(mid, hi), out = [];
      while (left.length || right.length) out.push(!right.length || left.length && left[0].v <= right[0].v ? left.shift() : right.shift());
      cells = [...cells.slice(0, lo), ...out, ...cells.slice(hi)].map((c, p) => p >= lo && p < hi ? { ...c, d, p } : c);
      if (show && !small) push(2, d ? ["Đếm xong mới trộn", "Merge after counting"] : ["Trộn lần cuối", "The last merge"], d ? ["Hai nửa nhập thành một đoạn tăng dần, sẵn sàng cho chỗ chia phía trên.", "The two halves become one increasing run, ready for the split above."] : ["Cả mảng đã có thứ tự, và mọi cặp đã được đếm đúng một lần, ở chỗ chia nó bắc qua.", "The whole array is sorted, and every pair was counted exactly once, at the split it crosses."], { calc: calc(), done: [lo, hi], lines: [9, 10, 11] });
    };
    go(0, n, 0);
    if (total !== exact) throw new Error("merge count differs from comparing every pair");
    cells = nums.map((v, i) => ({ id: i, v, d: 0, p: i }));
    const last = { arcs: pairs };
    push(3, ["Đáp án", "Answer"], [`Có <b>${total}</b> cặp ngược. Đây lại là mảng ban đầu cùng các cặp đó.`, `There ${total === 1 ? "is" : "are"} <b>${total}</b> reverse ${total === 1 ? "pair" : "pairs"}. This is the original array again${total ? ` with ${total === 1 ? "that pair" : "those pairs"}` : ""}.`], { ...last, lines: [11] });
    push(3, ["Chi phí", "Cost"], ["Có khoảng log n tầng, mỗi tầng các con trỏ đi tổng cộng O(n) bước: <b>O(n log n)</b>. Cần thêm O(n) bộ nhớ để trộn.", "There are about log n levels, and on each the pointers take O(n) steps in total: <b>O(n log n)</b>. Merging needs O(n) extra memory."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm cặp (trước, sau) thì nghĩ tới merge sort: hai nửa <b>giữ được trước và sau</b>, còn thứ tự bên trong mỗi nửa được tự do sắp xếp.", "To count (earlier, later) pairs, think of merge sort: the two halves <b>keep earlier and later apart</b>, while the order inside each half is free to change."], last);
    return { answer: total, steps, n, deep };
  },

  draw(st, g, { n, deep }) {
    const { W } = g, wide = W > 600, pitch = Math.min(wide ? 76 : 48, (W - 4) / Math.max(n, 1)), c = Math.min(wide ? 50 : 38, pitch - 4), rowH = c + (wide ? 22 : 20), x0 = (W - pitch * n) / 2, y0 = 64 + c / 2;
    const X = (p) => x0 + (p + .5) * pitch, Y = (d) => y0 + d * rowH, at = {};
    st.cells.forEach((x) => { at[x.id] = x; });
    if (!n) g.text("empty", W / 2, y0, ["mảng rỗng", "empty array"], { size: 16 });
    // The outline of the tree: every slot a cell can sit in, and the split being worked on.
    const run = (lo, hi, d) => {
      if (d > deep || hi <= lo || st.halves && d > 1 || st.act && d > st.act[3] + 1 && lo >= st.act[0] && hi <= st.act[2]) return;
      g.box(`s${d}-${lo}`, (X(lo) + X(hi - 1)) / 2, Y(d), (hi - lo) * pitch - 3, c + 10, { fill: "none", r: 10, layer: 0, c: st.act && d === st.act[3] + 1 && lo >= st.act[0] && hi <= st.act[2] ? "red" : "line", edge: st.act && d === st.act[3] + 1 && lo >= st.act[0] && hi <= st.act[2] ? 2 : 1 });
      if (hi - lo > 1) { const m = lo + hi >> 1; run(lo, m, d + 1); run(m, hi, d + 1); }
    };
    if (st.part === 2) run(0, n, 0);
    const [lo, mid, hi, d] = st.act || [], hot = new Set((st.arcs || []).flat());
    for (const [a, b] of st.arcs || []) {
      const A = at[a], B = at[b], far = X(B.p) - X(A.p);
      g.line(`a${a}-${b}`, X(A.p), Y(A.d) - c / 2 - 2, X(B.p), Y(B.d) - c / 2 - 2, { bend: Math.min(far * .22, st.part === 2 ? rowH * .6 : 48), c: st.bad ? "red" : st.soft ? "soft" : "g0", w: st.soft ? 1.5 : 2.5, dash: st.bad, layer: 2 });
    }
    st.cells.forEach((x) => {
      const inside = st.act && x.d === d + 1 && x.p >= lo && x.p < hi, isI = inside && x.p === st.i, isJ = inside && x.p === st.j, passed = inside && x.p >= mid && x.p < st.j, done = st.done && x.d === st.done[2];
      g.box("c" + x.id, X(x.p), Y(x.d), c, c, { t: x.v, size: String(x.v).length > 3 ? Math.max(13, c * .3) : c * .46, c: isI ? "red" : passed || !st.act && hot.has(x.id) && !st.soft ? st.bad ? "red" : "g0" : isJ ? "g1" : "soft", fill: isI || passed || isJ || hot.has(x.id) && !st.soft ? "tint" : "pane", on: isI || isJ, dim: st.act && !inside && .5 });
      if (inside && x.p >= mid) g.text("t" + x.id, X(x.p), Y(x.d) + c / 2 + 16, 2 * x.v, { size: 15, c: passed ? "g0" : "g1", bold: true });
    });
    if (st.act) {
      const y = Y(d + 1) + c / 2;
      g.text("i", X(st.i), y + 16, "i", { c: "red", bold: true, size: 16 });
      g.text("j", st.j < hi ? X(st.j) : Math.min(W - 6, X(hi - 1) + pitch * .5 + 6), y + 34, st.j < hi ? "j" : ["j", "j"], { c: "g1", bold: true, size: 16 });
    }
    if (st.halves) {
      g.text("hl", (X(0) + X(st.split - 1)) / 2, Y(1) + c / 2 + 20, ["nửa trái", "left half"], { size: 14, c: "ink" });
      g.text("hr", (X(st.split) + X(n - 1)) / 2, Y(1) + c / 2 + 20, ["nửa phải", "right half"], { size: 14, c: "ink" });
    }
    const key = Y(deep) + c / 2 + 54;
    if (st.act) g.text("key", W / 2, key, ["số dưới ô bên phải: gấp đôi của nó", "under each right cell: twice its value"], { size: 14 });
    g.text("floor", 0, key, "");
  },
};
