const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 23, Merge k Sorted Lists. Coloured linked list nodes slide into one sorted list, first pair by pair and then between the results. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a merge sort visualizer.",
  limit: 120,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 4, 7], [2, 5], [3, 4, 8], [1, 6]]] },
    three: { name: ["3 danh sách", "3 lists"], input: [[[1, 4, 5], [1, 3, 4], [2, 6]]] },
    gap: { name: ["Có danh sách rỗng", "With an empty list"], input: [[[2, 9], [], [1, 3, 5], [4], [0, 7]]] },
  },
  random() {
    return [Array.from({ length: 3 + Math.floor(Math.random() * 3) }, () => Array.from({ length: 1 + Math.floor(Math.random() * 3) }, () => 1 + Math.floor(Math.random() * 20)).sort((a, b) => a - b))];
  },
  expected: (c) => c.output ?? c.accept[0],
  code: [
    "step = 1",
    "while step < len(lists):",
    "    for i in range(0, len(lists) - step, step * 2):",
    "        lists[i] = merge(lists[i], lists[i + step])",
    "    step *= 2",
    "",
    "def merge(a, b):",
    "    while a and b:",
    "        if a.val <= b.val: tail.next, a = a, a.next",
    "        else:              tail.next, b = b, b.next",
    "        tail = tail.next",
    ["    tail.next = a or b    # nối phần còn lại", "    tail.next = a or b    # attach the rest"],
  ],

  record([lists]) {
    const k = lists.length, nodes = {}, steps = [];
    let rows = lists.map((l, r) => l.map((v, i) => { const id = `${r}-${i}`; nodes[id] = { v, r }; return id; })), out = [], gone = [], round = 0;
    const N = Object.keys(nodes).length, val = (id) => nodes[id].v, all = [...lists.keys()];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rows: rows.map((r) => [...r]), out: [...out], gone, ...extra });
    const plain = lists.flat().sort((a, b) => a - b);

    push(0, [`${k} danh sách, mỗi cái đã sắp xếp`, `${k} lists, each already sorted`], [`Có tổng cộng ${N} nút. Hãy nối lại thành <b>một danh sách tăng dần</b>. Mỗi màu là một danh sách ban đầu.`, `There are ${N} nodes in all. Join them into <b>one ascending list</b>. Each colour is one original list.`]);
    push(0, ["Trộn hai danh sách thì dễ", "Merging two lists is easy"], ["So hai nút đầu, lấy nút nhỏ hơn, lặp lại. Mỗi nút bị chạm đúng một lần. Câu hỏi là: <b>trộn theo thứ tự nào</b> khi có nhiều danh sách?", "Compare the two front nodes, take the smaller, repeat. Each node is touched once. The question is <b>in which order to merge</b> when there are many lists."], { heads: [0, 1] });

    // The trap: one list after another into a growing result. Count the nodes walked over.
    let slow = 0;
    const keep = rows.map((r) => [...r]), tally = () => [{ c: "g1", t: [`Số nút đã đi qua: <strong>${slow}</strong>`, `Nodes walked: <strong>${slow}</strong>`] }];
    push(1, ["Cách dễ nghĩ: trộn dồn", "The obvious way: pile them up"], ["Lấy L0 trộn với L1, rồi lấy kết quả trộn với L2, cứ thế tiếp tục. Đếm xem phải đi qua bao nhiêu nút.", "Merge L0 with L1, then that result with L2, and so on. Let us count the nodes we walk over."], { calc: tally() });
    for (let r = 1; r < k; r++) {
      const before = rows[0].length, more = rows[r].length;
      rows[0] = [...rows[0], ...rows[r]].sort((a, b) => val(a) - val(b)); rows[r] = []; slow += rows[0].length; gone = all.slice(1, r + 1);
      push(1, [`Trộn L${r} vào kết quả`, `Merge L${r} into the result`], r === 1 ? [`Đi qua ${slow} nút. Chưa có gì đáng ngại.`, `That walks over ${slow} nodes. Nothing alarming yet.`]
        : [`Chỉ thêm ${more} nút mới, vậy mà ${before} nút cũ lại <b>bị đi qua lần nữa</b>.`, `Only ${more} new, yet the ${before} old nodes are <b>walked over again</b>.`], { calc: tally(), at: [0] });
    }
    push(1, ["Nút ở đầu bị đi lại mãi", "Early nodes are walked again and again"], ["Nút của L0 bị chạm trong mọi lần trộn. Với k danh sách, chi phí là <b>O(k·N)</b>. Muốn nhanh, mọi nút phải được chạm <b>đều nhau và ít lần</b>.", "Nodes of L0 are touched in every merge. With k lists the cost is <b>O(k·N)</b>. To be fast, every node should be touched <b>equally and seldom</b>."], { calc: tally(), at: [0] });

    rows = keep; gone = [];
    let fast = 0;
    push(2, ["Trộn theo cặp, như đấu loại", "Merge in pairs, like a knockout"], ["Vòng 1: L0 với L1, L2 với L3… Vòng 2: trộn các kết quả với nhau. Sau mỗi vòng, số danh sách <b>giảm một nửa</b>.", "Round 1: L0 with L1, L2 with L3 and so on. Round 2: merge the results. Every round <b>halves</b> the number of lists."], { lines: [0, 1] });
    for (let step = 1; step < k; step *= 2) {
      round++;
      for (let i = 0; i + step < k; i += step * 2) {
        const j = i + step, base = { pair: [i, j], heads: [i, j] };
        push(2, [`Vòng ${round}: trộn L${i} và L${j}`, `Round ${round}: merge L${i} and L${j}`], [`Khoảng cách giữa hai danh sách là step = ${step}. Kết quả sẽ nằm lại ở <b>L${i}</b>.`, `The two lists are step = ${step} apart. The result will stay in <b>L${i}</b>.`], { ...base, lines: [2, 3] });
        while (rows[i].length && rows[j].length) {
          const a = val(rows[i][0]), b = val(rows[j][0]), from = a <= b ? i : j, id = rows[from].shift(), v = val(id), eq = a === b;
          out.push(id);
          push(2, eq ? [`${a} = ${b}: lấy bên L${i}`, `${a} = ${b}: take L${i}`] : [`${Math.min(a, b)} < ${Math.max(a, b)}: lấy ${v}`, `${Math.min(a, b)} < ${Math.max(a, b)}: take ${v}`], eq
            ? [`Hai nút đầu bằng nhau, nên lấy nút <b>${v}</b> của L${i} trước và nối vào đuôi kết quả.`, `The front nodes are equal, so take the <b>${v}</b> of L${i} first and add it to the tail of the result.`]
            : [`So hai nút đầu của L${i} và L${j}. Nút <b>${v}</b> nhỏ hơn, nối vào đuôi kết quả.`, `Compare the front nodes of L${i} and L${j}. Node <b>${v}</b> is smaller and joins the tail of the result.`], { ...base, last: [id], lines: [7, from === i ? 8 : 9, 10] });
        }
        const rest = [...rows[i], ...rows[j]];
        if (rest.length) {
          const from = rows[i].length ? i : j, one = rest.length === 1;
          out.push(...rest); rows[i] = []; rows[j] = [];
          push(2, ["Nối phần còn lại", "Attach the rest"], [`Một bên đã hết. ${one ? "Nút" : "Đoạn"} <b>${rest.map(val).join(", ")}</b> của L${from} vốn đã sắp xếp, nối luôn một lần.`, `One side is empty. What is left in L${from}, <b>${rest.map(val).join(", ")}</b>, is already in order, so attach it in one go.`], { ...base, last: rest, lines: [11] });
        }
        fast += out.length;
        rows[i] = out; out = []; gone = [...gone, j];
        push(2, [`L${i} giờ là kết quả`, `L${i} now holds the result`], [`L${i} có ${rows[i].length} nút đã sắp xếp. L${j} không còn dùng nữa.`, `L${i} has ${rows[i].length} nodes in order. L${j} is no longer needed.`], { at: [i], lines: [3] });
      }
    }
    const answer = (rows[0] || []).map(val);
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from plain sorting");
    const look = { at: [0], calc: [{ c: "g1", t: [`Trộn dồn: <strong>${slow}</strong> nút`, `Piling up: <strong>${slow}</strong> nodes`] }, { c: "g2", t: [`Theo cặp: <strong>${fast}</strong> nút`, `In pairs: <strong>${fast}</strong> nodes`] }] };
    push(3, ["Xong", "Done"], [`Mọi nút nằm trong một danh sách sau <b>${round} vòng</b>. Nhìn màu để thấy các danh sách đã xen vào nhau.`, `All nodes are in one list after <b>${round} round${round === 1 ? "" : "s"}</b>. The colours show how the lists interleave.`], look);
    push(3, ["Chi phí", "Cost"], ["Mỗi vòng chạm mỗi nút nhiều nhất một lần, và chỉ có log k vòng: <b>O(N log k)</b>. Danh sách càng nhiều thì càng lợi so với trộn dồn. Chỉ đổi liên kết, không chép nút.", "A round touches each node at most once and there are only log k rounds: <b>O(N log k)</b>. The more lists, the bigger the gain over piling up. Links change; nodes are never copied."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi phải gộp nhiều thứ, hãy <b>gộp theo cặp</b> thay vì dồn vào một chỗ. Min-heap giữ đầu mỗi danh sách cũng cho cùng độ phức tạp.", "To combine many things, <b>combine them in pairs</b> rather than into one growing pile. A min-heap of list heads reaches the same bound."], look);
    return { k, N, nodes, answer, steps };
  },

  draw(s, g, { k, N, nodes }) {
    const { W } = g, phone = W < 500, label = phone ? 34 : 74, pitch = Math.min(66, (W - label - 6) / Math.max(N, 1)), c = Math.min(42, pitch * .78), rowH = Math.max(c + 12, 36);
    const X = (i) => label + 6 + c / 2 + i * pitch, Y = (r) => 29 + r * rowH, outY = Y(k) + 14, size = Math.min(19, c * .52);
    const chain = (ids, y, head, dim) => ids.forEach((id, i) => {
      const { v, r } = nodes[id], fresh = s.last?.includes(id);
      if (i + 1 < ids.length) g.line("l" + id, X(i) + c / 2 + 1, y, X(i + 1) - c / 2 - 2, y, { arrow: pitch - c > 11, c: "soft", dim });
      g.box("n" + id, X(i), y, c, c, { t: v, c: "g" + r % 5, fill: "tint", size, r: c / 2, on: head && i === 0 || fresh, pop: fresh, dim });
    });
    for (let r = 0; r < k; r++) {
      const inPair = s.pair?.includes(r), off = s.gone.includes(r), dim = !!s.pair && !inPair;
      if (inPair) g.box("bg" + r, W / 2, Y(r), W - 2, rowH - 3, { layer: 0 });
      g.text("L" + r, 8, Y(r), "L" + r, { a: "start", size: 16, bold: true, c: inPair || s.at?.includes(r) ? "red" : "ink", dim: off || dim });
      if (!s.rows[r].length && !off) g.text("e" + r, X(0) - c / 2, Y(r), ["rỗng", "empty"], { a: "start", size: 14, dim });
      chain(s.rows[r], Y(r), s.heads?.includes(r), dim);
    }
    if (s.pair) {
      g.line("rule", 0, outY - rowH / 2 - 4, W, outY - rowH / 2 - 4, { c: "line", w: 1 });
      g.text("out", 8, outY, phone ? ["KQ", "Out"] : ["Kết quả", "Result"], { a: "start", size: phone ? 14 : 15, bold: true, c: "red" });
      chain(s.out, outY);
    }
    g.text("floor", 0, outY + c / 2, "");
  },
};
