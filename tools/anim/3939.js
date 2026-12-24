const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3939, Count Non Adjacent Subsets in a Rooted Tree. Each node keeps two rows of counts by remainder, one with the node left out and one with it taken, and each child is joined to its parent by adding remainders around the circle. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a tree dynamic programming visualizer with remainders.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 0, 0, 1, 1], [1, 2, 3, 2, 4], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, 0, 1], [1, 2, 3], 3] },
    chain: { name: ["Cây thẳng", "A straight tree"], input: [[-1, 0, 1, 2, 3], [1, 1, 1, 1, 1], 2] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 3), v = (k) => Math.floor(Math.random() * k);
    return [Array.from({ length: n }, (_, i) => i ? v(i) : -1), Array.from({ length: n }, () => 1 + v(9)), 2 + v(3)];
  },
  code: [
    ["out[v] = [1, 0, ...]           # v không chọn", "out[v] = [1, 0, ...]           # v left out"],
    ["inn[v][nums[v] % k] = 1        # v được chọn", "inn[v][nums[v] % k] = 1        # v taken"],
    ["for c in n-1 .. 1:             # con xong trước cha", "for c in n-1 .. 1:             # children before parents"],
    "    p = parent[c]",
    "    out[p] = join(out[p], out[c] + inn[c])",
    "    inn[p] = join(inn[p], out[c])",
    ["# join: res[(r + s) % k] += a[r] * b[s]", "# join: res[(r + s) % k] += a[r] * b[s]"],
    "return out[0][0] + inn[0][0] - 1",
  ],

  record([parent, nums, k]) {
    const M = 1000000007n, n = parent.length, steps = [], pic = n <= 10 && k <= 6, out = nums.map(() => Array.from({ length: k }, (_, r) => r ? 0n : 1n)), inn = nums.map((v) => Array.from({ length: k }, (_, r) => r === v % k ? 1n : 0n)), num = (a) => a.map(Number), es = (x) => (Number(x) === 1 ? "" : "s");
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, join = (a, b) => { const r = Array(k).fill(0n); a.forEach((x, i) => { if (x) b.forEach((y, j) => { r[(i + j) % k] = (r[(i + j) % k] + x * y) % M; }); }); return r; }, sum = (a) => a.reduce((x, y) => x + y, 0n) % M, eq0 = (a, b) => a.map((x, r) => `${x}×${b[(k - r) % k]}`).join(" + ");
    const log = [], done = []; for (let c = n - 1; c > 0; c--) { const p = parent[c], ei = out[c].map((x, r) => (x + inn[c][r]) % M), no = join(out[p], ei), ni = join(inn[p], out[c]); done.push(c); if (pic) log.push({ c, p, a: num(out[p]), ei: num(ei), no: num(no), b: num(inn[p]), oc: num(out[c]), ni: num(ni), f0: eq0(out[p], ei), f1: eq0(inn[p], out[c]), gone: done.slice(0, -1) }); out[p] = no; inn[p] = ni; }
    const answer = Number((out[0][0] + inn[0][0] - 1n + M) % M), total = Number((sum(out[0]) + sum(inn[0]) - 1n + M) % M); let any = null, pick = null;
    if (n <= 12) { let cnt = 0; any = 0; for (let s = 1; s < 1 << n; s++) { let t = 0, ok = true; for (let i = 0; i < n; i++) if (s >> i & 1) { t += nums[i] % k; if (i && s >> parent[i] & 1) ok = false; } if (t % k === 0) { any++; if (ok) { cnt++; const set = [...Array(n).keys()].filter((i) => s >> i & 1); if (!pick || set.length > pick.length) pick = set; } } } if (cnt !== answer) throw new Error("the two rows differ from trying every subset"); }
    const lab = { free: ["cha: không chọn", "parent left out"], take: ["cha: được chọn", "parent taken"], any: ["con: tùy ý", "child: either"], none: ["con: không chọn", "child left out"], join: ["ghép lại", "joined"] };

    push(0, ["Chọn nút, không chọn cha cùng con", "Pick nodes, never parent and child"], [`Chọn một nhóm nút trên cây sao cho không có <b>cha và con</b> cùng được chọn, và tổng các số chia hết cho <b>${k}</b>.`, `Pick a group of nodes on the tree with no <b>parent and child</b> both picked, and with a sum divisible by <b>${k}</b>.`]);
    push(0, ["Đếm có bao nhiêu nhóm", "Count such groups"], pick ? [`Một nhóm đúng: ${pick.map((i) => nums[i]).join(" + ")} = ${pick.reduce((a, i) => a + nums[i], 0)}. Tất cả có <b>${answer}</b> nhóm, không tính nhóm rỗng.`, `One such group: ${pick.map((i) => nums[i]).join(" + ")} = ${pick.reduce((a, i) => a + nums[i], 0)}. In all there ${answer === 1 ? "is" : "are"} <b>${answer}</b>, not counting the empty group.`] : [`Ở đây có <b>${answer}</b> nhóm như vậy.`, `Here there ${answer === 1 ? "is" : "are"} <b>${answer}</b>.`], { pick });
    push(1, ["Mỗi nút hai con số?", "Two numbers per node?"], answer !== total ? [`Đếm số nhóm khi nút <b>có</b> hoặc <b>không</b> được chọn, giống bài trộm nhà trên cây. Cách này ra ${total} nhóm hợp lệ, nhưng <b>không biết tổng</b> của nhóm nào, còn đáp án là ${answer}.`, `Count the groups with the node <b>taken</b> or <b>left out</b>, as in house robber on a tree. That gives ${total} allowed groups but <b>none of their sums</b>; the answer is ${answer}.`] : [`Đếm số nhóm khi nút <b>có</b> hoặc <b>không</b> được chọn thì ra ${total}. Ở đây tình cờ nhóm nào cũng chia hết nên đúng, nhưng thường thì không.`, `Counting groups with the node <b>taken</b> or <b>left out</b> gives ${total}. Here every sum happens to be divisible, but usually not.`]);
    push(1, ["Thử mọi nhóm?", "Try every group?"], [`${n} nút có 2${n < 10 ? "⁰¹²³⁴⁵⁶⁷⁸⁹"[n] : "ⁿ"} nhóm. Với 1.000 nút, số nhóm dài hơn <b>300 chữ số</b>.`, `${n} node${es(n)} give 2${n < 10 ? "⁰¹²³⁴⁵⁶⁷⁸⁹"[n] : "ⁿ"} groups. With 1,000 nodes the count has more than <b>300 digits</b>.`]);
    push(2, ["Chỉ cần nhớ số dư", "Only the remainder matters"], [`Muốn biết tổng có chia hết cho ${k} không, chỉ cần <b>số dư</b>. Vì vậy mỗi nút giữ hai hàng, mỗi hàng ${k} ô: ô r đếm các nhóm có tổng dư r.`, `To know whether a sum is divisible by ${k}, its <b>remainder</b> is enough. So each node keeps two rows of ${k} cells: cell r counts the groups whose sum leaves r.`], { rows: pic ? [[["không chọn", "left out"], num(nums.map((_, i) => i ? 0n : 1n).concat(Array(k).fill(0n)).slice(0, k))], [["được chọn", "taken"], Array.from({ length: k }, (_, r) => +(r === nums[n - 1] % k))]] : null, par: n - 1, lines: [0, 1] });
    push(2, ["Ghép con vào cha", "Join a child to its parent"], ["Cha <b>không chọn</b>: con tùy ý. Cha <b>được chọn</b>: con phải bỏ ra. Ghép hai nhóm thì <b>nhân số cách</b> và <b>cộng số dư</b>; vượt quá k thì quay vòng về 0.", "Parent <b>left out</b>: the child is free. Parent <b>taken</b>: the child must stay out. Joining two groups <b>multiplies the counts</b> and <b>adds the remainders</b>, wrapping around at k."], { lines: [4, 5, 6] });
    for (const e of log) {
      push(2, [`Nút ${e.c} vào nút ${e.p}: cha không chọn`, `Node ${e.c} into ${e.p}: parent left out`], [`Con tùy ý, nên cộng hai hàng của nút ${e.c}. Ô dư 0 = ${e.f0} = <b>${e.no[0]}</b>; các ô khác tính tương tự.`, `The child is free, so add node ${e.c}'s two rows. Cell 0 = ${e.f0} = <b>${e.no[0]}</b>; the others work the same way.`], { rows: [[lab.free, e.a], [lab.any, e.ei], [lab.join, e.no]], child: e.c, par: e.p, gone: e.gone, lines: [2, 3, 4, 6] });
      push(2, [`Nút ${e.c} vào nút ${e.p}: cha được chọn`, `Node ${e.c} into ${e.p}: parent taken`], [`Cha đã chọn nên con phải bỏ ra: chỉ dùng hàng <b>không chọn</b> của nút ${e.c}. Ô dư 0 = ${e.f1} = <b>${e.ni[0]}</b>.`, `With the parent taken the child stays out: use only node ${e.c}'s <b>left out</b> row. Cell 0 = ${e.f1} = <b>${e.ni[0]}</b>.`], { rows: [[lab.take, e.b], [lab.none, e.oc], [lab.join, e.ni]], child: e.c, par: e.p, gone: e.gone, lines: [5, 6] });
    }
    const end = pic ? { rows: [[["gốc: không chọn", "root left out"], num(out[0])], [["gốc: được chọn", "root taken"], num(inn[0])]], gone: done, par: 0 } : {};
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], [`Ở gốc, cộng hai ô dư 0 rồi bớt nhóm rỗng: ${out[0][0]} + ${inn[0][0]} − 1 = <b>${answer}</b>.`, `At the root, add the two cells of remainder 0 and drop the empty group: ${out[0][0]} + ${inn[0][0]} − 1 = <b>${answer}</b>.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cạnh ghép hai lần, mỗi lần k × k phép nhân: <b>O(n · k²)</b>, khoảng 20 triệu phép. Bộ nhớ O(n · k).", "Each edge is joined twice with k × k products: <b>O(n · k²)</b>, about 20 million. Memory is O(n · k)."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi điều kiện là <b>chia hết cho k</b>, thay mỗi con số đếm bằng một hàng đếm <b>theo số dư</b>. Ghép hai phần độc lập: nhân số cách, cộng số dư.", "When the condition is <b>divisible by k</b>, replace each count by a row of counts <b>per remainder</b>. Joining independent parts multiplies counts and adds remainders."], end);
    return { parent, nums, n, k, pic, answer, steps };
  },

  draw(st, g, { parent, nums, n, k, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`cây có ${n} nút, k = ${k}`, `a tree of ${n} nodes, k = ${k}`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const kids = nums.map(() => []), dep = [0]; for (let i = 1; i < n; i++) { kids[parent[i]].push(i); dep[i] = dep[parent[i]] + 1; } const px = []; let leaf = 0; const go = (v) => { if (!kids[v].length) return void (px[v] = leaf++); kids[v].forEach(go); px[v] = (px[kids[v][0]] + px[kids[v].at(-1)]) / 2; }; go(0);
    const tw = side ? W * .42 : W, D = Math.max(...dep), dy = Math.min(56, 196 / Math.max(1, D)), dx = Math.min(74, (tw - 50) / Math.max(1, leaf - 1)), X = (v) => tw / 2 + (px[v] - (leaf - 1) / 2) * dx, Y = (v) => 24 + dep[v] * dy, h = Math.min(32, dy - 7), fs = (t, w, m) => Math.min(m, w * 1.65 / String(t).length);
    for (let i = 1; i < n; i++) { const on = st.child === i; g.line("e" + i, X(parent[i]), Y(parent[i]) + h / 2, X(i), Y(i) - h / 2, { c: on ? "g1" : st.gone?.includes(i) ? "g2" : "line", w: on ? 4 : 2, layer: 0 }); }
    nums.forEach((v, i) => { const pk = st.pick?.includes(i), c = pk ? "g2" : st.child === i ? "g1" : st.par === i ? "g3" : st.gone?.includes(i) ? "g2" : "g0"; g.box("n" + i, X(i), Y(i), 38, h, { t: v, size: fs(v, 36, Math.min(17, h - 9)), bold: true, r: 14, c, fill: pk || st.child === i || st.par === i ? "solid" : st.gone?.includes(i) ? "tint" : "pane" }); g.text("i" + i, X(i) + 26, Y(i) - h / 2 + 3, i, { size: 11, c: "soft" }); });
    const bottom = 24 + D * dy + h / 2, ty = side ? 40 : bottom + 26, H = side ? Math.max(bottom, 196) + 8 : ty + 152, lx = side ? W * .46 : 4, lw = side ? 130 : 104, cw = Math.min(side ? 62 : 48, (W - lx - lw - 6) / k), CX = (r) => lx + lw + (r + .5) * cw;
    if (st.rows) {
      for (let r = 0; r < k; r++) g.text("h" + r, CX(r), ty, [`dư ${r}`, k > 4 && !side ? `r ${r}` : `rem ${r}`], { size: Math.min(13, cw * .3), c: "soft" });
      st.rows.forEach(([name, row], z) => { const last = z === 2, y = ty + 26 + z * 40 + (last ? 6 : 0), c = last ? "g2" : st.child === undefined || !z ? "g3" : "g1"; g.text("l" + z, lx + lw / 2 - 2, y, name, { size: side ? 14 : 12.5, bold: last, c }); row.forEach((v, r) => g.box(`c${z}-${r}`, CX(r), y, cw - 5, 30, { t: v, size: fs(v, cw - 8, 16), bold: true, r: 6, c, fill: last || (st.child === undefined && r === 0 && st.gone) ? "solid" : v ? "tint" : "pane" })); });
    }
    g.text("floor", 0, H, "");
  },
};
