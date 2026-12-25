const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 116, Populating Next Right Pointers in Each Node. A level that is already linked is walked like a linked list, and it gives both kinds of links for the level below: inside one parent, and from one parent to the next. Viewers play, pause, step or scrub, switch language, change speed and try random perfect trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]] },
    small: { name: ["Ba tầng", "Three levels"], input: [[1, 2, 3, 4, 5, 6, 7]] },
    one: { name: ["Chỉ có gốc", "Only a root"], input: [[1]] },
  },
  random() { return [Array.from({ length: Math.random() < .5 ? 7 : 15 }, () => Math.floor(Math.random() * 60) - 9)]; },
  input: ([list]) => [list],
  code: [
    "leftmost = root",
    "while leftmost and leftmost.left:",
    ["    # đi hết tầng này bằng next", "    # walk this level through next"],
    "    head = leftmost",
    "    while head:",
    "        head.left.next = head.right",
    "        if head.next:",
    "            head.right.next = head.next.left",
    "        head = head.next",
    "    leftmost = leftmost.left",
    "return root",
  ],

  record([V]) {
    const n = V.length, steps = [], links = {}, name = (k) => String(V[k]).replace("-", "−"), has = (k) => k !== undefined && k < n;
    const depth = (k) => Math.floor(Math.log2(k + 1)), levels = n ? depth(n - 1) + 1 : 0, first = (d) => 2 ** d - 1, level = (d) => Array.from({ length: 2 ** d }, (_, i) => first(d) + i);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, links: { ...links }, ...extra });
    // The links wanted, found the plain way: neighbours in each level.
    const want = {};
    for (let d = 0; d < levels; d++) level(d).slice(0, -1).forEach((k) => { want[k] = { to: k + 1, kind: k % 2 ? "in" : "out" }; });
    const wide = 2 ** (levels - 1);

    push(0, ["Nối sang phải", "Link to the right"], n ? ["Mỗi nút có thêm con trỏ <b>next</b>. Cho nó chỉ vào nút <b>ngay bên phải, cùng tầng</b>.", "Each node has an extra pointer, <b>next</b>. Point it at the node <b>right beside it on the same level</b>."] : ["Cây rỗng: không có nút nào để nối.", "The tree is empty: there is no node to link."]);
    push(0, ["Kết quả cần có", "What we want"], n > 1 ? ["Mỗi tầng thành một <b>danh sách liên kết</b>. Nút cuối tầng có next = <b>null</b>. Cây <b>hoàn hảo</b>: tầng nào cũng đầy.", "Each level becomes a <b>linked list</b>. The last node of a level has next = <b>null</b>. The tree is <b>perfect</b>: every level is full."] : ["Không có hàng xóm nào bên phải, nên không có gì để nối.", "Nobody has a neighbour on the right, so nothing needs a link."], { links: want });
    push(1, n > 3 ? ["Anh em họ không thấy nhau", "Cousins cannot see each other"] : ["Tìm hàng xóm bằng cách nào?", "How do we find the neighbour?"], n > 3 ? [`<b>${name(4)}</b> và <b>${name(5)}</b> đứng cạnh nhau nhưng <b>khác cha</b>. Con trỏ trong cây chỉ đi xuống, nên từ ${name(4)} không có lối sang.`, `<b>${name(4)}</b> and <b>${name(5)}</b> stand side by side but have <b>different parents</b>. Tree pointers only go down, so ${name(4)} has no way across.`] : ["Con trỏ trong cây chỉ đi <b>xuống</b>. Ở cây lớn hơn, hai nút cạnh nhau có thể khác cha và không có lối sang nhau.", "Tree pointers only go <b>down</b>. In a bigger tree, two neighbours can have different parents and no way across."], n > 3 ? { gap: [4, 5], up: [4, 1, 2, 5] } : {});
    push(1, ["Dùng hàng đợi thì tốn chỗ", "A queue costs memory"], n ? [`BFS giữ cả một tầng trong hàng đợi. Tầng cuối là <b>${wide}/${n}</b> nút, hơn nửa cây: bộ nhớ <b>O(n)</b>.`, `BFS keeps a whole level in a queue. The last level is <b>${wide} of ${n}</b> ${n > 1 ? "nodes" : "node"}, over half the tree: <b>O(n)</b> memory.`] : ["BFS theo tầng cần một hàng đợi, bộ nhớ <b>O(n)</b>. Ta muốn O(1).", "Level by level BFS needs a queue, <b>O(n)</b> memory. We want O(1)."], n ? { queue: level(levels - 1) } : {});

    push(2, ["Tầng đã nối chính là hàng đợi", "A linked level is the queue"], n ? ["Tầng đã nối thì đi được từ trái sang phải bằng <b>next</b>, không cần hàng đợi. Tầng gốc có một nút: coi như <b>đã nối</b>.", "A linked level can be walked left to right through <b>next</b>, no queue needed. The root's level has one node: it is <b>already linked</b>."] : ["Không có gốc nên vòng lặp <b>không chạy</b>.", "There is no root, so the loop <b>never runs</b>."], { walk: n ? 0 : undefined, lines: n ? [0] : [0, 1] });
    if (n > 3) push(2, ["Chỉ có hai kiểu nối", "Only two kinds of links"], [`<b>Cùng cha</b>: ${name(3)} → ${name(4)}. <b>Khác cha</b>: ${name(4)} → ${name(5)}, đi nhờ next của cha: ${name(1)} → ${name(2)}. Nên phải nối tầng trên trước.`, `<b>Same parent</b>: ${name(3)} → ${name(4)}. <b>Next parent</b>: ${name(4)} → ${name(5)}, borrowing the parent's next: ${name(1)} → ${name(2)}. So the upper level comes first.`], { links: { 1: want[1], 3: want[3], 4: want[4] }, route: [[1, 3], [1, 4], [2, 5]], lines: [5, 7] });

    let left = n ? 0 : undefined;
    while (has(left) && has(2 * left + 1)) {
      let head = left;
      const d = depth(left);
      while (head !== undefined) {
        const l = 2 * head + 1, r = l + 1, nx = links[head]?.to;
        links[l] = { to: r, kind: "in" };
        const last = nx === undefined;
        push(2, [`head = ${name(head)}: nối hai con`, `head = ${name(head)}: link its children`], [`<b>${name(l)}.next = ${name(r)}</b>, hai con của cùng một cha.${last ? ` head hết next, nên ${name(r)} là <b>cuối tầng</b>, next = null.` : ""}`, `<b>${name(l)}.next = ${name(r)}</b>, two children of one parent.${last ? ` head has no next, so ${name(r)} <b>ends its level</b>, next = null.` : ""}`], { walk: d, head, fresh: l, route: [[head, l], [head, r]], lines: last ? [4, 5, 6] : [4, 5] });
        if (!last) {
          links[r] = { to: 2 * nx + 1, kind: "out" };
          push(2, [`Sang cha kế bên`, `Across to the next parent`], [`Từ ${name(head)} đi theo <b>next</b> tới ${name(nx)}, rồi xuống con trái: <b>${name(r)}.next = ${name(2 * nx + 1)}</b>.`, `From ${name(head)} follow <b>next</b> to ${name(nx)}, then down to its left child: <b>${name(r)}.next = ${name(2 * nx + 1)}</b>.`], { walk: d, head, fresh: r, route: [[head, r], [nx, 2 * nx + 1]], over: head, lines: [6, 7, 8] });
        }
        head = nx;
      }
      left = 2 * left + 1;
      const more = has(2 * left + 1);
      push(2, more ? ["Xuống một tầng", "Down one level"] : ["Tới tầng cuối", "The last level"], more ? [`Tầng này vừa được nối, giờ tới lượt nó làm <b>đường đi</b>. Bắt đầu lại từ nút trái nhất, <b>${name(left)}</b>.`, `This level has just been linked, so now it is <b>the road</b>. Start again at its leftmost node, <b>${name(left)}</b>.`] : [`<b>${name(left)}</b> không có con trái: bên dưới không còn tầng nào. Dừng.`, `<b>${name(left)}</b> has no left child: there is no level below. Stop.`], { walk: depth(left), lines: more ? [9, 1, 3] : [9, 1] });
    }
    if (n === 1) push(2, ["Không có tầng dưới", "No level below"], ["Gốc không có con trái, nên vòng lặp dừng ngay. next của gốc là <b>null</b>.", "The root has no left child, so the loop stops at once. The root's next is <b>null</b>."], { walk: 0, lines: [1] });
    if (JSON.stringify(links) !== JSON.stringify(want)) throw new Error("links differ from the neighbours in each level");

    const answer = [];
    for (let s = n ? 0 : undefined; has(s); s = 2 * s + 1) { for (let k = s; k !== undefined; k = links[k]?.to) answer.push(V[k]); answer.push("#"); }
    const count = Object.keys(links).length;
    push(3, ["Xong", "Done"], n ? [`Đã nối <b>${count}</b> cặp hàng xóm. Trả về gốc của cây.`, `<b>${count}</b> pair${count === 1 ? "" : "s"} of neighbours linked. Return the root.`] : ["Trả về null.", "Return null."], { lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút làm cha nhiều nhất một lần: thời gian <b>O(n)</b>. Chỉ có hai biến leftmost và head: bộ nhớ thêm <b>O(1)</b>.", "Each node acts as the parent at most once: <b>O(n)</b> time. Only two variables, leftmost and head: <b>O(1)</b> extra memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Dùng lại thứ vừa xây</b>: next của tầng trên thay cho hàng đợi khi nối tầng dưới.", "<b>Reuse what you just built</b>: the next pointers of one level replace the queue for the level below."]);
    return { V, levels, answer, steps };
  },

  draw(st, g, { V, levels }) {
    const { W } = g, n = V.length, leaves = Math.max(4, 2 ** (levels - 1)), slot = Math.min(100, (W - 16) / leaves), d = Math.min(48, slot * .68), lh = W < 500 ? 74 : 82, top = 48;
    const dep = (k) => Math.floor(Math.log2(k + 1)), X = (k) => { const D = dep(k), m = 2 ** D; return W / 2 + ((k + 1 - m + .5) / m - .5) * 2 ** (levels - 1) * slot; }, Y = (k) => top + dep(k) * lh, name = (k) => String(V[k]).replace("-", "−");
    if (!n) return g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    const span = Math.min(W - 4, 2 ** (levels - 1) * slot + 12);
    if (st.walk !== undefined) g.box("band", W / 2, top + st.walk * lh, span, d + 12, { layer: 0, c: "g0", fill: "tint", dash: true, r: 12 });
    const inRoute = (a, b) => st.route?.some(([x, y]) => x === a && y === b);
    V.forEach((_, k) => {
      if (k) {
        const p = (k - 1) >> 1, up = st.up?.includes(k) && (st.up.includes(p) || p === 0);
        g.line("e" + k, X(p), Y(p), X(k), Y(k), inRoute(p, k) ? { c: "red", w: 4 } : { c: up ? "red" : "soft", w: up ? 2 : 1.3, dash: up });
      }
      const l = st.links[k], head = st.head === k, inQ = st.queue?.includes(k), gap = st.gap?.includes(k);
      if (l) g.line("x" + k, X(k) + d / 2 + 1, Y(k), X(l.to) - d / 2 - 2, Y(k), { layer: 1, arrow: true, c: l.kind === "in" ? "g1" : "g3", w: st.fresh === k || st.over === k ? 4 : 2.5 });
      g.box("n" + k, X(k), Y(k), d, d, { layer: 2, r: d / 2, t: name(k), size: Math.min(20, Math.max(13, d * .46)), c: head ? "g0" : inQ || gap ? "red" : "soft", fill: head ? "solid" : inQ || gap ? "tint" : "pane", on: inQ || gap, pop: head });
    });
    if (st.gap) g.text("q?", (X(st.gap[0]) + X(st.gap[1])) / 2, Y(st.gap[0]) + 5, "?", { c: "red", bold: true, size: 18 });
    if (st.head !== undefined) g.box("head", X(st.head), Y(st.head) - d / 2 - 15, 44, 19, { t: "head", size: 14, c: "g0", ink: "g0", layer: 2, r: 9 });
    let y = top + (levels - 1) * lh + d / 2 + 30;
    if (st.queue) {
      const m = st.queue.length, c = Math.min(40, (W - 12) / m);
      g.text("qcap", W / 2, y, [`hàng đợi đang giữ ${m} nút`, `the queue holds ${m} node${m > 1 ? "s" : ""}`], { size: 15, c: "red", bold: true });
      st.queue.forEach((k, i) => g.box("q" + k, W / 2 + (i - (m - 1) / 2) * c, y + 30, c - 3, 32, { t: name(k), size: 14, c: "red", fill: "tint" }));
    } else if (Object.keys(st.links).length) {
      const two = W > 600;
      g.text("in", two ? W / 2 - 160 : W / 2, y, ["cam: hai con cùng cha", "orange: same parent"], { size: 15, c: "g1", bold: true });
      g.text("out", two ? W / 2 + 160 : W / 2, two ? y : y + 23, ["tím: sang cha kế bên", "purple: across to the next parent"], { size: 15, c: "g3", bold: true });
    }
    g.text("floor", 0, y + 40, "");
  },
};
