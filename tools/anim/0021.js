const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 21, Merge Two Sorted Lists. The smaller of the two front nodes is unhooked and joined to the tail of the merged list. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list merge visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 4], [1, 3, 4]] },
    tail: { name: ["Một bên hết sớm", "One side runs out early"], input: [[5], [1, 2, 3, 8, 9]] },
    empty: { name: ["Một danh sách rỗng", "One list is empty"], input: [[], [2, 6]] },
  },
  random() {
    const list = () => { let v = Math.floor(Math.random() * 5) - 1; return Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => v += Math.floor(Math.random() * 5)); };
    return [list(), list()];
  },
  code: [
    "dummy = tail = ListNode()",
    "while list1 and list2:",
    "    if list1.val <= list2.val:",
    "        tail.next, list1 = list1, list1.next",
    "    else:",
    "        tail.next, list2 = list2, list2.next",
    "    tail = tail.next",
    "tail.next = list1 or list2",
    "return dummy.next",
  ],

  record([A, B]) {
    // out holds the merged nodes as [list, index]; i and j are the fronts of what is left.
    const steps = [], out = [], total = A.length + B.length, show = (v) => String(v).replace("-", "−"), row = (a) => a.length ? a.map(show).join(" → ") : "null";
    let i = 0, j = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, out: out.map((x) => [...x]), i, j, ...extra });
    const goal = [...A, ...B].sort((a, b) => a - b), val = ([l, k]) => (l ? B : A)[k];

    push(0, ["Trộn hai danh sách đã sắp xếp", "Merge two sorted lists"], [`Danh sách một: ${row(A)}. Danh sách hai: ${row(B)}. Nối chúng thành <b>một danh sách cũng tăng dần</b>.`, `List one: ${row(A)}. List two: ${row(B)}. Join them into <b>one list that is sorted too</b>.`]);
    push(0, ["Kết quả mong muốn", "What we want"], total ? [`<b>${row(goal)}</b>. Dùng lại chính các nút cũ, chỉ nối lại mũi tên.`, `<b>${row(goal)}</b>. Reuse the same nodes and only re-link the arrows.`] : ["Cả hai đều rỗng nên kết quả cũng <b>rỗng</b>.", "Both are empty, so the result is <b>empty</b> too."]);

    push(1, ["Gom hết lại rồi sắp xếp?", "Pour them together and sort?"], ["Được, nhưng tốn <b>O(N log N)</b> cho N nút, và bỏ phí việc hai danh sách <b>đã sắp xếp sẵn</b>.", "It works, but costs <b>O(N log N)</b> for N nodes and wastes the fact that both lists are <b>already sorted</b>."]);
    push(1, ["Số nhỏ nhất đang ở đâu?", "Where is the smallest number?"], ["Trong mỗi danh sách, số nhỏ nhất luôn <b>đứng đầu</b>. Vậy số nhỏ nhất trong tất cả chỉ có thể là <b>một trong hai nút đầu</b>.", "In each list the smallest is always <b>at the front</b>. So the smallest of all can only be <b>one of the two front nodes</b>."], { fronts: true });

    push(2, ["Đặt một nút giả làm điểm bắt đầu", "Place a dummy node to start from"], ["Nhờ <b>nút giả</b> (nét đứt), nút đầu tiên cũng được nối như mọi nút khác. <b>tail</b> là đuôi của danh sách kết quả.", "With a <b>dummy node</b> (dashed), the first real node is joined like any other. <b>tail</b> is the end of the result."], { built: true, lines: [0] });
    while (i < A.length && j < B.length) {
      const a = A[i], b = B[j], one = a <= b, x = one ? a : b, calc = [{ c: "g0", t: [`đầu một <strong>${show(a)}</strong>`, `front one <strong>${show(a)}</strong>`] }, { c: "g1", t: [`đầu hai <strong>${show(b)}</strong>`, `front two <strong>${show(b)}</strong>`] }];
      push(2, [`So sánh ${show(a)} và ${show(b)}`, `Compare ${show(a)} and ${show(b)}`], a === b ? ["Bằng nhau thì lấy bên nào cũng đúng. Ta lấy <b>danh sách một</b>.", "On a tie either is fine. We take <b>list one</b>."] : [`<b>${show(x)}</b> nhỏ hơn, nên nó là số tiếp theo.`, `<b>${show(x)}</b> is smaller, so it comes next.`], { built: true, fronts: true, pick: one ? 0 : 1, calc, lines: [1, 2] });
      if (one) out.push([0, i++]); else out.push([1, j++]);
      push(2, [`Nối ${show(x)} vào đuôi`, `Join ${show(x)} to the tail`], [`tail dời tới <b>${show(x)}</b>. Danh sách ${one ? "một" : "hai"} tiến một nút.`, `tail moves to <b>${show(x)}</b>. List ${one ? "one" : "two"} advances by one node.`], { built: true, fresh: 1, lines: one ? [3, 6] : [4, 5, 6] });
    }
    const left = A.length - i || B.length - j, two = j < B.length;
    const rest = two ? B.slice(j) : A.slice(i);
    while (i < A.length) out.push([0, i++]);
    while (j < B.length) out.push([1, j++]);
    push(2, left ? [`Danh sách ${two ? "một" : "hai"} đã hết`, `List ${two ? "one" : "two"} has run out`] : ["Không còn nút nào", "No nodes are left"], left ? [`Phần còn lại <b>${row(rest)}</b> đã đúng thứ tự, nên chỉ cần <b>nối một lần là xong</b>.`, `What is left, <b>${row(rest)}</b>, is already in order, so <b>one link finishes the job</b>.`] : ["Cả hai danh sách đều rỗng, không có gì để nối.", "Both lists are empty, so there is nothing to join."], { built: true, fresh: left, lines: [7] });
    const answer = out.map(val);
    if (answer.join() !== goal.join()) throw new Error("recorded run differs from sorting everything");

    const end = { built: true, end: true };
    push(3, ["Xong", "Done"], [`Bỏ nút giả đi, trả về <b>${row(answer)}</b>.`, `Leave the dummy out and return <b>${row(answer)}</b>.`], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần so sánh nối xong một nút: thời gian <b>O(m + n)</b>. Không tạo nút mới, chỉ một nút giả: bộ nhớ <b>O(1)</b>.", "Every comparison settles one node: <b>O(m + n)</b> time. No new nodes besides the dummy: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai dãy đã sắp xếp thì chỉ cần <b>so hai phần tử đầu</b>. Đây chính là bước trộn của merge sort. Nút giả giúp khỏi xét riêng nút đầu.", "With two sorted sequences, just <b>compare the two fronts</b>. This is the merge step of merge sort. A dummy node spares a special case for the head."], end);
    return { A, B, answer, steps };
  },

  draw(st, g, { A, B }) {
    const { W } = g, total = A.length + B.length, wide = Math.max(4, total + 1), pitch = Math.min(80, (W - 6) / wide), c = Math.min(46, pitch * .7), show = (v) => String(v).replace("-", "−");
    const X = (k) => W / 2 + (k - (wide - 1) / 2) * pitch, rows = [52, 128], low = 226, left = X(0) - c / 2;
    const place = (l, k) => { const at = st.out.findIndex(([a, b]) => a === l && b === k); return at < 0 ? { x: X(k + 1), y: rows[l] } : { x: X(at + 1), y: low, at }; };
    g.text("l0", left, rows[0] - c / 2 - 14, ["danh sách một", "list one"], { a: "start", size: 15, c: "g0", bold: true });
    g.text("l1", left, rows[1] - c / 2 - 14, ["danh sách hai", "list two"], { a: "start", size: 15, c: "g1", bold: true });
    [A, B].forEach((list, l) => {
      const front = l ? st.j : st.i;
      if (front >= list.length) g.text("e" + l, X(1), rows[l], list.length ? ["hết", "used up"] : ["rỗng", "empty"], { size: 15 });
      list.forEach((v, k) => {
        const p = place(l, k), done = p.at !== undefined, isFront = !done && k === front && st.fronts, pick = isFront && st.pick === l, fresh = done && p.at >= st.out.length - (st.fresh || 0);
        const next = done ? p.at + 1 < st.out.length ? { x: X(p.at + 2) } : null : k + 1 < list.length ? { x: X(k + 2) } : null;
        if (next) g.line(`a${l}-${k}`, p.x + c / 2 + 1, p.y, next.x - c / 2 - 3, p.y, { arrow: true, c: done ? "g2" : "soft", w: 2 });
        g.box(`n${l}-${k}`, p.x, p.y, c, c, { t: show(v), size: c * .46, r: c / 2, c: pick ? "red" : l ? "g1" : "g0", fill: done || isFront ? "tint" : "pane", on: isFront || fresh, pop: pick });
      });
    });
    if (st.built) {
      g.text("lo", left, low - c / 2 - 14, ["kết quả", "result"], { a: "start", size: 15, c: "g2", bold: true });
      g.box("dummy", X(0), low, c, c, { t: "0", size: c * .46, ink: "soft", r: c / 2, dash: true, fill: "none", dim: st.end });
      if (st.out.length) g.line("d", X(0) + c / 2 + 1, low, X(1) - c / 2 - 3, low, { arrow: true, c: "g2", w: 2, dim: st.end });
      if (!st.end) g.tag("tail", X(st.out.length), low + c / 2 + 4, low + c / 2 + 40, "tail", "g2");
    }
    g.text("floor", 0, low + c / 2 + 42, "");
  },
};
