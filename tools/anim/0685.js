const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 685, Redundant Connection II. Arrows of a directed graph are checked for a node with two parents, then joined one by one with union-find until the guilty arrow is found. Viewers play, pause, step or scrub, switch language, change speed and try random graphs. It reads like a graph algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 1], [3, 1], [4, 2], [1, 4]]] },
    two: { name: ["Chỉ có hai cha", "Two parents only"], input: [[[1, 2], [1, 3], [3, 4], [2, 3], [4, 5]]] },
    ring: { name: ["Chỉ có vòng", "Cycle only"], input: [[[1, 2], [2, 3], [3, 4], [4, 1], [1, 5]]] },
  },
  random() {
    const pick = (n) => Math.floor(Math.random() * n), n = 4 + pick(3), names = Array.from({ length: n }, (_, i) => i + 1).sort(() => Math.random() - .5);
    const edges = names.slice(1).map((v, i) => [names[Math.max(0, i - pick(3))], v]);
    let e;
    do e = [1 + pick(n), 1 + pick(n)]; while (e[0] === e[1] || edges.some(([u, v]) => u === e[0] && v === e[1]));
    return [[...edges, e].sort(() => Math.random() - .5)];
  },
  code: [
    "for u, v in edges:",
    "    if parent_of[v]:",
    ["        first, second = [parent_of[v], v], [u, v]   # v có hai cha", "        first, second = [parent_of[v], v], [u, v]   # v has two parents"],
    "    else:",
    "        parent_of[v] = u",
    "for u, v in edges:",
    "    if [u, v] == second: continue",
    ["    if find(u) == find(v):                          # khép vòng", "    if find(u) == find(v):                          # closes a cycle"],
    "        return first or [u, v]",
    "    root[find(v)] = find(u)",
    "return second",
  ],

  record([edges]) {
    const n = edges.length, steps = [], show = (e) => `${e[0]}→${e[1]}`, all = edges.map((_, i) => i);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, hot: -1, gone: [], used: all, pair: [], ring: [], bad: [], ...extra });
    const isTree = (skip) => {
      const kids = Array.from({ length: n + 1 }, () => []), par = Array(n + 1).fill(0);
      for (const i of all) if (i !== skip) { const [u, v] = edges[i]; if (par[v]) return false; par[v] = u; kids[u].push(v); }
      const roots = par.map((p, v) => v && !p ? v : 0).filter(Boolean), seen = new Set(roots);
      if (roots.length !== 1) return false;
      for (const x of seen) kids[x].forEach((y) => seen.add(y));
      return seen.size === n;
    };
    const valid = all.filter(isTree), last = valid[valid.length - 1];

    // Which nodes break the rule, and how.
    const into = (v) => all.filter((i) => edges[i][1] === v), twice = edges.map((e) => e[1]).find((v) => into(v).length > 1);
    push(0, ["Một cái cây bị thêm một mũi tên", "A tree with one arrow too many"], [`Ban đầu là một <b>cây có gốc</b> ${n} nút, mũi tên đi từ cha xuống con. Ai đó thêm một mũi tên, nên giờ có ${n} mũi tên. Hãy tìm mũi tên cần bỏ.`, `It was a <b>rooted tree</b> of ${n} nodes, with arrows from parent to child. Someone added one arrow, so now there are ${n}. Find the one to remove.`]);
    push(0, ["Cây đúng phải thế nào?", "What makes a proper tree?"], twice ? [`Gốc không có cha, mọi nút khác có <b>đúng một cha</b>, và từ gốc đi tới được mọi nút. Ở đây nút ${twice} có tới <b>hai mũi tên đi vào</b>.`, `The root has no parent, every other node has <b>exactly one</b>, and the root reaches every node. Here node ${twice} has <b>two arrows coming in</b>.`] : [`Gốc không có cha, mọi nút khác có <b>đúng một cha</b>, và từ gốc đi tới được mọi nút. Ở đây nút nào cũng có cha, nên <b>không còn gốc</b>.`, `The root has no parent, every other node has <b>exactly one</b>, and the root reaches every node. Here every node has a parent, so there is <b>no root</b>.`], { bad: twice ? [twice] : [], ring: twice ? into(twice) : [] });
    push(0, [`Đáp án: bỏ ${show(edges[last])}`, `Answer: remove ${show(edges[last])}`], valid.length > 1 ? [`Bỏ ${valid.map((i) => show(edges[i])).join(" hoặc ")} đều ra cây. Đề yêu cầu chọn mũi tên <b>đứng sau cùng trong danh sách</b>: ${show(edges[last])}.`, `Removing ${valid.map((i) => show(edges[i])).join(" or ")} leaves a tree. The problem wants the one that <b>comes last in the list</b>: ${show(edges[last])}.`] : [`Chỉ có mũi tên này bỏ đi thì phần còn lại mới là cây. Làm sao tìm ra nó thật nhanh?`, `This is the only arrow whose removal leaves a tree. How do we find it fast?`], { gone: [last] });

    push(1, ["Cách thử từng mũi tên", "Try every arrow"], [`Bỏ thử từng mũi tên rồi duyệt lại cả ${n} nút: ${n} × ${n} = <b>${n * n}</b> lượt. Với 1000 mũi tên là <b>1 000 000</b> lượt.`, `Remove each arrow in turn and walk all ${n} nodes again: ${n} × ${n} = <b>${n * n}</b> visits. With 1000 arrows that is <b>1,000,000</b>.`], { gone: [0] });
    {
      const root = Array.from({ length: n + 1 }, (_, i) => i), find = (x) => root[x] === x ? x : find(root[x]);
      const w = all.find((i) => { const [a, b] = edges[i].map(find); if (a === b) return true; root[a] = b; return false; });
      push(1, ["Quên chiều mũi tên là sai", "Ignoring direction goes wrong"], valid.includes(w) && w === last
        ? [`Coi mũi tên như dây nối thường, bỏ dây đầu tiên khép vòng: ${show(edges[w])}. Lần này trúng, nhưng với 2→1, 3→1, 4→2, 1→4 thì cách này bỏ 1→4, để lại nút 1 vẫn <b>hai cha</b>.`, `Treat arrows as plain strings and drop the first one that closes a loop: ${show(edges[w])}. Right this time, but on 2→1, 3→1, 4→2, 1→4 it drops 1→4 and node 1 still has <b>two parents</b>.`]
        : valid.includes(w) ? [`Coi mũi tên như dây nối thường, bỏ dây đầu tiên khép vòng: ${show(edges[w])}. Phần còn lại là cây, nhưng ${show(edges[last])} <b>đứng sau hơn</b> trong danh sách.`, `Treat arrows as plain strings and drop the first one that closes a loop: ${show(edges[w])}. That leaves a tree, but ${show(edges[last])} <b>comes later</b> in the list.`]
        : [`Coi mũi tên như dây nối thường, bỏ dây đầu tiên khép vòng: ${show(edges[w])}. Nhưng nút ${twice} <b>vẫn có hai cha</b>, nên chưa phải cây.`, `Treat arrows as plain strings and drop the first one that closes a loop: ${show(edges[w])}. But node ${twice} <b>still has two parents</b>, so it is not a tree.`], { gone: [w], bad: w === last || valid.includes(w) ? [] : [twice] });
    }

    push(2, ["Mũi tên thừa chỉ gây hai kiểu lỗi", "The extra arrow does only two kinds of harm"], ["Hoặc một nút có <b>hai cha</b>, hoặc các mũi tên chạy thành <b>vòng</b>, hoặc cả hai. Ta kiểm tra lần lượt: trước hết tìm nút hai cha.", "Either some node gets <b>two parents</b>, or the arrows run in a <b>cycle</b>, or both. We check them in turn, starting with two parents."]);
    const parent = Array(n + 1).fill(0);
    let first = -1, second = -1;
    edges.forEach(([u, v], i) => {
      const old = parent[v];
      if (old) { first = all.find((k) => edges[k][0] === old && edges[k][1] === v); second = i; } else parent[v] = u;
      const now = { hot: i, used: all.slice(0, i + 1), parent: [...parent] };
      if (old) push(2, [`Nút ${v} đã có cha rồi!`, `Node ${v} already has a parent!`], [`Cha cũ là ${old}, giờ lại thêm ${u}. Một trong hai mũi tên này phải bỏ: gọi ${show(edges[first])} là <b>first</b>, ${show(edges[i])} là <b>second</b>.`, `Its parent is ${old}, and now ${u} claims it too. One of these two arrows must go: call ${show(edges[first])} <b>first</b> and ${show(edges[i])} <b>second</b>.`], { ...now, pair: [first, second], bad: [v], lines: [0, 1, 2] });
      else push(2, [`${show([u, v])}: ghi cha của ${v}`, `${show([u, v])}: note the parent of ${v}`], [`Nút ${v} chưa có cha, nên ghi cha của ${v} là <b>${u}</b>.`, `Node ${v} has no parent yet, so write down <b>${u}</b> as its parent.`], { ...now, pair: first >= 0 ? [first, second] : [], lines: [0, 3, 4] });
    });
    const pair = first >= 0 ? [first, second] : [], skip = second >= 0 ? [second] : [];
    const root = Array.from({ length: n + 1 }, (_, i) => i), find = (x) => { while (root[x] !== x) x = root[x] = root[root[x]]; return x; };
    const sets = () => { const by = new Map(); for (let v = 1; v <= n; v++) { const r = find(v); by.set(r, [...(by.get(r) || []), v]); } return [...by.values()]; };
    const used = [];
    push(2, second >= 0 ? [`Thử bỏ ${show(edges[second])}`, `Try leaving out ${show(edges[second])}`] : ["Không nút nào có hai cha", "No node has two parents"], second >= 0
      ? ["Bỏ <b>second</b>, vì nó đứng sau trong danh sách. Rồi nối lại từng mũi tên còn lại. Lúc đầu mỗi nút là một nhóm riêng.", "Leave out <b>second</b>, because it comes later in the list. Then add the other arrows back one by one. At first each node is its own group."]
      : ["Vậy lỗi chắc chắn là một <b>vòng</b>. Nối lại từng mũi tên để xem mũi tên nào khép vòng. Lúc đầu mỗi nút là một nhóm riêng.", "So the harm must be a <b>cycle</b>. Add the arrows back one by one to see which one closes it. At first each node is its own group."], { used: [], gone: skip, pair, sets: sets(), lines: [5, 6] });
    let answer = null, ring = [];
    for (const i of all) {
      if (i === second) continue;
      const [u, v] = edges[i], a = find(u), b = find(v);
      if (a === b) {
        answer = first >= 0 ? first : i;
        const seen = [i];
        for (let x = u; x !== v;) { const k = all.find((q) => q !== second && edges[q][1] === x); seen.push(k); x = edges[k][0]; }
        ring = seen;
        push(2, [`${show([u, v])} khép một vòng!`, `${show([u, v])} closes a cycle!`], [`${u} và ${v} <b>đã ở cùng nhóm</b>, thêm mũi tên này là chạy vòng tròn mãi, qua ${seen.length} nút.`, `${u} and ${v} are <b>already in one group</b>, so this arrow makes an endless loop through ${seen.length} nodes.`], { hot: i, used: [...used, i], gone: skip, pair, sets: sets(), ring, lines: [5, 7] });
        break;
      }
      const was = sets().filter((s) => s.includes(u) || s.includes(v)).map((s) => `{${s.join(", ")}}`);
      root[b] = a; used.push(i);
      push(2, [`${show([u, v])}: gộp hai nhóm`, `${show([u, v])}: merge two groups`], [`Hai nhóm ${was.join(" và ")} khác nhau, nên không có vòng. Gộp thành <b>một nhóm</b>.`, `${was.join(" and ")} are different groups, so there is no cycle. Merge them into <b>one group</b>.`], { hot: i, used: [...used], gone: skip, pair, sets: sets(), lines: [5, 7, 9] });
    }
    if (answer !== null && first >= 0) push(2, ["Bỏ second mà vẫn còn vòng", "Without second, the cycle remains"], [`Vậy bỏ ${show(edges[second])} không cứu được cây. Thủ phạm là mũi tên kia: <b>first = ${show(edges[first])}</b>. Nó nằm ngay trên vòng.`, `So leaving out ${show(edges[second])} does not save the tree. The other arrow is guilty: <b>first = ${show(edges[first])}</b>. It lies on the cycle.`], { hot: first, used: [...used, ring[0]], gone: skip, pair, sets: sets(), ring, lines: [7, 8] });
    else if (answer !== null) push(2, ["Bỏ mũi tên khép vòng", "Remove the arrow that closes it"], [`Bỏ mũi tên nào trên vòng cũng hết vòng, nhưng ${show(edges[answer])} <b>đứng sau cùng</b> trong số đó, nên nó là đáp án.`, `Removing any arrow of the cycle breaks it, but ${show(edges[answer])} <b>comes last</b> among them, so it is the answer.`], { hot: answer, used: [...used, answer], ring, sets: sets(), lines: [7, 8] });
    else { answer = second; push(2, ["Không còn vòng nào", "No cycle is left"], [`Bỏ <b>second</b> xong thì mọi nút gộp thành một nhóm, không có vòng. Vậy thủ phạm là ${show(edges[second])}.`, `With <b>second</b> left out, all nodes merge into one group without a cycle. So ${show(edges[second])} is the one to remove.`], { used: [...used], gone: skip, pair, sets: sets(), lines: [10] }); }
    if (answer !== last) throw new Error("recorded run differs from trying every edge");

    push(3, [`Bỏ ${show(edges[answer])}`, `Remove ${show(edges[answer])}`], [`Phần còn lại là một cây: một gốc, mỗi nút khác đúng một cha. Đáp án là <b>[${edges[answer].join(", ")}]</b>.`, `What remains is a tree: one root, and exactly one parent for every other node. The answer is <b>[${edges[answer].join(", ")}]</b>.`], { gone: [answer] });
    push(3, ["Chi phí", "Cost"], ["Hai lượt đi qua danh sách, mỗi lần gộp nhóm gần như tức thì: thời gian <b>O(n · α(n))</b>, coi như tuyến tính. Bộ nhớ <b>O(n)</b>.", "Two passes over the list, and each merge is almost instant: <b>O(n · α(n))</b> time, practically linear. <b>O(n)</b> memory."], { gone: [answer] });
    push(3, ["Điều nên nhớ", "What to remember"], ["Liệt kê các <b>kiểu hỏng</b> trước: hai cha hay vòng. Rồi thử bỏ một nghi phạm: nếu vẫn hỏng thì nghi phạm kia có lỗi.", "First list the <b>ways it can break</b>: two parents or a cycle. Then leave out one suspect: if it is still broken, the other suspect is guilty."], { gone: [answer] });

    // Layout: the tree without the answer; the extra arrow is drawn as a curve.
    const kids = Array.from({ length: n + 1 }, () => []), has = new Set();
    all.forEach((i) => { if (i !== answer) { kids[edges[i][0]].push(edges[i][1]); has.add(edges[i][1]); } });
    const spot = {};
    let slot = 0, deep = 0;
    const lay = (v, d) => { deep = Math.max(deep, d); const xs = kids[v].map((k) => lay(k, d + 1)); const x = xs.length ? (xs[0] + xs[xs.length - 1]) / 2 : slot++; spot[v] = [x, d]; return x; };
    for (let v = 1; v <= n; v++) if (!has.has(v)) lay(v, 0);
    return { edges, n, spot, slots: slot, deep, extra: answer, answer: edges[answer], steps };
  },

  draw(st, g, { edges, n, spot, slots, deep, extra }) {
    const { W } = g, side = W >= 640, r = side ? 23 : 18, areaW = side ? W * .52 : W, x0 = 0;
    // The arrows in the order of the input.
    const cw = side ? Math.min(74, (W * .46) / n) : Math.min(62, (W - 2) / n), lx = side ? W * .73 : W / 2, ly = side ? 62 : 38;
    g.text("lt", lx, ly - 30, ["danh sách mũi tên, theo thứ tự", "the arrows, in input order"], { size: 14 });
    edges.forEach(([u, v], i) => {
      const gone = st.gone.includes(i), hot = st.hot === i, two = st.pair.includes(i), ring = st.ring.includes(i), used = st.used.includes(i);
      g.box("e" + i, lx + (i - (n - 1) / 2) * cw, ly, cw - 6, 32, { t: `${u}→${v}`, size: side ? 17 : 15, c: gone || hot || ring ? "red" : two ? "g1" : used ? "g0" : "line", fill: used && !gone ? "tint" : "none", on: hot, dash: gone, dim: !used && !gone && !two && .6 });
      if (two) g.text("en" + i, lx + (i - (n - 1) / 2) * cw, ly + 27, st.pair[0] === i ? "first" : "second", { size: 14, c: "g1", bold: true });
      else if (gone) g.text("en" + i, lx + (i - (n - 1) / 2) * cw, ly + 27, ["bỏ", "out"], { size: 14, c: "red", bold: true });
    });
    // The graph.
    const top = side ? 34 : ly + 62, gap = side ? 72 : Math.min(66, 230 / Math.max(deep, 1)), pitch = Math.min(side ? 120 : 92, (areaW - 2 * r - 90) / Math.max(slots - 1, 1));
    const P = (v) => [x0 + areaW / 2 + (spot[v][0] - (slots - 1) / 2) * pitch, top + spot[v][1] * gap];
    const [eu, ev] = edges[extra], curve = (b) => { const [x1, y1] = P(eu), [x2, y2] = P(ev), dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy); return [(x1 + x2) / 2 + dy / len * b * 2, (y1 + y2) / 2 - dx / len * b * 2]; };
    const near = (b) => {
      const [cx, cy] = curve(b), [x1, y1] = P(eu), [x2, y2] = P(ev);
      let low = 99;
      for (let t = .1; t < .95; t += .05) {
        const x = (1 - t) ** 2 * x1 + 2 * t * (1 - t) * cx + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * t * (1 - t) * cy + t * t * y2;
        if (x < x0 + 6 || x > x0 + areaW - 6 || y < top - r) low = Math.min(low, 0);
        for (let v = 1; v <= n; v++) if (v !== eu && v !== ev) low = Math.min(low, Math.hypot(P(v)[0] - x, P(v)[1] - y));
      }
      return low;
    };
    const tight = edges.some(([a, b], i) => i !== extra && a === ev && b === eu) || spot[eu][0] === spot[ev][0], tries = (tight ? [26, -26, 40, -40] : [0, 16, -16, 26, -26, 40, -40]).concat(55, -55, 70, -70), bend = tries.find((b) => near(b) > r + 9) ?? tries.reduce((a, b) => near(b) > near(a) ? b : a);
    edges.forEach(([u, v], i) => {
      const [x1, y1] = P(u), [x2, y2] = P(v), [cx, cy] = i === extra ? curve(bend) : [(x1 + x2) / 2, (y1 + y2) / 2];
      const a = Math.atan2(cy - y1, cx - x1), b = Math.atan2(cy - y2, cx - x2), gone = st.gone.includes(i), hot = st.hot === i || st.ring.includes(i), used = st.used.includes(i), two = st.pair.includes(i);
      g.line("a" + i, x1 + Math.cos(a) * (r + 2), y1 + Math.sin(a) * (r + 2), x2 + Math.cos(b) * (r + 4), y2 + Math.sin(b) * (r + 4), { arrow: true, bend: i === extra ? bend : 0, c: gone || hot ? "red" : two ? "g1" : used ? "g0" : "line", w: hot ? 4 : 2.5, dash: gone, dim: !used && !gone && !two });
    });
    const hotNodes = st.hot >= 0 ? edges[st.hot] : [];
    for (let v = 1; v <= n; v++) {
      const bad = st.bad.includes(v), hot = hotNodes.includes(v);
      g.box("n" + v, ...P(v), 2 * r, 2 * r, { t: String(v), r, size: side ? 20 : 17, c: bad || hot ? "red" : "soft", fill: bad ? "tint" : "pane", on: bad || hot, edge: 2 });
    }
    // Helper: the parents noted so far, or the groups of the union-find.
    const hy = side ? 168 : top + deep * gap + r + 40, tw = side ? 40 : 32;
    if (st.parent) {
      const pw = side ? 52 : Math.min(46, (W - 50) / n), left = lx - (pw * n + 44) / 2;
      g.text("pt", left, hy + 2, ["nút", "node"], { size: 14, a: "start" });
      g.text("pp", left, hy + 32, ["cha", "parent"], { size: 14, a: "start" });
      for (let v = 1; v <= n; v++) {
        const x = left + 54 + (v - .5) * (pw - 1.5), now = st.hot >= 0 && edges[st.hot][1] === v;
        g.text("pv" + v, x, hy + 2, String(v), { size: 15, c: now ? "red" : "soft", bold: now });
        g.box("pb" + v, x, hy + 32, pw - 8, 30, { t: st.parent[v] ? String(st.parent[v]) : "", size: 16, c: now ? "red" : st.parent[v] ? "g0" : "line", on: now, fill: st.parent[v] ? "tint" : "none" });
      }
    } else if (st.sets) {
      g.text("st", lx, hy - 4, ["các nhóm đã nối với nhau", "groups joined so far"], { size: 14 });
      const wide = n * tw + st.sets.length * 14 - 6;
      let x = lx - wide / 2;
      st.sets.forEach((s) => {
        const w = s.length * tw + 8, on = s.some((v) => hotNodes.includes(v));
        g.box("g" + s[0], x + w / 2, hy + 30, w, tw + 8, { c: on ? "red" : "g2", fill: "none", r: 10, on, edge: 1.5 });
        s.forEach((v, k) => g.box("m" + v, x + 4 + (k + .5) * tw, hy + 30, tw - 6, tw - 6, { t: String(v), size: 16, r: 14, c: "g2", fill: "tint" }));
        x += w + 6;
      });
    }
    g.text("floor", 0, Math.max(hy + 46, top + deep * gap + r - 4), "");
  },
};
