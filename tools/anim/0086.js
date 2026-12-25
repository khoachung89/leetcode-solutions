const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 86, Partition List. Nodes are dealt from the input into two chains, below x and at least x, so each group keeps its order; then the leftover arrow is cut and the two chains are joined. Viewers play, pause, step or scrub, switch language, change speed and try random lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 3, 2, 5, 2], 3] },
    big: { name: ["Không có số nhỏ hơn x", "Nothing below x"], input: [[5, 8, 6, 7], 4] },
    mixed: { name: ["Nhiều nút hơn", "More nodes"], input: [[7, 1, 6, 2, 5, 3, 4], 5] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n);
    return [Array.from({ length: 4 + R(4) }, () => 1 + R(9)), 2 + R(8)];
  },
  code: [
    ["before = before_tail = ListNode()  # nút < x", "before = before_tail = ListNode()  # nodes < x"],
    ["after = after_tail = ListNode()    # nút >= x", "after = after_tail = ListNode()    # nodes >= x"],
    "node = head",
    "while node:",
    "    if node.val < x:",
    "        before_tail.next = node; before_tail = node",
    "    else:",
    "        after_tail.next = node; after_tail = node",
    "    node = node.next",
    ["after_tail.next = None  # cắt mũi tên cũ", "after_tail.next = None  # cut the old arrow"],
    ["before_tail.next = after.next  # nối hai chuỗi", "before_tail.next = after.next  # join the chains"],
    "return before.next",
  ],

  record([list, x]) {
    const n = list.length, steps = [], s = (v) => String(v).replace("-", "−"), X = s(x), ids = list.map((_, k) => k), chain = (a, k = 0) => a.length ? a.map((i) => s(list[i])).join(" → ") : ["(rỗng)", "(empty)"][k], pl = (q, w) => `${q} ${w}${q === 1 ? "" : "s"}`;
    const low = ids.filter((i) => list[i] < x), high = ids.filter((i) => list[i] >= x), want = [...low, ...high];
    // before and after hold node numbers; line is the single row shown when nothing is dealt out.
    const before = [], after = [], calc = [{ c: "g3", t: `x = <strong>${X}</strong>` }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, before: [...before], after: [...after], line: extra.dealt ? null : ids, calc, ...extra });
    push(0, [`Số nhỏ hơn ${X} đứng trước`, `Values below ${X} come first`], n ? [`Sắp lại danh sách: mọi nút <b>nhỏ hơn ${X}</b> đứng trước mọi nút <b>từ ${X} trở lên</b>.`, `Rearrange the list so that every node <b>below ${X}</b> comes before every node that is <b>${X} or more</b>.`] : ["Danh sách rỗng, nên kết quả cũng rỗng. Hãy xem cách làm chung.", "The list is empty, and so is the result. Let us look at the general method."], { paint: true });
    push(0, ["Trong mỗi nhóm giữ thứ tự cũ", "Each group keeps its order"], [`Kết quả: <b>${chain(want)}</b>. Không phải sắp xếp tăng dần: hai nút cùng nhóm vẫn <b>đứng trước sau như cũ</b>.`, `The result is <b>${chain(want, 1)}</b>. This is not sorting: two nodes of one group stay <b>in their old order</b>.`], { line: want, paint: true, split: low.length });

    // The usual array partition: swap a small value back to the front.
    const sw = [...ids];
    let w = 0;
    for (let i = 0; i < n; i++) if (list[sw[i]] < x) { [sw[i], sw[w]] = [sw[w], sw[i]]; w++; }
    const broke = sw.some((q, i) => list[q] !== list[want[i]]);
    push(1, ["Đổi chỗ như trong quicksort?", "Swap, as quicksort does?"], broke ? [`Đổi mỗi số nhỏ lên trước cho ra ${chain(sw)}. Hai nhóm đã tách, nhưng nhóm lớn <b>sai thứ tự</b>: phải là ${chain(high)}.`, `Swapping each small value to the front gives ${chain(sw, 1)}. The groups are apart, but the large one is <b>out of order</b>: it should be ${chain(high, 1)}.`]
      : ["Với danh sách này thì may mắn đúng. Nhưng với 4, 3, 1 và x = 3, đổi 1 với 4 cho 1, 3, 4: nhóm lớn <b>sai thứ tự</b>, phải là 4, 3.", "On this list it happens to work. But with 4, 3, 1 and x = 3, swapping 1 and 4 gives 1, 3, 4: the large group is <b>out of order</b>, it should be 4, 3."], broke ? { line: sw, paint: true, split: low.length, wrong: true } : { paint: true });
    push(1, ["Dời từng nút trong một chuỗi?", "Move nodes inside one chain?"], ["Mỗi lần dời một nút nhỏ lên trước phải <b>gỡ ra, nối lại, chèn vào</b>: ba mũi tên. Lại thêm trường hợp riêng khi chèn vào đầu. Rất dễ sai.", "Each time a small node moves forward we must <b>take it out, close the gap, put it in</b>: three arrows. Inserting at the front is a special case too. Easy to get wrong."], { paint: true });

    const D = { dealt: true };
    push(2, ["Chia vào hai chuỗi mới", "Deal into two new chains"], [`Đi qua danh sách một lần. Nút nhỏ hơn ${X} vào chuỗi <b>before</b>, còn lại vào <b>after</b>. Luôn nối vào <b>đuôi</b>, nên thứ tự cũ được giữ.`, `Walk through the list once. A node below ${X} goes to the chain <b>before</b>, any other to <b>after</b>. Always add at the <b>tail</b>, so the old order stays.`], { ...D, i: 0, lines: [0, 1, 2] });
    for (let i = 0; i < n; i++) {
      const v = list[i], small = v < x, to = small ? before : after, first = !to.length, name = small ? "before" : "after";
      to.push(i);
      push(2, small ? [`${s(v)} < ${X}: vào before`, `${s(v)} < ${X}: goes to before`] : [`${s(v)} ≥ ${X}: vào after`, `${s(v)} ≥ ${X}: goes to after`], first ? [`Nối vào sau nút giả D. Nhờ có D, nút đầu tiên của chuỗi <b>không cần xử lý riêng</b>.`, `Hang it behind the dummy node D. Thanks to D the first node of a chain needs <b>no special case</b>.`]
        : [`Nối vào sau ${s(list[to[to.length - 2]])}, đuôi hiện tại của ${name}. <b>${s(v)}</b> trở thành đuôi mới.`, `Hang it behind ${s(list[to[to.length - 2]])}, the present tail of ${name}. <b>${s(v)}</b> becomes the new tail.`], { ...D, i: i + 1, fresh: i, lines: small ? [3, 4, 5, 8] : [3, 6, 7, 8] });
    }
    const tail = after[after.length - 1], stale = tail !== undefined && tail + 1 < n ? tail + 1 : null;
    push(2, stale !== null ? ["Còn sót một mũi tên cũ", "One old arrow is left"] : ["Đóng đuôi của after", "Close the tail of after"], stale !== null ? [`Đuôi ${s(list[tail])} của after vẫn trỏ tới <b>${s(list[stale])}</b>, nút sau nó trong danh sách cũ. Nếu nối luôn, danh sách sẽ <b>chạy vòng mãi</b>.`, `The tail ${s(list[tail])} of after still points to <b>${s(list[stale])}</b>, its follower in the old list. If we join now, the list <b>goes round forever</b>.`]
      : tail === undefined ? ["Chuỗi after rỗng, đuôi của nó là nút giả. Gán <b>after_tail.next = None</b> vẫn an toàn.", "The chain after is empty and its tail is the dummy. Setting <b>after_tail.next = None</b> is still safe."] : [`Ở đây ${s(list[tail])} vốn là nút cuối danh sách nên đã trỏ tới null. Nhưng không phải lúc nào cũng vậy, nên vẫn phải gán <b>after_tail.next = None</b>.`, `Here ${s(list[tail])} was the last node of the list, so it already points to null. That is not always so, hence we still set <b>after_tail.next = None</b>.`], { ...D, stale, lines: [9] });
    if (stale !== null) push(2, ["Cắt mũi tên đó", "Cut that arrow"], [`<b>after_tail.next = None</b>: giờ after kết thúc đúng ở ${s(list[tail])}.`, `<b>after_tail.next = None</b>: now after really ends at ${s(list[tail])}.`], { ...D, closed: true, lines: [9] });
    push(2, ["Nối after vào sau before", "Join after behind before"], [`Đuôi của before ${before.length ? `(${s(list[before[before.length - 1]])})` : "(nút giả D)"} trỏ tới ${after.length ? `<b>${s(list[after[0]])}</b>, nút thật đầu tiên của after` : "null, vì after rỗng"}. Bỏ qua nút giả thứ hai.`, `The tail of before ${before.length ? `(${s(list[before[before.length - 1]])})` : "(the dummy D)"} points to ${after.length ? `<b>${s(list[after[0]])}</b>, the first real node of after` : "null, as after is empty"}. The second dummy is skipped.`], { ...D, closed: true, join: true, lines: [10] });
    const order = [...before, ...after], answer = order.map((i) => list[i]);
    if (order.join() !== want.join()) throw new Error("differs from filtering twice");
    const end = { line: order, paint: true, split: low.length };
    push(3, n ? ["Xong", "Done"] : ["Kết quả: danh sách rỗng", "Result: an empty list"], [`Trả về <b>before.next</b>: ${chain(order)}.`, `Return <b>before.next</b>: ${chain(order, 1)}.`], { ...end, lines: [11] });
    push(3, ["Chi phí", "Cost"], [`Đi qua danh sách một lần: thời gian <b>O(n)</b>. Chỉ đổi mũi tên, không chép nút nào: bộ nhớ <b>O(1)</b>.`, `One walk over the list: <b>O(n)</b> time. Only arrows change and no node is copied: <b>O(1)</b> memory.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần tách mà giữ thứ tự? <b>Chia ra hai chuỗi, mỗi chuỗi một nút giả</b>, rồi nối lại. Và đừng quên đóng đuôi chuỗi cuối bằng null.", "Need to split but keep the order? <b>Deal into two chains, each with a dummy</b>, then join them. And remember to end the last chain with null."], end);
    return { list, x, answer, steps };
  },

  draw(st, g, { list, x }) {
    const { W } = g, n = list.length, side = W >= 640, lab = side ? 100 : 0, cols = Math.max(n + 1, 5), pitch = Math.min(86, (W - lab - 34) / cols), c = Math.min(54, pitch * .74), R = c / 2, s = (v) => String(v).replace("-", "−"), size = Math.max(14, c * .42);
    const x0 = (W - lab - 34 - pitch * cols) / 2 + lab, C = (q) => x0 + (q + .5) * pitch, gap = side ? c + 44 : c + 50, y0 = side ? 40 : 38 + R, y1 = y0 + gap, y2 = y1 + gap;
    const arrow = (key, a, b, o = {}) => g.line(key, a[0] + R + 1, a[1], b[0] - (b[2] ?? R) - 2, b[1], { arrow: true, ...o }), hue = (i) => list[i] < x ? "g2" : "g1";
    const node = (i, px, py, o = {}) => g.box("n" + i, px, py, c, c, { t: s(list[i]), size, r: R, c: "line", ...o });
    const nul = (key, px, py) => g.text(key, px, py, "null", { size: 14 }), label = (key, py, words, col) => side ? g.text(key, x0 - 6, py, words, { a: "end", size: 17, bold: true, c: col }) : g.text(key, x0 + 4, py - R - 13, words, { a: "start", size: 14, bold: true, c: col });
    if (st.line) {
      // One row, centred.
      const L = (q) => W / 2 + (q - (n - 1) / 2) * pitch - (n ? 10 : 0), yy = y1;
      if (!n) g.text("none", W / 2, yy, ["danh sách rỗng", "empty list"], { size: 18 });
      st.line.forEach((i, q) => {
        const bad = st.wrong && q >= st.split;
        node(i, L(q), yy, { c: bad ? "red" : hue(i), fill: "tint", on: bad });
        arrow("a" + i, [L(q), yy], q + 1 < n ? [L(q + 1), yy] : [L(q) + pitch * .5 + 16, yy, 14], { c: "soft" });
      });
      if (n) nul("null", L(n - 1) + pitch * .5 + 20, yy);
      const group = (key, a, b, words, col) => { if (b < a) return; const p = L(a) - R, q = L(b) + R, m = (p + q) / 2, half = g.t(words).length * 4.2; g.line(key, p, yy - R - 12, q, yy - R - 12, { c: col, w: 3 }); g.text(key + "t", Math.max(half, Math.min(W - half, m)), yy - R - 28, words, { size: 15, bold: true, c: col }); };
      if (st.split !== undefined) {
        group("lo", 0, st.split - 1, `< ${s(x)}`, "g2");
        group("hi", st.split, n - 1, st.wrong ? [`≥ ${s(x)}, sai thứ tự`, `≥ ${s(x)}, wrong order`] : `≥ ${s(x)}`, st.wrong ? "red" : "g1");
      } else if (n) g.text("key", W / 2, yy + R + 28, [`xanh: < ${s(x)}    cam: ≥ ${s(x)}`, `green: < ${s(x)}    orange: ≥ ${s(x)}`], { size: 15 });
    } else {
      const rest = list.map((_, i) => i).filter((i) => !st.before.includes(i) && !st.after.includes(i));
      label("l0", y0, ["ban đầu", "input"], "ink"); label("l1", y1, side ? "before" : `before: < ${s(x)}`, "g2"); label("l2", y2, side ? "after" : `after: ≥ ${s(x)}`, "g1");
      if (side) { g.text("r1", x0 - 6, y1 + 22, `< ${s(x)}`, { a: "end", size: 15, c: "g2" }); g.text("r2", x0 - 6, y2 + 22, `≥ ${s(x)}`, { a: "end", size: 15, c: "g1" }); }
      rest.forEach((i) => { const now = st.i === i; node(i, C(i + 1), y0, { c: now ? "red" : "line", on: now }); arrow("a" + i, [C(i + 1), y0], i + 1 < n ? [C(i + 2), y0] : [C(n) + pitch * .5 + 16, y0, 14], { c: "soft" }); });
      if (rest.length) nul("null", C(n) + pitch * .5 + 20, y0);
      else g.text("empty", C(1) - R, y0, ["đã chia hết", "all dealt"], { a: "start", size: 15 });
      [[st.before, y1, "g2", "b"], [st.after, y2, "g1", "f"]].forEach(([ids, y, col, key]) => {
        const skip = st.join && key === "f";
        g.box("d" + key, C(0), y, c, c, { t: "D", size, dash: true, c: col, dim: skip });
        ids.forEach((i, q) => {
          node(i, C(q + 1), y, { c: col, fill: "tint", on: st.fresh === i || q === ids.length - 1, pop: st.fresh === i });
          if (!(skip && !q)) arrow(q ? "a" + ids[q - 1] : "h" + key, [C(q), y], [C(q + 1), y], { c: st.fresh === i ? "red" : col, w: st.fresh === i ? 3 : 2 });
        });
        const lx = C(ids.length), last = ids.length ? "a" + ids[ids.length - 1] : "h" + key;
        if ((st.closed || st.stale === null) && key === "f" && !(st.join && !ids.length)) { arrow(last, [lx, y], [lx + pitch * .5 + 16, y, 14], { c: "soft" }); nul("nullf", lx + pitch * .5 + 20, y); }
        if (ids.length && !st.join && !(st.stale != null && key === "b")) g.text("t" + key, lx, y + R + 11, ["đuôi", "tail"], { size: 14, c: col, bold: true });
      });
      if (st.stale !== undefined && st.stale !== null) {
        const p = st.before.indexOf(st.stale), a = [C(st.after.length), y2], b = [C(p + 1), y1];
        g.line("stale", a[0] + R * .5, a[1] - R - 1, b[0] + R * .5, b[1] + R + 3, { arrow: true, c: "red", w: 3, dash: true, bend: 8, layer: 2 });
        const tx = Math.max(a[0], b[0]) + R + 12, words = g.t(["mũi tên cũ", "old arrow"]);
        g.text("st", Math.min(W - words.length * 4.2, tx + words.length * 4), (y1 + y2) / 2 + (side ? 0 : 6), words, { size: 14, bold: true, c: "red" });
      }
      if (st.join) {
        const k = st.before.length;
        if (st.after.length) g.line("join", C(k), y1 + R + 2, C(1), y2 - R - 3, { arrow: true, c: "red", w: 4, layer: 2 });
        else { arrow("jn", [C(k), y1], [C(k) + pitch * .5 + 16, y1, 14], { c: "red", w: 3 }); nul("nullj", C(k) + pitch * .5 + 20, y1); }
      }
    }
    g.text("floor", 0, y2 + R + 16, "");
  },
};
