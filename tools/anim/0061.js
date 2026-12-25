const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 61, Rotate List. Linked list nodes show why only k modulo the length matters, then one link is cut and one is added, and the last block slides to the front. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list visualizer.",
  samples: {
    main: { name: ["k = 7, 5 nút", "k = 7, 5 nodes"], input: [[1, 2, 3, 4, 5], 7] },
    one: { name: ["k = 1", "k = 1"], input: [[6, 2, 9, 4], 1] },
    full: { name: ["Xoay trọn vòng", "Full laps"], input: [[1, 2, 3], 6] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 4);
    return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 20)), 1 + Math.floor(Math.random() * 14)];
  },
  code: [
    "if not head or not head.next: return head",
    "length, tail = 1, head",
    "while tail.next:",
    "    tail = tail.next; length += 1",
    "k %= length",
    "if k == 0: return head",
    "new_tail = head",
    "for _ in range(length - k - 1):",
    "    new_tail = new_tail.next",
    "new_head = new_tail.next",
    ["new_tail.next = None     # cắt", "new_tail.next = None     # cut"],
    ["tail.next = head         # nối", "tail.next = head         # join"],
    "return new_head",
  ],

  record([a, K]) {
    const n = a.length, steps = [], ids = [...a.keys()], big = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
    const turn = (l, t) => { l = [...l]; for (let i = 0; i < t; i++) l.unshift(l.pop()); return l; };
    // Independent answer: really move the last node to the front, k mod n times.
    const want = n ? turn(ids, K % n) : [], show = (l) => l.length ? l.map((i) => a[i]).join(" → ") : ["(rỗng)", "(empty)"];
    const words = (l) => [].concat(show(l), show(l));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order: ids, ...extra });
    const [wv, we] = words(want), pl = (x, w) => `${big(x)} ${w}${x === 1 ? "" : "s"}`;

    push(0, ["Xoay danh sách sang phải", "Rotate the list to the right"], [`Danh sách có ${n} nút, k = <b>${big(K)}</b>. Mỗi lần xoay, <b>nút cuối nhảy lên đầu</b>. Hãy xoay ${big(K)} lần.`, `The list has ${pl(n, "node")} and k = <b>${big(K)}</b>. One rotation moves the <b>last node to the front</b>. Do it ${pl(K, "time")}.`], { tags: n ? { head: 0 } : {} });
    push(0, ["Kết quả cần có", "The result we want"], n > 1 ? [`Sau ${big(K)} lần xoay: <b>${wv}</b>.`, `After ${pl(K, "rotation")}: <b>${we}</b>.`] : ["Danh sách này xoay bao nhiêu lần cũng <b>vẫn như cũ</b>.", "However often we rotate this list, it <b>stays the same</b>."], { order: want });
    push(1, ["Cứ xoay từng lần một?", "Rotate one step at a time?"], n > 1 ? [`Một lần xoay: ${a[n - 1]} lên đầu. Nhưng để tới nút cuối, ta phải đi qua <b>cả ${n} nút</b>. Tổng cộng ${big(K * n)} lượt đi, mà đề cho k tới <b>2 tỉ</b>.`, `One rotation: ${a[n - 1]} goes to the front. But to find the last node we walk over <b>all ${n} nodes</b>. That is ${big(K * n)} visits in all, and k may be <b>2 billion</b>.`]
      : ["Với danh sách dài hơn, mỗi lần xoay phải đi hết danh sách để tìm nút cuối, mà k có thể tới <b>2 tỉ</b>.", "On a longer list every rotation walks the whole list to find the last node, and k may be <b>2 billion</b>."], n > 1 ? { order: turn(ids, 1), hot: [n - 1] } : {});
    if (n > 1) push(1, [`Sau ${n} lần, lại y như cũ`, `After ${n} rotations, back to the start`], [`Mỗi nút đã lên đầu đúng một lần, nên danh sách <b>quay về ban đầu</b>. Cứ mỗi ${n} lần xoay là công cốc.`, `Every node has gone to the front once, so the list is <b>back where it began</b>. Every ${n} rotations are wasted work.`]);
    else push(1, ["Chẳng có gì để xoay", "Nothing to rotate"], [n ? "Nút cuối cũng là nút đầu, nên xoay xong vẫn vậy." : "Không có nút nào cả.", n ? "The last node is also the first, so a rotation changes nothing." : "There are no nodes at all."]);

    let answer = ids;
    if (n < 2) push(2, ["Trả về luôn", "Return at once"], ["Danh sách có 0 hoặc 1 nút thì không cần làm gì. Kiểm tra trước cũng để tránh <b>chia lấy dư cho 0</b>.", "With 0 or 1 nodes there is nothing to do. Checking first also avoids a <b>modulo by 0</b>."], { lines: [0], tags: n ? { head: 0 } : {} });
    else {
      const k = K % n, chips = (extra = []) => [{ c: "g2", t: `length <strong>${n}</strong>` }, ...extra], kc = [{ c: "g1", t: `k <strong>${k}</strong>` }];
      push(2, ["Cả khối cuối cùng đi một lần", "Move the last block in one go"], [`Xoay k lần (k &lt; ${n}) chỉ là đưa <b>k nút cuối</b>, giữ nguyên thứ tự, ra trước các nút còn lại. Việc này chỉ cần <b>sửa hai liên kết</b>.`, `Rotating k times (k &lt; ${n}) just puts the <b>last k nodes</b>, in the same order, before the others. That takes only <b>two link changes</b>.`], { k: k || undefined });
      push(2, ["Đi tới cuối, đếm số nút", "Walk to the end and count"], [`<b>tail</b> đi từ head đến nút cuối, đếm được length = <b>${n}</b>. Ta giữ tail lại, lát nữa cần để nối.`, `<b>tail</b> goes from head to the last node and counts length = <b>${n}</b>. We keep tail, since we need it to join later.`], { tags: { head: 0, tail: n - 1 }, calc: chips(), lines: [1, 2, 3] });
      const same = K === k;
      push(2, [`k = ${big(K)} % ${n} = ${k}`, `k = ${big(K)} % ${n} = ${k}`], k ? same ? [`k nhỏ hơn ${n} nên giữ nguyên. <b>${k} nút cuối</b> là khối sẽ lên đầu.`, `k is below ${n}, so it stays. The <b>last ${k === 1 ? "node" : `${k} nodes`}</b> will go to the front.`]
        : [`Bỏ hết các vòng trọn vẹn, chỉ còn ${k} lần xoay có tác dụng. <b>${k} nút cuối</b> là khối sẽ lên đầu.`, `Drop the full laps; only ${pl(k, "rotation")} really count${k === 1 ? "s" : ""}. The <b>last ${k === 1 ? "node" : `${k} nodes`}</b> will go to the front.`]
        : [`${big(K)} chia hết cho ${n}: toàn vòng trọn vẹn, danh sách <b>không đổi</b>. Trả về head.`, `${big(K)} is a multiple of ${n}: only full laps, so the list <b>does not change</b>. Return head.`], { tags: { head: 0, tail: n - 1 }, k, calc: chips(kc), lines: k ? [4] : [4, 5] });
      if (k) {
        const cut = n - k - 1, base = { k, calc: chips(kc) };
        for (let i = 0; i <= cut; i++) push(2, i === cut ? ["Tới chỗ cần cắt", "This is where to cut"] : i ? ["Đi thêm một nút", "One node further"] : ["Tìm nút đứng trước khối", "Find the node before the block"], [`${i ? `new_tail đã đi ${i}/${cut} bước.` : `new_tail bắt đầu ở head và cần đi length − k − 1 = <b>${cut}</b> bước.`}${i === cut ? ` Nút ${a[i]} sẽ là <b>đuôi mới</b>, vì ngay sau nó là khối ${k} nút.` : ""}`, `${i ? `new_tail has taken ${i} of ${cut} step${cut === 1 ? "" : "s"}.` : `new_tail starts at head and must take length − k − 1 = <b>${cut}</b> step${cut === 1 ? "" : "s"}.`}${i === cut ? ` Node ${a[i]} will be the <b>new tail</b>, since the block of ${k} starts right after it.` : ""}`], { ...base, tags: { head: 0, tail: n - 1, new_tail: i }, lines: i ? [7, 8] : [6, 7] });
        const tags = { head: 0, tail: n - 1, new_tail: cut, new_head: cut + 1 };
        push(2, ["Ghi nhớ đầu mới", "Remember the new head"], [`<b>new_head</b> = nút ${a[cut + 1]}. Phải lưu trước khi cắt, không thì mất đường tới khối cuối.`, `<b>new_head</b> = node ${a[cut + 1]}. Save it before cutting, or we lose the way to the last block.`], { ...base, tags, lines: [9] });
        push(2, ["Cắt một liên kết", "Cut one link"], [`new_tail.next = None. Giờ ta có <b>hai đoạn rời</b>: ${show(ids.slice(0, cut + 1))} và ${show(ids.slice(cut + 1))}.`, `new_tail.next = None. Now there are <b>two separate pieces</b>: ${show(ids.slice(0, cut + 1))} and ${show(ids.slice(cut + 1))}.`], { ...base, tags, cut, lines: [10] });
        push(2, ["Nối một liên kết", "Add one link"], [`tail.next = head: nút ${a[n - 1]} trỏ về nút ${a[0]}. Không nút nào bị dời, chỉ đổi <b>mũi tên</b>.`, `tail.next = head: node ${a[n - 1]} now points to node ${a[0]}. No node was moved, only the <b>arrows</b> changed.`], { ...base, tags, cut, loop: true, lines: [11] });
        answer = [...ids.slice(cut + 1), ...ids.slice(0, cut + 1)];
        push(2, ["Đọc từ đầu mới", "Read from the new head"], [`Vẽ lại chuỗi bắt đầu từ new_head: <b>${show(answer)}</b>.`, `Draw the chain again, starting at new_head: <b>${show(answer)}</b>.`], { ...base, order: answer, tags: { new_head: cut + 1, new_tail: cut }, lines: [12] });
      }
    }
    if (answer.join() !== want.join()) throw new Error("recorded run differs from rotating step by step");
    const look = { order: answer, k: n > 1 ? K % n : 0 };
    push(3, ["Xong", "Done"], [`Kết quả: <b>${words(answer)[0]}</b>.`, `Result: <b>${words(answer)[1]}</b>.`], look);
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất hai lượt đi trên danh sách: thời gian <b>O(L)</b> với L là số nút, <b>không phụ thuộc k</b>. Vài con trỏ: bộ nhớ <b>O(1)</b>.", "At most two walks over the list: <b>O(L)</b> time for L nodes, <b>whatever k is</b>. A few pointers: <b>O(1)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Việc lặp lại có <b>chu kỳ</b> thì lấy dư trước. Và trong danh sách liên kết, dời cả một khối cũng chỉ tốn vài lần <b>đổi mũi tên</b>.", "When repeated work has a <b>cycle</b>, take the remainder first. And in a linked list, moving a whole block costs just a few <b>arrow changes</b>."], look);
    return { a, n, answer: answer.map((i) => a[i]), steps };
  },

  draw(s, g, { a, n }) {
    const { W } = g, pitch = Math.min(112, (W - 4) / Math.max(n, 4)), c = Math.min(60, pitch * .7), x0 = (W - pitch * n) / 2, y = 78 + c / 2, X = (p) => x0 + (p + .5) * pitch, pos = [];
    s.order.forEach((id, p) => { pos[id] = p; });
    const size = Math.min(24, c * .46), bot = y + c / 2, top = y - c / 2;
    if (!n) g.text("none", W / 2, y, ["danh sách rỗng", "empty list"], { size: 18 });
    s.order.forEach((id, p) => {
      const block = s.k && id >= n - s.k, hot = s.hot?.includes(id);
      g.box("n" + id, X(p), y, c, c, { t: a[id], size, r: c / 2, c: hot ? "red" : block ? "g1" : "g0", fill: "tint", on: hot || Object.values(s.tags || {}).includes(id) });
      if (p + 1 < n && !(s.cut === id)) g.line("l" + id, X(p) + c / 2 + 2, y, X(p + 1) - c / 2 - 3, y, { arrow: true, c: "ink", w: 2 });
      if (s.cut === id) {
        const m = (X(p) + X(p + 1)) / 2, r = Math.min(6, (pitch - c) / 2 - 2);
        g.line("x1", m - r, y - r, m + r, y + r, { c: "red", w: 4, layer: 2 });
        g.line("x2", m - r, y + r, m + r, y - r, { c: "red", w: 4, layer: 2 });
      }
    });
    if (s.loop) {
      g.line("loop", X(pos[n - 1]), top - 3, X(pos[0]), top - 4, { bend: -Math.min(58, 24 + n * 6), arrow: true, c: "red", w: 3, layer: 2 });
    } else if (s.k) {
      // Bracket over the block that moves.
      const ps = s.order.map((id, p) => id >= n - s.k ? p : -1).filter((p) => p >= 0), L = X(ps[0]) - c / 2, R = X(ps[ps.length - 1]) + c / 2, words = [`khối k = ${s.k}`, `block k = ${s.k}`];
      g.line("br", L, top - 12, R, top - 12, { c: "g1", w: 3 });
      g.text("br_", Math.max(46, Math.min(W - 46, (L + R) / 2)), top - 28, words, { size: 15, bold: true, c: "g1" });
    }
    const level = { new_tail: 34, new_head: 56, head: 80, tail: 80 }, tags = Object.entries(s.tags || {});
    for (const [name, id] of tags) {
      const x = X(pos[id]), Y = bot + level[name], over = tags.some(([m, i]) => i === id && level[m] < level[name]), col = name.startsWith("new") ? "red" : "g2";
      if (over) g.text(name + "_", Math.max(20, Math.min(W - 20, x)), Y, name, { size: 14, bold: true, c: col }); else g.tag(name, x, bot + 4, Y, name, col);
    }
    g.text("floor", 0, bot + 82, "");
  },
};
