const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 147, Insertion Sort List. Each node of a linked list is unlinked, a pointer scans the sorted part from the front, and the node is linked back in at its place. Viewers play, pause, step or scrub, switch language, change speed and try random lists.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 1, 3]] },
    equal: { name: ["Có số âm và số bằng nhau", "Negative and equal values"], input: [[-1, 5, 3, 5, 0]] },
    sorted: { name: ["Đã tăng sẵn", "Already sorted"], input: [[1, 2, 3, 5, 8]] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * 25) - 4)];
  },
  code: [
    "dummy = ListNode(0, head)",
    ["last = head              # cuối phần đã xếp", "last = head              # end of the sorted part"],
    "while last and last.next:",
    "    cur = last.next",
    "    if cur.val >= last.val:",
    ["        last = cur       # đã đúng chỗ", "        last = cur       # already in place"],
    "        continue",
    ["    last.next = cur.next # gỡ cur ra", "    last.next = cur.next # unlink cur"],
    "    prev = dummy",
    "    while prev.next.val <= cur.val:",
    "        prev = prev.next",
    "    cur.next = prev.next; prev.next = cur",
    "return dummy.next",
  ],

  record([list]) {
    // Node 0 is the dummy; node i holds list[i - 1]. order is where the nodes stand on screen, next[] the real links.
    const n = list.length, M = (x) => x < 0 ? "−" + -x : String(x), v = (x) => x === null ? "null" : M(list[x - 1]);
    const next = Array.from({ length: n + 1 }, (_, i) => i < n ? i + 1 : null), steps = [];
    let order = next.map((_, i) => i), sorted = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, next: [...next], order: [...order], sorted: [...sorted], tags: {}, dummy: part > 1, ...extra });
    const goal = [0, ...Array.from({ length: n }, (_, i) => i + 1).sort((a, b) => list[a - 1] - list[b - 1] || a - b)], goalNext = [];
    goal.forEach((x, i) => { goalNext[x] = goal[i + 1] ?? null; });

    push(0, ["Xếp tăng dần một danh sách liên kết", "Sort a linked list"], [n ? `Danh sách có ${n} nút. Mỗi nút chỉ biết <b>nút ngay sau</b> nó. Hãy xếp các số từ nhỏ tới lớn.` : "Danh sách này rỗng: không có nút nào để xếp.", n ? `The list has ${n} node${n === 1 ? "" : "s"}. A node only knows <b>the one after it</b>. Put the values in rising order.` : "This list is empty: there are no nodes to sort."]);
    push(0, ["Kết quả mong muốn", "What we want"], ["Không chép ra mảng: chỉ <b>đổi mũi tên</b> giữa các nút cho tới khi chúng đi theo thứ tự tăng.", "No copying into an array: we only <b>change the arrows</b> between nodes until they run in rising order."], { order: goal, next: goalNext, sorted: goal.slice(1) });
    push(0, ["Cách xếp: chèn, như xếp bài trên tay", "The method: insertion, like a hand of cards"], ["Phần bên trái luôn <b>đã xếp</b>. Mỗi lần lấy nút kế tiếp và chèn nó vào đúng chỗ trong phần đó.", "The left part is always <b>sorted</b>. Each time, take the next node and insert it at its place in that part."], { sorted: n ? [1] : [], hot: n > 1 ? 2 : undefined });
    // The trap on this input: all but the last node already sorted, then the whole list sorted.
    const line = (o) => { const to = []; o.forEach((x, i) => { to[x] = o[i + 1] ?? null; }); return { order: o, next: to }; }, almost = line([...goal.filter((x) => x < n || !x), ...(n ? [n] : [])]);
    push(1, ["Mảng thì dò ngược từ cuối về", "In an array we scan backwards"], ["Giả sử chỉ còn một nút chưa xếp. Với mảng, ta so số mới với các số bên trái, từ phải sang. Nhưng nút ở đây <b>không có mũi tên lùi</b>. Phải dò từ đầu.", "Say one node is still unsorted. In an array we compare it with the values on its left, going backwards. But nodes have <b>no arrow back</b>, so we must scan from the front."], n > 1 ? { ...almost, sorted: almost.order.slice(1, n), back: n, hot: n } : {});
    push(1, ["Lúc nào cũng dò từ đầu thì phí", "Always scanning from the front is wasteful"], ["Nếu 5000 số đã tăng sẵn, nút nào cũng bị dò hết phần đã xếp: khoảng <b>12,5 triệu</b> lần so sánh mà không có gì để sửa.", "If 5000 values are already sorted, every node is compared with the whole sorted part: about <b>12.5 million</b> comparisons with nothing to fix."], n > 1 ? { ...line(goal), sorted: goal.slice(1), sweep: n } : {});

    if (n) sorted = [1];
    push(2, ["Hai con trỏ giúp ta", "Two helpers"], n ? ["<b>last</b> giữ nút cuối phần đã xếp: so với nó trước, có khi khỏi cần dò. <b>Nút giả</b> đứng đầu để chèn lên trước nút đầu cũng như chèn chỗ khác.", "<b>last</b> holds the end of the sorted part: compare with it first, and often no scan is needed. A <b>dummy node</b> in front makes inserting at the very front no special case."] : ["Bình thường ta giữ <b>nút giả</b> ở đầu và <b>last</b> ở cuối phần đã xếp. Danh sách rỗng nên last là null.", "Normally we keep a <b>dummy node</b> in front and <b>last</b> at the end of the sorted part. The list is empty, so last is null."], { tags: n ? { last: 1 } : {}, lines: [0, 1] });
    let last = n ? 1 : null, looks = 0, moved = 0;
    while (last !== null && next[last] !== null) {
      const cur = next[last];
      looks++;
      if (list[cur - 1] >= list[last - 1]) {
        sorted.push(cur);
        push(2, [`${v(cur)} đã đúng chỗ`, `${v(cur)} is already in place`], [`${v(cur)} ${list[cur - 1] === list[last - 1] ? "bằng" : "lớn hơn"} last = ${v(last)}, nên nó lớn nhất phần đã xếp. <b>Không cần dò</b>, chỉ dời last sang nó.`, `${v(cur)} is ${list[cur - 1] === list[last - 1] ? "equal to" : "larger than"} last = ${v(last)}, so nothing in the sorted part is larger. <b>No scan</b>: last just moves onto it.`], { tags: { last: cur }, hot: cur, lines: [2, 3, 4, 5, 6] });
        last = cur;
        continue;
      }
      push(2, [`${v(cur)} nhỏ hơn last = ${v(last)}`, `${v(cur)} is smaller than last = ${v(last)}`], [`Chỗ của <b>${v(cur)}</b> nằm đâu đó bên trong phần đã xếp. Phải gỡ nó ra và dò từ đầu.`, `<b>${v(cur)}</b> belongs somewhere inside the sorted part. Take it out and scan from the front.`], { tags: { last }, hot: cur, lines: [2, 3, 4] });
      next[last] = next[cur];
      push(2, [`Gỡ ${v(cur)} ra`, `Unlink ${v(cur)}`], [next[last] === null ? `${v(last)} giờ là nút cuối, trỏ tới <b>null</b>. Các nút còn lại vẫn là một danh sách liền.` : `${v(last)} trỏ thẳng sang <b>${v(next[last])}</b>, bỏ qua ${v(cur)}. Không nút nào bị thất lạc.`, next[last] === null ? `${v(last)} is now the last node and points to <b>null</b>. The other nodes are still one unbroken list.` : `${v(last)} points straight to <b>${v(next[last])}</b>, skipping ${v(cur)}. No node gets lost.`], { tags: { last }, hot: cur, lift: order.indexOf(cur), flip: [last], lines: [7] });
      let prev = 0;
      const at = () => (order.indexOf(prev) + order.indexOf(next[prev])) / 2;
      while (true) {
        const x = next[prev], go = list[x - 1] <= list[cur - 1];
        looks++;
        push(2, go ? [`${v(x)} ≤ ${v(cur)}: đi tiếp`, `${v(x)} ≤ ${v(cur)}: move on`] : [`${v(x)} > ${v(cur)}: dừng ở đây`, `${v(x)} > ${v(cur)}: stop here`], go
          ? [`${v(cur)} phải đứng <b>sau ${v(x)}</b>. Cho prev bước sang ${v(x)} rồi xem nút kế.`, `${v(cur)} must stand <b>after ${v(x)}</b>. Move prev onto ${v(x)} and look at the next node.`]
          : [`${v(x)} là nút đầu tiên lớn hơn ${v(cur)}. Chỗ chèn là <b>giữa ${prev ? v(prev) : "nút giả"} và ${v(x)}</b>.`, `${v(x)} is the first node larger than ${v(cur)}. The place is <b>between ${prev ? v(prev) : "the dummy"} and ${v(x)}</b>.`], { tags: { prev, last }, hot: cur, lift: at(), see: x, lines: prev || go ? [9, ...(go ? [10] : [])] : [8, 9] });
        if (!go) break;
        prev = x;
      }
      const spot = at(), after = next[prev];
      next[cur] = after; next[prev] = cur; moved++;
      push(2, ["Nối vào bằng hai mũi tên", "Link it in with two arrows"], [`${v(cur)} trỏ tới <b>${v(after)}</b> trước, rồi ${prev ? v(prev) : "nút giả"} trỏ tới <b>${v(cur)}</b>. Không số nào phải dời chỗ như trong mảng.`, `First ${v(cur)} points to <b>${v(after)}</b>, then ${prev ? v(prev) : "the dummy"} points to <b>${v(cur)}</b>. No values shift over, as they would in an array.`], { tags: { prev, last }, hot: cur, lift: spot, flip: [prev, cur], lines: [11] });
      order = [];
      for (let x = 0; x !== null; x = next[x]) order.push(x);
      sorted.push(cur);
    }
    if (order.join() !== goal.join()) throw new Error("recorded run differs from a stable sort");
    push(2, ["Sau last không còn nút nào", "Nothing is left after last"], [n ? "Phần đã xếp giờ là <b>cả danh sách</b>, nên vòng lặp dừng." : "Không có nút nào, nên vòng lặp <b>không chạy lần nào</b>.", n ? "The sorted part is now <b>the whole list</b>, so the loop stops." : "There are no nodes, so the loop <b>never runs</b>."], { tags: n ? { last } : {}, lines: [2] });
    const answer = order.slice(1).map((x) => list[x - 1]);
    push(3, ["Xong", "Done"], n ? [`Trả về dummy.next: <b>${answer.map(M).join(" → ")}</b>. ${moved ? `Đã chèn lại ${moved} nút` : "Không phải dời nút nào"}, với ${looks} lần so sánh.`, `Return dummy.next: <b>${answer.map(M).join(" → ")}</b>. ${moved ? `${moved} node${moved === 1 ? " was" : "s were"} reinserted` : "No node had to move"}, with ${looks} comparison${looks === 1 ? "" : "s"}.`] : ["Trả về dummy.next, tức là <b>null</b>.", "Return dummy.next, which is <b>null</b>."], { lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Xấu nhất, như dãy giảm dần: <b>O(n²)</b>. Nếu đã tăng sẵn, last giúp chỉ tốn <b>O(n)</b>. Bộ nhớ thêm <b>O(1)</b>.", "Worst case, such as a falling list: <b>O(n²)</b>. If already sorted, last brings it down to <b>O(n)</b>. Extra memory <b>O(1)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trên danh sách liên kết, <b>chèn thì rẻ, tìm chỗ thì đắt</b>. Hãy xem trước có tránh được việc dò hay không.", "In a linked list, <b>inserting is cheap, finding the place is not</b>. Check first whether you can skip the scan."]);
    return { list, n, answer, steps };
  },

  draw(s, g, { list, n }) {
    const { W } = g, M = (x) => x < 0 ? "−" + -x : String(x), pitch = Math.min(112, W / (n + 2)), c = Math.min(56, pitch * .68), r = c / 2, y = 96, x0 = (W - pitch * (n + 2)) / 2 + pitch / 2, X = (k) => x0 + k * pitch, low = y + r + 62;
    const pos = {}, end = [X(n + 1) - pitch * .06, y];
    s.order.forEach((x, k) => { pos[x] = [X(k), y]; });
    if (s.lift !== undefined) pos[s.hot] = [X(s.lift), low];
    const slots = s.sorted.map((x) => s.order.indexOf(x));
    if (slots.length) {
      const a = X(Math.min(...slots)), z = X(Math.max(...slots));
      g.box("zone", (a + z) / 2, y, z - a + pitch * .92, c + 18, { layer: 0, c: "g2", fill: "tint", r: 12, edge: 2 });
      g.text("zonet", Math.max(36, (a + z) / 2), 16, ["đã xếp", "sorted"], { c: "g2", bold: true, size: 15 });
    }
    g.text("null", end[0], y, "null", { size: 14 });
    s.next.forEach((to, x) => {
      if (!x && !s.dummy) return;
      const free = s.lift !== undefined && x === s.hot && !s.flip?.includes(x);
      if (free) return;
      const a = pos[x], b = to === null ? end : pos[to], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, ra = r + 1, rb = to === null ? 15 : r + 3, hit = s.flip?.includes(x);
      g.line("a" + x, a[0] + dx / len * ra, a[1] + dy / len * ra, b[0] - dx / len * rb, b[1] - dy / len * rb, { arrow: true, c: hit ? "red" : "soft", w: hit ? 4 : 2.5 });
    });
    s.order.forEach((x) => {
      if (!x && !s.dummy) return;
      const hot = s.hot === x, see = s.see === x, done = s.sorted.includes(x);
      g.box("n" + x, ...pos[x], c, c, { t: x ? M(list[x - 1]) : W < 500 ? "D" : ["giả", "dummy"], size: x ? Math.min(21, c * .48) : 14, r, c: hot ? "red" : see ? "g1" : done ? "g2" : "soft", fill: hot || see ? "tint" : "pane", on: hot || see, dash: !x });
    });
    if (s.lift !== undefined) g.text("cur", X(s.lift) + r + 8, low, "cur", { c: "red", bold: true, a: "start", size: 15 });
    if (s.see) g.line("cmp", pos[s.hot][0] + 4, low - r - 3, pos[s.see][0], y + r + 3, { c: "g1", dash: true });
    if (s.back) {
      const a = X(s.back), b = X(1);
      for (let k = s.back; k > 1; k--) g.line("bk" + k, X(k), y + r + 12, X(k - 1) + 5, y + r + 12, { bend: 9, arrow: true, c: "red", dash: true });
      g.text("bkt", (a + b) / 2, low - 2, ["✕ không có mũi tên lùi", "✕ no arrows back"], { c: "red", bold: true, size: 15 });
    }
    if (s.sweep) {
      for (let k = 2; k <= s.sweep; k++) g.line("sw" + k, X(1) - r, y + r + 10 + (k - 1) * 10, X(k - 1) + r, y + r + 10 + (k - 1) * 10, { c: "g1", w: 3, arrow: true });
      g.text("swt", (X(1) + X(s.sweep)) / 2, y + r + 26 + s.sweep * 10, ["mỗi nút sau dò lại từ đầu", "each later node scans from the front"], { c: "g1", bold: true, size: 14 });
    }
    for (const [name, x] of Object.entries(s.tags)) g.tag("t" + name, pos[x][0], y - r - 1, 44, name, name === "prev" ? "g3" : "g0");
    if (s.dummy && W < 500 && !s.flip?.includes(0)) g.text("dt", X(0), y + r + 22, ["D: giả", "dummy"], { size: 13 });
    g.text("floor", 0, low + r + 6, "");
  },
};
