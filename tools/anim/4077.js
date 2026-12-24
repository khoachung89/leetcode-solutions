const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4077, Minimize Inversions in a Prefix Tree. Branches of a trie change places, every branch stays one block, and a table over sets of branches finds the order with the fewest wrong pairs. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a trie and bitmask visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ab", "ac", "b", "ba", "c"], [1, 4, 0, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["ab", "ac", "ba", "bc"], [0, 3, 1, 2]] },
    chain: { name: ["Một nhánh", "One chain"], input: [["a", "ab", "abc"], [2, 1, 0]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), set = new Set(), n = 4 + R(2);
    while (set.size < n) set.add(Array.from({ length: 1 + R(2) }, () => "abc"[R(3)]).join(""));
    const t = [...set].map((_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = R(i + 1); [t[i], t[j]] = [t[j], t[i]]; }
    return [[...set], t];
  },
  code: [
    "def dfs(node):",
    ["    lists = [dfs(child) for child in children[node]]", "    lists = [dfs(child) for child in children[node]]"],
    ["    # w[i][j]: cặp sai khi khối i đứng trước khối j", "    # w[i][j]: wrong pairs with block i before block j"],
    "    w[i][j] = count(x > y for x in lists[i], y in lists[j])",
    ["    for mask in range(full):          # các khối đã đặt", "    for mask in range(full):          # blocks placed so far"],
    "        dp[mask | j] = min(dp[mask] + sum(w[i][j] for i in mask))",
    "    total += dp[full]",
    "    merged = sorted(all lists)",
    ["    if node is a word at p:           # luôn đứng đầu", "    if node is a word at p:           # always goes first"],
    "        total += count(x < p for x in merged)",
    "    return merged + [p]",
  ],

  record([words, target]) {
    const n = words.length, pos = Array(n), steps = [], nodes = [{ name: "", kids: [], at: -1, depth: 0 }], es = (x) => (x === 1 ? "" : "s");
    target.forEach((w, p) => { pos[w] = p; });
    words.forEach((w, i) => { let u = 0; for (const ch of w) { let v = nodes[u].kids.find((k) => nodes[k].name.endsWith(ch)); if (v === undefined) { v = nodes.length; nodes.push({ name: nodes[u].name + ch, kids: [], at: -1, depth: nodes[u].depth + 1 }); nodes[u].kids.push(v); } u = v; } nodes[u].at = pos[i]; });
    nodes.forEach((x) => x.kids.sort((a, b) => (nodes[a].name < nodes[b].name ? -1 : 1)));
    const abc = nodes.map((x) => [...x.kids]), walk = (order, u = 0) => [...(nodes[u].at >= 0 ? [nodes[u].at] : []), ...order[u].flatMap((v) => walk(order, v))], wrong = (a) => a.reduce((s, x, i) => s + a.slice(i + 1).filter((y) => y < x).length, 0);
    const best = abc.map((x) => [...x]), rounds = [];
    let total = 0;
    const ch = (v) => nodes[v].name.slice(-1), dfs = (u) => {
      const kids = nodes[u].kids, lists = kids.map(dfs), c = kids.length, merged = lists.flat().sort((a, b) => a - b);
      if (c > 1) {
        const w = lists.map((a) => lists.map((b) => a === b ? 0 : a.reduce((s, x) => s + b.filter((y) => y < x).length, 0))), dp = Array(1 << c).fill(Infinity), last = [];
        dp[0] = 0;
        for (let mask = 0; mask < 1 << c; mask++) for (let j = 0; j < c; j++) if (!(mask >> j & 1)) { let v = dp[mask]; for (let i = 0; i < c; i++) if (mask >> i & 1) v += w[i][j]; if (v < dp[mask | 1 << j]) { dp[mask | 1 << j] = v; last[mask | 1 << j] = j; } }
        const order = []; for (let mask = (1 << c) - 1; mask; mask ^= 1 << last[mask]) order.unshift(last[mask]);
        total += dp[(1 << c) - 1]; best[u] = order.map((j) => kids[j]);
        rounds.push({ kind: "order", u, kids, lists, w, dp, order, cost: dp[(1 << c) - 1], total, now: best.map((x) => [...x]) });
      }
      const p = nodes[u].at;
      if (p >= 0) { const k = merged.filter((x) => x < p).length; total += k; if (merged.length) rounds.push({ kind: "own", u, p, k, rest: [...merged], total, now: best.map((x) => [...x]) }); merged.push(p); merged.sort((a, b) => a - b); }
      return merged;
    };
    dfs(0);
    const answer = total, S0 = walk(abc), S1 = walk(best);
    if (wrong(S1) !== answer) throw new Error("the chosen order does not give the counted pairs");
    let ways = 1; nodes.forEach((x) => { for (let i = 2; i <= x.kids.length; i++) ways *= i; });
    if (ways <= 2000) { let least = Infinity; const all = (u, order) => { if (u === nodes.length) { least = Math.min(least, wrong(walk(order))); return; } const go = (left, got) => { if (!left.length) { all(u + 1, [...order, got]); return; } left.forEach((v, i) => go([...left.slice(0, i), ...left.slice(i + 1)], [...got, v])); }; go(abc[u], []); }; all(0, []); if (least !== answer) throw new Error("the table differs from trying every order"); }
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 40) steps.push({ part, title, text, order: abc, ...extra }); }, chip = (v) => [{ c: "g1", t: [`Cặp sai: <strong>${v}</strong>`, `Wrong pairs: <strong>${v}</strong>`] }], nm = (u) => nodes[u].name ? `“${nodes[u].name}”` : "";

    push(0, ["Cây tiền tố và thứ tự mong muốn", "A prefix tree and a wanted order"], ["Mỗi nút tô màu là một từ, số bên cạnh là <b>vị trí mong muốn</b> của nó. Duyệt cây: thăm nút trước, rồi lần lượt từng nhánh con. Hàng dưới là dãy số nhận được.", "Each coloured node is a word, and the number beside it is its <b>wanted place</b>. We walk the tree: the node first, then its branches one by one. The bottom row is what we get."], { seq: S0 });
    push(0, ["Sắp lại các nhánh cho ít cặp sai", "Reorder branches to fix pairs"], [`Cặp sai là số lớn đứng trước số nhỏ. Thứ tự này sai <b>${wrong(S0)}</b> cặp. Ta được đổi chỗ các nhánh ở mỗi nút, ít nhất có thể là <b>${answer}</b>.`, `A wrong pair is a larger number before a smaller one. This order has <b>${wrong(S0)}</b>. We may swap the branches at every node, and the fewest possible is <b>${answer}</b>.`], { seq: S0, arcs: true });
    push(1, ["Thử mọi cách sắp nhánh?", "Try every arrangement?"], [`Cây này có ${ways} cách sắp. Nhưng mỗi nút có tới 10 nhánh, tức 3.628.800 cách, và phải <b>nhân với nhau</b> qua mọi nút.`, `This tree has ${ways} arrangement${es(ways)}. But a node can have 10 branches, so 3,628,800 orders, <b>multiplied</b> over all nodes.`], { seq: S0 });
    push(2, ["Ý chính: mỗi nhánh là một khối liền", "Key idea: a branch is one block"], ["Các từ trong cùng một nhánh luôn đứng <b>liền nhau</b>. Nên cặp sai giữa hai nhánh chỉ tùy <b>nhánh nào đứng trước</b>, bất kể bên trong sắp ra sao. Mỗi nút giải riêng được, từ dưới lên.", "Words of one branch always stand <b>together</b>. So wrong pairs between two branches depend only on <b>which one comes first</b>, however their insides are arranged. Every node can be solved alone, from the bottom up."], { seq: S0, blocks: abc[0].map((v) => walk(abc, v).length), lines: [0, 1] });
    for (const e of rounds) {
      const base = { order: e.now, focus: e.u, calc: chip(e.total) }, where = e.u ? [`Nút ${nm(e.u)}`, `Node ${nm(e.u)}`] : ["Nút gốc", "The root"];
      if (e.kind === "own") { push(2, [`${where[0]}: từ của nó luôn đứng đầu`, `${where[1]}: its own word goes first`], [`Số ${e.p} đứng trước mọi số bên dưới (${e.rest.join(", ")}). ${e.k ? `Có <b>${e.k}</b> số nhỏ hơn nó, nên chắc chắn sai ${e.k} cặp, không tránh được.` : "Không số nào nhỏ hơn nó, nên không sai cặp nào."}`, `The number ${e.p} comes before everything below it (${e.rest.join(", ")}). ${e.k ? `<b>${e.k}</b> of them ${e.k === 1 ? "is" : "are"} smaller, so ${e.k} wrong pair${es(e.k)} cannot be avoided.` : "None of them is smaller, so no pair is wrong."}`], { ...base, lines: [7, 8, 9, 10] }); continue; }
      const L = e.lists.map((l, i) => `${ch(e.kids[i])}: ${l.join(", ")}`).join("; "), ord = e.order.map((j) => ch(e.kids[j])).join(", ");
      push(2, [`${where[0]}: so từng cặp nhánh`, `${where[1]}: compare branches in pairs`], [`Các khối có ${L}. Ô ở hàng x, cột y là số cặp sai nếu nhánh x đứng <b>trước</b> nhánh y.`, `The blocks hold ${L}. The box in row x, column y counts wrong pairs if branch x goes <b>before</b> branch y.`], { ...base, order: rounds[rounds.indexOf(e) - 1]?.now || abc, calc: chip(e.total - e.cost), table: { names: e.kids.map(ch), w: e.w }, lines: [2, 3] });
      const c = e.kids.length, sets = []; for (let size = 1; size <= c; size++) for (let mask = 1; mask < 1 << c; mask++) if (mask.toString(2).replace(/0/g, "").length === size) { let run = 0; const onWay = e.order.some((j) => (run |= 1 << j) === mask); sets.push({ name: e.kids.map(ch).filter((_, i) => mask >> i & 1).join(""), v: e.dp[mask], on: onWay }); }
      push(2, [`${where[0]}: thứ tự tốt nhất ${ord}`, `${where[1]}: best order ${ord}`], [`Mỗi ô dưới là một nhóm nhánh đã đặt và số cặp sai ít nhất của nhóm. Thêm một nhánh vào sau thì cộng thêm phần của nó với cả nhóm. Đủ mọi nhánh: <b>${e.cost}</b>.`, `Each box below is a set of placed branches with its fewest wrong pairs. Adding a branch at the end adds its pairs with the whole set. With all branches: <b>${e.cost}</b>.`], { ...base, sets, lines: [4, 5, 6] });
    }
    const end = { order: best, seq: S1, arcs: true, calc: chip(answer) };
    if (!rounds.length) push(2, ["Không có gì để chọn", "Nothing to choose"], ["Không nút nào có từ hai nhánh trở lên, cũng không có từ nào nằm trên từ khác.", "No node has two branches, and no word sits above another."], { lines: [6] });
    push(3, [`Ít nhất ${answer} cặp sai`, `At least ${answer} wrong pair${es(answer)}`], [`Duyệt theo thứ tự mới được ${S1.join(", ")}: sai <b>${answer}</b> cặp, không thể ít hơn.`, `Walking in the new order gives ${S1.join(", ")}: <b>${answer}</b> wrong pair${es(answer)}, and no order does better.`], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi nút có tối đa 10 nhánh nên nhiều nhất 1024 nhóm, mỗi nhóm thử 10 nhánh: O(2^c·c) mỗi nút. Đếm cặp giữa các khối tỉ lệ với <b>số từ bên dưới</b>.", "A node has at most 10 branches, so at most 1024 sets with 10 branches to try: O(2^c·c) per node. Counting pairs between blocks is proportional to <b>the words below</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi các phần luôn đi thành <b>khối liền</b>, chi phí giữa hai khối chỉ tùy khối nào trước. Có ít khối thì thử theo <b>nhóm đã đặt</b> thay vì theo mọi hoán vị.", "When parts always move as <b>whole blocks</b>, the cost between two depends only on which goes first. With few blocks, work over <b>sets already placed</b> instead of all orders."], end);
    return { nodes, n, answer, steps, deep: Math.max(...nodes.map((x) => x.depth)), leaves: nodes.filter((x) => !x.kids.length).length, wide: Math.max(...nodes.map((x) => x.kids.length)) };
  },

  draw(st, g, { nodes, n, deep, leaves, wide }) {
    const { W } = g, side = W >= 640, cw = Math.min(side ? 110 : 62, (W - 8) / leaves), lh = side ? 72 : 66, r = 16, x = [], hue = (u) => { let v = nodes[u].name[0]; return v ? "g" + "abcdefghij".indexOf(v) % 5 : "line"; };
    let col = 0;
    const put = (u) => { const kids = st.order[u]; kids.forEach(put); x[u] = kids.length ? (x[kids[0]] + x[kids[kids.length - 1]]) / 2 : W / 2 + (col++ - (leaves - 1) / 2) * cw; };
    put(0);
    const Y = (u) => 20 + nodes[u].depth * lh;
    nodes.forEach((a, u) => a.kids.forEach((v) => { const hot = st.focus === u; g.line("e" + v, x[u], Y(u) + r, x[v], Y(v) - r, { c: hot ? hue(v) : "soft", w: hot ? 3.5 : 1.5 }); }));
    nodes.forEach((a, u) => {
      const word = a.at >= 0;
      g.box("n" + u, x[u], Y(u), r * 2, r * 2, { t: u ? a.name.slice(-1) : "•", size: 17, r, c: u ? hue(u) : "soft", fill: word ? "tint" : "pane", on: st.focus === u, bold: word });
      if (word) g.text("p" + u, x[u] + r + 4, Y(u) + 1, a.at, { a: "start", size: 17, bold: true, c: "ink" });
    });
    const y0 = 20 + deep * lh + r + 34, th = 30;
    if (st.seq) {
      const c = Math.min(side ? 60 : 50, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, y = y0 + 24, owner = (p) => nodes.findIndex((a) => a.at === p);
      g.text("sl", W / 2, y0 - 12, ["thứ tự duyệt", "walking order"], { size: 14 });
      st.seq.forEach((p, i) => g.box("s" + p, X(i), y, c - 8, 34, { t: p, size: 18, c: hue(owner(p)), fill: "tint" }));
      if (st.blocks) { let at = nodes[0].at >= 0 ? 1 : 0; st.blocks.forEach((len, k) => { g.box("bk" + k, X(at) + (len - 1) * c / 2, y, len * c - 2, 44, { layer: 0, c: "ink", fill: "none", edge: 1.5, dash: true, r: 9 }); at += len; }); }
      if (st.arcs) st.seq.forEach((a, i) => st.seq.forEach((b, j) => { if (j > i && a > b) g.line(`w${a}-${b}`, X(i), y + 18, X(j), y + 18, { c: "red", w: 2, bend: -(8 + (j - i) * 9) }); }));
      if (st.arcs) g.text("al", W / 2, y + 88, ["cung đỏ: cặp sai thứ tự", "red arc: a wrong pair"], { size: 14, c: "red" });
    }
    if (st.table) {
      const { names, w } = st.table, k = names.length, c = Math.min(52, (W - 60) / k), x0 = W / 2 - k * c / 2 + 14;
      g.text("tl", W / 2, y0 - 12, ["hàng đứng trước cột: bao nhiêu cặp sai", "row before column: wrong pairs"], { size: 14 });
      names.forEach((a, i) => {
        g.text("tc" + i, x0 + (i + .5) * c, y0 + 10, a, { size: 16, bold: true, c: "g" + "abcdefghij".indexOf(a) % 5 });
        g.text("tr" + i, x0 - 14, y0 + 34 + i * th, a, { size: 16, bold: true, c: "g" + "abcdefghij".indexOf(a) % 5 });
        names.forEach((_, j) => g.box(`t${i}-${j}`, x0 + (j + .5) * c, y0 + 34 + i * th, c - 6, th - 5, { t: i === j ? "" : w[i][j], size: 16, fill: i === j ? "none" : "pane", dash: i === j, dim: i === j && .5 }));
      });
    }
    if (st.sets) {
      const per = Math.min(st.sets.length, Math.floor(W / 78)), rows = Math.ceil(st.sets.length / per);
      g.text("zl", W / 2, y0 - 12, ["nhóm nhánh đã đặt: số cặp sai ít nhất", "placed branches: fewest wrong pairs"], { size: 14 });
      st.sets.forEach((z, i) => { const q = Math.floor(i / per), len = Math.min(per, st.sets.length - q * per); g.box("z" + z.name, W / 2 + (i % per - (len - 1) / 2) * 78, y0 + 18 + q * 36, 70, 29, { t: `${z.name}: ${z.v}`, size: 16, c: z.on ? "g2" : "line", fill: z.on ? "tint" : "pane", on: z.on }); });
      if (rows) g.text("zg", W / 2, y0 + 18 + rows * 36, ["xanh: con đường tới thứ tự tốt nhất", "green: the way to the best order"], { size: 14, c: "g2" });
    }
    g.text("floor", 0, y0 + 112, "");
  },
};
