const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 40, Combination Sum II. Number tiles move into a bar as long as the target, a decision tree grows beside it, and equal numbers at the same position are skipped so that no combination repeats. Viewers play, pause, step or scrub, switch language, change speed and try random inputs. It reads like a backtracking visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 2, 1, 2], 5] },
    more: { name: ["Nhiều nhánh hơn", "More branches"], input: [[4, 3, 1, 1, 3], 5] },
    same: { name: ["Toàn số giống nhau", "All the same"], input: [[2, 2, 2, 2], 4] },
  },
  random() {
    for (;;) {
      const n = 4 + Math.floor(Math.random() * 3), a = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 6)), target = 5 + Math.floor(Math.random() * 6), T = this.grow([...a].sort((x, y) => x - y), target);
      if (new Set(a).size < n && T.leaves >= 4 && T.leaves <= 8 && T.depth <= 4) return [a, target];
    }
  },
  code: [
    "candidates.sort()",
    "def backtrack(start, remaining):",
    "    if remaining == 0:",
    "        result.append(path[:]); return",
    "    for i in range(start, len(candidates)):",
    "        c = candidates[i]",
    "        if c > remaining: break",
    ["        # giá trị này đã thử ở vị trí này", "        # value already tried at this position"],
    "        if i > start and c == candidates[i - 1]: continue",
    "        path.append(c)",
    ["        backtrack(i + 1, remaining - c)  # mỗi số một lần", "        backtrack(i + 1, remaining - c)  # each used once"],
    "        path.pop()",
    "backtrack(0, target)",
  ],

  /* The whole search tree, in visiting order. A node: the index it picked, what is left, its parent. A ghost stands for the equal numbers skipped at that spot. */
  grow(c, target) {
    const nodes = [];
    let leaves = 0, depth = 0;
    const visit = (i, left, up, d) => {
      const node = { id: nodes.length, i, left, up, d, kids: [] };
      nodes.push(node); depth = Math.max(depth, d);
      let k = i + 1;
      if (left > 0) while (k < c.length && c[k] <= left) {
        if (k > i + 1 && c[k] === c[k - 1]) {
          const ghost = { id: nodes.length, i: k, up: node.id, d: d + 1, left: 0, kids: [], ghost: 0, x: leaves++ };
          nodes.push(ghost); node.kids.push(ghost.id);
          while (k < c.length && c[k] === c[k - 1]) { ghost.ghost++; k++; }
        } else node.kids.push(visit(k++, left - c[k - 1], node.id, d + 1));
      }
      node.stop = k;
      node.x = node.kids.length ? (nodes[node.kids[0]].x + nodes[node.kids.at(-1)].x) / 2 : leaves++;
      return node.id;
    };
    visit(-1, target, -1, 0);
    return { nodes, leaves, depth };
  },

  record([given, target]) {
    const order = given.map((v, id) => id).sort((a, b) => given[a] - given[b] || a - b), c = order.map((id) => given[id]), T = this.grow(c, target), steps = [], found = [], n = c.length;
    // Equal numbers get a small index, so that they can be told apart.
    const name = c.map((v, k) => c.filter((w) => w === v).length > 1 ? v + [..."₀₁₂₃₄₅₆₇₈₉"][Math.min(9, k - c.indexOf(v) + 1)] : String(v));
    const pathOf = (id) => { const p = []; for (; id > 0; id = T.nodes[id].up) p.unshift(T.nodes[id].i); return p; }, plus = (p) => p.map((k) => c[k]).join(" + "), named = (p) => p.map((k) => name[k]).join(" + ");
    const hits = T.nodes.filter((x) => x.id && !x.left && !x.ghost).map((x) => pathOf(x.id)), real = T.nodes.filter((x) => x.id && !x.ghost).length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, row: part < 2 ? given.map((v, id) => order.indexOf(id)) : c.map((v, k) => k), found: [...found], ...extra });
    // Every group of positions with the right sum, as if equal numbers were different.
    const groups = [];
    (function pick(k, left, p) { if (!left) { groups.push(p); return; } if (k === n || left < 0) return; pick(k + 1, left - c[k], [...p, k]); pick(k + 1, left, p); })(0, target, []);
    const twin = hits.find((h) => groups.filter((p) => plus(p) === plus(h)).length > 1), copies = twin ? groups.filter((p) => plus(p) === plus(twin)) : [];

    push(0, [`Ghép các số cho đủ ${target}`, `Add numbers up to ${target}`], [`Chọn các số trong danh sách sao cho tổng <b>đúng bằng ${target}</b>. Mỗi thẻ số chỉ được dùng <b>một lần</b>.`, `Pick numbers from the list so that they add up to <b>exactly ${target}</b>. Each tile may be used only <b>once</b>.`], { bars: [[]] });
    push(0, hits.length ? [`Ở đây có ${hits.length} cách`, `Here there ${hits.length === 1 ? "is 1 way" : `are ${hits.length} ways`}`] : ["Ở đây không có cách nào", "Here there is no way"], hits.length ? ["Danh sách có thể có số trùng, nhưng kết quả <b>không được có hai cách ghép giống nhau</b>.", "The list may hold repeated numbers, but the result <b>must not hold the same combination twice</b>."] : [`Không nhóm thẻ nào có tổng ${target}, nên phải trả về <b>danh sách rỗng</b>.`, `No group of tiles adds up to ${target}, so the answer must be an <b>empty list</b>.`], { bars: hits.length ? hits.slice(0, 4) : [[]] });
    push(1, ["Bẫy 1: số trùng sinh ra kết quả trùng", "Trap 1: repeats give repeated answers"], twin ? [`Các số ${c[twin.find((k) => name[k].length > String(c[k]).length)]} là những thẻ khác nhau, nên thử mọi nhóm thẻ thì gặp ${plus(twin)} tới <b>${copies.length} lần</b>.`, `The ${c[twin.find((k) => name[k].length > String(c[k]).length)]}s are different tiles, so trying every group of tiles gives the same answer <b>${copies.length} times</b>: ${plus(twin)}.`] : ["Với danh sách như 1, 1, 6 và tổng 7, hai thẻ số 1 cho ra 1 + 6 <b>hai lần</b>. Chỉ được trả về một.", "With a list like 1, 1, 6 and a sum of 7, the two 1s give 1 + 6 <b>twice</b>. Only one may be returned."], { bars: twin ? copies.slice(0, 3) : [[]], same: !!twin });
    push(1, ["Bẫy 2: tìm hết rồi mới lọc", "Trap 2: find all, filter later"], ["Dùng một tập hợp để lọc thì đúng, nhưng việc thừa vẫn còn: 30 số 1 và tổng 15 có <b>155.117.520</b> nhóm thẻ, mà chỉ là một cách ghép.", "Filtering with a set is correct, but the waste stays: thirty 1s and a sum of 15 give <b>155,117,520</b> groups of tiles for a single combination."], { bars: twin ? copies.slice(0, 3) : [[]], same: !!twin });

    push(2, ["Sắp xếp để số trùng đứng cạnh nhau", "Sort, so equal numbers are neighbours"], ["Chọn từ nhỏ tới lớn, chỉ đi tới. Số lớn hơn phần còn thiếu thì dừng luôn, vì các số sau nó cũng quá lớn.", "Pick from small to large and only move forward. A number larger than what is missing ends the loop: all later ones are too large as well."], { path: [], at: 0, lines: [0, 4, 6] });
    push(2, ["Mỗi vị trí, mỗi giá trị thử một lần", "One try per value at each position"], ["Tại cùng một vị trí của cách ghép, số thứ hai trong hai số bằng nhau <b>chỉ lặp lại</b> kết quả của số thứ nhất. Vậy chỉ thử số đầu tiên, bỏ qua các bản sao.", "At one position of the combination, the second of two equal numbers can <b>only repeat</b> what the first one found. So try the first and skip its copies."], { path: [], at: 0, lines: [7, 8] });
    let last = 0, told = false;
    for (const node of T.nodes) if (node.id) {
      const parent = T.nodes[node.up], back = parent.id !== last;
      if (node.ghost) {
        const list = name.slice(node.i, node.i + node.ghost);
        push(2, [`Bỏ qua ${list.join(", ")}`, `Skip ${list.join(", ")}`], [`Lùi về chỗ còn thiếu ${parent.left}. Ở đúng vị trí này đã thử ${name[node.i - 1]} rồi, nên ${list.join(", ")} <b>không cho gì mới</b>.`, `Back where ${parent.left} is missing. ${name[node.i - 1]} was already tried at this very position, so ${list.join(", ")} would give <b>nothing new</b>.`], { path: pathOf(parent.id), at: parent.id, ghost: node.id, skip: [node.i, node.i + node.ghost], lines: [11, 4, 5, 8] });
        last = parent.id;
      } else {
        const v = name[node.i], path = pathOf(node.id), next = node.i + 1, lead = back ? [`Lùi lại rồi thử <b>${v}</b>: `, `Step back and try <b>${v}</b>: `] : [`Thêm <b>${v}</b>: `, `Add <b>${v}</b>: `], view = { path, at: node.id };
        const run = parent.id && node.i === parent.i + 1 && c[node.i] === c[parent.i] ? [` ${v} được phép vì đây là vị trí mới.`, ` ${v} is allowed: this is a new position.`] : ["", ""];
        if (!node.left) {
          found.push(plus(path));
          push(2, path.length > 1 ? [`${plus(path)} = ${target}`, `${plus(path)} = ${target}`] : [`Một mình ${c[node.i]} là đủ`, `${c[node.i]} alone is enough`], [`${lead[0]}thanh <b>vừa đầy</b>. Chép lại cách ghép này.${run[0]}`, `${lead[1]}the bar is <b>exactly full</b>. Save a copy of this combination.${run[1]}`], { ...view, lines: back ? [11, 4, 9, 10, 2, 3] : [9, 10, 2, 3] });
        } else if (!node.kids.length) push(2, [`Còn thiếu ${node.left}: ngõ cụt`, `${node.left} missing: dead end`], next === n ? [`${lead[0]}còn thiếu ${node.left} mà <b>không còn số nào phía sau</b>. Phải lùi lại.${run[0]}`, `${lead[1]}${node.left} still missing and <b>no numbers are left</b> after it. Step back.${run[1]}`] : [`${lead[0]}còn thiếu ${node.left}, mà số tiếp theo là <b>${c[next]}</b>, quá lớn. Phải lùi lại.${run[0]}`, `${lead[1]}${node.left} still missing, but the next number is <b>${c[next]}</b>, too large. Step back.${run[1]}`], { ...view, lines: back ? [11, 4, 9, 10, 6] : [9, 10, 4, 6] });
        else push(2, [`Còn thiếu ${node.left}`, `${node.left} missing`], [`${lead[0]}tổng là ${target - node.left}. Thẻ này đã dùng, nên lượt sau bắt đầu từ thẻ <b>đứng ngay sau nó</b>.${run[0]}`, `${lead[1]}the sum is ${target - node.left}. This tile is used up, so the next turn starts at <b>the tile right after it</b>.${run[1]}`], { ...view, lines: back ? [11, 4, 9, 10] : [4, 5, 9, 10] });
        last = node.id;
      }
      // Once, show the early stop in a loop that has already tried something.
      if (!told && !node.kids.length && node.id === parent.kids.at(-1) && parent.id && parent.stop < n) {
        told = true;
        push(2, [`${name[parent.stop]} > ${parent.left}: dừng ở đây`, `${name[parent.stop]} > ${parent.left}: stop here`], [`Vẫn thiếu ${parent.left}, mà số tiếp theo là <b>${c[parent.stop]}</b>, quá lớn${parent.stop < n - 1 ? ", các số sau nó cũng không nhỏ hơn" : ""}. Hết lựa chọn, lùi thêm.`, `${parent.left} is missing here and the next number is <b>${c[parent.stop]}</b>, too large${parent.stop < n - 1 ? ", and those after it are no smaller" : ""}. No options left, so step back again.`], { path: pathOf(parent.id), at: parent.id, skip: [parent.stop, n], lines: [4, 5, 6, 11] });
        last = parent.id;
      }
    }
    if (String([...new Set(groups.map(plus))].sort()) !== String([...found].sort())) throw new Error("differs from trying all groups");
    const end = { path: hits[0] || [], at: 0, end: true };
    push(3, found.length ? [`Có ${found.length} cách ghép`, `${found.length} combination${found.length === 1 ? "" : "s"}`] : ["Không có cách nào", "No combination"], found.length ? [`Có ${groups.length} nhóm thẻ đủ tổng, nhưng chỉ ${found.length} cách ghép khác nhau. Ta gặp mỗi cách <b>đúng một lần</b>, nhờ bỏ qua số trùng.`, `${groups.length} group${groups.length === 1 ? " of tiles has" : "s of tiles have"} the right sum, but only ${found.length} combination${found.length === 1 ? " is" : "s are"} different. Skipping repeats lets us meet each <b>exactly once</b>.`] : ["Nhánh nào cũng là ngõ cụt, trả về <b>danh sách rỗng</b>.", "Every branch was a dead end, so return an <b>empty list</b>."], { ...end, lines: [12] });
    push(3, ["Chi phí", "Cost"], [`Mỗi thẻ có hoặc không được chọn, nên xấu nhất là <b>O(2ⁿ · n)</b>. Nhờ dừng sớm và bỏ số trùng, ở đây chỉ đi ${real} nhánh. Bộ nhớ thêm O(n).`, `Each tile is in or out, so the worst case is <b>O(2ⁿ · n)</b>. With early stops and skips we took only ${real} branch${real === 1 ? "" : "es"} here. O(n) extra memory.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Điều kiện là <b>i &gt; start</b>, không phải i &gt; 0: bản sao bị bỏ khi đứng <b>cùng vị trí</b>, nhưng vẫn được dùng ở vị trí sau, như 1 + 1.", "The test is <b>i &gt; start</b>, not i &gt; 0: a copy is skipped at the <b>same position</b>, but it is welcome at the next one, as in 1 + 1."], end);
    return { c, name, target, answer: hits.map((h) => h.map((k) => c[k])), steps, tree: T };
  },

  draw(st, g, { c, name, target, tree }) {
    const { W } = g, side = W >= 640, lw = side ? Math.min(430, W * .42) : W, n = c.length, kinds = [...new Set(c)], COL = ["g0", "g1", "g3", "g4"], hue = (v) => COL[kinds.indexOf(v) % 4], unit = (lw - 6) / target;
    const running = st.path !== undefined, x0 = side && !running ? (W - lw) / 2 : 0, p = Math.min(56, (lw - 74) / n), cx = (q) => x0 + 72 + (q + .5) * p, start = running ? tree.nodes[st.at].i + 1 : 0;
    // The bar, as long as the target. A tile that is used leaves the row and lies in the bar.
    const bar = (key, y, path, tiles) => {
      let s = 0;
      g.box(key + "o", x0 + lw / 2, y, target * unit, 42, { c: "ink", fill: "none", dash: true, r: 5, layer: 0, edge: 2 });
      path.forEach((k, q) => { g.box(tiles ? "c" + k : `${key}b${q}`, x0 + 3 + (s + c[k] / 2) * unit, y, c[k] * unit - 3, 36, { t: name[k], size: 18, bold: true, c: hue(c[k]), fill: "tint", r: 4, edge: 2 }); s += c[k]; });
      if (s < target) g.text(key + "m", x0 + 3 + (s + (target - s) / 2) * unit, y, !s && !running ? [`cần đúng ${target}`, `exactly ${target}`] : (target - s) * unit > 78 ? [`thiếu ${target - s}`, `${target - s} missing`] : target - s, { c: "red", bold: true, size: 15 });
    };
    g.text("cl", x0 + 2, 24, ["Chọn từ", "Pick from"], { a: "start", size: 14, c: "ink", bold: true });
    st.row.forEach((k, q) => {
      const cut = st.skip && k >= st.skip[0] && k < st.skip[1];
      if (running && st.path.includes(k)) { g.box("hole" + k, cx(q), 24, p - 8, 36, { c: "soft", dash: true, fill: "none", layer: 0, dim: .5 }); return; }
      g.box("c" + k, cx(q), 24, p - 8, 36, { t: name[k], size: 18, bold: true, c: cut ? "red" : hue(c[k]), fill: "tint", edge: 2, r: 4, dim: running && !st.end && k < start && .28 });
      if (cut) g.line("x" + k, cx(q) - p / 2 + 8, 38, cx(q) + p / 2 - 8, 10, { c: "red", w: 3, layer: 2 });
    });
    if (!running) {
      st.bars.forEach((b, q) => bar("r" + q, 84 + q * 52, b));
      if (st.same) g.text("sm", x0 + lw / 2, 84 + st.bars.length * 52 - 4, ["thẻ khác nhau, nhưng cùng một cách ghép", "different tiles, but one combination"], { c: "red", bold: true, size: 15 });
    } else bar("r0", 78, st.path, true);
    // The tree, as far as it has been explored.
    const tx = side ? lw + 36 : 0, tw = W - tx, ty = side ? 24 : 134, gap = Math.min(56, (side ? 290 : 226) / Math.max(1, tree.depth)), lp = Math.min(82, tw / tree.leaves), nx = (q) => tx + (tw - lp * tree.leaves) / 2 + (q.x + .5) * lp, ny = (q) => ty + q.d * gap, nw = Math.min(40, lp - 6), low = Math.max(ty + tree.depth * gap + 30, side ? 0 : ty + 3 * 56 + 30);
    if (running) {
      const line = new Set();
      for (let k = st.at; k >= 0; k = tree.nodes[k].up) line.add(k);
      const inside = (k) => tree.nodes[k].kids.length ? inside(tree.nodes[k].kids.at(-1)) : k;
      const until = st.end ? tree.nodes.length : st.ghost ?? (st.skip ? inside(st.at) : st.at);
      for (const q of tree.nodes) if (q.id <= until) {
        const here = (q.id === st.at || q.id === st.ghost) && !st.end, on = line.has(q.id) && !st.end, gone = !!q.ghost, full = q.id && !q.left && !gone, dead = q.id && q.left && !q.kids.length, dim = !on && !full && !here && !st.end && .5;
        if (q.id) g.line("e" + q.id, nx(tree.nodes[q.up]), ny(tree.nodes[q.up]) + 13, nx(q), ny(q) - 14, { c: on ? "red" : gone && here ? "red" : "line", w: on ? 3 : 2, dash: gone });
        g.box("q" + q.id, nx(q), ny(q), q.id ? nw : 74, 27, { t: q.id ? gone && q.ghost > 1 ? c[q.i] + "…" : name[q.i] : [`cần ${target}`, `need ${target}`], size: q.id ? 15 : 14, bold: !gone, c: full ? "g2" : here ? "red" : gone ? "soft" : q.id ? hue(c[q.i]) : "ink", ink: gone ? here ? "red" : "soft" : undefined, fill: full ? "solid" : gone ? "none" : q.id ? "tint" : "pane", on: here || full, dash: gone, dim, r: 6 });
        if (gone) g.text("z" + q.id, nx(q), ny(q) + 23, ["bỏ", "skip"], { size: 13, c: here ? "red" : "soft" });
        else if (q.id && (dead || full)) g.text("z" + q.id, nx(q), ny(q) + 23, full ? "✓" : lp > 50 ? [`thiếu ${q.left}`, `${q.left} left`] : "✗", { size: full || lp <= 50 ? 16 : 13, c: full ? "g2" : "soft", bold: !!full });
      }
    }
    // Finished combinations.
    const fy = side ? 146 : low + 18;
    if (running) {
      g.text("fl", 2, side ? fy - 6 : fy, ["Đã tìm được", "Found so far"], { a: "start", c: "ink", bold: true, size: 14 });
      let fx = side ? 4 : 98, y = side ? fy + 24 : fy;
      st.found.forEach((words, k) => {
        const w = words.length * 8.2 + 18;
        if (fx + w > (side ? lw : W)) { fx = side ? 4 : 98; y += 38; }
        g.box("f" + k, fx + w / 2, y, w, 30, { t: words, size: 16, bold: true, c: "g2", fill: "tint", r: 15, from: [fx + w / 2, 78] });
        fx += w + 8;
      });
      if (!st.found.length) g.text("fnone", side ? 4 : 98, y, st.end ? ["không có", "none"] : ["chưa có", "nothing yet"], { a: "start", size: 15 });
    }
    g.text("end", 0, side ? Math.max(low, fy + 100) - 6 : fy + 50, "");
  },
};
