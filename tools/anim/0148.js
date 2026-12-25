const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 148, Sort List. Bottom-up merge sort on a linked list: runs of 1, then 2, then 4 nodes are cut off in pairs, and the smaller head drops into the merged row again and again. Viewers play, pause, step or scrub, switch language, change speed and try random lists.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 8, 1, 7, 2, 5]] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [[4, 2, 1, 3]] },
    odd: { name: ["Lẻ một nút", "One node left over"], input: [[-1, 5, 3, 4, 0]] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 5);
    return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 30))];
  },
  code: [
    "size = 1",
    "while size < n:",
    "    tail, cur = dummy, dummy.next",
    "    while cur:",
    ["        left = cur                 # cắt hai đoạn dài size", "        left = cur                 # cut two runs of length size"],
    "        right = split(left, size)",
    "        cur = split(right, size)",
    ["        while left and right:      # trộn hai đoạn", "        while left and right:      # merge the two runs"],
    ["            # bằng nhau thì lấy bên left", "            # on a tie take from left"],
    "            smaller head -> tail.next",
    ["        tail.next = left or right  # phần còn thừa", "        tail.next = left or right  # whatever remains"],
    ["        # rồi đưa tail tới nút cuối", "        # then move tail to the last node"],
    "    size *= 2",
    "return dummy.next",
  ],

  record([list]) {
    // Node i holds list[i]. src is the row still to be merged (null: already taken), out the merged row of this pass.
    const n = list.length, M = (x) => x < 0 ? "−" + -x : String(x), v = (i) => M(list[i]), steps = [];
    let src = list.map((_, i) => i), out = [], size = 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, src: [...src], out: [...out], size: 0, ...extra });
    const goal = src.slice().sort((a, b) => list[a] - list[b] || a - b), worst = n * (n - 1) / 2;

    push(0, ["Xếp tăng dần một danh sách liên kết", "Sort a linked list"], n ? [`Có ${n} nút, mỗi nút chỉ biết nút ngay sau nó. Hãy xếp các số từ nhỏ tới lớn.`, `There ${n === 1 ? "is 1 node, which knows" : `are ${n} nodes, each knowing`} only the node after it. Put the values in rising order.`] : ["Danh sách này rỗng: không có gì để xếp.", "This list is empty: there is nothing to sort."]);
    push(0, ["Mong muốn: nhanh mà không tốn chỗ", "The wish: fast, with no extra room"], ["Đề mong thời gian <b>O(n log n)</b> và bộ nhớ thêm <b>O(1)</b>. Vậy chỉ được đổi mũi tên, không chép ra mảng.", "The problem hopes for <b>O(n log n)</b> time and <b>O(1)</b> extra memory. So we change arrows and do not copy into an array."], { src: goal, sorted: true });
    push(1, ["Chèn từng nút thì chậm", "Inserting one node at a time is slow"], n > 1 ? [`Xấu nhất, mỗi nút bị so với mọi nút đã xếp trước nó: ở đây <b>${worst}</b> lần. Với 50 000 nút là khoảng <b>1,25 tỷ</b> lần.`, `At worst each node is compared with every node sorted before it: here <b>${worst}</b> time${worst === 1 ? "" : "s"}. With 50,000 nodes that is about <b>1.25 billion</b>.`] : ["Danh sách này quá ngắn để thấy, nhưng với 50 000 nút, xấu nhất là khoảng <b>1,25 tỷ</b> lần so sánh.", "This list is too short to show it, but with 50,000 nodes the worst case is about <b>1.25 billion</b> comparisons."], { stairs: true });
    push(1, ["Chia đôi từ trên xuống thì tốn ngăn xếp", "Halving from the top uses the call stack"], ["Trộn từng cặp đoạn thì nhanh. Nhưng nếu chia đôi bằng <b>đệ quy</b>, mỗi tầng phải nhớ chỗ quay lại: tốn <b>O(log n)</b> bộ nhớ chứ không phải O(1).", "Merging pairs is fast. But if we halve by <b>recursion</b>, every level must remember where to return: <b>O(log n)</b> memory rather than O(1)."], { tree: true });

    push(2, ["Làm ngược lại: ghép từ dưới lên", "Do it the other way: build up"], ["Một nút đứng một mình thì <b>đã xếp sẵn</b>. Trộn các đoạn dài 1 thành đoạn dài 2, rồi 4, rồi 8... Không cần đệ quy.", "A single node is <b>already sorted</b>. Merge runs of 1 into runs of 2, then 4, then 8... No recursion needed."], { size: 1, lines: [0] });
    let looks = 0, passes = 0;
    while (size < n) {
      passes++;
      const pairs = Math.ceil(n / (2 * size));
      push(2, [`Lượt ${passes}: đoạn dài ${size}`, `Pass ${passes}: runs of ${size}`], [size === 1 ? "Mỗi khung là một đoạn đã xếp. Lấy từng cặp đoạn cạnh nhau và trộn xuống hàng dưới." : `Các khung đều <b>đã xếp bên trong</b>. ${pairs === 1 ? "Chỉ còn hai đoạn để trộn." : "Lại trộn từng cặp cạnh nhau."}`, size === 1 ? "Each frame is a sorted run. Take neighbouring runs in pairs and merge them into the row below." : `Every frame is <b>sorted inside</b>. ${pairs === 1 ? "Only two runs are left to merge." : "Merge neighbours in pairs again."}`], { size, lines: [1, 2] });
      for (let p = 0; p < n; p += 2 * size) {
        const A = src.slice(p, p + size), B = src.slice(p + size, p + 2 * size), at = { size, pair: p };
        const heads = () => ({ a: A[0], b: B[0] });
        const take = (from) => { const x = from.shift(); src[src.indexOf(x)] = null; out.push(x); return x; };
        if (!B.length) {
          const had = A.length, last = [...A];
          while (A.length) take(A);
          push(2, [had === 1 ? `${v(last[0])} không có bạn ghép` : "Đoạn cuối không có bạn ghép", had === 1 ? `${v(last[0])} has no partner` : "The last run has no partner"], [`right rỗng, nên nối nguyên đoạn này vào sau hàng kết quả. Nó đã xếp sẵn rồi.`, `right is empty, so this run is joined to the merged row as it is. It is already sorted.`], { ...at, took: last, lines: [4, 5, 6, 10, 11] });
          continue;
        }
        if (size === 1) {
          const [x, y] = [A[0], B[0]], left = list[x] <= list[y];
          looks++;
          take(left ? A : B); take(left ? B : A);
          push(2, left ? [`${v(x)} và ${v(y)}: giữ thứ tự`, `${v(x)} and ${v(y)}: keep the order`] : [`${v(x)} và ${v(y)}: đổi thứ tự`, `${v(x)} and ${v(y)}: swap the order`], left ? [`${v(x)} ${list[x] === list[y] ? "bằng" : "nhỏ hơn"} ${v(y)} nên đi trước. Được một đoạn dài 2 đã xếp.`, `${v(x)} is ${list[x] === list[y] ? "equal to" : "smaller than"} ${v(y)}, so it goes first. That makes a sorted run of 2.`] : [`${v(y)} nhỏ hơn nên đi trước, ${v(x)} theo sau. Được một đoạn dài 2 đã xếp.`, `${v(y)} is smaller, so it goes first and ${v(x)} follows. That makes a sorted run of 2.`], { ...at, took: [x, y], lines: [4, 5, 6, 7, 9, 10, 11] });
          continue;
        }
        push(2, ["Cắt ra hai đoạn", "Cut off two runs"], [`Số nhỏ nhất của cả hai đoạn chắc chắn là một trong hai <b>số đứng đầu</b>: ${v(A[0])} hoặc ${v(B[0])}. Chỉ cần so hai số đó.`, `The smallest of both runs must be one of the two <b>heads</b>: ${v(A[0])} or ${v(B[0])}. Only those need comparing.`], { ...at, ...heads(), lines: [4, 5, 6] });
        while (A.length && B.length) {
          const x = A[0], y = B[0], left = list[x] <= list[y], tie = list[x] === list[y], w = left ? x : y, o = left ? y : x;
          looks++;
          take(left ? A : B);
          const nw = (left ? A : B)[0];
          push(2, tie ? [`${v(x)} = ${v(y)}: lấy bên trái`, `${v(x)} = ${v(y)}: take the left one`] : [`${v(w)} < ${v(o)}: lấy ${v(w)}`, `${v(w)} < ${v(o)}: take ${v(w)}`], [`Nối ${v(w)} vào cuối hàng dưới. ${nw === undefined ? "Đoạn của nó đã <b>hết</b>." : `Đầu đoạn đó giờ là <b>${v(nw)}</b>.`}`, `Link ${v(w)} to the end of the row below. ${nw === undefined ? "Its run is now <b>used up</b>." : `The head of that run is now <b>${v(nw)}</b>.`}`], { ...at, ...heads(), took: [w], lines: tie ? [7, 8, 9] : [7, 9] });
        }
        const rest = A.length ? A : B, names = rest.map(v).join(", "), took = [...rest];
        while (rest.length) take(rest);
        push(2, [`Phần còn thừa: ${names}`, `What remains: ${names}`], [`${took.length === 1 ? "Nó" : "Phần này đã xếp và"} không nhỏ hơn số nào ở dưới. Chỉ cần <b>một mũi tên</b> là nối ${took.length === 1 ? "xong" : "được cả đoạn"}, không phải so nữa.`, `${took.length === 1 ? "Nothing below is larger than it." : "These are sorted, and nothing below is larger."} <b>One arrow</b> joins ${took.length === 1 ? "it" : "the whole piece"}, with no more comparing.`], { ...at, took, lines: [10, 11] });
      }
      src = out; out = []; size *= 2;
    }
    if (src.join() !== goal.join()) throw new Error("recorded run differs from a stable sort");
    push(2, n > 1 ? ["Một đoạn phủ cả danh sách", "One run covers the whole list"] : ["Không cần lượt nào", "No pass is needed"], [`size = ${size} không còn nhỏ hơn n = ${n}, nên <b>dừng</b>.`, `size = ${size} is no longer smaller than n = ${n}, so we <b>stop</b>.`], { size, lines: n > 1 ? [12, 1] : [1] });
    const answer = src.map((x) => list[x]);
    push(3, ["Xong", "Done"], n ? [`Kết quả: <b>${answer.map(M).join(" → ")}</b>, sau ${passes} lượt và ${looks} lần so sánh.`, `Result: <b>${answer.map(M).join(" → ")}</b>, after ${passes} pass${passes === 1 ? "" : "es"} and ${looks} comparison${looks === 1 ? "" : "s"}.`] : ["Kết quả là danh sách rỗng.", "The result is an empty list."], { sorted: true, lines: [13] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lượt đi qua n nút, độ dài đoạn gấp đôi nên có khoảng log n lượt: <b>O(n log n)</b>. Với 50 000 nút chỉ 16 lượt. Bộ nhớ thêm <b>O(1)</b>.", "Each pass visits n nodes, and runs double in length, so there are about log n passes: <b>O(n log n)</b>. For 50,000 nodes, just 16 passes. Extra memory <b>O(1)</b>."], { sorted: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Danh sách liên kết rất hợp với <b>sắp xếp trộn</b>: trộn chỉ cần đổi mũi tên. Đi từ đoạn ngắn tới đoạn dài thì khỏi cần đệ quy.", "Linked lists suit <b>merge sort</b>: merging only changes arrows. Going from short runs to long ones removes the recursion."], { sorted: true });
    return { list, n, answer, steps };
  },

  draw(s, g, { list, n }) {
    const { W } = g, M = (x) => x < 0 ? "−" + -x : String(x), pitch = Math.min(96, W / Math.max(n, 1)), c = Math.min(52, pitch * .66), r = c / 2, y1 = 86, y2 = y1 + c + 92, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
    g.text("floor", 0, y2 + r + 36, "");
    if (!n) { g.text("none", W / 2, y1, ["danh sách rỗng", "empty list"], { size: 16 }); return; }
    if (s.stairs) {
      const u = Math.min(20, 150 / n), w = Math.min(pitch, 60);
      for (let i = 0; i < n; i++) {
        const x = W / 2 + (i - (n - 1) / 2) * w;
        for (let k = 0; k < i; k++) g.box(`st${i}-${k}`, x, 190 - (k + .5) * u, w * .72, u - 3, { r: 3, c: "g1", fill: "tint" });
        g.text("sn" + i, x, 206, M(list[i]), { size: 17, c: "ink" });
      }
      g.text("cap", W / 2, 236, ["mỗi ô: một lần so sánh, xấu nhất", "each cell: one comparison, at worst"], { size: 14 });
      return;
    }
    if (s.tree) {
      const cw = Math.min(56, (W - 64) / n), x0 = (W - 64 - cw * n) / 2;
      let level = [[0, n]], d = 0;
      while (level.length) {
        const y = 28 + d * 42, next = [];
        for (const [p, q] of level) {
          g.box(`tr${d}-${p}`, x0 + (p + q) / 2 * cw, y, (q - p) * cw - 5, 30, { c: q - p === 1 ? "g2" : "g0", fill: "tint", edge: 2 });
          for (let i = p; i < q; i++) g.text(`tv${d}-${i}`, x0 + (i + .5) * cw, y, M(list[i]), { size: 16, c: "ink" });
          if (q - p > 1) { const m = (p + q) >> 1; next.push([p, m], [m, q]); }
        }
        g.text("td" + d, x0 + cw * n + 34, y, [`tầng ${d + 1}`, `level ${d + 1}`], { size: 14, c: "g1", bold: true });
        level = next; d++;
      }
      return;
    }
    const pair = s.pair, inPair = (k) => pair !== undefined && k >= pair && k < pair + 2 * s.size, run = (k) => Math.floor(k / s.size);
    if (s.size) {
      for (let p = 0; p < n; p += s.size) {
        const q = Math.min(p + s.size, n) - 1, on = inPair(p), left = p === pair, empty = s.src.slice(p, q + 1).every((x) => x === null);
        g.box(`run${s.size}-${p}`, (X(p) + X(q)) / 2, y1, X(q) - X(p) + c + Math.min(12, pitch * .22), c + 14, { layer: 0, r: 12, c: on ? left ? "g0" : "g1" : "soft", fill: "none", edge: on ? 2.5 : 1.5, dash: empty, dim: empty && !on });
      }
      if (pair !== undefined) {
        const q = Math.min(pair + 2 * s.size, n) - 1;
        const mid = (p, z) => (X(p) + X(z)) / 2, two = pair + s.size < n, close = s.size * pitch < 60;
        g.text("La", mid(pair, Math.min(pair + s.size, n) - 1) - (two && close ? 6 : 0), y1 - r - 48, "left", { size: 14, bold: true, c: "g0" });
        if (two) g.text("Lb", Math.min(W - 19, mid(pair + s.size, q) + (close ? 6 : 0)), y1 - r - 48, "right", { size: 14, bold: true, c: "g1" });
        g.box("zone", mid(pair, q), y2, X(q) - X(pair) + c + Math.min(12, pitch * .22), c + 14, { layer: 0, r: 12, c: "g2", fill: "none", dash: true, edge: 2 });
      } else g.text("cap1", W / 2, y1 - r - 34, s.size >= n ? ["một đoạn duy nhất, đã xếp", "one single run, sorted"] : s.size === 1 ? ["mỗi khung: một đoạn chỉ có 1 nút", "each frame: a run of just 1 node"] : [`mỗi khung: một đoạn đã xếp, dài tối đa ${s.size}`, `each frame: a sorted run, at most ${s.size} long`], { size: 14 });
      if (pair === undefined && s.size < n) g.box("zone", W / 2, y2, X(n - 1) - X(0) + c + Math.min(12, pitch * .22), c + 14, { layer: 0, r: 12, c: "g2", fill: "none", dash: true, edge: 1.5 });
      for (const [name, x, col] of [["a", s.a, "g0"], ["b", s.b, "g1"]]) if (x !== undefined) { const k = s.src.indexOf(x); g.line("h" + name, X(k), y1 - r - 34, X(k), y1 - r - 3, { arrow: true, c: col, w: 2.5 }); }
      if (s.size < n) g.text("cap2", W / 2, y2 + r + 24, ["hàng kết quả của lượt này", "merged row of this pass"], { size: 14, c: "g2" });
    }
    const row = (ids, y) => ids.forEach((x, k) => {
      if (x === null) return;
      const nx = ids[k + 1];
      // Cut places: around the two runs being merged.
      if (nx !== undefined && nx !== null && !(y === y1 && pair !== undefined && run(k) !== run(k + 1) && (inPair(k) || inPair(k + 1)))) g.line("a" + x, X(k) + r + 1, y, X(k + 1) - r - 2, y, { arrow: pitch - c > 9, c: "soft", w: 2.5 });
      const took = s.took?.includes(x), head = x === s.a ? "g0" : x === s.b ? "g1" : 0;
      g.box("n" + x, X(k), y, c, c, { t: M(list[x]), size: Math.min(21, c * .5), r, c: took ? "red" : head || (y === y2 || s.sorted ? "g2" : "soft"), fill: took || head || y === y2 || s.sorted ? "tint" : "pane", on: took || head });
    });
    row(s.src, y1); row(s.out, y2);
  },
};
