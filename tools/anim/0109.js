const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 109, Convert Sorted List to Binary Search Tree. The shape of the tree is fixed by positions first, then one pointer walks the list once and each node drops into its place from left to right. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like an inorder construction visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-10, -3, 0, 5, 9]] },
    full: { name: ["Bảy số", "Seven numbers"], input: [[1, 2, 3, 4, 5, 6, 7]] },
    two: { name: ["Hai số", "Two numbers"], input: [[1, 3]] },
  },
  random() {
    let v = Math.floor(Math.random() * 8) - 12;
    return [Array.from({ length: 1 + Math.floor(Math.random() * 7) }, () => v += 1 + Math.floor(Math.random() * 5))];
  },
  // A test lists every accepted tree: ours must be one of them.
  expected: (c) => { const ours = JSON.stringify(PROBLEM.record(c.input).answer); return c.accept.find((x) => JSON.stringify(x ?? []) === ours) ?? c.accept[0]; },
  code: [
    ["cur = head   # nút danh sách sắp được dùng", "cur = head   # the next list node to use"],
    "def build(lo, hi):",
    "    if lo > hi: return None",
    "    mid = (lo + hi) // 2",
    "    left = build(lo, mid - 1)",
    ["    root = TreeNode(cur.val)   # cur đang ở đúng vị trí mid", "    root = TreeNode(cur.val)   # cur is exactly at position mid"],
    "    cur = cur.next",
    "    root.left = left",
    "    root.right = build(mid + 1, hi)",
    "    return root",
    "return build(0, n - 1)",
  ],

  record([nums]) {
    // Node k of the tree holds list position k. place[k]: depth, parent and the range it is the middle of.
    const n = nums.length, place = [], steps = [], made = [], open = [], show = (v) => String(v).replace("-", "−"), row = (a, b) => nums.slice(a, b + 1).map(show).join(", ");
    const plan = (lo, hi, d, p) => { if (lo > hi) return; const m = (lo + hi) >> 1; place[m] = { d, p, lo, hi }; plan(lo, m - 1, d + 1, m); plan(m + 1, hi, d + 1, m); };
    plan(0, n - 1, 0, -1);
    const deep = Math.max(0, ...place.map((x) => x.d + 1)), memo = new Map();
    // Steps from the start of each range to its middle, over all ranges of a list of m nodes
    const walk = (m) => { if (m < 2) return 0; if (!memo.has(m)) { const k = (m - 1) >> 1; memo.set(m, k + walk(k) + walk(m - 1 - k)); } return memo.get(m); };
    const steps0 = walk(n), large = Math.round(walk(20000) / 1000);
    let cur = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, made: [...made], open: [...open], ...extra });

    push(0, ["Từ danh sách đã sắp xếp thành cây", "From a sorted list to a tree"], ["Cần một <b>cây tìm kiếm cân bằng</b>: trái nhỏ hơn, phải lớn hơn, hai bên cao lệch nhau nhiều nhất một tầng.", "Build a <b>balanced search tree</b>: smaller on the left, larger on the right, and heights that differ by at most one."]);
    push(0, n ? [`Một đáp án ${deep} tầng`, `One answer with ${deep} level${deep === 1 ? "" : "s"}`] : ["Danh sách rỗng", "An empty list"], n ? ["Mỗi nút của cây nằm <b>ngay dưới</b> nút danh sách của nó. Đọc cây từ trái sang phải là ra lại danh sách.", "Each tree node sits <b>right below</b> its list node. Read the tree from left to right and the list comes back."] : ["Không có nút nào, cây cũng rỗng.", "There are no nodes, so the tree is empty too."], { made: nums.map((_, k) => k) });
    push(1, ["Tìm phần tử giữa mỗi lần?", "Find the middle every time?"], [`Danh sách <b>không có chỉ số</b>: muốn tới giữa đoạn phải đi từng nút. Ở đây tốn ${steps0} bước, còn với 20000 nút là khoảng <b>${large}.000 bước</b>.`, `A list <b>has no indexes</b>: the middle of a range is reached node by node. Here that takes ${steps0} step${steps0 === 1 ? "" : "s"}, with 20000 nodes about <b>${large},000 steps</b>.`], { walks: true });
    push(1, ["Chép ra mảng cho nhanh?", "Copy it into an array?"], [`Được, có chỉ số ngay. Nhưng tốn thêm <b>${n} ô nhớ</b>, bằng cả danh sách. Có cách không cần chép.`, `That works and gives indexes. But it takes <b>${n} extra cell${n === 1 ? "" : "s"}</b>, as many as the list has. There is a way without the copy.`], { copy: true });
    push(2, ["Hình dạng cây chỉ cần độ dài", "The shape only needs the length"], n ? [`Đếm được n = ${n}. Lấy vị trí giữa của mỗi đoạn là biết ngay <b>ô nào làm cha ô nào</b>, dù chưa đọc giá trị nào.`, `Counting gives n = ${n}. The middle position of each range already tells <b>which place is whose parent</b>, before any value is read.`] : ["Đếm được n = 0, không có chỗ nào cần điền.", "Counting gives n = 0, so there is no place to fill."], { cur: 0, calc: [{ c: "g0", t: `n = <strong>${n}</strong>` }], lines: [0, 10] });
    push(2, ["Ý chính: điền từ trái sang phải", "The key: fill from left to right"], ["Các chỗ trống từ trái sang phải <b>đúng là thứ tự của danh sách</b>. Vậy chỉ cần <b>cur</b> đi một lượt, không phải tìm ai cả.", "The empty places from left to right are <b>exactly the order of the list</b>. So <b>cur</b> walks it once, and nothing is ever searched for."], { cur: 0, order: true, lines: [0] });

    const build = (lo, hi) => {
      if (lo > hi) return null;
      const mid = (lo + hi) >> 1, calc = [{ c: "g0", t: `lo <strong>${lo}</strong>` }, { c: "g0", t: `hi <strong>${hi}</strong>` }, { c: "g1", t: `mid <strong>${mid}</strong>` }], p = place[mid].p;
      open.push(mid);
      if (lo < mid) push(2, [`build(${lo}, ${hi}): khoan tạo gốc`, `build(${lo}, ${hi}): the root must wait`], [`Gốc là vị trí ${mid}, nhưng cur mới ở vị trí ${cur}. Dựng <b>bên trái trước</b> (vị trí ${lo}${mid - 1 > lo ? ` tới ${mid - 1}` : ""}).`, `The root is position ${mid}, but cur is only at position ${cur}. Build the <b>left side first</b> (position${mid - 1 > lo ? `s ${lo} to ${mid - 1}` : ` ${lo}`}).`], { cur, lo, hi, calc, lines: [1, 2, 3, 4] });
      const left = build(lo, mid - 1);
      if (cur !== mid) throw new Error("cur is not at the middle");
      open.splice(open.indexOf(mid), 1);
      made.push(mid);
      const v = show(nums[mid]);
      cur++;
      push(2, p < 0 ? [`${v} làm gốc của cả cây`, `${v} is the root of the whole tree`] : [`${v} vào vị trí ${mid}`, `${v} takes position ${mid}`],
        [`${left ? `Bên trái đã xong, cur vừa tới đúng vị trí ${mid}: nối <b>${show(nums[left.k])}</b> làm con trái` : `Không có gì bên trái, nên dùng luôn nút của cur`}. Rồi cur ${cur < n ? "bước tiếp" : "đi hết danh sách"}.`, `${left ? `The left side is done and cur has just reached position ${mid}: hang <b>${show(nums[left.k])}</b> on its left` : "There is nothing on its left, so use the node at cur right away"}. Then cur ${cur < n ? "moves on" : "runs off the list"}.`],
        { cur, now: mid, lo, hi, calc, lines: left ? [3, 4, 5, 6, 7] : [2, 3, 4, 5, 6] });
      const right = build(mid + 1, hi);
      return { k: mid, l: left, r: right };
    };
    const root = build(0, n - 1), answer = [], q = root ? [root] : [];
    while (q.length) { const x = q.shift(); answer.push(x ? nums[x.k] : null); if (x) q.push(x.l, x.r); }
    while (answer[answer.length - 1] === null) answer.pop();
    const tall = (x) => { if (!x) return 0; const a = tall(x.l), b = tall(x.r); if (Math.abs(a - b) > 1) throw new Error("not balanced"); return 1 + Math.max(a, b); }, flat = (x) => x ? [...flat(x.l), nums[x.k], ...flat(x.r)] : [];
    tall(root);
    if (flat(root).join() !== nums.join()) throw new Error("not a search tree of the list");

    push(3, ["Xong", "Done"], n ? [`cur đi đúng một lượt. Cây cân bằng, từ trái sang phải vẫn là <b>${row(0, n - 1)}</b>.`, `cur walked the list just once. The tree is balanced and still reads <b>${row(0, n - 1)}</b> from left to right.`] : ["Trả về cây rỗng.", "Return the empty tree."], { lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Một lượt đếm, một lượt dựng: thời gian <b>O(n)</b>. Cây cân bằng nên đệ quy chỉ sâu <b>O(log n)</b>.", "One pass to count, one to build: <b>O(n)</b> time. The tree is balanced, so the recursion is only <b>O(log n)</b> deep."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi khó lấy phần tử giữa, hãy <b>đổi thứ tự dựng</b> cho khớp với thứ tự dữ liệu đến. Ở đây là trái, gốc, phải.", "When the middle is hard to reach, <b>change the building order</b> to match how the data arrives. Here: left, root, right."]);
    return { nums, place, deep, answer, steps };
  },

  draw(st, g, { nums, place, deep }) {
    const { W } = g, n = nums.length, big = W > 600, pitch = Math.min(big ? 92 : 64, (W - 4) / (Math.max(4, n) + 1)), c = Math.min(big ? 48 : 40, pitch - 10), d = Math.min(big ? 48 : 40, pitch - 2), X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, y = 32 + c / 2, lh = big ? 74 : 62, top = y + c / 2 + 34 + d / 2, Y = (k) => top + place[k].d * lh, show = (k) => String(nums[k]).replace("-", "−"), size = (k, w) => Math.min(20, w * .46, (w - 10) / show(k).length * 1.7);
    if (!n) g.text("none", W / 2, y, ["danh sách rỗng", "empty list"], { size: 18 });
    if (st.lo !== undefined) g.box("range", (X(st.lo) + X(st.hi)) / 2, y, (st.hi - st.lo) * pitch + c + 8, c + 10, { c: "g0", fill: "tint", edge: 0, layer: 0 });
    // The list, with cur above it
    nums.forEach((v, k) => {
      const now = st.now === k, used = st.cur !== undefined && k < st.cur && !now;
      g.box("a" + k, X(k), y, c, c, { t: show(k), size: size(k, c), c: now ? "red" : "soft", fill: now ? "tint" : "pane", on: now, dim: used ? .45 : undefined });
      if (k < n - 1) g.line("next" + k, X(k) + c / 2 + 1, y, X(k + 1) - c / 2 - 2, y, { arrow: true, layer: 1 });
      if (st.part === 2) g.text("i" + k, X(k), y + c / 2 + 14, String(k), { size: 13 });
    });
    if (st.cur !== undefined && n) {
      const cx = Math.min(X(st.cur), W - 15);
      g.text("cur", cx, 10, st.cur < n ? "cur" : ["hết", "end"], { size: 14, c: "red", bold: true });
      g.line("curl", cx, 19, cx, y - c / 2 - 2, { c: "red", arrow: true, layer: 1 });
    }
    if (st.walks) {
      // One row per depth: the walk from the start of a range to its middle
      place.forEach((x, k) => {
        if (x.lo < k) { g.line("walk" + k, X(x.lo), Y(k), X(k) - d / 2 - 2, Y(k), { c: "red", w: 3, arrow: true, layer: 1 }); g.box("dot" + k, X(x.lo), Y(k), 9, 9, { c: "red", fill: "solid", r: 5, layer: 2 }); }
        g.box("m" + k, X(k), Y(k), d, d, { t: show(k), size: size(k, d), r: d / 2, c: "red", fill: "tint", layer: 2 });
      });
    } else if (st.copy) {
      if (n) g.text("copy", X(0) - c / 2, top - d / 2 + 6, ["bản chép: nums", "the copy: nums"], { a: "start", size: 14, c: "red", bold: true });
      nums.forEach((v, k) => g.box("copy" + k, X(k), top + 26, c, c, { t: show(k), size: size(k, c), c: "red", fill: "tint", from: [X(k), y] }));
    } else if (st.part > 1 || st.made.length) {
      place.forEach((x, k) => {
        const have = st.made.includes(k), wait = st.open.includes(k), now = st.now === k;
        if (x.p >= 0) { const tied = have && st.made.includes(x.p), fresh = tied && (now || st.now === x.p); g.line("e" + k, X(x.p), Y(x.p), X(k), Y(k), { layer: 1, w: fresh ? 4 : 2, c: fresh ? "red" : tied ? "soft" : "line", dash: !tied }); }
        g.box("p" + k, X(k), Y(k), d, d, { t: have ? "" : String(k), size: 14, r: d / 2, layer: 2, c: wait ? "g1" : "soft", fill: wait ? "tint" : "pane", dash: !wait, on: wait, ink: wait ? undefined : "soft" });
        if (have) g.box("n" + k, X(k), Y(k), d, d, { t: show(k), size: size(k, d), r: d / 2, layer: 2, c: now ? "red" : "g2", fill: "tint", on: now, from: now ? [X(k), y] : undefined });
      });
      if (st.order && n > 1) place.forEach((x, k) => { if (k) g.line("o" + k, X(k - 1), Y(k - 1), X(k), Y(k), { c: "red", w: 3, arrow: false, layer: 1 }); });
    }
    const low = top + Math.max(0, deep - 1) * lh + d / 2;
    if (st.walks && n > 1) g.text("cap", W / 2, low + 20, ["mũi tên: đi từ đầu mỗi đoạn tới phần tử giữa", "arrow: from the start of a range to its middle"], { size: 13, c: "red" });
    if (st.part === 2 && n > 1) g.text("cap", W / 2, low + 20, st.order ? ["đường đỏ: thứ tự điền, cũng là thứ tự danh sách", "red line: filling order, which is the list order"] : ["nét đứt: chỗ còn trống   cam: gốc đang chờ", "dashed: still empty   orange: root that waits"], { size: 13 });
    g.text("floor", 0, low + 20, "");
  },
};
