const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 133, Clone Graph. The original graph and its copy stand side by side; a map ties each node to its one copy while a queue walks the graph and the links are rebuilt one by one. Viewers play, pause, step or scrub, switch language, change speed and try random graphs.",
  samples: {
    main: { name: ["Có vòng", "With cycles"], input: [[[2, 4], [1, 3], [2, 4], [1, 3, 5], [4]]] },
    star: { name: ["Hình sao", "A star"], input: [[[2, 3, 4, 5], [1], [1], [1], [1]]] },
    one: { name: ["Chỉ một nút", "One node"], input: [[[]]] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 4), adj = Array.from({ length: n }, () => []), join = (a, b) => { if (a !== b && !adj[a].includes(b + 1)) { adj[a].push(b + 1); adj[b].push(a + 1); } };
    for (let k = 1; k < n; k++) join(k, Math.floor(Math.random() * k));
    for (let k = 0; k < 2; k++) join(Math.floor(Math.random() * n), Math.floor(Math.random() * n));
    return [adj];
  },
  code: [
    "if node is None:",
    "    return None",
    ["clones = {node: Node(node.val)}  # nút gốc -> bản sao", "clones = {node: Node(node.val)}  # original -> copy"],
    "queue = deque([node])",
    "while queue:",
    "    cur = queue.popleft()",
    "    for nb in cur.neighbors:",
    "        if nb not in clones:",
    "            clones[nb] = Node(nb.val)",
    "            queue.append(nb)",
    "        clones[cur].neighbors.append(clones[nb])",
    "return clones[node]",
  ],

  record([adj]) {
    const n = adj.length, steps = [], total = adj.reduce((s, r) => s + r.length, 0);
    const nodes = adj.map((_, k) => ({ val: k + 1, neighbors: [] }));
    adj.forEach((r, k) => { nodes[k].neighbors = r.map((v) => nodes[v - 1]); });
    const clones = new Map(), queue = [], made = [], links = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, made: made.slice(), queue: queue.map((x) => x.val), links: links.slice(), ...extra });
    const chips = () => [{ c: "g2", t: [`bản sao <strong>${made.length}/${n}</strong>`, `copies <strong>${made.length}/${n}</strong>`] }, { c: "g0", t: [`mũi tên đã nối <strong>${links.length}/${total}</strong>`, `arrows added <strong>${links.length}/${total}</strong>`] }];
    const first = n && adj[0].length ? adj[0][0] : 0;

    push(0, ["Chép lại cả đồ thị", "Copy a whole graph"], n ? ["Ta chỉ được đưa <b>nút 1</b>. Các nút khác phải đi theo cạnh mới tới được.", "We are handed only <b>node 1</b>. The others are reached by following edges."] : ["Ở đây đồ thị <b>rỗng</b>: ta nhận được null, không có nút nào.", "Here the graph is <b>empty</b>: we are given null, not a node."], { given: true });
    push(0, ["Bản sao phải là nút mới hoàn toàn", "The copy must be all new nodes"], ["Cần dựng bên phải một đồ thị <b>y hệt</b>: cùng giá trị, cùng hàng xóm, nhưng không dùng chung nút nào với bên trái.", "On the right we must build <b>the same</b> graph: same values, same neighbours, but sharing no node with the left."], { goal: true });

    push(1, ["Chỉ chép nút 1 thôi?", "Just copy node 1?"], !n ? ["Với đồ thị có nút, chép nút 1 kèm danh sách hàng xóm cũ thì bản sao vẫn <b>trỏ về nút gốc</b>. Ở đây không có nút nào.", "In a graph with nodes, copying node 1 with its old neighbour list leaves the copy <b>pointing at originals</b>. Here there is no node."]
      : first ? ["Nút 1' mới, nhưng danh sách hàng xóm vẫn <b>trỏ về các nút gốc</b>. Đây chưa phải là một bản sao riêng.", "Node 1' is new, but its neighbour list still <b>points at the originals</b>. That is not a separate copy."]
        : ["Ở đây thì đủ, vì nút 1 không có hàng xóm. Nếu có, bản sao sẽ vẫn <b>trỏ về các nút gốc</b>.", "Here that is enough, as node 1 has no neighbours. With neighbours, the copy would still <b>point at the originals</b>."], { shallow: n > 0 });
    push(1, ["Gặp hàng xóm nào chép hàng xóm đó?", "Copy every neighbour you meet?"], first ? [`Chép 1 thì phải chép ${first}. ${first} lại có hàng xóm là 1, nên lại chép 1... <b>Mãi không dừng</b>, và mỗi nút có vô số bản sao.`, `Copying 1 needs a copy of ${first}. But ${first} has neighbour 1, so 1 is copied again... It <b>never stops</b>, and nodes get endless copies.`]
      : ["Ở đây không có cạnh nào. Nhưng chỉ cần một cạnh 1 - 2: chép 1 gọi chép 2, chép 2 lại gọi chép 1, <b>mãi không dừng</b>.", "There are no edges here. But one edge 1 - 2 is enough: copying 1 calls 2, copying 2 calls 1, and it <b>never stops</b>."], { endless: first ? [1, first, 1, first, 1, first] : [1, 2, 1, 2, 1, 2] });

    push(2, ["Ý chính: một cuốn sổ ghi", "Key idea: keep a map"], ["Ghi lại <b>nút gốc nào đã có bản sao nào</b>. Gặp lại nút cũ thì tra sổ và dùng đúng bản sao đó, không chép lần hai.", "Write down <b>which original has which copy</b>. Meeting a node again, look it up and reuse that copy. Never copy twice."], { idea: true });
    if (!n) push(2, ["Không có nút thì trả về null", "No node: return null"], ["Đồ thị rỗng thì không có gì để chép. Trả về <b>null</b> ngay.", "An empty graph has nothing to copy. Return <b>null</b> at once."], { lines: [0, 1] });
    else {
      const copy = (x) => { clones.set(x, { val: x.val, neighbors: [] }); queue.push(x); made.push(x.val); };
      const link = (a, b) => { clones.get(a).neighbors.push(clones.get(b)); links.push([a.val, b.val]); };
      copy(nodes[0]);
      push(2, ["Chép nút 1, cho vào hàng đợi", "Copy node 1 and queue it"], ["Tạo <b>1'</b> và ghi vào sổ. 1' chưa có hàng xóm nào, nên nút 1 vào hàng đợi để làm tiếp.", "Make <b>1'</b> and write it in the map. It has no neighbours yet, so node 1 waits in the queue."], { fresh: 1, calc: chips(), lines: [2, 3] });
      while (queue.length) {
        const cur = queue.shift(), v = cur.val, all = cur.neighbors;
        if (!all.length) { push(2, [`Lấy nút ${v} ra`, `Take node ${v}`], [`Nút ${v} không có hàng xóm, không phải nối gì. Hàng đợi đã <b>rỗng</b>.`, `Node ${v} has no neighbours, so nothing to link. The queue is <b>empty</b>.`], { cur: v, calc: chips(), lines: [4, 5, 6] }); break; }
        if (all.every((x) => clones.has(x))) {
          // Nothing new here: link them all in one step.
          const names = all.map((x) => x.val + "'"), vi = names.length > 1 ? names.slice(0, -1).join(", ") + " và " + names.at(-1) : names[0], en = names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names.at(-1) : names[0];
          all.forEach((x) => link(cur, x));
          push(2, [`Lấy ${v}: hàng xóm đều đã có trong sổ`, `Take ${v}: neighbours all in the map`], [`Không tạo nút mới. Chỉ tra sổ rồi nối <b>${v}'</b> tới <b>${vi}</b>.`, `No new node is made. Look up the map and link <b>${v}'</b> to <b>${en}</b>.`], { cur: v, now: all.map((x) => x.val), calc: chips(), lines: [4, 5, 6, 7, 10] });
          continue;
        }
        all.forEach((x, i) => {
          const isNew = !clones.has(x), w = x.val;
          if (isNew) copy(x);
          link(cur, x);
          push(2, isNew ? [`Lấy ${v}: hàng xóm ${w} chưa có bản sao`, `Take ${v}: neighbour ${w} has no copy`] : [`Lấy ${v}: hàng xóm ${w} đã có trong sổ`, `Take ${v}: neighbour ${w} is in the map`],
            isNew ? [`Tạo <b>${w}'</b>, ghi vào sổ, cho ${w} vào hàng đợi. Rồi nối <b>${v}' tới ${w}'</b>.`, `Make <b>${w}'</b>, write it in the map and queue ${w}. Then link <b>${v}' to ${w}'</b>.`]
              : [`Dùng lại <b>${w}'</b> đang có, chỉ nối <b>${v}' tới ${w}'</b>. Nhờ vậy vòng lặp được khép lại, không chạy mãi.`, `Reuse the <b>${w}'</b> we have and only link <b>${v}' to ${w}'</b>. Going back is safe, nothing runs forever.`],
            { cur: v, now: [w], fresh: isNew ? w : 0, calc: chips(), lines: [...(i ? [] : [4, 5]), 6, 7, ...(isNew ? [8, 9] : []), 10] });
        });
      }
    }
    const answer = nodes.map((x) => clones.get(x).neighbors.map((y) => y.val));
    if (JSON.stringify(answer) !== JSON.stringify(adj) || [...clones.values()].some((c) => nodes.includes(c) || c.neighbors.some((x) => nodes.includes(x)))) throw new Error("bad copy");

    const E = total / 2;
    push(3, ["Xong", "Done"], n ? [`Trả về <b>1'</b>. Từ đó đi tới được cả ${n} nút mới, với đúng ${E} cạnh như bản gốc.`, `Return <b>1'</b>. From it you reach all ${n} new node${n === 1 ? "" : "s"}, with the same ${E} edge${E === 1 ? "" : "s"} as the original.`] : ["Đáp án là <b>null</b>.", "The answer is <b>null</b>."], { done: true, calc: n ? chips() : undefined, lines: n ? [11] : [0, 1] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút vào hàng đợi đúng một lần, mỗi cạnh được xem từ hai đầu: thời gian <b>O(V + E)</b>. Sổ và hàng đợi: bộ nhớ <b>O(V)</b>.", "Each node is queued once and each edge is seen from both ends: <b>O(V + E)</b> time. The map and the queue take <b>O(V)</b> memory."], { done: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi chép một cấu trúc có vòng, hãy giữ bảng <b>gốc → bản sao</b>. Nó vừa là nơi tra cứu, vừa đánh dấu nút đã thăm.", "To copy a structure with cycles, keep a map <b>original → copy</b>. It is the lookup and the visited set in one."], { done: true });
    return { adj, answer, steps };
  },

  draw(st, g, { adj }) {
    const { W } = g, n = adj.length, wide = W >= 700, pw = wide ? Math.min(330, W * .335) : W / 2 - 5, ph = wide ? 250 : 176, top = 28, cy = top + ph / 2;
    const cx = [wide ? W / 2 - Math.min(370, W * .33) : pw / 2 + 1, wide ? W / 2 + Math.min(370, W * .33) : W - pw / 2 - 1], R = wide ? 84 : 58, d = wide ? 44 : 34;
    const at = (side, v) => { const a = (n === 4 ? -135 : n === 2 ? 180 : -90) + 360 * (v - 1) / n; return n < 2 ? [cx[side], cy] : [cx[side] + R * Math.cos(a * Math.PI / 180), cy + (n === 3 || n === 5 ? 5 : 0) + R * Math.sin(a * Math.PI / 180)]; };
    const line = (key, [x1, y1], [x2, y2], o) => { const l = Math.hypot(x2 - x1, y2 - y1), p = d / 2 + 3, ux = (x2 - x1) / l, uy = (y2 - y1) / l; g.line(key, x1 + ux * p, y1 + uy * p, x2 - ux * p, y2 - uy * p, o); };
    g.text("lab0", cx[0], 12, ["đồ thị gốc", "original"], { c: "ink", bold: true });
    g.text("lab1", cx[1], 12, ["bản sao", "copy"], { c: "g2", bold: true });
    g.box("pan0", cx[0], cy, pw, ph, { layer: 0, r: 12 });
    g.box("pan1", cx[1], cy, pw, ph, { layer: 0, r: 12, c: "g2", dash: !st.done, fill: "none" });
    if (!n) { g.text("none0", cx[0], cy, "null", { size: 18 }); if (st.done || st.part === 2) g.text("none1", cx[1], cy, "null", { size: 18, c: "g2", bold: true }); }

    const now = st.now || [];
    adj.forEach((r, k) => r.forEach((w) => { if (w > k + 1) { const hot = (st.cur === k + 1 && now.includes(w)) || (st.cur === w && now.includes(k + 1)); line(`e${k + 1}-${w}`, at(0, k + 1), at(0, w), { c: hot ? "red" : "soft", w: hot ? 4 : 2 }); } }));
    adj.forEach((_, k) => {
      const v = k + 1, [x, y] = at(0, v), cur = st.cur === v, has = st.made.includes(v), hand = st.given && v === 1;
      g.box("o" + v, x, y, d, d, { t: String(v), r: d / 2, c: cur || hand ? "red" : has ? "g2" : now.includes(v) ? "red" : "line", on: cur || hand || now.includes(v), fill: cur || has ? "tint" : "pane", pop: cur });
    });

    const copy = (key, v, x, y, o) => g.box(key, x, y, d, d, { t: v + "'", r: 6, c: "g2", fill: "tint", ...o });
    if (st.goal) adj.forEach((r, k) => { copy("c" + (k + 1), k + 1, ...at(1, k + 1), { dash: true, dim: .55, fill: "none" }); r.forEach((w) => { if (w > k + 1) line(`h${k + 1}-${w}`, at(1, k + 1), at(1, w), { c: "g2", dash: true, dim: true }); }); });
    if (st.shallow) {
      const p = [cx[1], cy];
      copy("c1", 1, ...p, { on: true });
      adj[0].forEach((w) => line("s" + w, p, at(0, w), { c: "red", arrow: true, dash: true }));
    }
    if (st.endless) {
      const sx = pw * .24, sy = ph / 3.6, P = (i) => [cx[1] + (i % 2 ? sx : -sx), cy + (Math.floor(i / 2) - 1) * sy - 12];
      st.endless.forEach((v, i) => { copy("x" + i, v, ...P(i), { on: false, dim: 1 - i * .13 }); if (i) line("xl" + i, P(i - 1), P(i), { c: "red", arrow: true }); });
      g.text("xend", cx[1] + sx, cy + 1.36 * sy + 4, "...", { c: "red", bold: true, size: 18 });
    }
    if (!st.goal && !st.shallow && !st.endless) {
      st.links.forEach(([a, b]) => { const hot = a === st.cur && now.includes(b); line(`h${a}-${b}`, at(1, a), at(1, b), { c: hot ? "red" : "g0", arrow: true, w: hot ? 4 : 2, layer: hot ? 1 : 0 }); });
      st.made.forEach((v) => copy("c" + v, v, ...at(1, v), { on: v === st.fresh || v === st.cur || now.includes(v), pop: v === st.fresh, from: at(0, v), layer: 2 }));
    }

    // The map: a column between the two graphs, or a row under them on a phone. The queue goes below.
    const under = top + ph, cell = 30, show = st.part > 1 || st.goal === undefined && st.part === 2;
    const mapY = wide ? 12 : under + 20, qy = wide ? under + 34 : under + 100;
    if (show && n) {
      g.text("map", wide ? W / 2 : 2, mapY, ["sổ: gốc → bản sao", "map: original → copy"], { c: "g2", bold: true, a: wide ? "middle" : "start" });
      const step = wide ? Math.min(38, ph / n) : (W - 2) / Math.max(n, 5);
      for (let k = 0; k < n; k++) {
        const v = st.made[k], x = wide ? W / 2 : 1 + step * (k + .5), y = wide ? top + 20 + k * step : under + 52, hot = v !== undefined && (now.includes(v) || v === st.fresh), w = wide ? 96 : step - 5;
        g.box("m" + k, x, y, w, cell, { t: v === undefined ? "" : `${v} → ${v}'`, size: wide ? 17 : 15, c: v === undefined ? "line" : hot ? "red" : "g2", on: hot, dash: v === undefined, fill: v === undefined ? "none" : "tint" });
      }
      const x0 = wide ? W / 2 - 30 : 76, waiting = st.queue;
      g.text("ql", wide ? x0 - 12 : 2, qy, ["hàng đợi", "queue"], { c: "g1", bold: true, a: wide ? "end" : "start" });
      waiting.forEach((v, i) => g.box("q" + v, x0 + 18 + i * 38, qy, 32, cell, { t: String(v), size: 16, r: 15, c: "g1", fill: "tint", on: i === 0 }));
      if (!waiting.length) g.text("qe", x0 + 4, qy, ["trống", "empty"], { a: "start" });
    }
    g.text("floor", 0, qy + 8, "");
  },
};
