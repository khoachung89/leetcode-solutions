const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 90, Subsets II. The array is sorted and the subsets grow as a tree; among equal numbers offered at the same node only the first may start a branch, so no subset appears twice. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 2]] },
    same: { name: ["Ba số bằng nhau", "Three equal numbers"], input: [[4, 4, 4]] },
    four: { name: ["Bốn số", "Four numbers"], input: [[3, 1, 3, 2]] },
  },
  random() { const top = 2 + Math.floor(Math.random() * 3); return [Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => 1 + Math.floor(Math.random() * top))]; },
  code: [
    ["nums.sort()  # số bằng nhau đứng cạnh nhau", "nums.sort()  # equal numbers become neighbours"],
    "def backtrack(start):",
    ["    result.append(path[:])  # mỗi nút là một tập con", "    result.append(path[:])  # every node is a subset"],
    "    for i in range(start, len(nums)):",
    "        if i > start and nums[i] == nums[i - 1]:",
    ["            continue  # nhánh này đã có rồi", "            continue  # we already have this branch"],
    "        path.append(nums[i])",
    "        backtrack(i + 1)",
    "        path.pop()",
    "backtrack(0)",
    "return result",
  ],

  record([input]) {
    const n = input.length, steps = [], s = (v) => String(v).replace("-", "−"), order = input.map((_, i) => i).sort((a, b) => input[a] - input[b] || a - b), nums = order.map((i) => input[i]), big = (x, k) => x.toLocaleString(k ? "en" : "vi"), pl = (x, w) => `${big(x, 1)} ${w}${x === 1 ? "" : "s"}`;
    // Copies of one value get a letter, so that the viewer can tell them apart: 2a, 2b.
    const name = nums.map((v, i) => s(v) + (nums.filter((w) => w === v).length > 1 ? "abcdefghijklmnopqrstuvwxyz"[i - nums.indexOf(v)] : "")), twin = nums.some((v, i) => i && nums[i - 1] === v), set = (ids) => `[${ids.map((i) => s(nums[i])).join(", ")}]`;
    const raw = [];
    for (let m = 0; m < 1 << n; m++) raw.push(Array.from({ length: n }, (_, i) => i).filter((i) => m >> i & 1));
    raw.sort((a, b) => a.length - b.length || a.join().localeCompare(b.join()));
    const seen = new Set(), all = raw.map((ids) => { const t = set(ids), dup = seen.has(t); seen.add(t); return { t, dup }; }), distinct = seen.size, extra = all.length - distinct;
    let sorted = false, path = [], nodes = [], skipped = [], result = [];
    const push = (part, title, text, more = {}) => steps.push({ part, title, text, sorted, path: [...path], nodes: [...nodes], skipped: [...skipped], done: result.length, ...more });

    push(0, ["Liệt kê mọi tập con", "List every subset"], [`Mỗi số trong [${input.map(s).join(", ")}] có thể <b>lấy hoặc không lấy</b>. ${twin ? "Có những số <b>bằng nhau</b>." : "Mảng có thể có số bằng nhau."}`, `Each number in [${input.map(s).join(", ")}] is either <b>taken or left out</b>. ${twin ? "Some of the numbers are <b>equal</b>." : "The array may hold equal numbers."}`]);
    push(0, [`Ở đây có ${big(distinct, 0)} tập con khác nhau`, `Here there are ${pl(distinct, "different subset")}`], ["Hai tập có <b>cùng các giá trị</b> được coi là một. Tập rỗng [ ] cũng tính. Thứ tự liệt kê không quan trọng.", "Two subsets with <b>the same values</b> count as one. The empty set [ ] counts too. The order of the list does not matter."], { chips: all.filter((q) => !q.dup) });
    push(1, ["Lấy hoặc không lấy từng số?", "Take or leave each number?"], extra ? [`Có 2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[n] || ` mũ ${n}`} = ${big(1 << n, 0)} cách chọn, nhưng <b>${big(extra, 0)} cách bị lặp lại</b>: chọn bản nào trong các số bằng nhau cũng cho cùng một tập.`, `There are 2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[n] || ` to the power ${n}`} = ${big(1 << n, 1)} ways to choose, but <b>${big(extra, 1)} repeat${extra === 1 ? "s" : ""} an earlier one</b>: whichever of the equal numbers we take, the subset is the same.`]
      : [`Có ${big(1 << n, 0)} cách chọn, ở đây đều khác nhau vì không có số bằng nhau. Nhưng với [2, 2], chọn số 2 nào cũng ra [2]: <b>bị lặp</b>.`, `There ${n ? "are" : "is"} ${pl(1 << n, "way")} to choose, all different here since no numbers are equal. But with [2, 2], either 2 gives [2]: <b>a repeat</b>.`], { chips: all });
    push(1, ["Dùng set để lọc sau cùng?", "Filter with a set afterwards?"], [`Đúng nhưng phí: phải tạo cả ${big(1 << n, 0)} tập rồi mới bỏ. Với 10 số giống hệt nhau thì tạo <b>1.024</b> tập, chỉ giữ <b>11</b>.`, `Correct but wasteful: we build all ${big(1 << n, 1)} before dropping any. With 10 identical numbers that is <b>1,024</b> subsets built and <b>11</b> kept.`], { chips: all, filter: true });

    sorted = true;
    const orderly = order.every((v, i) => v === i);
    push(2, ["Sắp xếp trước", "Sort first"], twin ? [`${orderly ? "Mảng vốn đã có thứ tự." : ""} Các số bằng nhau giờ <b>đứng cạnh nhau</b>. Ta gọi chúng là ${name.filter((q) => /[a-z]/.test(q)).join(", ")} để phân biệt.`.trim(), `${orderly ? "The array is in order already." : ""} Equal numbers now <b>stand side by side</b>. We call them ${name.filter((q) => /[a-z]/.test(q)).join(", ")} to tell them apart.`.trim()] : ["Nếu có số bằng nhau thì chúng sẽ <b>đứng cạnh nhau</b>, nên chỉ cần so với số ngay bên trái.", "Equal numbers would now <b>stand side by side</b>, so comparing with the left neighbour is enough."], { lines: [0] });
    push(2, ["Cây chọn số từ trái sang phải", "A tree that picks left to right"], ["Mỗi nút là một tập con. Nhánh con thêm một số <b>đứng sau</b> số vừa chọn. Trong các nhánh của cùng một nút, số bằng nhau chỉ được <b>mở nhánh một lần</b>.", "Each node is a subset. A branch adds one number <b>further right</b> than the last pick. Among the branches of one node, equal numbers may <b>start only one</b>."], { lines: [1, 2, 3, 4, 5] });
    // The real run. Going back up is told together with what happens next.
    const tree = [];
    let cut = false, backs = 0;
    const visit = (start) => {
      const key = path.join("-"), me = { key, ids: [...path], kids: [] };
      tree.push(me); nodes.push(key); result.push(path.map((i) => nums[i]));
      const far = steps.length > 32;
      if (far) cut = true;
      else if (!path.length) push(2, ["Bắt đầu với tập rỗng", "Start with the empty set"], ["Gốc cây là <b>[ ]</b>. Ghi ngay nó vào kết quả, vì mỗi nút đã là một tập con hoàn chỉnh.", "The root is <b>[ ]</b>. Record it at once, for every node is already a complete subset."], { cur: key, lines: [2, 9] });
      else {
        const i = path[path.length - 1], prevSame = i && nums[i - 1] === nums[i], up = backs ? [`Lùi lên ${backs} tầng. `, `Go up ${pl(backs, "level")}. `] : ["", ""];
        push(2, [`Chọn ${name[i]}: được ${set(path)}`, `Pick ${name[i]}: we get ${set(path)}`], prevSame ? [`${up[0]}${name[i]} bằng ${name[i - 1]}, nhưng nó là lựa chọn <b>đầu tiên</b> ở nút này (i = start), nên được phép. Nhờ vậy mới có tập nhiều số ${s(nums[i])}.`, `${up[1]}${name[i]} equals ${name[i - 1]}, but it is the <b>first</b> choice at this node (i = start), so it is allowed. That is how subsets with several ${s(nums[i])}s arise.`]
          : [`${up[0]}Thêm ${name[i]} vào path rồi ghi ${set(path)} vào kết quả. ${i + 1 < n ? `Từ đây chỉ chọn tiếp các số bên phải ${name[i]}.` : `Bên phải ${name[i]} không còn số nào.`}`, `${up[1]}Add ${name[i]} to path and record ${set(path)}. ${i + 1 < n ? `From here only numbers right of ${name[i]} may follow.` : `Nothing is left to the right of ${name[i]}.`}`], { cur: key, card: i, lines: prevSame ? [2, 3, 4, 6, 7] : [2, 3, 6, 7] });
      }
      backs = 0;
      for (let i = start; i < n; i++) {
        if (i > start && nums[i] === nums[i - 1]) {
          const k = [...path, i].join("-"), first = nums.indexOf(nums[i], start);
          me.kids.push(k); tree.push({ key: k, ids: [...path, i], kids: [], skip: true }); skipped.push(k);
          if (steps.length <= 32) push(2, [`${name[i]}: bỏ qua`, `${name[i]}: skip it`], [`${backs ? `Lùi lên ${backs} tầng. ` : ""}Ở nút ${set(path)}, nhánh ${name[first]} đã sinh mọi tập bắt đầu bằng ${set([...path, i])}. Chọn ${name[i]} chỉ <b>lặp lại chúng</b>.`, `${backs ? `Go up ${pl(backs, "level")}. ` : ""}At node ${set(path)}, the branch ${name[first]} already gave every subset that begins ${set([...path, i])}. Picking ${name[i]} would only <b>repeat them</b>.`], { cur: k, card: i, against: i - 1, lines: [3, 4, 5] });
          else cut = true;
          backs = 0;
          continue;
        }
        me.kids.push([...path, i].join("-"));
        path.push(i); visit(i + 1); path.pop(); backs++;
      }
    };
    visit(0);
    if (cut) push(2, ["Tua nhanh", "Fast forward"], ["Các nhánh còn lại theo đúng luật đó: chọn, đi sâu, lùi lên, bỏ qua số trùng.", "The remaining branches follow the same rules: pick, go deeper, go back up, skip equal numbers."], { lines: [3, 4, 5, 6, 7, 8] });
    const texts = result.map((r) => JSON.stringify(r));
    if (new Set(texts).size !== distinct || texts.length !== distinct) throw new Error("differs from filtering all choices");
    push(3, [`Xong: ${big(distinct, 0)} tập con`, `Done: ${pl(distinct, "subset")}`], skipped.length ? [`Mỗi nút của cây là một tập khác nhau. <b>${big(skipped.length, 0)} nhánh trùng</b> bị chặn ngay từ đầu, không phải tạo ra rồi mới bỏ.`, `Every node of the tree is a different subset. <b>${pl(skipped.length, "repeated branch").replace("branchs", "branches")}</b> ${skipped.length === 1 ? "was" : "were"} stopped at the start instead of being built and dropped.`] : ["Mỗi nút của cây là một tập khác nhau. Không có nhánh nào phải bỏ.", "Every node of the tree is a different subset. No branch had to be skipped."], { end: true, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất 2ⁿ tập con, chép mỗi tập mất O(n): thời gian <b>O(n · 2ⁿ)</b>. Ngoài kết quả, path và đệ quy tốn <b>O(n)</b> bộ nhớ.", "At most 2ⁿ subsets, each copied in O(n): <b>O(n · 2ⁿ)</b> time. Besides the output, path and the recursion take <b>O(n)</b> memory."], { end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Tránh trùng khi quay lui: <b>sắp xếp</b>, rồi ở mỗi nút <b>bỏ qua số bằng số ngay trước nó</b>. Đi sâu hơn thì vẫn được dùng bản tiếp theo.", "To avoid repeats when backtracking: <b>sort</b>, then at each node <b>skip a number equal to the one before it</b>. Deeper down the next copy may still be used."], { end: true });
    return { input, n, order, nums, name, tree: n <= 5 ? tree : [], answer: result, steps };
  },

  draw(st, g, { input, n, order, nums, name, tree, answer }) {
    const { W } = g, side = W >= 640, s = (v) => String(v).replace("-", "−"), solo = side && (st.part < 2 || st.lines?.[0] === 0), pw = solo ? Math.min(560, W) : side ? Math.min(400, W * .4) : W, tw = side ? W - pw - 40 : W, px = solo ? (W - pw) / 2 : side ? tw + 40 : 0, c = side ? 48 : 38, gap = c + (side ? 14 : 12), y = side ? 46 : 32, cx = px + pw / 2, X = (k) => cx + (k - (n - 1) / 2) * gap;
    const full = !st.chips && st.part >= 2, y0 = y;
    order.forEach((from, k) => {
      const at = st.sorted ? k : from, used = st.path.includes(k), hot = st.card === k, bad = hot && st.against !== undefined, ag = st.against === k;
      g.box("card" + k, X(at), y0, c, c, { t: st.sorted ? name[k] : s(nums[k]), size: 18, bold: true, c: bad ? "red" : hot || used ? "g0" : ag ? "g1" : "line", fill: used || bad || ag ? "tint" : "pane", on: hot || ag, dash: bad });
    });
    if (st.against !== undefined) g.line("eq", X(st.against), y0 - c / 2 - 3, X(st.card), y0 - c / 2 - 3, { bend: 5, c: "red", w: 3 });
    // Chips: the subsets found so far, or all choices with the repeats marked.
    const chips = st.chips || answer.slice(0, st.done).map((r) => ({ t: `[${r.map(s).join(", ")}]` })), cw = Math.max(44, n * 15 + 18), per = Math.max(1, Math.floor(pw / (cw + 6))), total = answer.length > 40 ? 40 : Math.max(answer.length, st.chips ? st.chips.length : 0), rowsAll = Math.ceil(Math.max(answer.length, 1) / per);
    const depth = side ? Math.min(66, 270 / Math.max(n, 1)) : Math.min(48, 190 / Math.max(n, 1)), top = side ? 24 : y0 + c / 2 + 26, r = side ? 40 : 32, treeEnd = top + n * depth + r / 2, chipY = side ? y0 + c / 2 + 66 : st.chips || st.part < 2 || !tree.length ? y0 + c / 2 + 58 : treeEnd + 42;
    if (st.chips || full && st.nodes.length) {
      g.text("rl", cx, chipY - 26, st.chips ? st.filter ? ["tạo ra hết, rồi bỏ các bản lặp", "build all, then drop repeats"] : ["các tập con", "the subsets"] : ["kết quả", "result"], { size: 15, bold: true, c: "ink" });
      chips.forEach((q, k) => {
        const row = Math.floor(k / per), inRow = Math.min(per, (st.chips ? chips.length : answer.length) - row * per), last = !st.chips && k === st.done - 1 && st.cur !== undefined && st.against === undefined;
        g.box((st.chips ? "a" : "s") + k, cx + (k % per - (inRow - 1) / 2) * (cw + 6), chipY + row * 30, cw, 25, { t: q.t === "[]" ? "[ ]" : q.t, size: 14, c: q.dup ? "red" : "g2", fill: q.dup || last || st.end ? "tint" : "pane", dash: q.dup, on: last, dim: q.dup && st.filter && .4 });
      });
      if (st.chips?.some((q) => q.dup)) g.text("dk", cx, chipY + Math.ceil(chips.length / per) * 30 + 6, ["đỏ, đứt nét: bị lặp lại", "red, dashed: a repeat"], { size: 14, c: "red" });
    }
    if (full && tree.length && (st.nodes.length || !st.part)) {
      const pos = {}, byKey = Object.fromEntries(tree.map((q) => [q.key, q])), leaves = tree.filter((q) => !q.kids.length).length, lw = Math.min(side ? 78 : 60, tw / leaves), rr = Math.min(r, lw - 5);
      let at = 0;
      const put = (key) => { const q = byKey[key], kids = q.kids.map(put); return pos[key] = kids.length ? (kids[0] + kids[kids.length - 1]) / 2 : (tw - leaves * lw) / 2 + (at++ + .5) * lw; };
      put("");
      const now = st.path.join("-"), xy = (q) => [pos[q.key], top + q.ids.length * depth];
      tree.forEach((q) => {
        if (!(q.skip ? st.skipped : st.nodes).includes(q.key)) return;
        const [x, yy] = xy(q), along = !st.end && st.cur !== undefined && !q.skip && (now === q.key || !q.key || now.startsWith(q.key + "-")), cur = st.cur === q.key;
        if (q.ids.length) { const [a, b] = xy(byKey[q.ids.slice(0, -1).join("-")]); g.line("e" + q.key, a, b, x, yy, { c: q.skip ? "red" : along ? "g0" : "line", w: along ? 4 : 2, dash: q.skip }); }
        g.box("n" + q.key, x, yy, q.key ? rr : 44, q.key ? rr : 30, { t: q.key ? name[q.ids[q.ids.length - 1]] : "[ ]", size: Math.min(17, rr * .52), r: rr / 2, c: q.skip ? "red" : along ? "g0" : "g2", fill: q.skip ? "pane" : "tint", on: cur || along, dash: q.skip, pop: cur });
        if (q.skip) g.text("x" + q.key, x, yy + rr / 2 + 9, side ? ["bỏ qua", "skip"] : "✗", { size: 14, c: "red", bold: true });
      });
    } else if (full && !st.nodes.length && st.lines?.[0] === 1) {
      // Small picture of the rule: two equal numbers under one node.
      const mx = side ? tw / 2 : W / 2, ty = side ? 60 : top + 40, d = side ? 100 : 74, h = 78;
      g.line("ka", mx, ty, mx - d, ty + h, { c: "g2", w: 3 }); g.line("kb", mx, ty, mx + d, ty + h, { c: "red", dash: true });
      g.box("k0", mx, ty, 90, 34, { t: ["một nút", "a node"], size: 15, r: 17, c: "g0", fill: "tint", on: true });
      g.box("k1", mx - d, ty + h, 42, 42, { t: "xa", size: 18, r: 21, c: "g2", fill: "tint", on: true }); g.box("k2", mx + d, ty + h, 42, 42, { t: "xb", size: 18, r: 21, c: "red", dash: true, on: true });
      g.text("k3", mx - d, ty + h + 36, ["mở nhánh", "branch"], { size: 15, c: "g2", bold: true }); g.text("k4", mx + d, ty + h + 36, ["lặp lại, bỏ", "repeat, skip"], { size: 15, c: "red", bold: true });
      g.text("k5", mx, ty + h + 74, ["xa và xb có cùng giá trị", "xa and xb have the same value"], { size: 15 });
    }
    g.text("floor", 0, side ? treeEnd + 16 : tree.length ? treeEnd + 42 + (rowsAll - 1) * 30 + 16 : chipY, "");
  },
};
