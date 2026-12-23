const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 25, Reverse Nodes in k-Group. Arrows between linked list nodes flip one at a time, then each block of k nodes slides into its new order. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list pointer visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6, 7, 8], 3] },
    pairs: { name: ["Từng cặp, k = 2", "Pairs, k = 2"], input: [[1, 2, 3, 4, 5], 2] },
    whole: { name: ["Cả danh sách, k = 4", "Whole list, k = 4"], input: [[4, 7, 1, 9], 4] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 5);
    return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 30)), 2 + Math.floor(Math.random() * 3)];
  },
  code: [
    "dummy = ListNode(0, head); group_prev = dummy",
    "while True:",
    "    kth = group_prev",
    "    for _ in range(k):",
    "        kth = kth.next",
    "        if kth is None: return dummy.next",
    "    group_next = kth.next",
    "    prev, cur = group_next, group_prev.next",
    "    while cur is not group_next:",
    "        cur.next, prev, cur = prev, cur, cur.next",
    "    first = group_prev.next",
    "    group_prev.next = kth",
    "    group_prev = first",
  ],

  record([list, k]) {
    // Node 0 is the dummy; node i holds list[i - 1]. next[i] is a node number, or null at the end.
    const n = list.length, v = (x) => x === null ? "null" : x === 0 ? "dummy" : String(list[x - 1]);
    let next = Array.from({ length: n + 1 }, (_, i) => i < n ? i + 1 : null), order = next.map((_, i) => i), done = [];
    const steps = [], groups = Math.floor(n / k), left = n % k, firstBlock = order.slice(1, k + 1);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, next: [...next], order: [...order], done: [...done], tags: {}, dummy: part > 1, ...extra });

    push(0, [`Đảo từng nhóm ${k} nút`, `Reverse every ${k} nodes`], [`Danh sách có ${n} nút. Chia thành từng nhóm <b>${k}</b> nút liền nhau rồi đảo thứ tự trong mỗi nhóm.`, `The list has ${n} nodes. Cut it into blocks of <b>${k}</b> neighbours and reverse the order inside each block.`], { blocks: true });
    const goal = [0];
    for (let i = 1; i <= n; i += k) { const b = order.slice(i, i + k); goal.push(...(b.length === k ? b.reverse() : b)); }
    const goalNext = []; goal.forEach((x, i) => { goalNext[x] = goal[i + 1] ?? null; });
    push(0, ["Kết quả mong muốn", "What we want"], left
      ? [`Nhóm nào đủ ${k} nút thì bị đảo. ${left} nút cuối không đủ nhóm nên <b>giữ nguyên</b>.`, `Every full block of ${k} is reversed. The ${left} left at the end cannot fill a block and <b>${left === 1 ? "stays" : "stay"} as is</b>.`]
      : [`Nhóm nào cũng đủ ${k} nút nên đều bị đảo.`, `Every block is full, so every block is reversed.`], { blocks: true, order: goal, next: goalNext });
    push(0, ["Chỉ được đổi liên kết", "Only links may change"], ["Không được sửa giá trị trong nút, và chỉ dùng <b>O(1)</b> bộ nhớ thêm. Vậy không thể chép ra mảng rồi đảo.", "Node values may not change, and only <b>O(1)</b> extra memory is allowed. So no copying into an array."]);

    push(1, ["Thử đảo như bình thường", "Try the usual reversal"], ["Đảo một danh sách thường bắt đầu với <b>prev = null</b> rồi lật từng mũi tên. Làm y như vậy cho nhóm đầu tiên.", "Reversing a list normally starts with <b>prev = null</b> and flips one arrow at a time. Do just that for the first block."], { hot: firstBlock });
    if (groups) push(1, ["Phần sau bị đứt", "The rest is cut off"], k < n
      ? [`Nút ${v(1)} giờ trỏ tới null, nên từ nhóm này <b>không đi tiếp được</b> sang nút ${v(k + 1)}.`, `Node ${v(1)} now points to null, so from this block we <b>can no longer reach</b> node ${v(k + 1)}.`]
      : [`Nút ${v(1)} giờ trỏ tới null. Ở đây may mắn không còn gì phía sau, nhưng nếu còn nhóm kế thì đã <b>bị đứt</b>.`, `Node ${v(1)} now points to null. Luckily nothing follows here, but a next block would be <b>cut off</b>.`],
      { hot: firstBlock, lost: order.slice(k + 1), nullAt: 1, next: next.map((to, x) => x >= 1 && x <= k ? x === 1 ? null : x - 1 : to) });
    push(1, ["Hai mối nối phải giữ", "Two joints to protect"], ["Mỗi nhóm có mối nối với phần <b>trước</b> và phần <b>sau</b>. Mẹo: cho prev bắt đầu ở <b>nhóm sau</b> thay vì null, và thêm một nút giả ở đầu để nhóm đầu cũng có “phía trước”.", "Each block joins the part <b>before</b> it and the part <b>after</b> it. The trick: start prev at the <b>next block</b> instead of null, and add a dummy node so the first block also has something before it."], { dummy: true, joints: Math.min(k, n), hot: firstBlock });

    let gp = 0, round = 0;
    push(2, ["Thêm nút giả", "Add a dummy node"], ["<b>groupPrev</b> luôn đứng ngay trước nhóm đang xét. Lúc đầu nó là nút giả.", "<b>groupPrev</b> always stands right before the current block. At first it is the dummy."], { tags: { groupPrev: 0 }, lines: [0] });
    while (true) {
      round++;
      const hot = [];
      for (let x = next[gp]; x !== null && hot.length < k; x = next[x]) hot.push(x);
      if (hot.length < k) {
        push(2, hot.length ? [`Chỉ còn ${hot.length} nút: dừng`, `Only ${hot.length} left: stop`] : ["Hết danh sách: dừng", "End of the list: stop"], hot.length ? [`Cần ${k} nút mà chỉ đếm được ${hot.length}. Nhóm thiếu <b>giữ nguyên</b> thứ tự.`, `We need ${k} nodes but count only ${hot.length}. A short block <b>keeps</b> its order.`] : ["Sau groupPrev không còn nút nào, mọi nhóm đã xong.", "Nothing follows groupPrev, so every block is done."], { tags: { groupPrev: gp }, hot, lines: [2, 3, 4, 5] });
        break;
      }
      const kth = hot[k - 1], gn = next[kth];
      push(2, [`Nhóm ${round}: đếm đủ ${k} nút`, `Block ${round}: count ${k} nodes`], [`Đi ${k} bước từ groupPrev tới <b>kth = ${v(kth)}</b>. Nhớ luôn <b>groupNext = ${v(gn)}</b>, chỗ nhóm sau bắt đầu.`, `Walk ${k} steps from groupPrev to <b>kth = ${v(kth)}</b>. Also remember <b>groupNext = ${v(gn)}</b>, where the next block starts.`], { tags: { groupPrev: gp, kth, groupNext: gn }, hot, lines: [2, 3, 4, 6] });
      let prev = gn, cur = next[gp];
      push(2, ["prev bắt đầu ở nhóm sau", "prev starts at the next block"], gn === null
        ? [`prev = groupNext, ở đây là <b>null</b> vì phía sau không còn nút nào. cur = ${v(cur)}, nút đầu nhóm.`, `prev = groupNext, which is <b>null</b> here because nothing follows. cur = ${v(cur)}, the block's first node.`]
        : [`prev = <b>${v(prev)}</b> chứ không phải null, nên nút đầu nhóm sẽ tự nối sang nhóm sau. cur = ${v(cur)}, nút đầu nhóm.`, `prev = <b>${v(prev)}</b> rather than null, so the block's first node will link to the next block by itself. cur = ${v(cur)}, that first node.`], { tags: { prev, cur }, hot, lines: [7] });
      while (cur !== gn) {
        const x = cur;
        cur = next[x]; next[x] = prev; prev = x;
        push(2, [`Lật mũi tên của ${v(x)}`, `Flip the arrow of ${v(x)}`], [`${v(x)} giờ trỏ về <b>${v(next[x])}</b>. Rồi prev và cur cùng tiến một bước.`, `${v(x)} now points to <b>${v(next[x])}</b>. Then prev and cur both move on.`], { tags: { prev, cur }, hot, flip: x, lines: [8, 9] });
      }
      const first = next[gp];
      next[gp] = kth;
      push(2, ["Nối đầu nhóm", "Join the front"], [`${gp ? "Nút " + v(gp) : "Nút giả"} vẫn trỏ vào ${v(first)}, giờ là nút cuối nhóm. Cho nó trỏ tới <b>${v(kth)}</b>, đầu mới của nhóm.`, `${gp ? "Node " + v(gp) : "The dummy"} still pointed to ${v(first)}, now the block's last node. Point it to <b>${v(kth)}</b>, the new front.`], { tags: { groupPrev: gp, kth }, hot, flip: gp, lines: [10, 11] });
      order = [];
      for (let x = 0; x !== null; x = next[x]) order.push(x);
      done.push(...hot);
      gp = first;
      push(2, ["Kéo thẳng lại cho dễ nhìn", "Straighten it out"], [`Các nút không hề đổi giá trị, chỉ đổi mũi tên. <b>groupPrev</b> chuyển tới ${v(gp)}, nút cuối của nhóm vừa đảo.`, `No value changed, only arrows. <b>groupPrev</b> moves to ${v(gp)}, the last node of the block just reversed.`], { tags: { groupPrev: gp }, lines: [12] });
    }
    if (order.join() !== goal.join()) throw new Error("recorded run differs from slicing and reversing");
    const answer = order.slice(1).map((x) => list[x - 1]);
    push(3, ["Xong", "Done"], [`Kết quả: <b>${answer.join(" → ")}</b>. Trả về dummy.next.`, `Result: <b>${answer.join(" → ")}</b>. Return dummy.next.`], { blocks: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút được đếm một lần và lật một lần: thời gian <b>O(n)</b>. Chỉ dùng vài con trỏ: bộ nhớ <b>O(1)</b>.", "Each node is counted once and flipped once: <b>O(n)</b> time. Just a few pointers: <b>O(1)</b> memory."], { blocks: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Với danh sách liên kết, hãy <b>nhớ các mối nối trước khi lật</b>. Nút giả ở đầu giúp nhóm đầu tiên không phải là trường hợp riêng.", "With linked lists, <b>remember the joints before you flip</b>. A dummy node in front spares you a special case for the first block."], { blocks: true });
    return { list, k, n, answer, steps };
  },

  draw(s, g, { list, k, n }) {
    const { W } = g, phone = W < 500, pitch = Math.min(104, W / (n + 2.1)), c = Math.min(52, pitch * .66), r = c / 2, y = 84, x0 = (W - pitch * (n + 2.1)) / 2 + pitch / 2;
    const pos = {}, end = x0 + (n + 1.12) * pitch, below = y + r + 28;
    s.order.forEach((x, i) => { pos[x] = x0 + i * pitch; });
    if (s.blocks) for (let i = 0, b = 0; i < n; i += k, b++) {
      const len = Math.min(k, n - i), a = pos[s.order[i + 1]], z = pos[s.order[i + len]], full = len === k, tight = pitch * len < 84;
      g.box("b" + b, (a + z) / 2, y, z - a + c + Math.min(14, pitch * .24), c + 22, { layer: 0, c: full ? "g" + b % 5 : "soft", fill: "none", dash: !full, r: 12, edge: 2 });
      g.text("bt" + b, (a + z) / 2, below, full ? tight ? `${b + 1}` : [`nhóm ${b + 1}`, `block ${b + 1}`] : tight ? ["thiếu", "short"] : ["không đủ nhóm", "short block"], { c: full ? "g" + b % 5 : "soft", size: 14 });
    }
    g.text("null", end, y, "null", { size: Math.min(15, pitch * .36) });
    s.next.forEach((to, x) => {
      if (!x && !s.dummy) return;
      const a = pos[x], b = to === null ? end : pos[to], dir = Math.sign(b - a), far = Math.abs(b - a);
      const o = { arrow: true, c: s.flip === x ? "red" : s.hot?.includes(x) ? "g0" : "soft", w: s.flip === x ? 4 : 2.5, dim: s.lost?.includes(x) };
      if (s.nullAt === x) {
        g.line("a" + x, a, y + r + 2, a, y + r + 24, { ...o, c: "red", w: 4 });
        g.text("cut", a, y + r + 38, "null", { c: "red", bold: true });
      } else if (dir > 0 && far < pitch * 1.5) g.line("a" + x, a + r + 1, y, b - (to === null ? Math.max(15, pitch * .24) : r + 3), y, o);
      // A long or backward arrow arches over the nodes.
      else g.line("a" + x, a + dir * r * .35, y - r - 1, b - dir * (to === null ? 0 : r * .35), y - (to === null ? 12 : r + 3), { ...o, bend: dir * Math.min(46, 14 + far * .09) });
    });
    s.order.forEach((x) => {
      if (!x && !s.dummy) return;
      const hot = s.hot?.includes(x), done = s.done.includes(x);
      g.box("n" + x, pos[x], y, c, c, { t: x ? list[x - 1] : phone ? "D" : ["giả", "dummy"], size: x ? Math.min(21, c * .48) : 13, r, c: hot ? "g0" : done ? "g2" : "soft", fill: hot || done ? "tint" : "pane", on: hot, dash: !x, dim: s.lost?.includes(x) });
    });
    if (s.joints) {
      g.tag("j1", (pos[0] + pos[1]) / 2, y + 6, below, ["trước", "before"]);
      g.tag("j2", (pos[s.joints] + (s.joints < n ? pos[s.joints + 1] : end)) / 2, y + 6, below, ["sau", "after"]);
    }
    const shade = { groupPrev: "g3", kth: "g1", groupNext: "g2", prev: "g0", cur: "red" };
    Object.keys(s.tags).forEach((name, i) => {
      const x = s.tags[name];
      g.tag("t" + name, x === null ? end : pos[x], y + (x === null ? 10 : r + 2), below + i * 24, name, shade[name]);
    });
    g.text("floor", 0, below + 58, "");
  },
};
