const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 226, Invert Binary Tree. Every node swaps its left and right child, and whole branches glide across until the tree is its own mirror image. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a binary tree traversal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 7, 1, 3, 6, 9]] },
    lean: { name: ["Cây lệch", "A lopsided tree"], input: [[1, 2, 3, 4, null, null, 5, null, 6]] },
    two: { name: ["Chỉ có con trái", "Only a left child"], input: [[1, 2]] },
  },
  random() {
    const out = [1 + Math.floor(Math.random() * 20)], size = 4 + Math.floor(Math.random() * 5);
    let made = 1, open = 1;
    while (made < size) {
      for (let side = 0; side < 2; side++) {
        const must = side && open === 1 && out[out.length - 1] === null;
        if (made < size && (must || Math.random() < .65)) { out.push(1 + Math.floor(Math.random() * 20)); made++; open++; } else out.push(null);
      }
      open--;
    }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "stack = [root]",
    "while stack:",
    "    node = stack.pop()",
    "    if node is None:",
    "        continue",
    "    node.left, node.right = node.right, node.left",
    "    stack.append(node.left)",
    "    stack.append(node.right)",
    "return root",
  ],

  record([list]) {
    // Nodes are numbered in level order. kids[k] = [left, right], with -1 for a missing child.
    const vals = [], kids = [], depth = [], steps = [], show = (v) => String(v).replace("-", "−");
    const add = (v, d) => { vals.push(v); kids.push([-1, -1]); depth.push(d); return vals.length - 1; };
    if (list.length) {
      add(list[0], 0);
      for (let q = 0, k = 1; k < list.length; q++) for (const side of [0, 1]) {
        if (k < list.length && list[k] !== null) kids[q][side] = add(list[k], depth[q] + 1);
        k++;
      }
    }
    const n = vals.length, name = (k) => show(vals[k]), copy = (t) => t.map((x) => [...x]), mirror = kids.map(([a, b]) => [b, a]);
    const level = (t) => {
      const out = [], queue = n ? [0] : [];
      while (queue.length) { const k = queue.shift(); out.push(k < 0 ? null : vals[k]); if (k >= 0) queue.push(...t[k]); }
      while (out.length && out[out.length - 1] === null) out.pop();
      return out;
    };
    const goal = level(mirror);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, kids: copy(kids), done: [], ...extra });

    push(0, ["Lật cây như soi gương", "Flip the tree like a mirror"], n ? [`Cây có ${n} nút. Mọi thứ bên trái phải sang phải và ngược lại, <b>ở mọi tầng</b>.`, `The tree has ${n} node${n === 1 ? "" : "s"}. Everything on the left must go to the right and back, <b>on every floor</b>.`] : ["Cây rỗng, soi gương vẫn là <b>cây rỗng</b>.", "The tree is empty, and its mirror image is <b>empty</b> too."]);
    push(0, ["Kết quả mong muốn", "What we want"], ["Đây là <b>ảnh trong gương</b> của cây ban đầu.", "This is the <b>mirror image</b> of the tree we started with."], { kids: mirror, done: vals.map((_, k) => k) });

    const half = copy(kids);
    if (n) half[0].reverse();
    const enough = level(half).join() === goal.join();
    push(1, ["Chỉ đổi hai con của gốc?", "Swap only the root's children?"], enough ? ["Cây nhỏ thì tình cờ đủ. Nhưng với cây lớn hơn, <b>bên trong mỗi nhánh vẫn chưa được lật</b>.", "On this small tree that happens to be enough. On a larger one, <b>the inside of each branch is still not flipped</b>."] : ["Hai nhánh đã đổi bên, nhưng <b>bên trong mỗi nhánh vẫn theo thứ tự cũ</b>. Chưa phải ảnh trong gương.", "The two branches changed sides, but <b>inside each branch the old order remains</b>. Not a mirror image yet."], { kids: half, wrong: !enough });
    push(1, ["Mỗi nút tự lo hai con của mình", "Each node handles its own children"], ["Nếu <b>mọi nút</b> đều đổi con trái với con phải, cả cây sẽ lật. Khi hai con đổi chỗ, cả nhánh bên dưới <b>đi theo</b>.", "If <b>every node</b> swaps its left and right child, the whole tree flips. When two children swap, their whole branches <b>come along</b>."]);

    const stack = n ? [0] : [], done = [];
    const now = (extra) => ({ done: [...done], wait: stack.filter((k) => k >= 0), calc: [{ c: "g1", t: [`đang chờ: <strong>${stack.filter((k) => k >= 0).map(name).join(", ") || "trống"}</strong>`, `waiting: <strong>${stack.filter((k) => k >= 0).map(name).join(", ") || "none"}</strong>`] }], ...extra });
    push(2, ["Bắt đầu từ gốc", "Start at the root"], n ? ["<b>Ngăn xếp</b> giữ những nút còn chờ xử lý. Lúc đầu chỉ có gốc.", "A <b>stack</b> holds the nodes still waiting. At first only the root."] : ["Không có gốc, nên không có gì để lật.", "There is no root, so there is nothing to flip."], now({ lines: [0] }));
    while (stack.length) {
      const k = stack.pop();
      if (k < 0) continue;
      const [a, b] = kids[k];
      kids[k] = [b, a];
      stack.push(b, a);
      done.push(k);
      const v = name(k);
      if (a < 0 && b < 0) push(2, [`Nút ${v} là lá`, `Node ${v} is a leaf`], ["Không có con nào, nên đổi hay không cũng <b>như nhau</b>.", "It has no children, so swapping <b>changes nothing</b>."], now({ at: k, lines: [1, 2, 5, 6, 7] }));
      else push(2, [`Nút ${v}: đổi hai con`, `Node ${v}: swap the children`], a >= 0 && b >= 0 ? [`<b>${name(a)}</b> sang phải, <b>${name(b)}</b> sang trái, mỗi bên mang theo cả nhánh của mình.`, `<b>${name(a)}</b> goes right and <b>${name(b)}</b> goes left, each taking its whole branch along.`] : a >= 0 ? [`Chỉ có con trái <b>${name(a)}</b>. Nó chuyển sang <b>bên phải</b>.`, `There is only a left child, <b>${name(a)}</b>. It moves to <b>the right</b>.`] : [`Chỉ có con phải <b>${name(b)}</b>. Nó chuyển sang <b>bên trái</b>.`, `There is only a right child, <b>${name(b)}</b>. It moves to <b>the left</b>.`], now({ at: k, moved: [a, b].filter((x) => x >= 0), lines: [1, 2, 5, 6, 7] }));
    }
    const answer = level(kids);
    if (answer.join() !== goal.join()) throw new Error("recorded run differs from the mirror image");

    const end = { done: vals.map((_, k) => k) };
    push(3, ["Xong", "Done"], ["Mọi nút đã đổi con. Cây giờ là <b>ảnh trong gương</b> của cây ban đầu.", "Every node has swapped its children. The tree is now the <b>mirror image</b> of the original."], { ...end, lines: [8] });
    push(3, ["Thứ tự xử lý có quan trọng không?", "Does the order matter?"], ["Không. Mỗi nút chỉ động tới <b>hai con của chính nó</b>, nên làm từ trên xuống, từ dưới lên hay theo tầng đều được.", "No. Each node touches only <b>its own two children</b>, so top-down, bottom-up or floor by floor all work."], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi nút được xử lý một lần: thời gian <b>O(n)</b>. Ngăn xếp có thể chứa tới <b>O(n)</b> nút.", "Each node is handled once: <b>O(n)</b> time. The stack may hold up to <b>O(n)</b> nodes."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Nhiều bài về cây chỉ cần trả lời: <b>một nút phải làm gì?</b> Rồi cho mọi nút làm đúng việc đó.", "Many tree problems come down to one question: <b>what must a single node do?</b> Then let every node do just that."], end);
    return { vals, depth, answer, steps };
  },

  draw(st, g, { vals, depth }) {
    const { W } = g, n = vals.length, pitch = Math.min(84, (W - 10) / Math.max(1, n)), d = Math.min(48, pitch + 4), lh = 74, top = 34, col = [], parent = [];
    if (!n) { g.text("none", W / 2, top + 10, ["cây rỗng", "empty tree"], { size: 18 }); return; }
    const walk = (k) => { if (k < 0) return; st.kids[k].forEach((c) => { if (c >= 0) parent[c] = k; }); walk(st.kids[k][0]); col[k] = walk.x++; walk(st.kids[k][1]); };
    walk.x = 0;
    walk(0);
    const X = (k) => W / 2 + (col[k] - (n - 1) / 2) * pitch, Y = (k) => top + depth[k] * lh;
    vals.forEach((v, k) => {
      const at = st.at === k, moved = st.moved?.includes(k), done = st.done.includes(k), wait = st.wait?.includes(k);
      if (parent[k] !== undefined) g.line("e" + k, X(parent[k]), Y(parent[k]), X(k), Y(k), { c: moved ? "red" : st.wrong && depth[k] > 1 ? "red" : "line", w: moved ? 4 : 2, dash: st.wrong && depth[k] > 1 });
      g.box("n" + k, X(k), Y(k), d, d, { t: String(v).replace("-", "−"), size: Math.min(21, d * .44), r: d / 2, c: at ? "red" : done ? "g2" : wait ? "g1" : st.wrong && depth[k] > 1 ? "red" : "soft", fill: at || done || wait ? "tint" : "pane", on: at || wait, pop: at });
    });
    g.text("floor", 0, top + Math.max(...depth) * lh + d / 2 + 4, "");
  },
};
