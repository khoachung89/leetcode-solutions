const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 92, Reverse Linked List II. Only the part between positions left and right is reversed: each node behind the first one is lifted out of the list and put back at the front of the section, so both ends stay joined. Viewers play, pause, step or scrub, switch language, change speed and try random lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5], 2, 4] },
    head: { name: ["Đoạn bắt đầu từ nút 1", "Section starts at node 1"], input: [[6, 9, 4, 8], 1, 3] },
    longer: { name: ["Đoạn dài hơn", "Longer section"], input: [[7, 1, 8, 3, 5, 2], 3, 6] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 3), left = 1 + Math.floor(Math.random() * (n - 1)), right = left + 1 + Math.floor(Math.random() * Math.min(3, n - left));
    return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 30)), left, Math.min(n, right)];
  },
  code: [
    "dummy = ListNode(0, head)",
    "before = dummy",
    "for _ in range(left - 1):",
    "    before = before.next",
    "first = before.next",
    "for _ in range(right - left):",
    "    moved = first.next",
    ["    # rút moved ra", "    # take moved out"],
    "    first.next = moved.next",
    ["    # đặt vào đầu đoạn", "    # put it at the front"],
    "    moved.next = before.next",
    "    before.next = moved",
    "return dummy.next",
  ],

  record([list, left, right]) {
    // Node 0 is the dummy; node i holds list[i - 1]. next[i] is a node number, or null at the end.
    const n = list.length, v = (x) => x === null ? "null" : x === 0 ? "dummy" : String(list[x - 1]).replace("-", "−");
    const next = Array.from({ length: n + 1 }, (_, i) => i < n ? i + 1 : null), steps = [], times = right - left;
    let order = next.map((_, i) => i);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, next: [...next], order: [...order], tags: {}, dummy: part > 1, ...extra });
    const goal = [0, ...order.slice(1, left), ...order.slice(left, right + 1).reverse(), ...order.slice(right + 1)], goalNext = [];
    goal.forEach((x, i) => { goalNext[x] = goal[i + 1] ?? null; });

    push(0, [`Chỉ đảo từ vị trí ${left} đến ${right}`, `Reverse only positions ${left} to ${right}`], [`Danh sách liên kết: mỗi nút chỉ biết <b>nút kế sau</b> nó. Chỉ đảo thứ tự các nút trong khung.`, `In a linked list each node knows only the <b>next one</b>. Reverse the order of the nodes inside the frame, and nothing else.`]);
    push(0, ["Kết quả mong muốn", "What we want"], times ? ["Trong khung thì ngược lại, ngoài khung <b>giữ nguyên</b>. Hai đầu khung vẫn phải nối với phần còn lại.", "Inside the frame the order is flipped, outside it <b>stays the same</b>. Both ends must still join the rest."] : ["Khung chỉ có <b>một nút</b>, nên danh sách không đổi.", "The frame holds just <b>one node</b>, so the list does not change."], { order: goal, next: goalNext });

    const cut = [...next];
    for (let x = left; x <= right; x++) cut[x] = x === left ? null : x - 1;
    push(1, ["Thử lật từng mũi tên", "Try flipping each arrow"], [`Lật mũi tên trong khung như khi đảo cả danh sách: nút đầu khung <b>${v(left)}</b> sẽ trỏ tới null.`, `Flip the arrows inside the frame, as when reversing a whole list: its first node <b>${v(left)}</b> now points to null.`], { next: cut, cut: true });
    const outside = [left > 1 ? v(left - 1) : null, right < n ? v(right + 1) : null];
    push(1, ["Hai đầu bị đứt", "Both ends come loose"], [
      `${outside[1] ? `Không còn đường tới <b>${outside[1]}</b>. ` : ""}${outside[0] ? `<b>${outside[0]}</b> vẫn trỏ vào ${v(left)} thay vì ${v(right)}. ` : `Đầu danh sách giờ phải là <b>${v(right)}</b>. `}Phải nhớ thêm nút để <b>vá lại</b> sau đó.`,
      `${outside[1] ? `Nothing leads to <b>${outside[1]}</b> any more. ` : ""}${outside[0] ? `<b>${outside[0]}</b> still points to ${v(left)}, not ${v(right)}. ` : `The list should now start at <b>${v(right)}</b>. `}We must remember more nodes and <b>patch</b> this afterwards.`], { next: cut, cut: true, loose: true });

    push(2, ["Ý tưởng: rút ra, đặt lên đầu", "Idea: take out, put in front"], ["Đừng lật mũi tên. Lần lượt <b>rút nút đứng sau</b> nút đầu khung rồi <b>đặt lên đầu khung</b>. Danh sách luôn liền sau mỗi lượt.", "Do not flip arrows. Again and again, <b>take out the node behind</b> the frame's first node and <b>put it at the front</b>. After each round the list is whole."]);
    push(2, ["Thêm nút giả ở đầu", "Add a dummy in front"], ["Khung có thể bắt đầu ngay nút 1. Nút giả bảo đảm luôn có một nút <b>đứng trước</b> khung.", "The frame may start at node 1. A dummy makes sure there is always a node <b>ahead of</b> the frame."], { tags: { before: 0 }, lines: [0, 1] });
    const before = left - 1, first = left;
    push(2, [`before = ${v(before)}, first = ${v(first)}`, `before = ${v(before)}, first = ${v(first)}`], [`${before ? `Đi ${before} bước tới` : "Không cần bước nào: before là"} nút ngay trước khung. <b>first</b> là nút đầu khung. Hai con trỏ này <b>không đổi nút</b> nữa.`, `${before ? `Walk ${before} step${before > 1 ? "s" : ""} to` : "No step is needed: before is"} the node just ahead of the frame. <b>first</b> is the frame's first node. Both keep to <b>these same nodes</b> from now on.`], { tags: { before, first }, lines: [2, 3, 4] });
    if (!times) push(2, ["Không có lượt nào", "No rounds at all"], ["left bằng right nên vòng lặp chạy <b>0 lần</b>.", "left equals right, so the loop runs <b>0 times</b>."], { tags: { before, first }, lines: [5] });
    for (let r = 1; r <= times; r++) {
      const moved = next[first], front = next[before], tags = { before, first, moved };
      next[first] = next[moved];
      push(2, [`Lượt ${r}: rút ${v(moved)} ra`, `Round ${r}: take ${v(moved)} out`], [`<b>${v(first)}</b> trỏ vượt qua ${v(moved)}, thẳng tới <b>${v(next[first])}</b>. Phần sau khung vẫn được nối.`, `<b>${v(first)}</b> now skips ${v(moved)} and points to <b>${v(next[first])}</b>. The part behind is still joined.`], { tags, up: moved, flip: [first], lines: [6, 7, 8] });
      next[moved] = front;
      next[before] = moved;
      push(2, [`Đặt ${v(moved)} lên đầu khung`, `Put ${v(moved)} at the front`], [`${v(moved)} trỏ tới <b>${v(front)}</b>, đầu khung cũ. Rồi ${before ? v(before) : "nút giả"} trỏ tới <b>${v(moved)}</b>.`, `${v(moved)} points to <b>${v(front)}</b>, the old front. Then ${before ? v(before) : "the dummy"} points to <b>${v(moved)}</b>.`], { tags, up: moved, ahead: true, flip: [moved, before], lines: [9, 10, 11] });
      order = [];
      for (let x = 0; x !== null; x = next[x]) order.push(x);
      const got = order.slice(left, left + r + 1).map(v).join(", ");
      push(2, [`Sau lượt ${r}`, `After round ${r}`], r < times
        ? [`Đầu khung đã ngược đúng: <b>${got}</b>. Nút first = ${v(first)} lùi về sau một chỗ, và nút cần rút tiếp là ${v(next[first])}.`, `The front part is already reversed: <b>${got}</b>. first = ${v(first)} slid back one place, and the next to take is ${v(next[first])}.`]
        : [`Đủ ${times} lượt, cả khung đã ngược: <b>${got}</b>. Không cần vá gì ở hai đầu.`, `That was round ${r} of ${times} and the whole frame is reversed: <b>${got}</b>. Neither end needs a patch.`], { tags: { before, first }, good: r + 1, lines: [5] });
    }
    if (order.join() !== goal.join()) throw new Error("recorded run differs from slicing and reversing");
    const answer = order.slice(1).map((x) => list[x - 1]), end = { good: times + 1 };
    push(3, ["Xong", "Done"], [`Trả về dummy.next: <b>${order.slice(1).map(v).join(" → ")}</b>.`, `Return dummy.next: <b>${order.slice(1).map(v).join(" → ")}</b>.`], { ...end, lines: [12] });
    push(3, ["Chi phí", "Cost"], [`Chỉ đi một lượt tới vị trí ${right}: thời gian <b>O(right)</b>. Dùng vài con trỏ: bộ nhớ <b>O(1)</b>.`, `A single walk up to position ${right}: <b>O(right)</b> time. A few pointers: <b>O(1)</b> memory.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đảo một đoạn giữa danh sách: <b>chèn từng nút lên đầu đoạn</b>. Nút giả giúp khỏi phải xét riêng khi left = 1.", "To reverse a middle part, <b>insert its nodes one by one at its front</b>. The dummy saves a special case for left = 1."], end);
    return { list, left, right, n, answer, steps };
  },

  draw(s, g, { list, left, right, n }) {
    const { W } = g, phone = W < 500, slots = n + 2, pitch = Math.min(phone ? 62 : 124, (W - 8) / slots), c = Math.min(phone ? 44 : 58, pitch * .72), r = c / 2, lift = phone ? 76 : 92, y = 26 + r + lift, X = (i) => W / 2 + (i - (slots - 1) / 2) * pitch, end = X(n + 1), below = y + r + 44;
    const at = {}, show = (x) => String(list[x - 1]).replace("-", "−");
    s.order.forEach((x, i) => { at[x] = [X(i), y]; });
    if (s.up) at[s.up] = [s.ahead ? (X(left - 1) + X(left)) / 2 : at[s.up][0], y - lift];
    g.box("frame", (X(left) + X(right)) / 2, y, X(right) - X(left) + c + 12, c + 16, { layer: 0, c: "g0", fill: "none", dash: true, r: 12, edge: 2 });
    for (let i = 1; i <= n; i++) g.text("i" + i, X(i), y + r + 20, String(i), { size: 14, c: i >= left && i <= right ? "g0" : "soft", bold: i === left || i === right });
    if (!s.up) g.text("fl", Math.max(92, Math.min(W - 92, (X(left) + X(right)) / 2)), y - r - (s.cut ? 58 : 26), left === right ? [`chỉ vị trí ${left}`, `position ${left} only`] : [`đảo vị trí ${left} đến ${right}`, `reverse positions ${left} to ${right}`], { size: 15, c: "g0", bold: true });
    g.text("null", end, y, "null", { size: 14 });
    s.next.forEach((to, x) => {
      if (!x && !s.dummy) return;
      const [ax, ay] = at[x], [bx, by] = to === null ? [end, y] : at[to], flip = s.flip?.includes(x), o = { arrow: true, c: flip ? "red" : "soft", w: flip ? 4 : 2.5, dim: s.up === x && !s.ahead };
      if (s.cut && x === left) {
        g.line("a" + x, ax, y - r - 1, ax, y - r - 24, { ...o, c: "red", w: 4 });
        g.text("cut", ax, y - r - 36, "null", { c: "red", bold: true });
      } else if (bx < ax && ay === by) g.line("a" + x, ax - r * .3, y - r - 1, bx + r * .45, y - r - 3, { ...o, c: "g0", bend: -12 });
      else if (ay === by) g.line("a" + x, ax + r + 1, ay, bx - (to === null ? 17 : r + 3), by, o);
      else {
        const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, e = to === null ? 16 : r + 3;
        g.line("a" + x, ax + ux * (r + 1), ay + uy * (r + 1), bx - ux * e, by - uy * e, o);
      }
    });
    if (s.loose) {
      if (right < n) { g.line("lx", (X(right) + X(right + 1)) / 2 - 6, y - 8, (X(right) + X(right + 1)) / 2 + 6, y + 8, { c: "red", w: 3 }); g.line("ly", (X(right) + X(right + 1)) / 2 + 6, y - 8, (X(right) + X(right + 1)) / 2 - 6, y + 8, { c: "red", w: 3 }); }
      g.text("lt", W / 2, below + 14, right < n ? ["✕ đứt: không còn mũi tên", "✕ cut: no arrow here"] : ["đầu danh sách phải đổi", "the way in must change"], { c: "red", bold: true, size: 15 });
    }
    s.order.forEach((x, i) => {
      if (!x && !s.dummy) return;
      const hot = s.up === x, good = s.good && i >= left && i < left + s.good && right > left, inside = i >= left && i <= right;
      g.box("n" + x, at[x][0], at[x][1], c, c, { t: x ? show(x) : phone ? "D" : ["giả", "dummy"], size: x ? Math.min(22, c * .46, (c - 6) / show(x).length * 1.75) : 14, r, c: hot ? "red" : good ? "g2" : inside ? "g0" : "soft", fill: hot || good || inside ? "tint" : "pane", on: hot || good, dash: !x, dim: s.loose && x > right });
    });
    const shade = { before: "g3", first: "g1", moved: "red" };
    for (const [name, x] of Object.entries(s.tags)) {
      if (name === "moved") { const [mx, my] = at[x], right2 = mx + r + 60 < W; g.text("tm", mx + (right2 ? r + 10 : -r - 10), my - r + 4, "moved", { a: right2 ? "start" : "end", c: "red", bold: true, size: 15 }); }
      else g.tag("t" + name, at[x][0], y + r + (x ? 30 : 4), below + (name === "first" ? 28 : 6), name, shade[name]);
    }
    g.text("floor", 0, below + 32, "");
  },
};
