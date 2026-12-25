const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 82, Remove Duplicates from Sorted List II. A pointer stays on the last kept node while another runs to the end of a run of equal values, and one arrow then jumps over the whole run. A dummy node covers the case where the head goes. Viewers play, pause, step or scrub, switch language, change speed and try random lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 2, 3, 3, 3, 4]] },
    all: { name: ["Bỏ hết", "Nothing left"], input: [[1, 1, 2, 2, 2]] },
    clean: { name: ["Không có trùng", "No duplicates"], input: [[1, 3, 5, 8]] },
  },
  random() {
    let v = Math.floor(Math.random() * 6) - 2;
    return [Array.from({ length: 4 + Math.floor(Math.random() * 5) }, () => v += Math.random() < .45 ? 0 : 1 + Math.floor(Math.random() * 3))];
  },
  code: [
    "dummy = ListNode(0, head)",
    ["prev = dummy  # nút cuối cùng chắc chắn giữ", "prev = dummy  # last node known to be kept"],
    "while prev.next:",
    "    node = prev.next",
    "    if node.next and node.next.val == node.val:",
    "        value = node.val",
    "        while node and node.val == value:",
    "            node = node.next",
    ["        prev.next = node  # vượt qua cả đoạn", "        prev.next = node  # jump over the whole run"],
    "    else:",
    "        prev = node",
    "return dummy.next",
  ],

  record([list]) {
    // Node k is list[k]; -1 is the dummy and n is null. cut: nodes that were unlinked.
    const n = list.length, steps = [], cut = [], s = (v) => String(v).replace("-", "−"), row = (a) => a.length ? a.map(s).join(" → ") : null, pl = (x, w) => `${x} ${w}${x === 1 ? "" : "s"}`;
    const once = list.map((v) => list.filter((w) => w === v).length === 1), want = list.filter((_, k) => once[k]), gone = n - want.length, [wv, we] = want.length ? [row(want), row(want)] : ["danh sách rỗng", "an empty list"];
    let dummy = false;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cut: [...cut], dummy, ...extra });

    push(0, ["Số nào bị lặp thì bỏ hẳn", "A repeated value goes entirely"], [n ? `Danh sách <b>đã sắp xếp</b>. Số nào xuất hiện hơn một lần thì bỏ <b>mọi nút</b> mang số đó, không giữ lại bản nào.` : "Danh sách này rỗng. Nếu có số nào lặp lại, ta phải bỏ <b>mọi nút</b> mang số đó.", n ? "The list is <b>sorted</b>. If a value appears more than once, remove <b>every node</b> with it, not keeping a single copy." : "This list is empty. If a value were repeated, <b>every node</b> with it would have to go."]);
    push(0, ["Kết quả mong muốn", "What we want"], gone ? [`Bỏ ${gone} nút, còn lại <b>${wv}</b>. Chỉ những số xuất hiện đúng một lần được ở lại.`, `${pl(gone, "node")} go, leaving <b>${we}</b>. Only values that appear exactly once stay.`] : [`Không có số nào lặp, nên kết quả vẫn là <b>${wv}</b>.`, `No value repeats, so the result is still <b>${we}</b>.`], { marks: once });
    const firsts = list.map((v, k) => !k || list[k - 1] !== v), left = list.map((_, k) => firsts[k] && !once[k]), bad = left.filter(Boolean).length;
    push(1, ["Dùng lại cách của bài 83?", "Reuse the answer to problem 83?"], bad ? [`Bài 83 chỉ bỏ các bản sao và giữ bản đầu: ${row(list.filter((_, k) => firsts[k]))}. Nhưng ở đây <b>${bad > 1 ? "các bản đầu đó" : "bản đầu đó"} cũng phải đi</b>.`, `Problem 83 removes only the copies and keeps the first: ${row(list.filter((_, k) => firsts[k]))}. Here <b>${bad > 1 ? "those first ones" : "that first one"} must go too</b>.`] : ["Bài 83 bỏ các bản sao nhưng giữ lại bản đầu tiên. Ở đây, nếu có số bị lặp, <b>bản đầu cũng phải đi</b>.", "Problem 83 removes the copies but keeps the first one. Here, if a value repeats, <b>the first one must go too</b>."], bad ? { cut: list.map((_, k) => k).filter((k) => !firsts[k]), left } : {});
    push(1, ["Phải đứng ở nút phía trước", "Stand one node earlier"], [`Muốn bỏ một nút, phải sửa mũi tên của <b>nút đứng trước</b> nó. ${n && !once[0] ? "Ở đây nút đầu cũng bị bỏ, mà trước nó <b>không có nút nào</b>." : "Và khi chính nút đầu bị lặp, trước nó <b>không có nút nào</b>."}`, `To remove a node we change the arrow of the <b>node before it</b>. ${n && !once[0] ? "Here the head has to go as well, and <b>nothing stands before it</b>." : "And when the head itself is repeated, <b>nothing stands before it</b>."}`], n ? { head: true } : {});

    dummy = true;
    push(2, ["Thêm một nút giả ở đầu", "Put a dummy node in front"], ["Nút giả <b>D</b> đứng trước head, nên nút nào cũng có nút phía trước. <b>prev</b> là nút cuối cùng ta chắc chắn giữ, lúc đầu là D.", "The dummy node <b>D</b> stands before the head, so every node has one before it. <b>prev</b> is the last node we surely keep, at first D."], { prev: -1, lines: [0, 1] });
    let prev = -1, next = 0;
    const name = (k, q) => k < 0 ? "D" : s(list[k]);
    while (next < n) {
      const v = list[next];
      let end = next;
      while (end < n && list[end] === v) end++;
      const run = end - next;
      if (run === 1) {
        push(2, [`${s(v)} chỉ có một nút: giữ`, `${s(v)} appears once: keep it`], [next + 1 < n ? `Sau ${s(v)} là ${s(list[next + 1])}, khác nhau. ${s(v)} chắc chắn ở lại, nên <b>prev tiến tới ${s(v)}</b>.` : `Sau ${s(v)} không còn nút nào. ${s(v)} ở lại, nên <b>prev tiến tới ${s(v)}</b>.`, next + 1 < n ? `After ${s(v)} comes ${s(list[next + 1])}, which differs. ${s(v)} surely stays, so <b>prev moves on to ${s(v)}</b>.` : `Nothing comes after ${s(v)}. It stays, so <b>prev moves on to ${s(v)}</b>.`], { prev: next, node: next, fresh: next, lines: [2, 3, 4, 9, 10] });
        prev = next;
      } else {
        const far = end < n ? s(list[end]) : "null";
        push(2, [`Gặp ${s(v)}, ngay sau lại là ${s(v)}`, `${s(v)}, followed by another ${s(v)}`], [`Hai nút liền nhau bằng nhau, nên <b>cả đoạn ${s(v)} phải đi</b>. prev vẫn đứng ở ${name(prev)}.`, `Two neighbours are equal, so <b>the whole run of ${s(v)} must go</b>. prev stays on ${name(prev)}.`], { prev, node: next, run: [next, next + 1], lines: [2, 3, 4, 5] });
        push(2, [`node chạy hết đoạn ${s(v)}`, `node runs past every ${s(v)}`], [`Đoạn này có ${run} nút. node dừng ở ${end < n ? `<b>${far}</b>, nút đầu tiên khác ${s(v)}` : "<b>null</b>, tức là hết danh sách"}.`, `This run has ${run} nodes. node stops at ${end < n ? `<b>${far}</b>, the first node that is not ${s(v)}` : "<b>null</b>, the end of the list"}.`], { prev, node: end, run: [next, end - 1], lines: [6, 7] });
        for (let k = next; k < end; k++) cut.push(k);
        push(2, [`Nối ${name(prev)} thẳng tới ${far}`, `Link ${name(prev)} straight to ${far}`], [`Chỉ sửa <b>một mũi tên</b> là ${run} nút rời khỏi danh sách.${end < n ? ` <b>prev chưa tiến</b>: đoạn bắt đầu từ ${far} có thể cũng bị lặp.` : ""}`, `Changing <b>one arrow</b> takes ${run} nodes out of the list.${end < n ? ` <b>prev does not move</b>: the run starting at ${far} may be repeated too.` : ""}`], { prev, node: end, link: true, lines: [8] });
      }
      next = end;
    }
    push(2, ["prev không còn nút nào phía sau", "Nothing comes after prev"], [n ? "prev.next là null, vòng lặp <b>dừng</b>. Mọi nút còn trong danh sách đều đã được kiểm tra." : "prev.next là null ngay từ đầu, nên vòng lặp <b>không chạy</b> lần nào.", n ? "prev.next is null, so the loop <b>stops</b>. Every node still in the list has been checked." : "prev.next is null from the start, so the loop <b>never runs</b>."], { prev, lines: [2] });
    const answer = list.filter((_, k) => !cut.includes(k));
    if (answer.join() !== want.join()) throw new Error("differs from counting values");
    const end = { end: true };
    push(3, answer.length ? [`Kết quả: ${wv}`, `Result: ${we}`] : ["Kết quả: danh sách rỗng", "Result: an empty list"], [`Trả về <b>dummy.next</b>, không phải head${cut.includes(0) ? ", vì nút head cũ đã bị bỏ" : ", vì head cũng có thể bị bỏ"}.`, `Return <b>dummy.next</b>, not head${cut.includes(0) ? ", because the old head is gone" : ", because the head might have been removed"}.`], { ...end, lines: [11] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút được ghé qua một số lần cố định: thời gian <b>O(n)</b>. Chỉ có vài con trỏ và một nút giả: bộ nhớ <b>O(1)</b>.", "Each node is visited a constant number of times: <b>O(n)</b> time. A few pointers and one dummy node: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi nút đầu có thể bị xóa, hãy thêm <b>nút giả</b>. Và chỉ cho prev tiến khi <b>chắc chắn</b> nút đó được giữ.", "When the head may be deleted, add a <b>dummy node</b>. And move prev only onto a node that is <b>surely kept</b>."], end);
    return { list, answer, steps };
  },

  draw(st, g, { list }) {
    const { W } = g, n = list.length, pitch = Math.min(96, (W - 2) / Math.max(5, n + 2)), c = Math.min(56, pitch * .74), y = 58 + c / 2, X = (k) => W / 2 + (k + 1 - (n + 1) / 2) * pitch, drop = c + 34, size = Math.max(14, c * .42), s = (v) => String(v).replace("-", "−");
    const live = list.map((_, k) => k).filter((k) => !st.cut.includes(k)), chain = st.dummy ? [-1, ...live] : live, R = c / 2;
    if (st.dummy) g.box("dummy", X(-1), y, c, c, { t: "D", size, c: st.prev === -1 ? "g0" : "line", r: 6, dash: true, on: st.prev === -1, dim: st.end && .5 });
    list.forEach((v, k) => {
      const gone = st.cut.includes(k), run = st.run && k >= st.run[0] && k <= st.run[1], mark = st.marks, bad = run || st.left?.[k] || mark && !mark[k], kept = st.dummy && !gone && k <= (st.prev ?? n) || mark?.[k];
      g.box("n" + k, X(k), y + (gone ? drop : 0), c, c, { t: s(v), size, r: R, c: gone || bad ? "red" : kept ? "g2" : "line", fill: gone ? "none" : bad || kept ? "tint" : "pane", on: bad || st.fresh === k, dash: gone, dim: gone && !st.link && .45, pop: st.fresh === k });
    });
    chain.forEach((k, i) => {
      const to = chain[i + 1] ?? n, jump = to - k > 1, hot = jump && st.link && k === st.prev;
      g.line("a" + k, X(k) + R + 1, y, X(to) - (to === n ? Math.min(20, pitch * .42) : R) - 2, y, { arrow: true, c: hot ? "red" : jump ? "g2" : "soft", w: jump ? 3 : 2 });
    });
    g.text("null", X(n), y, n || st.dummy ? "null" : "", { size: 14 });
    if (!n && !st.dummy) g.text("none", W / 2, y, ["danh sách rỗng", "empty list"], { size: 17 });
    if (st.prev !== undefined && !st.end) g.tag("prev", X(st.prev), y - R - 6, y - R - 36, "prev", "g0");
    if (st.head) g.tag("head", X(0), y - R - 6, y - R - 36, "head", "g0");
    if (st.node !== undefined && !st.fresh && st.fresh !== 0) g.tag("node", X(st.node), y + (st.node === n ? 12 : R + 5), y + R + 30, "node", "red");
    if (st.run && st.run[1] > st.run[0]) g.line("br", X(st.run[0]) - R, y - R - 10, X(st.run[1]) + R, y - R - 10, { c: "red", w: 3 });
    const words = st.end ? live.length ? [`dummy.next → ${live.map((k) => s(list[k])).join(" → ")}`, `dummy.next → ${live.map((k) => s(list[k])).join(" → ")}`] : ["dummy.next → null", "dummy.next → null"] : st.cut.length && !st.left ? [`đã bỏ ${st.cut.length} nút`, `${st.cut.length} node${st.cut.length === 1 ? "" : "s"} removed`] : null;
    if (words) g.text("say", W / 2, y + drop + R + 24, words, { size: 17, bold: true, c: st.end ? "g2" : "red" });
    g.text("floor", 0, y + drop + R + 28, "");
  },
};
