const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 19, Remove Nth Node From End of List. Two pointers tied together by a bar of fixed length slide along a linked list until the front one reaches the last node, and one arrow is then moved past the node to delete. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list two pointer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5], 2] },
    head: { name: ["Xóa nút đầu", "Delete the head"], input: [[8, 3, 6, 1], 4] },
    last: { name: ["Xóa nút cuối", "Delete the last node"], input: [[4, 9, 2, 7], 1] },
  },
  random() {
    const n = 2 + Math.floor(Math.random() * 5);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * 30)), 1 + Math.floor(Math.random() * n)];
  },
  expected: (c) => c.output ?? c.accept[0],
  code: [
    "dummy = ListNode(0, head)",
    "fast = slow = dummy",
    "for _ in range(n):",
    "    fast = fast.next",
    "while fast.next:",
    "    fast = fast.next",
    "    slow = slow.next",
    "slow.next = slow.next.next",
    "return dummy.next",
  ],

  record([list, n]) {
    // Node 0 is the dummy; node i holds list[i - 1]. next[i] is a node number, or null at the end.
    const L = list.length, target = L - n + 1, v = (x) => x === null ? "null" : x === 0 ? "dummy" : String(list[x - 1]).replace("-", "−"), vi = (x) => x === 0 ? "nút giả" : "nút " + v(x), en = (x) => x === 0 ? "the dummy" : "node " + v(x);
    const next = Array.from({ length: L + 1 }, (_, i) => i < L ? i + 1 : null), steps = [], nodes = (k) => `${k} node${k === 1 ? "" : "s"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, next: [...next], ...extra });
    const goal = list.filter((_, i) => i !== L - n), row = goal.length ? goal.map((x) => String(x).replace("-", "−")).join(" → ") : "null";

    push(0, [`Xóa nút thứ ${n} tính từ cuối`, `Delete node number ${n} from the end`], [`Đếm từ cuối lên: nút cuối là số 1. Nút số <b>${n}</b> là nút mang giá trị <b>${v(target)}</b>.`, `Count from the end: the last node is number 1. Number <b>${n}</b> is the node that holds <b>${v(target)}</b>.`], { count: "back", aim: true });
    push(0, ["Kết quả mong muốn", "What we want"], goal.length ? [`Còn lại <b>${row}</b>. Các nút khác giữ nguyên thứ tự.`, `What remains is <b>${row}</b>. The other nodes keep their order.`] : ["Danh sách chỉ có một nút, xóa xong thì <b>rỗng</b>.", "The list has a single node, so it ends up <b>empty</b>."], { after: true, next: next.map((to, x) => to === target ? next[target] : to) });

    push(1, ["Không thể đi lùi từ cuối", "There is no walking back from the end"], ["Danh sách liên kết đơn chỉ có mũi tên đi <b>tới</b>. Tới được nút cuối rồi thì không quay lại đếm ngược được.", "A singly linked list only has arrows pointing <b>forward</b>. Once at the last node, we cannot turn round and count backwards."], { aim: true, end: true });
    push(1, ["Đếm trước rồi đi lại?", "Count first, then walk again?"], [`Đi một lượt để biết có <b>${L}</b> nút, rồi đi lại tới nút thứ ${L} − ${n} + 1 = <b>${target}</b>. Đúng, nhưng phải đi <b>hai lượt</b>.`, `One walk tells us there ${L === 1 ? "is" : "are"} <b>${nodes(L)}</b>, a second walk goes to node ${L} − ${n} + 1 = <b>${target}</b>. Correct, but that is <b>two passes</b>.`], { count: "front", aim: true });
    push(1, ["Muốn xóa phải đứng ngay trước", "To delete, stand right before"], target > 1
      ? [`Xóa ${v(target)} là đổi mũi tên của <b>nút đứng trước</b> nó, tức nút ${v(target - 1)}. Còn nếu phải xóa nút đầu thì trước nó <b>không có nút nào</b>.`, `Deleting ${v(target)} means changing the arrow of the node <b>before</b> it, node ${v(target - 1)}. And if the head had to go, there would be <b>no node before it</b>.`]
      : [`Xóa một nút là đổi mũi tên của nút đứng trước. Nhưng ${v(target)} là nút đầu, trước nó <b>không có nút nào</b>.`, `Deleting a node means changing the arrow of the node before it. But ${v(target)} is the head: <b>nothing comes before it</b>.`], { aim: true, before: true });

    push(2, ["Hai con trỏ cách nhau không đổi", "Two pointers a fixed distance apart"], [`Cho <b>fast</b> đi trước <b>slow</b> đúng ${n} nút. Khi fast ở nút cuối, slow đứng <b>ngay trước</b> nút cần xóa. Chỉ một lượt đi.`, `Keep <b>fast</b> exactly ${nodes(n)} ahead of <b>slow</b>. When fast is on the last node, slow is <b>right before</b> the one to delete. One pass is enough.`], { dummy: true, slow: target - 1, fast: L, aim: true, plan: true });
    let fast = 0, slow = 0;
    push(2, ["Thêm nút giả ở đầu", "Add a dummy in front"], ["Cả hai con trỏ bắt đầu ở <b>nút giả</b>. Nhờ nó, kể cả nút đầu cũng có một nút đứng trước.", "Both pointers start on the <b>dummy</b>. Thanks to it, even the head has a node before it."], { dummy: true, slow, fast, lines: [0, 1] });
    for (let k = 1; k <= n; k++) {
      fast = next[fast];
      push(2, k === n ? [`Đủ khoảng cách ${n}`, `The gap is now ${n}`] : [`fast đi trước: ${k}/${n}`, `fast goes ahead: ${k} of ${n}`], k === n
        ? [`fast tới ${vi(fast)}. Từ giờ hai con trỏ <b>luôn cách nhau ${n} nút</b>.`, `fast is on ${en(fast)}. From now on the two pointers <b>stay ${nodes(n)} apart</b>.`]
        : [`fast tới ${vi(fast)}, còn slow <b>đứng yên</b>.`, `fast is on ${en(fast)}, while slow <b>stays put</b>.`], { dummy: true, slow, fast, move: "fast", lines: [2, 3] });
    }
    let slid = 0;
    while (next[fast] !== null) {
      fast = next[fast]; slow = next[slow];
      push(2, ["Cả hai cùng tiến một nút", "Both move one node"], slid++
        ? [`fast tới ${vi(fast)}, slow tới ${vi(slow)}. Khoảng cách vẫn là ${n}.`, `fast is on ${en(fast)}, slow on ${en(slow)}. The gap is still ${n}.`]
        : [`Sau fast vẫn còn nút, nên <b>cả hai cùng đi</b>: fast tới ${vi(fast)}, slow tới ${vi(slow)}.`, `There was still a node after fast, so <b>both move</b>: fast to ${en(fast)}, slow to ${en(slow)}.`], { dummy: true, slow, fast, move: "both", lines: [4, 5, 6] });
    }
    const gone = next[slow];
    push(2, ["fast đã ở nút cuối: dừng", "fast is on the last node: stop"], [`Sau fast là null. slow ở ${vi(slow)}, nên nút ngay sau nó, <b>${v(gone)}</b>, chính là nút thứ ${n} từ cuối.`, `After fast comes null. slow is on ${en(slow)}, so the node right after it, <b>${v(gone)}</b>, is number ${n} from the end.`], { dummy: true, slow, fast, aim: true, lines: [4] });
    next[slow] = next[gone];
    push(2, ["Nối vượt qua nút cần xóa", "Link past the node to delete"], [`Mũi tên của ${vi(slow)} giờ trỏ thẳng tới <b>${v(next[slow])}</b>. Không còn gì trỏ tới ${v(gone)}, nên nó <b>rời khỏi danh sách</b>.`, `The arrow of ${en(slow)} now points straight to <b>${v(next[slow])}</b>. Nothing points to ${v(gone)} any more, so it has <b>left the list</b>.`], { dummy: true, slow, gone, jump: slow, lines: [7] });

    const answer = [];
    for (let x = next[0]; x !== null; x = next[x]) answer.push(list[x - 1]);
    if (answer.join() !== goal.join()) throw new Error("recorded run differs from cutting the array");
    push(3, ["Xong", "Done"], answer.length ? [`Trả về dummy.next: <b>${row}</b>.${target === 1 ? " Nút đầu đã đổi mà không cần xét riêng." : ""}`, `Return dummy.next: <b>${row}</b>.${target === 1 ? " The head changed, and no special case was needed." : ""}`] : ["Trả về dummy.next, giờ là <b>null</b>: danh sách rỗng.", "Return dummy.next, now <b>null</b>: the list is empty."], { after: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["fast đi qua danh sách <b>đúng một lượt</b>: thời gian <b>O(L)</b> với L nút. Chỉ dùng hai con trỏ và một nút giả: bộ nhớ <b>O(1)</b>.", "fast walks the list <b>exactly once</b>: <b>O(L)</b> time for L nodes. Only two pointers and one dummy node: <b>O(1)</b> memory."], { after: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần vị trí tính từ cuối thì dùng <b>hai con trỏ cách nhau cố định</b>. Nút giả giúp việc xóa nút đầu không phải là trường hợp riêng.", "For a position counted from the end, use <b>two pointers a fixed distance apart</b>. A dummy node makes deleting the head no special case."], { after: true });
    return { list, n, target, answer, steps };
  },

  draw(st, g, { list, n, target }) {
    const { W } = g, L = list.length, wide = L + 2, pitch = Math.min(112, (W - 4) / wide), c = Math.min(58, pitch * .66), r = c / 2, y = 104, x0 = W / 2 - (wide - 1) / 2 * pitch - (st.dummy || st.before && target === 1 ? 0 : pitch / 2), show = (v) => String(v).replace("-", "−");
    const drop = st.gone !== undefined, shown = Array.from({ length: L }, (_, i) => i + 1).filter((x) => !(st.after && x === target));
    // When the node is gone, the rest closes up.
    const at = (x) => x === null ? L + 1 : st.after && x > target ? x - 1 : x, X = (x) => x0 + (at(x) - (st.after && x === null ? 1 : 0)) * pitch, small = Math.min(16, pitch * .36);
    if (st.dummy) g.box("n0", X(0), y, c, c, { t: pitch < 80 ? ["giả", "D"] : ["giả", "dummy"], size: Math.max(13, Math.min(15, c * .3)), r, c: "soft", dash: true });
    g.text("null", X(null), y, "null", { size: Math.max(13, small) });
    st.next.forEach((to, x) => {
      if (!x && !st.dummy || st.after && x === target) return;
      const a = X(x), b = X(to), end = to === null ? Math.max(19, pitch * .24) : r + 3, jump = st.jump === x;
      if (jump) g.line("a" + x, a + r * .7, y - r * .75, b - (to === null ? 0 : r * .6), y - (to === null ? 12 : r * .8 + 3), { arrow: true, c: "red", w: 4, bend: Math.min(30, 12 + pitch * .2) });
      else g.line("a" + x, a + r + 1, y, b - end, y, { arrow: true, c: st.before && x === target - 1 ? "red" : "soft", w: st.before && x === target - 1 ? 4 : 2.5, dim: st.gone === x });
    });
    if (st.before && target === 1) { g.text("none", X(0), y, "?", { size: 22, c: "red", bold: true }); g.line("noneL", X(0) + 12, y, X(1) - r - 3, y, { arrow: true, dash: true, c: "red", w: 2 }); }
    shown.forEach((x) => {
      const aim = (st.aim || drop) && x === target, prev = st.before && x === target - 1, isF = st.fast === x, isS = st.slow === x;
      g.box("n" + x, X(x), y, c, c, { t: show(list[x - 1]), size: Math.min(24, c * .46), r, c: aim ? "red" : isF ? "g1" : isS || prev ? "g0" : st.after ? "g2" : "soft", fill: aim || isF || isS || prev || st.after ? "tint" : "pane", on: aim || isF || isS || prev, dash: drop && aim, dim: drop && aim && .5 });
      if (st.count) g.text("c" + x, X(x), y + r + 18, String(st.count === "back" ? L - x + 1 : x), { size: 16, bold: x === target, c: x === target ? "red" : "g3" });
    });
    if (st.count) g.text("cl", W / 2, y + r + 46, st.count === "back" ? ["số thứ tự đếm từ cuối", "number counted from the end"] : ["số thứ tự đếm từ đầu (cần biết độ dài)", "number from the front (needs the length)"], { size: 14, c: "g3" });
    if (st.end) { g.line("back", X(L), y + r + 8, X(target) + (target === L ? -pitch * .4 : 0), y + r + 8, { bend: 22, arrow: true, dash: true, c: "red", w: 3 }); g.text("backt", W / 2, y + r + 62, ["không có mũi tên đi lùi", "there are no arrows going back"], { size: 15, c: "red", bold: true }); }
    if (st.before) g.text("bt", W / 2, y + r + 34, target > 1 ? ["cần đổi mũi tên của nút đứng trước", "the arrow of the node before must change"] : ["không có nút nào đứng trước", "no node stands before it"], { size: 15, c: target > 1 ? "g0" : "red", bold: true });
    if (st.slow !== undefined && st.fast !== undefined) {
      // The bar that ties the two pointers.
      const a = X(st.slow), b = X(st.fast), by = y - r - 26, gap = st.fast - st.slow;
      if (gap) {
        g.line("bl", a, by, a, y - r - 4, { c: "g0", w: 3 });
        g.line("br", b, by, b, y - r - 4, { c: "g1", w: 3 });
        g.line("bar", a, by, b, by, { c: gap === n ? "g2" : "soft", w: 6, dash: gap !== n });
        g.text("bt2", Math.max(46, Math.min(W - 46, (a + b) / 2)), by - 17, [`cách ${gap}`, `gap ${gap}`], { size: 16, bold: true, c: gap === n ? "g2" : "soft" });
      }
    }
    const under = y + r + 3, low = under + 34;
    if (st.slow !== undefined) {
      if (st.slow === st.fast) g.tag("slow", X(st.slow), under, low, "slow = fast", "g0");
      else { g.tag("slow", X(st.slow), under, low, "slow", "g0"); if (st.fast !== undefined) g.tag("fast", X(st.fast), under, low + (pitch < 48 && st.fast - st.slow === 1 ? 22 : 0), "fast", "g1"); }
    }
    if (st.aim && st.slow !== undefined && target !== st.fast) g.text("del", X(target), low, ["xóa", "delete"], { size: 14, bold: true, c: "red" });
    if (st.aim && st.slow !== undefined && target === st.fast) g.text("del", X(target), low + (pitch < 48 ? 44 : 20), ["xóa", "delete"], { size: 14, bold: true, c: "red" });
    if (drop) g.text("out", X(st.gone), low, ["bị bỏ", "gone"], { size: 14, bold: true, c: "red" });
    g.text("floor", 0, y + r + 72, "");
  },
};
