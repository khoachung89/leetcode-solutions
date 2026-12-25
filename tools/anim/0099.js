const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 99, Recover Binary Search Tree. The tree is read from left to right into a row under it, where two swapped values show up as drops; temporary threads lead the walk back up, so no stack is needed. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính, hai chỗ tụt", "Main example, two drops"], input: [[4, 5, 6, 1, 3, 2, 7]] },
    near: { name: ["Hai số cạnh nhau", "Neighbouring values"], input: [[3, 1, 4, null, null, 2]] },
    deep: { name: ["Cây lệch trái", "Leaning left"], input: [[3, 4, 7, 2, 5, null, null, 1, 6]] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 4), vals = [];
    while (vals.length < n) { const v = 1 + Math.floor(Math.random() * 40); if (!vals.includes(v)) vals.push(v); }
    vals.sort((a, b) => a - b);
    const i = Math.floor(Math.random() * n), j = (i + 1 + Math.floor(Math.random() * (n - 1))) % n;
    [vals[i], vals[j]] = [vals[j], vals[i]];
    const grow = (lo, hi) => { if (lo > hi) return null; const m = hi - lo > 2 ? (lo + hi) >> 1 : lo + Math.floor(Math.random() * (hi - lo + 1)); return { v: vals[m], l: grow(lo, m - 1), r: grow(m + 1, hi) }; };
    const out = [], q = [grow(0, n - 1)];
    while (q.length) { const x = q.shift(); out.push(x ? x.v : null); if (x) q.push(x.l, x.r); }
    while (out.at(-1) === null) out.pop();
    return [out];
  },
  code: [
    "first = second = prev = None; cur = root",
    "while cur:",
    "    if cur.left:",
    ["        pred = last_node(cur.left, cur)  # tận cùng bên phải", "        pred = last_node(cur.left, cur)  # the rightmost one"],
    "        if pred.right is None:",
    ["            pred.right = cur; cur = cur.left  # nối dây", "            pred.right = cur; cur = cur.left  # add a thread"],
    "            continue",
    ["        pred.right = None  # gỡ dây", "        pred.right = None  # remove the thread"],
    "    if prev and prev.val > cur.val:",
    "        if first is None: first = prev",
    "        second = cur",
    "    prev = cur; cur = cur.right",
    "first.val, second.val = second.val, first.val",
  ],

  record([list]) {
    const show = (v) => String(v).replace("-", "−"), T = [{ v: list[0], p: -1, d: 0, at: 0 }], steps = [];
    for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) { if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1, at: k }); } k++; }
    const order = [], walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = order.length; order.push(k); walk(T[k].r); };
    walk(0);
    const n = T.length, val = T.map((t) => t.v), v = (k) => show(val[k]), names = (ks) => ks.map(v).join(", ");
    const left = T.map((t) => t.l), right = T.map((t) => t.r);
    let out = [], threads = [], first = null, second = null, prev = null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, val: [...val], out: [...out], threads: threads.map((x) => [...x]), first, second, ...extra });
    const drops = order.slice(1).filter((k, i) => val[order[i]] > val[k]).length;

    push(0, ["Hai số bị đổi chỗ cho nhau", "Two values changed places"], ["Đây vốn là cây tìm kiếm: bên trái nhỏ hơn, bên phải lớn hơn. <b>Đúng hai số</b> đã bị đổi chỗ. Hãy tìm và đổi lại, không đổi hình dạng cây.", "This was a search tree: smaller on the left, larger on the right. <b>Exactly two values</b> were swapped. Find them and swap back, keeping the shape."]);
    push(0, ["Đọc cây từ trái sang phải", "Read the tree from left to right"], ["Thả mỗi nút thẳng xuống hàng dưới. Cây đúng thì hàng này phải <b>tăng dần</b>. Dấu &gt; màu đỏ là chỗ bị <b>tụt</b>.", "Drop every node straight down into the row. In a correct tree this row <b>increases</b>. A red &gt; marks a <b>drop</b>."], { out: order, guide: true });
    push(1, ["Chép ra, sắp xếp rồi ghi lại?", "Copy, sort, write back?"], [`Làm được, nhưng phải chép cả ${n} số và đi thêm một lượt để ghi lại. Đề hỏi thêm: chỉ dùng <b>O(1)</b> bộ nhớ được không?`, `It works, but it copies all ${n} numbers and needs another walk to write them back. The follow-up asks: can it be done with <b>O(1)</b> memory?`], { out: order });
    const demo = drops > 1 ? order.map((k) => val[k]) : [1, 5, 3, 4, 2, 6], cut = demo.findIndex((x, i) => i && demo[i - 1] > x), wrong = [...demo];
    [wrong[cut - 1], wrong[cut]] = [wrong[cut], wrong[cut - 1]];
    push(1, ["Đổi hai số ở chỗ tụt đầu tiên?", "Swap the pair at the first drop?"], [`${drops > 1 ? "" : "Với cây này thì đúng, nhưng thử dãy khác. "}Đổi <b>${show(demo[cut - 1])}</b> và <b>${show(demo[cut])}</b> xong, dãy <b>vẫn chưa</b> tăng dần. Hai số bị đổi có thể ở xa nhau.`, `${drops > 1 ? "" : "Fine for this tree, but take another row. "}After swapping <b>${show(demo[cut - 1])}</b> and <b>${show(demo[cut])}</b> the row is <b>still not</b> increasing. The two values may be far apart.`], { demo, wrong, cut });

    push(2, ["Hai số sai nằm ở đâu?", "Where are the two values?"], drops > 1 ? ["Có 2 chỗ tụt. Số lớn bị đưa lên sớm: <b>số lớn ở chỗ tụt đầu</b>. Số nhỏ bị đẩy ra sau: <b>số nhỏ ở chỗ tụt cuối</b>.", "There are 2 drops. The large value came too early: <b>the larger one of the first drop</b>. The small one came too late: <b>the smaller one of the last drop</b>."]
      : ["Chỉ có 1 chỗ tụt: hai số sai đứng cạnh nhau, chính là <b>số lớn và số nhỏ</b> ở chỗ tụt đó.", "There is 1 drop: the two values stand side by side, and they are <b>the larger and the smaller</b> one of that drop."], { out: order, first: order.find((k, i) => i + 1 < n && val[k] > val[order[i + 1]]), second: order.findLast((k, i) => i && val[order[i - 1]] > val[k]), lines: [8, 9, 10] });
    push(2, ["Quay lại mà không cần ngăn xếp", "Going back without a stack"], ["Trước khi xuống trái, buộc một <b>sợi dây tạm</b> từ nút cuối của nhánh trái về nút hiện tại. Đi hết nhánh, sợi dây dẫn ta quay lại.", "Before going left, tie a <b>temporary thread</b> from the last node of the left branch back to the current node. When the branch is done, it leads us back."], { lines: [2, 3, 4, 5] });

    let cur = 0, seen = 0;
    while (cur !== undefined) {
      let back = false;
      if (left[cur] !== undefined) {
        let pred = left[cur];
        while (right[pred] !== undefined && right[pred] !== cur) pred = right[pred];
        if (right[pred] === undefined) {
          right[pred] = cur;
          threads.push([pred, cur]);
          push(2, [`Buộc dây từ ${v(pred)} về ${v(cur)}`, `Tie a thread from ${v(pred)} to ${v(cur)}`], [`Đang ở ${v(cur)}, có nhánh trái. Nút cuối của nhánh đó là <b>${v(pred)}</b>. Buộc dây rồi xuống trái, tới ${v(left[cur])}.`, `We are at ${v(cur)}, which has a left branch. Its last node is <b>${v(pred)}</b>. Tie the thread, then go left to ${v(left[cur])}.`], { cur, go: left[cur], lines: [2, 3, 4, 5, 6] });
          cur = left[cur];
          continue;
        }
        right[pred] = undefined;
        threads = threads.filter(([, to]) => to !== cur);
        back = true;
      }
      out.push(cur);
      const drop = prev !== null && val[prev] > val[cur], was = first;
      if (drop) { seen++; if (first === null) first = prev; second = cur; }
      const how = back ? [`Theo dây về lại ${v(cur)}, gỡ dây ra.`, `The thread brought us back to ${v(cur)}, so untie it.`] : [`${v(cur)} không có nhánh trái.`, `${v(cur)} has no left branch.`];
      const lines = [2, ...(back ? [3, 7] : []), 8, ...(drop ? was === null ? [9, 10] : [10] : []), 11];
      if (drop) push(2, [`${v(prev)} > ${v(cur)}: tụt!`, `${v(prev)} > ${v(cur)}: a drop!`], was === null
        ? [`${how[0]} Chỗ tụt đầu: nhớ <b>first = ${v(first)}</b> (số lớn) và <b>second = ${v(cur)}</b> (số nhỏ).`, `${how[1]} The first drop: remember <b>first = ${v(first)}</b> (the larger) and <b>second = ${v(cur)}</b> (the smaller).`]
        : [`${how[0]} Chỗ tụt thứ hai: first vẫn là ${v(first)}, còn <b>second đổi thành ${v(cur)}</b>.`, `${how[1]} The second drop: first stays ${v(first)}, and <b>second becomes ${v(cur)}</b>.`], { cur, drop: true, lines });
      else push(2, [`Ghi ${v(cur)} xuống hàng`, `Write ${v(cur)} in the row`], prev === null ? [`${how[0]} Đây là số đầu tiên, chưa có gì để so.`, `${how[1]} It is the first number, so there is nothing to compare yet.`] : [`${how[0]} ${v(prev)} &lt; ${v(cur)}: vẫn tăng.`, `${how[1]} ${v(prev)} &lt; ${v(cur)}: still increasing.`], { cur, lines });
      prev = cur;
      cur = right[cur];
    }
    const a = v(first), b = v(second);
    [val[first], val[second]] = [val[second], val[first]];
    push(2, [`Đổi lại ${a} và ${b}`, `Swap ${a} and ${b} back`], [`Đi hết cây rồi mới đổi. Chỉ đổi <b>giá trị</b> trong hai nút, cây giữ nguyên hình dạng và mọi sợi dây đã được gỡ.`, `Swap only after the whole walk. Just the <b>values</b> of the two nodes change, the shape stays and every thread is gone.`], { swapped: true, lines: [12] });
    // Independent checks: the row increases, and the walk left the links as they were.
    if (!order.every((k, i) => !i || val[order[i - 1]] < val[k]) || right.some((x, k) => x !== T[k].r)) throw new Error("the tree was not recovered");
    const answer = [...list];
    T.forEach((t, k) => { answer[t.at] = val[k]; });
    push(3, ["Cây đã đúng trở lại", "The tree is right again"], [`Hàng dưới giờ tăng dần: <b>${names(order)}</b>.`, `The row now increases: <b>${names(order)}</b>.`], { swapped: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi nhánh chỉ bị đi qua vài lần để buộc và gỡ dây: thời gian <b>O(n)</b>. Không dùng ngăn xếp: bộ nhớ <b>O(1)</b>. Hàng dưới chỉ để minh họa.", "Each link is walked only a few times to tie and untie threads: <b>O(n)</b> time. No stack is used: <b>O(1)</b> memory. The row is only for the picture."], { swapped: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cây tìm kiếm đọc từ trái sang phải là dãy tăng. Hai số bị đổi: <b>số lớn ở chỗ tụt đầu, số nhỏ ở chỗ tụt cuối</b>.", "A search tree read from left to right is an increasing row. The two swapped values: <b>the larger of the first drop, the smaller of the last drop</b>."], { swapped: true });
    return { T, order, answer, steps };
  },

  draw(st, g, { T, order }) {
    const { W } = g, phone = W < 500, n = T.length, show = (v) => String(v).replace("-", "−"), pitch = Math.min(phone ? 54 : 86, (W - 8) / n), d = Math.min(phone ? 36 : 44, pitch - 8), r = d / 2, lh = phone ? 60 : 66, top = 26, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, size = (v) => Math.min(19, d * .5, (d - 6) / show(v).length * 1.7);
    const deep = Math.max(...T.map((t) => t.d)), ry = top + deep * lh + r + 58, c = Math.min(d, 40);
    g.text("floor", 0, ry + c / 2 + 48, "");
    if (st.demo) {
      const m = st.demo.length, p = Math.min(phone ? 54 : 86, (W - 8) / m), x = (i) => W / 2 + (i - (m - 1) / 2) * p, e = Math.min(p - 12, 44);
      [[st.demo, 60, ["trước khi đổi", "before the swap"]], [st.wrong, 172, ["sau khi đổi", "after the swap"]]].forEach(([row, y, name], k) => {
        g.text("dn" + k, W / 2, y - e / 2 - 18, name, { size: 15, bold: true, c: "ink" });
        row.forEach((v, i) => {
          const hot = i === st.cut || i === st.cut - 1, fall = i && row[i - 1] > v;
          g.box(`d${k},${i}`, x(i), y, e, e, { t: show(v), size: Math.min(19, e * .5), c: hot ? "g3" : "line", fill: hot ? "tint" : "pane", on: hot });
          if (i) g.text(`ds${k},${i}`, x(i) - p / 2, y, fall ? ">" : "<", { size: fall ? 20 : 14, bold: fall, c: fall ? "red" : "soft" });
        });
      });
      for (const s of [0, 1]) g.line("dx" + s, x(st.cut - s), 60 + e / 2 + 4, x(st.cut - 1 + s), 172 - e / 2 - 36, { arrow: true, c: "g3" });
      return;
    }
    T.forEach((t, k) => {
      if (t.p >= 0) { const go = st.go === k; g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 0, c: go ? "g0" : "line", w: go ? 4 : 2 }); }
      const here = st.cur === k, isF = st.first === k, isS = st.second === k, done = st.out.includes(k), col = here ? "red" : isF ? "g3" : isS ? "g1" : done ? "g2" : "soft";
      g.box("n" + k, X(k), Y(k), d, d, { t: show(st.val[k]), size: size(st.val[k]), r, c: col, fill: col === "soft" ? "pane" : "tint", on: here || isF || isS });
      if (st.guide) g.line("gl" + k, X(k), Y(k) + r + 2, X(k), ry - c / 2 - 4, { c: "g2", w: 1.5, dash: true, dim: true });
    });
    // A thread always joins two neighbouring columns: the last node of the left branch and the node it leads back to.
    st.threads.forEach(([p, q]) => g.line("th" + p, X(p) + r * .75, Y(p) - r * .75, X(q) - 1, Y(q) + r + 4, { layer: 2, arrow: true, dash: true, c: "g0", w: 2.5, bend: -Math.min(12, pitch * .2) }));
    const L = W / 2 - n / 2 * pitch + 4;
    if (!st.guide) g.text("rn", L, ry - c / 2 - 15, ["đọc từ trái sang phải", "read from left to right"], { a: "start", size: 14 });
    if (st.threads.length) g.text("tn", Math.max(W / 2 + n / 2 * pitch - 4, L + 226), ry - c / 2 - 15, ["- - dây tạm", "- - thread"], { a: "end", size: 14, c: "g0", bold: true });
    order.forEach((k, i) => {
      const on = st.out.includes(k), isF = st.first === k, isS = st.second === k, col = st.cur === k ? "red" : isF ? "g3" : isS ? "g1" : on ? "g2" : "line";
      g.box("r" + k, X(k), ry, c, c, { t: on ? show(st.val[k]) : "", size: size(st.val[k]), c: col, fill: on ? "tint" : "pane", on: on && (isF || isS || st.cur === k), dash: !on });
      if (i && on && st.out.includes(order[i - 1])) { const fall = st.val[order[i - 1]] > st.val[k]; g.text("s" + k, X(k) - pitch / 2, ry, fall ? ">" : "<", { size: fall ? 19 : 13, bold: fall, c: fall ? "red" : "soft" }); }
    });
    if (st.first != null) g.tag("tf", X(st.first), ry + c / 2 + 3, ry + c / 2 + 24, "first", "g3");
    if (st.second != null) g.tag("ts", X(st.second), ry + c / 2 + 3, ry + c / 2 + (st.second === st.first ? 44 : 24), "second", "g1");
  },
};
