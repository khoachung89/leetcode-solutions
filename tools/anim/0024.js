const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 24, Swap Nodes in Pairs. For each pair of linked list nodes, exactly three arrows are redrawn one at a time, then the two nodes slide past each other into their new order. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list pointer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4]] },
    odd: { name: ["Lẻ một nút", "One node left over"], input: [[8, 3, 5, 9, 6]] },
    pair: { name: ["Một cặp", "A single pair"], input: [[7, 2]] },
  },
  random() {
    const n = 2 + Math.floor(Math.random() * 5);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * 30))];
  },
  expected: (c) => c.output ?? c.accept[0],
  code: [
    "dummy = prev = ListNode(0, head)",
    "while prev.next and prev.next.next:",
    "    first, second = prev.next, prev.next.next",
    "    first.next = second.next     # 1",
    "    second.next = first          # 2",
    "    prev.next = second           # 3",
    "    prev = first",
    "return dummy.next",
  ],

  record([list]) {
    // Node 0 is the dummy; node i holds list[i - 1]. next[i] is a node number, or null at the end.
    const L = list.length, v = (x) => x === null ? "null" : x === 0 ? "dummy" : String(list[x - 1]).replace("-", "−"), vi = (x) => x === 0 ? "nút giả" : "nút " + v(x), en = (x) => x === 0 ? "the dummy" : "node " + v(x);
    const steps = [], next = Array.from({ length: L + 1 }, (_, i) => i < L ? i + 1 : null), pairs = Math.floor(L / 2), odd = L % 2 === 1;
    let order = next.map((_, i) => i), done = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, next: [...next], order: [...order], done: [...done], ...extra });
    const goalOrder = [0];
    for (let i = 1; i <= L; i += 2) goalOrder.push(...(i < L ? [i + 1, i] : [i]));
    const goalNext = [];
    goalOrder.forEach((x, i) => { goalNext[x] = goalOrder[i + 1] ?? null; });
    const goal = goalOrder.slice(1).map((x) => list[x - 1]), row = goal.length ? goal.map((x) => String(x).replace("-", "−")).join(" → ") : "null";

    push(0, ["Đổi chỗ từng cặp nút", "Swap the nodes two by two"], pairs ? [`Danh sách có <b>${L}</b> nút. Nút 1 đổi với nút 2, nút 3 đổi với nút 4, cứ thế.`, `The list has <b>${L}</b> nodes. The 1st trades places with the 2nd, the 3rd with the 4th, and so on.`] : [`Danh sách có <b>${L}</b> nút, chưa đủ một cặp.`, `The list has <b>${L}</b> node${L === 1 ? "" : "s"}, not enough for a pair.`], { groups: true });
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${row}</b>.${pairs ? odd ? ` Nút ${v(L)} lẻ cặp nên đứng yên.` : " Mọi nút đều có cặp." : " Không có gì để đổi."}`, `<b>${row}</b>.${pairs ? odd ? ` Node ${v(L)} has no partner and stays put.` : " Every node has a partner." : " There is nothing to swap."}`], { groups: true, order: goalOrder, next: goalNext });

    push(1, ["Chỉ đổi giá trị cho nhanh?", "Just swap the values?"], ["Đề <b>cấm sửa giá trị</b> trong nút. Trong thực tế một nút có thể chứa rất nhiều dữ liệu, nên ta chỉ được <b>đổi mũi tên</b>.", "The task <b>forbids changing values</b>. Real nodes may carry a lot of data, so we may only <b>move the arrows</b>."], { groups: true });
    if (pairs) {
      const bad = [...next];
      bad[2] = 1;
      push(1, ["Lật mũi tên trước thì mất đuôi", "Flip first and you lose the tail"], L > 2
        ? [`Cho ${v(2)} trỏ ngay về ${v(1)} thì <b>không còn mũi tên nào</b> dẫn tới ${v(3)}. Phần sau của danh sách bị mất.`, `Point ${v(2)} back to ${v(1)} right away and <b>no arrow leads</b> to ${v(3)} any more. The rest of the list is lost.`]
        : [`Cho ${v(2)} trỏ ngay về ${v(1)} thì mất chỗ ghi “sau ${v(2)} là gì”. Ở đây chỉ là null, nhưng nếu còn nút thì chúng <b>bị mất</b>.`, `Point ${v(2)} back to ${v(1)} right away and we forget what came after ${v(2)}. Here it is only null, but real nodes would be <b>lost</b>.`], { next: bad, now: 2, lost: order.slice(3), cut: true });
    } else push(1, ["Dễ quên trường hợp ngắn", "Short lists are easy to forget"], ["Đọc nút thứ hai khi danh sách <b>không có đủ hai nút</b> sẽ gây lỗi. Phải kiểm tra trước.", "Reading a second node when there are <b>fewer than two</b> would crash. Check first."], { groups: true });

    push(2, ["Mỗi cặp chỉ có ba mũi tên", "Three arrows per pair"], ["Mũi tên <b>vào</b> cặp, mũi tên <b>giữa</b> cặp, mũi tên <b>ra</b> khỏi cặp. Đặt <b>prev</b> ngay trước cặp; nút giả ở đầu làm prev cho cặp đầu tiên.", "One arrow <b>into</b> the pair, one <b>inside</b>, one <b>out</b> of it. <b>prev</b> stands right before the pair; a dummy in front plays prev for the first pair."], { dummy: true, prev: 0, three: pairs > 0, lines: [0] });
    let prev = 0, round = 0;
    while (next[prev] !== null && next[next[prev]] !== null) {
      const first = next[prev], second = next[first], rest = next[second], at = { dummy: true, prev, first, second };
      round++;
      push(2, [`Cặp ${round}: ${v(first)} và ${v(second)}`, `Pair ${round}: ${v(first)} and ${v(second)}`], [`Đặt tên trước khi sửa: <b>first</b> = ${v(first)}, <b>second</b> = ${v(second)}. Nhờ có tên, đổi mũi tên cũng không lạc mất nút nào.`, `Name them before touching anything: <b>first</b> = ${v(first)}, <b>second</b> = ${v(second)}. With names, no node gets lost while arrows move.`], { ...at, todo: 0, lines: [1, 2] });
      next[first] = next[second];
      push(2, [`Bước 1: ${v(first)} trỏ tới ${v(rest)}`, `Move 1: ${v(first)} points to ${v(rest)}`], rest === null
        ? [`Lấy mũi tên của ${v(second)} chép sang ${v(first)}. Sau cặp này là <b>null</b>, nên ${v(first)} sẽ là nút cuối.`, `Copy the arrow of ${v(second)} to ${v(first)}. After this pair comes <b>null</b>, so ${v(first)} will be the last node.`]
        : [`<b>Giữ phần sau trước tiên</b>: chép mũi tên của ${v(second)} sang ${v(first)}. Giờ có hai lối dẫn tới ${v(rest)}.`, `<b>Save the rest first</b>: copy the arrow of ${v(second)} to ${v(first)}. Now two ways lead to ${v(rest)}.`], { ...at, now: first, todo: 1, lines: [3] });
      next[second] = first;
      push(2, [`Bước 2: ${v(second)} trỏ về ${v(first)}`, `Move 2: ${v(second)} points back to ${v(first)}`], [`Giờ lật mũi tên giữa cặp mới an toàn, vì ${v(first)} đã giữ lối tới <b>${v(rest)}</b>.`, `Now flipping the inner arrow is safe, because ${v(first)} already holds the way to <b>${v(rest)}</b>.`], { ...at, now: second, todo: 2, lines: [4] });
      next[prev] = second;
      push(2, [`Bước 3: ${prev ? v(prev) : "nút giả"} trỏ tới ${v(second)}`, `Move 3: ${prev ? v(prev) : "the dummy"} points to ${v(second)}`], [`Mũi tên vào cặp chuyển sang <b>${v(second)}</b>, đầu mới của cặp. Đi theo mũi tên: ${v(second)} rồi ${v(first)} rồi ${v(rest)}.`, `The arrow into the pair moves to <b>${v(second)}</b>, its new front. Follow the arrows: ${v(second)}, then ${v(first)}, then ${v(rest)}.`], { ...at, now: prev, todo: 3, lines: [5] });
      order = [];
      for (let x = 0; x !== null; x = next[x]) order.push(x);
      done.push(first, second);
      prev = first;
      push(2, ["Kéo thẳng lại cho dễ nhìn", "Straighten it out"], [`Hai nút đã đổi chỗ. ${v(first)} giờ đứng cuối cặp, nên nó làm <b>prev</b> cho cặp sau.`, `The two nodes have traded places. ${v(first)} is now last in its pair, so it becomes <b>prev</b> for the next one.`], { dummy: true, prev, lines: [6] });
    }
    push(2, next[prev] === null ? ["Hết nút: dừng", "No nodes left: stop"] : [`Còn lẻ ${v(next[prev])}: dừng`, `${v(next[prev])} is alone: stop`], next[prev] === null
      ? [`Sau ${vi(prev)} là null, không còn cặp nào.`, `After ${en(prev)} comes null, so no pair is left.`]
      : [`Sau ${vi(prev)} chỉ còn <b>một nút</b>, không đủ cặp nên giữ nguyên.`, `After ${en(prev)} there is only <b>one node</b>. It has no partner, so it stays.`], { dummy: true, prev, lines: [1] });
    const answer = order.slice(1).map((x) => list[x - 1]);
    if (order.join() !== goalOrder.join()) throw new Error("recorded run differs from swapping positions in the array");

    push(3, ["Xong", "Done"], [`Trả về dummy.next: <b>${row}</b>.`, `Return dummy.next: <b>${row}</b>.`], { groups: true, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cặp đổi đúng ba mũi tên: thời gian <b>O(n)</b>. Chỉ vài con trỏ: bộ nhớ <b>O(1)</b>. Cách đệ quy ngắn hơn nhưng tốn O(n) ngăn xếp.", "Exactly three arrows per pair: <b>O(n)</b> time. Only a few pointers: <b>O(1)</b> memory. Recursion is shorter to write but uses O(n) stack."], { groups: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Giữ lối tới phần sau trước khi lật mũi tên.</b> Nút giả giúp cặp đầu tiên cũng có prev như mọi cặp khác.", "<b>Save the way to the rest before you flip an arrow.</b> A dummy node gives the first pair a prev, like every other pair."], { groups: true });
    return { list, answer, steps };
  },

  draw(st, g, { list }) {
    const { W } = g, L = list.length, wide = L + 2, pitch = Math.min(118, (W - 8) / wide), c = Math.min(58, pitch * .66), r = c / 2, y = 88, show = (v) => String(v).replace("-", "−");
    const x0 = W / 2 - (wide - 1) / 2 * pitch - (st.dummy ? 0 : pitch / 2), pos = {}, end = x0 + (L + 1) * pitch;
    st.order.forEach((x, i) => { pos[x] = x0 + i * pitch; });
    const X = (x) => x === null ? end : pos[x], role = (x) => x === st.first ? "g0" : x === st.second ? "g1" : x === st.prev ? "g3" : null;
    if (st.groups) for (let i = 1, b = 0; i <= L; i += 2, b++) {
      const full = i < L, a = pos[st.order[i]], z = full ? pos[st.order[i + 1]] : a;
      g.box("b" + b, (a + z) / 2, y, z - a + c + Math.min(16, pitch * .26), c + 22, { layer: 0, c: full ? "g2" : "soft", fill: "none", dash: !full, r: 12, edge: 2 });
      g.text("bt" + b, (a + z) / 2, y + r + 28, full ? [`cặp ${b + 1}`, `pair ${b + 1}`] : ["lẻ", "alone"], { size: 14, c: full ? "g2" : "soft" });
    }
    g.text("null", end, y, "null", { size: Math.max(13, Math.min(16, pitch * .34)) });
    st.next.forEach((to, x) => {
      if (!x && !st.dummy) return;
      const a = X(x), b = X(to), far = Math.round(Math.abs(b - a) / pitch), now = st.now === x, stop = to === null ? 19 : r + 3;
      const mark = st.three && (x === 0 || x === 1 || x === 2), o = { arrow: true, c: now ? "red" : mark ? ["g3", "g0", "g1"][x] : "soft", w: now || mark ? 4 : 2.5, dim: st.lost?.includes(x) };
      if (far <= 1) g.line("a" + x, a + Math.sign(b - a) * (r + 1), y, b - Math.sign(b - a) * stop, y, o);
      // The arrow into the pair goes over the nodes, the arrow out of it goes under them.
      else if (x === st.prev) g.line("a" + x, a + r * .5, y - r * .9 - 1, b - r * .4, y - r - 4, { ...o, bend: Math.min(28, 10 + pitch * .2) });
      else g.line("a" + x, a + r * .5, y + r * .9 + 1, b - (to === null ? 6 : r * .4), y + (to === null ? 13 : r + 4), { ...o, bend: -Math.min(28, 10 + pitch * .2) });
      if (mark) g.text("mk" + x, (a + r + b - stop) / 2, y - r - 14, [["vào", "in"], ["giữa", "inside"], ["ra", "out"]][x], { size: 14, bold: true, c: ["g3", "g0", "g1"][x] });
    });
    if (st.cut) { const x = (pos[2] + X(st.order[3] ?? null)) / 2; g.text("cut", x, y, "✗", { size: 20, bold: true, c: "red" }); g.text("cutt", Math.min(W - 80, Math.max(80, x)), y - r - 30, ["mất lối đi tiếp", "the way on is gone"], { size: 15, bold: true, c: "red" }); }
    st.order.forEach((x) => {
      if (!x && !st.dummy) return;
      const p = role(x), ok = st.done.includes(x) || st.part === 3;
      g.box("n" + x, pos[x], y, c, c, { t: x ? show(list[x - 1]) : pitch < 80 ? ["giả", "D"] : ["giả", "dummy"], size: x ? Math.min(24, c * .46) : Math.max(13, Math.min(15, c * .3)), r, c: p || (ok ? "g2" : "soft"), fill: p || ok && x ? "tint" : "pane", on: !!p, dash: !x, dim: st.lost?.includes(x) });
      if (p) g.text("t" + x, pos[x], y + r + 46, x === st.first ? "first" : x === st.second ? "second" : "prev", { size: pitch < 46 ? 13 : 15, bold: true, c: p });
    });
    // The three moves, ticked off one by one.
    if (st.todo !== undefined) [["first.next", "second.next"], ["second.next", "first"], ["prev.next", "second"]].forEach(([a, b], k) => {
      const now = st.todo === k + 1, was = st.todo > k + 1, yy = y + r + 80 + k * 25;
      g.box("c" + k, W / 2 - 122, yy, 20, 20, { t: was ? "✓" : String(k + 1), size: 13, r: 10, c: now ? "red" : was ? "g2" : "soft", fill: now || was ? "solid" : "none" });
      g.text("m" + k, W / 2 - 102, yy, `${a} = ${b}`, { a: "start", size: 16, bold: now, c: now ? "red" : was ? "g2" : "soft" });
    });
    g.text("floor", 0, y + r + 140, "");
  },
};
