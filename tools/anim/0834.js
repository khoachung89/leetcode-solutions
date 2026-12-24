const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 834, Sum of Distances in Tree. It shows the distances from one node on the tree, why a new search from every node wastes work, how subtree sizes and sums are built bottom-up, and how moving the root across one edge brings one side closer and pushes the other side farther. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [6, [[0, 1], [0, 2], [2, 3], [2, 4], [2, 5]]] },
    deep: { name: ["Cây 8 node", "Tree with 8 nodes"], input: [8, [[0, 3], [0, 1], [1, 4], [1, 2], [2, 5], [2, 7], [3, 6]]] },
    path: { name: ["Cây là một đường thẳng", "The tree is one line"], input: [5, [[0, 1], [1, 2], [2, 3], [3, 4]]] },
  },
  random() {
    const R = (k) => Math.floor(Math.random() * k);
    for (;;) {
      const n = 4 + R(5), names = Array.from({ length: n - 1 }, (_, i) => i + 1), depth = [0], kids = Array(n).fill(0), edges = [];
      for (let i = names.length - 1; i > 0; i--) { const j = R(i + 1); [names[i], names[j]] = [names[j], names[i]]; }
      names.unshift(0);
      for (let i = 1; i < n; i++) { const p = R(i); depth[i] = depth[p] + 1; kids[p]++; edges.push(R(2) ? [names[p], names[i]] : [names[i], names[p]]); }
      if (Math.max(...depth) <= 3 && kids.filter((k) => !k).length <= 4) return [n, edges];
    }
  },
  code: [
    ["# order: đi từ gốc 0, cha ghi trước con", "# order: walk from root 0, parents first"],
    "size, down = [1] * n, [0] * n",
    ["for u in reversed(order):        # con trước cha", "for u in reversed(order):        # children first"],
    "    p = parent[u]",
    "    if p != -1:",
    "        size[p] += size[u]",
    "        down[p] += down[u] + size[u]",
    "ans[0] = down[0]",
    ["for u in order:                  # cha trước con", "for u in order:                  # parents first"],
    "    p = parent[u]",
    "    if p != -1:",
    ["        # size[u] node gần hơn 1, còn lại xa hơn 1", "        # size[u] nodes get 1 closer, the rest 1 farther"],
    "        ans[u] = ans[p] - size[u] + (n - size[u])",
  ],

  record([n, edges]) {
    const steps = [], adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
    const parent = Array(n).fill(-1), depth = Array(n).fill(0), kids = Array.from({ length: n }, () => []), order = [], stack = [0], seen = new Set([0]);
    while (stack.length) {
      const u = stack.pop();
      order.push(u);
      for (const v of adj[u]) if (!seen.has(v)) { seen.add(v); parent[v] = u; depth[v] = depth[u] + 1; kids[u].push(v); stack.push(v); }
    }
    // Place the tree: leaves take the next column, a parent sits in the middle of its children.
    const X = Array(n).fill(0);
    let leaves = 0;
    const lay = (u) => { if (!kids[u].length) X[u] = leaves++; else { kids[u].forEach(lay); X[u] = (X[kids[u][0]] + X[kids[u].at(-1)]) / 2; } };
    lay(0);
    const under = (u) => [u, ...kids[u].flatMap(under)];
    const far = (s) => { const d = { [s]: 0 }, q = [s]; for (const u of q) for (const v of adj[u]) if (!(v in d)) { d[v] = d[u] + 1; q.push(v); } return d; };
    const total = (d) => Object.values(d).reduce((a, b) => a + b, 0), adds = (d, me) => Object.keys(d).filter((k) => k != me).map((k) => d[k]).join(" + ") || "0";

    const size = Array(n).fill(null), down = Array(n).fill(null), ans = Array(n).fill(null);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, size: [...size], down: [...down], ans: [...ans], dist: {}, col: {}, ...extra });
    const paint = (nodes, c) => Object.fromEntries(nodes.map((k) => [k, c]));
    const nodes = (k) => [`${k} node`, `${k} node${k > 1 ? "s" : ""}`];

    /* 1. the problem */
    const d0 = far(0), next = kids[0].slice().sort((a, b) => under(b).length - under(a).length)[0];
    push(0, ["Cây và khoảng cách", "A tree and its distances"], [`Cây có ${nodes(n)[0]}, đánh số từ 0. Khoảng cách giữa hai node là <b>số cạnh</b> trên đường nối chúng.`, `The tree has ${nodes(n)[1]}, numbered from 0. The distance between two nodes is the <b>number of edges</b> on the way between them.`]);
    push(0, ["Đứng ở node 0, cộng mọi khoảng cách", "Stand at node 0, add every distance"], [n > 1 ? `Con số bên cạnh mỗi node là khoảng cách tới node 0. Cộng lại: ${adds(d0, 0)} = <b>${total(d0)}</b>.` : "Chỉ có một node, không có node nào khác để tới. Tổng là <b>0</b>.", n > 1 ? `The number beside each node is its distance to node 0. Together: ${adds(d0, 0)} = <b>${total(d0)}</b>.` : "There is only one node and nowhere else to go. The sum is <b>0</b>."], { root: 0, dist: d0 });
    push(0, ["Phải tính cho mọi node", "Do it for every node"], ["Đề hỏi tổng này khi đứng ở <b>từng node</b>. Bảng ans cần một số cho mỗi node.", "The task wants this sum for <b>each node</b> we could stand at. The table ans needs one number per node."], { ask: true });

    /* 2. the trap */
    push(1, ["Cách đầu tiên: tìm lại từ từng node", "First idea: search again from each node"], [`Từ node 0, đi loang ra (BFS) qua cả ${nodes(n)[0]} rồi cộng: ${total(d0)}.`, `From node 0, spread out (BFS) over ${n > 1 ? "all " : ""}${nodes(n)[1]} and add up: ${total(d0)}.`], { root: 0, dist: d0 });
    if (n > 1) {
      const d = far(next);
      push(1, [`Rồi làm lại từ đầu ở node ${next}`, `Then start over at node ${next}`], [`Lại đi qua ${nodes(n)[0]}, được ${total(d)}. Nhưng nhìn kỹ: so với khi đứng ở node 0, mọi khoảng cách chỉ <b>đổi đúng 1</b>. Ta đang làm lại việc cũ.`, `Visit ${nodes(n)[1]} again and get ${total(d)}. But look: compared with node 0, every distance <b>changed by exactly 1</b>. We are redoing old work.`], { root: next, dist: Object.fromEntries(Object.keys(d).map((k) => [k, `${d0[k]}→${d[k]}`])) });
    }
    push(1, ["Lặp lại quá nhiều", "Too much repetition"], [`${n} lần, mỗi lần ${nodes(n)[0]}: ${n} × ${n} = <b>${n * n}</b> lượt thăm. Với 30.000 node là <b>900 triệu</b> lượt, quá chậm.`, `${n} search${n > 1 ? "es" : ""} over ${nodes(n)[1]}: ${n} × ${n} = <b>${n * n}</b> visit${n > 1 ? "s" : ""}. For 30,000 nodes that is <b>900 million</b>, too slow.`], { ask: true });

    /* 3. the solution */
    if (n > 1) {
      const near = under(next), rest = order.filter((k) => !near.includes(k));
      push(2, ["Chìa khóa: bước qua một cạnh", "The key: step across one edge"], [`Bước từ 0 sang ${next}: ${near.length} node phía ${next} <b>gần thêm 1</b>, ${rest.length} node phía bên kia <b>xa thêm 1</b>. Chỉ cần biết mỗi phía có bao nhiêu node!`, `Step from 0 to ${next}: the ${nodes(near.length)[1]} on the side of ${next} move${near.length > 1 ? "" : "s"} <b>1 closer</b>, the ${nodes(rest.length)[1]} on the other side <b>1 farther</b>. We only need to know how many are on each side!`],
        { root: next, cross: next, col: { ...paint(near, "g2"), ...paint(rest, "g1") }, dist: { ...paint(near, "−1"), ...paint(rest, "+1") }, calc: [{ c: "g2", t: [`gần thêm 1: <strong>${near.length}</strong>`, `1 closer: <strong>${near.length}</strong>`] }, { c: "g1", t: [`xa thêm 1: <strong>${rest.length}</strong>`, `1 farther: <strong>${rest.length}</strong>`] }] });
    }
    push(2, ["Kế hoạch: hai lượt", "The plan: two passes"], ["<b>Lượt 1</b>, từ lá lên gốc: đếm size (số node trong nhánh) và down (tổng khoảng cách trong nhánh). <b>Lượt 2</b>, từ gốc xuống: tính ans.", "<b>Pass 1</b>, leaves to root: find size (nodes in the branch) and down (sum of distances inside the branch). <b>Pass 2</b>, root to leaves: find ans."], { lines: [0, 1] });
    const tips = order.filter((k) => !kids[k].length);
    for (const k of tips) { size[k] = 1; down[k] = 0; }
    push(2, ["Lượt 1: các lá", "Pass 1: the leaves"], [`${tips.length > 1 ? "Mỗi lá" : `Node ${tips[0]}`} chỉ có chính mình trong nhánh: <b>size = 1</b>, <b>down = 0</b>.`, `${tips.length > 1 ? "Each leaf has" : `Node ${tips[0]} has`} only itself in its branch: <b>size = 1</b>, <b>down = 0</b>.`], { col: paint(tips, "g3"), dist: paint(tips, 0), fresh: tips, lines: [1, 2] });
    for (const u of [...order].reverse()) if (kids[u].length) {
      const all = under(u), cs = kids[u];
      size[u] = 1 + cs.reduce((s, c) => s + size[c], 0);
      down[u] = cs.reduce((s, c) => s + down[c] + size[c], 0);
      push(2, [`Lượt 1: gom về node ${u}`, `Pass 1: gather at node ${u}`], [`Đi từ con lên ${u}, mọi node trong nhánh của con <b>xa thêm 1 cạnh</b>. Vì vậy mỗi con góp <b>down + size</b> của nó.`, `Going up from a child to ${u}, every node in that child's branch is <b>1 edge farther</b>. So each child adds its <b>down + size</b>.`], {
        root: u, col: paint(all, "g3"), dist: Object.fromEntries(all.map((k) => [k, depth[k] - depth[u]])), up: cs, fresh: [u], lines: [2, 3, 4, 5, 6],
        calc: [{ c: "g3", t: `size[${u}] = 1 + ${cs.map((c) => size[c]).join(" + ")} = <strong>${size[u]}</strong>` }, { c: "g3", t: `down[${u}] = ${cs.map((c) => cs.length > 1 ? `(${down[c]} + ${size[c]})` : `${down[c]} + ${size[c]}`).join(" + ")} = <strong>${down[u]}</strong>` }] });
    }
    ans[0] = down[0];
    push(2, ["Gốc đã có đáp án", "The root has its answer"], [`Nhánh của gốc là <b>cả cây</b>, nên ans[0] = down[0] = <b>${ans[0]}</b>. Giờ dời chỗ đứng dần xuống dưới.`, `The root's branch is <b>the whole tree</b>, so ans[0] = down[0] = <b>${ans[0]}</b>. Now move our standing point down step by step.`], { root: 0, dist: d0, freshAns: 0, calc: [{ c: "g0", t: `ans[0] = <strong>${ans[0]}</strong>` }], lines: [7] });
    for (const u of order) if (u) {
      const p = parent[u], near = under(u), rest = order.filter((k) => !near.includes(k)), a = far(p), b = far(u);
      ans[u] = ans[p] - size[u] + (n - size[u]);
      if (total(b) !== ans[u]) throw new Error("re-rooting differs from a fresh search");
      push(2, [`Lượt 2: từ ${p} sang ${u}`, `Pass 2: from ${p} to ${u}`], [`size[${u}] = ${size[u]}: ${near.length} node gần thêm 1, ${rest.length} node còn lại xa thêm 1. Lấy ans của cha rồi <b>trừ ${size[u]}, cộng ${n - size[u]}</b>.`, `size[${u}] = ${size[u]}: ${nodes(near.length)[1]} get${near.length > 1 ? "" : "s"} 1 closer, the other ${rest.length} get${rest.length > 1 ? "" : "s"} 1 farther. Take the parent's ans, <b>subtract ${size[u]}, add ${n - size[u]}</b>.`], {
        root: u, cross: u, col: { ...paint(near, "g2"), ...paint(rest, "g1") }, dist: Object.fromEntries(order.map((k) => [k, `${a[k]}→${b[k]}`])), freshAns: u, use: p, lines: [8, 9, 10, 11, 12],
        calc: [{ c: "g0", t: `ans[${u}] = ${ans[p]} − ${size[u]} + ${n - size[u]} = <strong>${ans[u]}</strong>` }] });
    }

    /* 4. the result */
    const low = Math.min(...ans), where = order.filter((k) => ans[k] === low).sort((a, b) => a - b);
    push(3, ["Bảng ans đã đầy", "The table ans is full"], [n > 1 ? `Đứng ở node ${where.join(" hoặc ")} thì tổng nhỏ nhất, ${low}: đó là chỗ nằm <b>giữa cây</b> nhất.` : "Chỉ có một node nên tổng khoảng cách là 0.", n > 1 ? `Node ${where.join(" or ")} has the smallest sum, ${low}: it is the most <b>central</b> place in the tree.` : "There is only one node, so the sum of distances is 0."], { col: paint(where, "g0"), end: true });
    push(3, ["Chi phí", "Cost"], [`Hai lượt, mỗi lượt đi qua mỗi node một lần: thời gian <b>O(n)</b>, bộ nhớ O(n). Với 30.000 node: vài chục nghìn bước thay vì 900 triệu.`, `Two passes, each touching every node once: <b>O(n)</b> time and O(n) memory. For 30,000 nodes: tens of thousands of steps instead of 900 million.`], { end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần đáp án cho <b>mọi gốc</b> của cây? Tính cho một gốc, rồi <b>dời gốc</b> qua từng cạnh và chỉ sửa phần thay đổi.", "Need an answer for <b>every root</b> of a tree? Solve one root, then <b>move the root</b> across each edge and fix only what changes."], { end: true });
    return { answer: ans, steps, n, parent, depth, X, leaves };
  },

  draw(st, g, { n, parent, depth, X, leaves }) {
    const { W } = g, side = W >= 640, deep = Math.max(...depth), d = side ? 46 : 32, bw = side ? 46 : 40;
    const lab = side ? 58 : 46, cw = Math.min(side ? 52 : 38, ((side ? W * .46 : W) - lab) / n), rh = side ? 40 : 26, tableW = lab + n * cw;
    const treeMax = side ? W - tableW - 50 : W, pitch = Math.min(side ? 124 : 84, (treeMax - d - bw - 4) / Math.max(1, leaves - 1)), treeW = (leaves - 1) * pitch + d + bw + 4;
    const gap = side ? Math.min(110, (W - treeW - tableW) / 2) : 0, left = side ? (W - treeW - gap - tableW) / 2 : (W - treeW) / 2;
    const lh = deep ? Math.min(side ? 88 : 58, (side ? 340 : 210) / deep) : 0, top = d / 2 + 8, treeH = deep * lh + d;
    const PX = (k) => left + d / 2 + X[k] * pitch, PY = (k) => top + depth[k] * lh;
    for (let k = 0; k < n; k++) {
      const p = parent[k], c = st.col[k], me = st.root === k;
      if (p >= 0) {
        const hot = st.cross === k || st.up?.includes(k), inside = c && c === st.col[p];
        g.line("e" + k, PX(p), PY(p), PX(k), PY(k), { c: hot ? "red" : inside ? c : "line", w: hot ? 5 : inside ? 4 : 2, dash: st.cross === k });
      }
      g.box("n" + k, PX(k), PY(k), d, d, { t: String(k), size: side ? 20 : 16, r: d / 2, c: me ? "red" : c || "soft", fill: me ? "solid" : c ? "tint" : "pane", on: c || me, edge: 1.5, bold: true });
      if (k in st.dist) g.box("d" + k, PX(k) + d / 2 + 3 + bw / 2, PY(k), bw, side ? 25 : 21, { t: String(st.dist[k]), size: side ? 16 : 14, c: c || "soft", fill: "pane", edge: 1.5, r: 10, layer: 2, bold: true });
    }
    // The table of size, down and ans.
    const tx = side ? left + treeW + gap : (W - tableW) / 2, ty = side ? top - d / 2 + Math.max(0, (treeH - 4 * rh) / 2) : top + treeH - d / 2 + 14;
    const CX = (k) => tx + lab + (k + .5) * cw, RY = (r) => ty + (r + .5) * rh, fs = side ? 17 : 14;
    [["node", null], ["size", st.size], ["down", st.down], ["ans", st.ans]].forEach(([name, row], r) => {
      g.text("r" + r, tx + lab - 10, RY(r), name, { a: "end", size: side ? 16 : 14, c: r ? "ink" : "soft", bold: r === 3 });
      for (let k = 0; k < n; k++) {
        if (!row) { g.text("h" + k, CX(k), RY(r), String(k), { size: fs, c: st.root === k ? "red" : "soft", bold: st.root === k }); continue; }
        const v = row[k], isAns = r === 3, fresh = isAns ? st.freshAns === k : st.fresh?.includes(k), used = isAns ? st.use === k : r === 1 && st.cross === k && st.use !== undefined || st.up?.includes(k), has = v !== null;
        g.box("c" + r + "_" + k, CX(k), RY(r), cw - 4, rh - 4, { t: has ? String(v) : isAns && st.ask ? "?" : "", size: fs, c: fresh ? "red" : used ? isAns ? "g0" : r === 1 && st.cross !== undefined ? "g2" : "g3" : has && isAns ? "g0" : "line", fill: has && isAns ? "tint" : "pane", on: fresh || used, bold: isAns || fresh, r: 4 });
      }
    });
    g.text("floor", 0, Math.max(top + treeH, ty + 4 * rh), "");
  },
};
