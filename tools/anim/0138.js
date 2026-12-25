const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 138, Copy List with Random Pointer. Each copy is woven in right behind its original, so the copy of any node is one step away; the random arrows are set that way, and then the two lists are pulled apart. Viewers play, pause, step or scrub, switch language, change speed and try random lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]] },
    cross: { name: ["Đối xứng", "Mirrored"], input: [[[1, 3], [2, 2], [3, 1], [4, 0]]] },
    self: { name: ["Trỏ vào chính mình", "Points to itself"], input: [[[5, 0]]] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 3), pool = Array.from({ length: 19 }, (_, k) => k + 1);
    return [Array.from({ length: n }, () => [pool.splice(Math.floor(Math.random() * pool.length), 1)[0], Math.random() < .15 ? null : Math.floor(Math.random() * n)])];
  },
  code: [
    ["node = head            # 1. đan bản sao vào", "node = head            # 1. weave the copies in"],
    "while node:",
    "    node.next = Node(node.val, node.next)",
    "    node = node.next.next",
    ["node = head            # 2. đặt random", "node = head            # 2. set random"],
    "while node:",
    "    if node.random: node.next.random = node.random.next",
    "    node = node.next.next",
    ["node, new = head, head.next   # 3. tách ra", "node, new = head, head.next   # 3. pull apart"],
    "while node:",
    "    copy = node.next",
    "    node.next = copy.next",
    "    copy.next = copy.next.next if copy.next else None",
    "    node = node.next",
    "return new",
  ],

  record([list]) {
    const n = list.length, steps = [], sg = (v) => String(v).replace("-", "−");
    // Real nodes; every step keeps where each next and random arrow points at that moment.
    const O = list.map(([val], k) => ({ id: "o" + k, val, next: null, random: null })), C = [];
    list.forEach(([, r], k) => { O[k].next = O[k + 1] || null; O[k].random = r === null ? null : O[r]; });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, nodes: [...O, ...C].map((x) => ({ id: x.id, next: x.next && x.next.id, random: x.random && x.random.id })), ...extra });
    const nm = (k) => sg(list[k][0]), cp = (k) => nm(k) + "'";

    push(0, ["Danh sách có thêm mũi tên random", "A list with an extra random arrow"], n ? ["Mỗi nút có <b>next</b> tới nút kế, và <b>random</b> tới một nút bất kỳ, hoặc null.", "Every node has <b>next</b> to the following node, and <b>random</b> to any node at all, or null."] : ["Mỗi nút có next và random. Ở đây danh sách <b>rỗng</b>, không có nút nào.", "Every node has next and random. Here the list is <b>empty</b>, there are no nodes."]);
    push(0, ["Chép ra một danh sách mới hẳn", "Make a completely new list"], ["Bản sao gồm <b>toàn nút mới</b>, có next và random y như bản gốc, và không mũi tên nào trỏ về danh sách cũ.", "The copy is made of <b>new nodes only</b>, with the same next and random shape, and no arrow back into the old list."], { ghost: n, ghostRandom: true });

    const k0 = list.findIndex(([, r], k) => r !== null && r > k);
    push(1, ["Chép lần lượt từng nút?", "Copy node by node?"], k0 >= 0 ? [`Chép tới nút ${nm(k0)}: random của nó trỏ tới ${nm(list[k0][1])}, nhưng bản sao <b>${cp(list[k0][1])} chưa có</b>. Biết trỏ vào đâu?`, `At node ${nm(k0)}, random points to ${nm(list[k0][1])}, but the copy <b>${cp(list[k0][1])} does not exist yet</b>. Where should the arrow go?`]
      : ["Random có thể trỏ tới một nút ở phía sau, mà bản sao của nó <b>chưa được tạo</b>. Ở đây không gặp, nhưng vẫn phải biết bản sao nằm ở đâu.", "Random may point to a later node whose copy <b>does not exist yet</b>. That does not happen here, but we still need to know where a copy is."], { ghost: k0 >= 0 ? k0 + 1 : 0, missing: k0 >= 0 ? [k0, list[k0][1]] : undefined });
    push(1, ["Dùng bảng băm gốc → bản sao?", "A hash map original → copy?"], [`Chép hết các nút trước, ghi lại từng cặp, rồi mới nối. Đúng, nhưng bảng cần <b>O(n) bộ nhớ</b> thêm${n ? `: ở đây ${n} cặp` : ""}.`, `Copy all nodes first, write down each pair, then link. Correct, but the map takes <b>O(n) extra memory</b>${n ? `: ${n} pair${n === 1 ? "" : "s"} here` : ""}.`], { ghost: n, pairs: true });

    push(2, ["Ý chính: đặt bản sao ngay sau nút gốc", "Key idea: put each copy right behind"], ["Chèn X' vào giữa X và nút kế. Khi đó bản sao của <b>bất kỳ nút Y nào</b> chính là <b>Y.next</b>. Danh sách tự làm bảng tra.", "Insert X' between X and the next node. Then the copy of <b>any node Y</b> is simply <b>Y.next</b>. The list itself is the map."], { idea: true });
    if (!n) push(2, ["Danh sách rỗng", "An empty list"], ["Không có nút nào để chép, trả về <b>null</b>.", "There is nothing to copy, return <b>null</b>."]);
    else {
      const weave = (k) => { C[k] = { id: "c" + k, val: O[k].val, next: O[k].next, random: null }; O[k].next = C[k]; };
      for (let k = 0; k < Math.min(2, n); k++) {
        weave(k);
        push(2, [`Lượt 1: chèn ${cp(k)} sau ${nm(k)}`, `Pass 1: insert ${cp(k)} after ${nm(k)}`], k + 1 < n ? [`Giờ là ${nm(k)} → <b>${cp(k)}</b> → ${nm(k + 1)}. Random của ${cp(k)} để trống, lượt sau mới đặt.`, `Now it reads ${nm(k)} → <b>${cp(k)}</b> → ${nm(k + 1)}. The random of ${cp(k)} stays empty until the next pass.`] : [`Giờ là ${nm(k)} → <b>${cp(k)}</b> → null. Random của ${cp(k)} để trống, lượt sau mới đặt.`, `Now it reads ${nm(k)} → <b>${cp(k)}</b> → null. The random of ${cp(k)} stays empty until the next pass.`], { cur: k, lines: [0, 1, 2, 3].slice(k ? 1 : 0) });
      }
      if (n > 2) {
        for (let k = 2; k < n; k++) weave(k);
        push(2, ["Lượt 1: chèn nốt các bản sao còn lại", "Pass 1: insert the remaining copies"], [`Làm y như vậy tới cuối. Đi theo next sẽ gặp <b>gốc, bản sao, gốc, bản sao</b>..., tất cả ${2 * n} nút.`, `The same up to the end. Following next now gives <b>original, copy, original, copy</b>..., ${2 * n} nodes in all.`], { lines: [1, 2, 3] });
      }
      for (let k = 0; k < n; k++) {
        const r = list[k][1];
        if (r !== null) O[k].next.random = O[k].random.next;
        push(2, r === null ? [`Lượt 2: random của ${nm(k)} là null`, `Pass 2: random of ${nm(k)} is null`] : [`Lượt 2: đặt random cho ${cp(k)}`, `Pass 2: set the random of ${cp(k)}`], r === null ? [`${cp(k)}.random cũng để là <b>null</b>.`, `So ${cp(k)}.random stays <b>null</b> too.`]
          : [`Từ ${nm(k)} theo random tới <b>${nm(r)}</b>, rồi bước thêm một next tới <b>${cp(r)}</b>. Đó là chỗ ${cp(k)}.random phải trỏ.`, `From ${nm(k)} follow random to <b>${nm(r)}</b>, then one next to <b>${cp(r)}</b>. That is where ${cp(k)}.random must point.`], { cur: k, via: r === null ? undefined : r, lines: [4, 5, 6, 7].slice(k ? 1 : 0) });
      }
      const pull = (k) => { const c = O[k].next; O[k].next = c.next; c.next = c.next ? c.next.next : null; };
      pull(0);
      push(2, [`Lượt 3: tách ${nm(0)} và ${cp(0)}`, `Pass 3: pull ${nm(0)} and ${cp(0)} apart`], n > 1 ? [`${nm(0)}.next trở lại <b>${nm(1)}</b>, ${cp(0)}.next nhảy tới <b>${cp(1)}</b>. Phải trả danh sách gốc về như cũ.`, `${nm(0)}.next goes back to <b>${nm(1)}</b>, ${cp(0)}.next jumps to <b>${cp(1)}</b>. The original list must be put back as it was.`] : [`Cả ${nm(0)}.next lẫn ${cp(0)}.next đều về <b>null</b>. Danh sách gốc lại như cũ.`, `Both ${nm(0)}.next and ${cp(0)}.next go to <b>null</b>. The original list is as it was.`], { cur: 0, lines: [8, 9, 10, 11, 12, 13] });
      if (n > 1) {
        for (let k = 1; k < n; k++) pull(k);
        push(2, ["Lượt 3: tách nốt phần còn lại", "Pass 3: pull the rest apart"], ["Mỗi mũi tên next nhảy qua một nút. Giờ là <b>hai danh sách riêng</b>, không còn mũi tên nào nối chúng.", "Every next skips one node. Now there are <b>two separate lists</b>, with no arrow between them."], { lines: [9, 10, 11, 12, 13] });
      }
    }
    // Walk the copy as a caller would, and check that nothing leads back to the original.
    const answer = [];
    for (let x = C[0] || null; x; x = x.next) answer.push([x.val, x.random ? C.indexOf(x.random) : null]);
    if (JSON.stringify(answer) !== JSON.stringify(list) || O.some((x, k) => x.next !== (O[k + 1] || null))) throw new Error("bad copy");

    push(3, ["Xong", "Done"], n ? [`Trả về <b>${cp(0)}</b>, đầu của bản sao. Hai hình trên dưới giống hệt nhau, và danh sách gốc vẫn nguyên vẹn.`, `Return <b>${cp(0)}</b>, the head of the copy. Top and bottom have the same shape, and the original is intact.`] : ["Đáp án là <b>null</b>.", "The answer is <b>null</b>."], { done: true, lines: n ? [14] : [] });
    push(3, ["Chi phí", "Cost"], ["Ba lượt đi dọc danh sách: thời gian <b>O(n)</b>. Ngoài chính bản sao, chỉ thêm vài con trỏ: bộ nhớ <b>O(1)</b>.", "Three walks along the list: <b>O(n)</b> time. Besides the copy itself, only a few pointers: <b>O(1)</b> memory."], { done: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần biết bản sao của mỗi nút? Hãy <b>giấu nó ngay trong cấu trúc</b>, cạnh nút gốc, dùng xong thì tháo ra.", "Need to find the copy of each node? <b>Hide it in the structure itself</b>, next to the original, and take it out when done."], { done: true });
    return { list, answer, steps };
  },

  draw(st, g, { list }) {
    const { W } = g, n = list.length, sg = (v) => String(v).replace("-", "−");
    if (!n) { g.text("none", W / 2, 60, "null", { size: 20, bold: true, c: "ink" }); g.text("floor", 0, 110, ""); return; }
    const pitch = Math.min(150, (W - 6) / (n + .5)), d = Math.min(48, pitch * .62), y1 = 104, y2 = 206, x0 = (W - (n + .5) * pitch) / 2, pos = (id) => { const k = +id.slice(1); return id[0] === "o" ? [x0 + pitch * (k + .5), y1] : [x0 + pitch * (k + 1), y2]; };
    g.text("l0", 2, 10, ["gốc", "original"], { a: "start", bold: true, c: "ink" });
    g.text("l1", 2, y2 + 98, ["bản sao", "copy"], { a: "start", bold: true, c: "g2" });
    g.text("l2", W - 2, 10, ["đường cong: random (không có: null)", "curved: random (none: null)"], { a: "end", c: "g3" });

    const next = (key, a, b, o) => { const [x, y] = pos(a), [u, v] = pos(b), l = Math.hypot(u - x, v - y), p = d / 2 + 4; g.line(key, x + (u - x) / l * p, y + (v - y) / l * p, u - (u - x) / l * p, v - (v - y) / l * p, { arrow: true, ...o }); };
    // Random arrows bow above the originals and below the copies; a node pointing at itself gets a small loop.
    const random = (key, a, b, o) => {
      const [x, y] = pos(a), [u] = pos(b), up = a[0] === "o" ? -1 : 1, e = y + up * (d / 2 + 3), dir = Math.sign(u - x) || 1, far = Math.abs(u - x) / pitch;
      const [s, t] = far ? [x + dir * 5, u - dir * 6] : [x - 9, x + 9];
      g.line(key, s, e, t, e, { bend: -up * dir * (far ? 14 + far * 9 : 30), arrow: true, c: "g3", ...o });
    };
    const cur = st.cur, via = st.via, made = new Set(st.nodes.map((x) => x.id));
    st.nodes.forEach(({ id, next: to, random: r }) => {
      const k = +id.slice(1), copy = id[0] === "c", hop = via !== undefined && id === "o" + via, on = k === cur, hit = via !== undefined && copy && k === via, [x, y] = pos(id);
      g.box(id, x, y, d, d, { t: sg(list[k][0]) + (copy ? "'" : ""), size: Math.min(19, d * .42), r: copy ? 6 : d / 2, c: on && !copy || hop ? "red" : copy ? "g2" : "line", fill: copy || on ? "tint" : "pane", on: on || hop || hit, from: copy ? pos("o" + k) : undefined });
      if (to) next("n" + id, id, to, hop ? { c: "red", w: 4 } : on ? { c: "ink", w: 3 } : {});
      if (r) random("r" + id, id, r, on && via !== undefined || st.missing && k === st.missing[0] ? { c: copy ? "g3" : "red", w: 4 } : {});
    });
    // Copies that are only imagined, before the real run.
    for (let k = 0; k < (st.ghost || 0); k++) {
      const [x, y] = pos("c" + k);
      g.box("c" + k, x, y, d, d, { t: sg(list[k][0]) + "'", size: Math.min(19, d * .42), c: "g2", fill: "none", dash: true });
      if (k + 1 < st.ghost && !st.pairs) next("nc" + k, "c" + k, "c" + (k + 1), { c: "g2", dash: true });
      if (st.ghostRandom && list[k][1] !== null) random("rc" + k, "c" + k, "c" + list[k][1], { dash: true });
      if (st.pairs) next("p" + k, "o" + k, "c" + k, { c: "g1", dash: true, w: 3 });
    }
    if (st.missing) {
      const [a, b] = st.missing, [x, y] = pos("c" + b);
      if (!made.has("c" + b)) g.box("q", x, y, d, d, { t: "?", c: "red", fill: "none", dash: true, on: true });
      random("rq", "c" + a, "c" + b, { c: "red", dash: true, w: 3 });
    }
    g.text("floor", 0, y2 + 100, "");
  },
};
