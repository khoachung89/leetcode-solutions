const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 854, K-Similar Strings. A search tree of strings grows level by level, one swap per level, and only swaps that fix the first wrong letter are tried. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a breadth-first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcabc", "bcacab"] },
    short: { name: ["Bốn chữ", "Four letters"], input: ["aabc", "abca"] },
    distinct: { name: ["Không lặp chữ", "No repeated letter"], input: ["abcdef", "fedcba"] },
  },
  random() {
    const mix = (s) => { const a = [...s]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.join(""); };
    for (;;) {
      const bag = ["aabc", "abbcc", "aabcd", "aabbc", "aabbcc", "aabbcd", "abcdef"][Math.floor(Math.random() * 7)], pair = [mix(bag), mix(bag)];
      const { nodes, answer } = PROBLEM.search2(...pair), wide = Array(answer + 1).fill(0);
      nodes.forEach((x) => wide[x.lv]++);
      if (answer && answer < 5 && Math.max(...wide) < 5) return pair;
    }
  },
  code: [
    "queue, seen, swaps = deque([s1]), {s1}, 0",
    "while queue:",
    "    swaps += 1",
    "    for _ in range(len(queue)):",
    "        cur = queue.popleft()",
    ["        i = 0                         # chỗ sai đầu tiên", "        i = 0                         # first wrong position"],
    "        while cur[i] == s2[i]: i += 1",
    "        for j in range(i + 1, n):",
    "            if cur[j] == s2[i] and cur[j] != s2[j]:",
    ["                nxt = swap(cur, i, j)", "                nxt = swap(cur, i, j)"],
    "                if nxt == s2: return swaps",
    "                if nxt not in seen:",
    "                    seen.add(nxt); queue.append(nxt)",
  ],
  swap(s, i, j) { const a = [...s]; [a[i], a[j]] = [a[j], a[i]]; return a.join(""); },
  wrong(s, t) { let i = 0; while (i < t.length && s[i] === t[i]) i++; return i; },
  picks(s, t) { const i = PROBLEM.wrong(s, t), out = []; for (let j = i + 1; j < t.length; j++) if (s[j] === t[i] && s[j] !== t[j]) out.push(j); return out; },
  // The whole search. nodes: strings in the order found; pops: what each expansion did.
  search2(s1, s2) {
    const { swap, wrong, picks } = PROBLEM, nodes = [{ s: s1, lv: 0, par: -1 }], id = new Map([[s1, 0]]), pops = [];
    if (s1 === s2) return { nodes, pops, answer: 0 };
    for (let q = 0; q < nodes.length; q++) {
      const cur = nodes[q], i = wrong(cur.s, s2), js = picks(cur.s, s2), made = [];
      for (const j of js) {
        const s = swap(cur.s, i, j), known = id.has(s);
        if (!known) { id.set(s, nodes.length); nodes.push({ s, lv: cur.lv + 1, par: q, i, j }); }
        made.push({ j, to: id.get(s), known });
        if (s === s2) { pops.push({ q, i, js, made, shown: nodes.length, hit: true }); return { nodes, pops, answer: cur.lv + 1 }; }
      }
      pops.push({ q, i, js, made, shown: nodes.length });
    }
  },

  record([s1, s2]) {
    const { swap, wrong, picks } = PROBLEM, n = s1.length, steps = [], { nodes, pops, answer } = PROBLEM.search2(s1, s2);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cur: s1, shown: 0, js: [], links: [], ...extra });
    const list = (xs, w) => xs.length > 1 ? xs.slice(0, -1).join(", ") + ` ${w} ` + xs.at(-1) : String(xs[0]);
    const times = (k) => `${k} swap${k === 1 ? "" : "s"}`, path = [];
    for (let q = nodes.length - 1; answer && q >= 0; q = nodes[q].par) path.unshift(q);
    const bad = [...s1].filter((c, i) => c !== s2[i]).length, pairs = n * (n - 1) / 2;

    push(0, ["Biến chuỗi trên thành chuỗi dưới", "Turn the top string into the bottom one"], [`Hai chuỗi có <b>cùng các chữ</b>, chỉ khác thứ tự. ${bad ? `Có ${bad} chỗ đang sai (không có vạch nối).` : "Ở đây chúng đã giống hệt nhau."}`, `Both strings hold <b>the same letters</b> in a different order. ${bad ? `${bad} positions are wrong (no link between the rows).` : "Here they are already identical."}`]);
    if (answer) {
      const a = nodes[path[1]];
      push(0, ["Mỗi lần được đổi chỗ hai chữ", "One move swaps two letters"], [`Ví dụ đổi chữ ở vị trí <b>${a.i}</b> với chữ ở vị trí <b>${a.j}</b>. Hai chữ bất kỳ đều đổi được, không cần đứng cạnh nhau.`, `For example, swap the letters at positions <b>${a.i}</b> and <b>${a.j}</b>. Any two letters may be swapped, neighbours or not.`], { js: [a.j], i: a.i });
      push(0, ["Hỏi: ít nhất bao nhiêu lần đổi?", "What is the fewest swaps?"], [`Ở đây đáp án là <b>${answer}</b>. Câu hỏi là làm sao chắc chắn không có cách nào ít hơn.`, `Here the answer is <b>${answer}</b>. The question is how to be sure that nothing shorter exists.`], { cur: s2 });
    } else push(0, ["Không cần đổi lần nào", "No swap is needed"], ["Hai chuỗi bằng nhau thì đáp án là <b>0</b>.", "Equal strings give the answer <b>0</b>."]);

    push(1, ["Thử mọi cách đổi?", "Try every swap?"], pairs > 1 ? [`Từ một chuỗi dài ${n} có <b>${pairs} cặp</b> để đổi. Hai lần đổi liên tiếp đã có ${pairs} × ${pairs} = ${pairs * pairs} cách, ba lần là ${pairs ** 3}. Dài 20 thì mỗi lần có tới 190 cặp.`, `A string of length ${n} has <b>${pairs} pairs</b> to swap. Two swaps in a row already give ${pairs} × ${pairs} = ${pairs * pairs} ways, three give ${pairs ** 3}. At length 20 each move has 190 pairs.`]
      : ["Chuỗi này quá ngắn nên không sao. Nhưng dài 20 thì mỗi lần có tới <b>190 cặp</b>, và số cách nhân lên sau từng lần đổi.", "This string is too short to matter. But at length 20 each move has <b>190 pairs</b>, and the count multiplies with every swap."], { every: true });
    const greedy = [s1];
    while (greedy.at(-1) !== s2) { const s = greedy.at(-1); greedy.push(swap(s, wrong(s, s2), picks(s, s2)[0])); }
    const g = greedy.length - 1;
    push(1, ["Sửa từ trái sang, gặp chữ nào lấy chữ đó?", "Fix left to right with the first match?"], g > answer ? [`Luôn lấy chữ đúng <b>đầu tiên</b> tìm thấy: tốn ${g} lần đổi, trong khi chỉ cần <b>${answer}</b>. Khi một chữ xuất hiện nhiều lần, <b>lấy chữ nào</b> là chuyện quan trọng.`, `Always taking the <b>first</b> matching letter costs ${times(g)}, but <b>${answer}</b> ${answer === 1 ? "is" : "are"} enough. When a letter appears more than once, <b>which copy</b> we take matters.`]
      : [`Luôn lấy chữ đúng <b>đầu tiên</b> tìm thấy: ở đây tốn ${g} lần, vừa đúng tối ưu. Nhưng khi một chữ lặp lại, chọn nhầm bản sao có thể tốn thêm lần đổi.`, `Always taking the <b>first</b> matching letter costs ${times(g)} here, which happens to be optimal. But with repeated letters, the wrong copy can cost extra swaps.`], { greedy, cur: s2 });

    if (!answer) push(2, ["Kiểm tra trước: đã bằng nhau", "Check first: already equal"], ["Bằng nhau thì trả về 0 ngay, không cần tìm kiếm gì.", "If they are equal, return 0 at once. No search is needed."], { shown: 1 });
    else {
      const i = wrong(s1, s2), js = picks(s1, s2);
      push(2, ["Ý chính 1: chỉ sửa chỗ sai đầu tiên", "Key idea 1: fix only the first wrong spot"], [`Sớm muộn gì vị trí <b>${i}</b> cũng phải nhận chữ “${s2[i]}”. Sửa nó <b>ngay bây giờ</b> không làm tăng số lần đổi, nên khỏi xét các chỗ khác.`, `Sooner or later position <b>${i}</b> must get the letter “${s2[i]}”. Doing it <b>right now</b> never costs extra, so we can ignore the other spots.`], { i });
      push(2, ["Ý chính 2: chỉ lấy chữ đang đứng sai", "Key idea 2: take only misplaced letters"], [`Chữ “${s2[i]}” phải lấy từ một chỗ <b>cũng đang sai</b>: vị trí ${list(js, "hoặc")}. Lấy chữ đã đúng chỗ thì chỉ tạo ra lỗi mới. Còn <b>${js.length}</b> cách thay vì ${pairs}.`, `The “${s2[i]}” must come from a spot that is <b>also wrong</b>: position ${list(js, "or")}. Moving a letter that is already right just makes a new mistake. That leaves <b>${js.length}</b> of ${pairs} swaps.`], { i, js });
      push(2, ["Tìm theo tầng (BFS)", "Search level by level (BFS)"], ["Mỗi chuỗi là một nút, mỗi lần đổi đi xuống <b>một tầng</b>. Xét hết tầng trên rồi mới xuống tầng dưới, nên lần đầu gặp đích là số lần đổi <b>ít nhất</b>.", "Each string is a node and each swap goes <b>one level</b> down. We finish a level before the next, so the first time we meet the target is with the <b>fewest</b> swaps."], { shown: 1, lines: [0] });
    }
    const CAP = 14, links = [];
    pops.forEach((p, k) => {
      const cur = nodes[p.q].s, here = { cur, i: p.i, js: p.js, at: p.q };
      const chips = [{ c: "g3", t: [`tầng đang xét <strong>${nodes[p.q].lv}</strong>`, `level in progress <strong>${nodes[p.q].lv}</strong>`] }, { c: "g0", t: [`còn chờ <strong>${p.shown - p.q - 1}</strong>`, `waiting <strong>${p.shown - p.q - 1}</strong>`] }];
      if (k < CAP && k < 2) push(2, [`Xét “${cur}”`, `Look at “${cur}”`], [`Chỗ sai đầu tiên là vị trí <b>${p.i}</b>, cần chữ “${s2[p.i]}”. Có thể lấy từ vị trí <b>${list(p.js, "hoặc")}</b>.`, `The first wrong spot is position <b>${p.i}</b>, which needs “${s2[p.i]}”. It can come from position <b>${list(p.js, "or")}</b>.`], { ...here, shown: k ? pops[k - 1].shown : 1, links: [...links], lines: [3, 4, 5, 6, 7, 8], calc: [chips[0], { c: "g0", t: [`còn chờ <strong>${(k ? pops[k - 1].shown : 1) - p.q - 1}</strong>`, `waiting <strong>${(k ? pops[k - 1].shown : 1) - p.q - 1}</strong>`] }] });
      if (k < CAP) for (const m of p.made) links.push([p.q, m.to, m.known]);
      const fresh = p.made.filter((m) => !m.known).length, old = p.made.length - fresh;
      if (p.hit) push(2, ["Gặp đích!", "Target reached!"], [`Từ “${cur}”, đổi vị trí ${p.i} với ${p.made.at(-1).j} thì ra đúng “${s2}”. Dừng ngay: <b>${answer}</b> lần đổi.`, `From “${cur}”, swapping positions ${p.i} and ${p.made.at(-1).j} gives exactly “${s2}”. Stop at once: <b>${times(answer)}</b>.`], { ...here, js: p.made.map((m) => m.j), shown: p.shown, links: links.slice(-60), hit: true, lines: [9, 10], calc: chips });
      else if (k < CAP) push(2, [`“${cur}” sinh ra ${fresh} chuỗi mới`, `“${cur}” gives ${fresh} new string${fresh === 1 ? "" : "s"}`],
        old ? [`${old === p.made.length ? (old > 1 ? `Cả ${old} chuỗi tạo ra` : "Chuỗi tạo ra") : `${old} chuỗi tạo ra`} <b>đã gặp trước đó</b> (nét đứt), nên không xếp hàng lần nữa.${fresh ? " Phần còn lại vào hàng chờ." : ""}`, `${old === p.made.length ? (old > 1 ? `${old === 2 ? "Both" : `All ${old}`} results were` : "The only result was") : `${old} of the results ${old > 1 ? "were" : "was"}`} <b>seen before</b> (dashed line), so ${old > 1 ? "they are" : "it is"} not queued again.${fresh ? " The rest joins the queue." : ""}`]
          : [`Vị trí ${p.i} nhận “${s2[p.i]}” từ vị trí ${list(p.js, "hoặc")}. ${fresh > 1 ? "Mỗi cách là một nhánh, xếp vào hàng chờ." : "Chỉ có một cách, xếp vào hàng chờ."}`, `Position ${p.i} takes “${s2[p.i]}” from position ${list(p.js, "or")}. ${fresh > 1 ? "Each way is a branch and joins the queue." : "There is only one way, and it joins the queue."}`],
        { ...here, shown: p.shown, links: [...links], fresh: p.made.filter((m) => !m.known).map((m) => m.to), lines: [7, 8, 9, 11, 12], calc: chips });
      else if (k === CAP) push(2, ["Tua nhanh", "Fast forward"], ["Các chuỗi còn lại được xét y như vậy, tầng này xong mới tới tầng sau.", "The remaining strings are handled the same way, one level after another."], { ...here, shown: p.shown, links: [...links], lines: [1, 2, 3], calc: chips });
    });

    const all = links.slice(-60), end = { cur: s2, shown: nodes.length, links: all, path };
    if (answer) {
      let s = s1;
      for (const q of path.slice(1)) { s = swap(s, nodes[q].i, nodes[q].j); if (s !== nodes[q].s) throw new Error("the path does not replay"); }
      if (s !== s2 || g < answer) throw new Error("the shortest path is wrong");
    }
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], answer ? [`Đi theo đường đậm từ trên xuống: <b>${answer}</b> lần đổi${answer > 1 ? ", lần lượt đổi các vị trí ghi ở trên" : ""}.`, `Follow the thick path from top to bottom: <b>${times(answer)}</b>${answer > 1 ? ", at the positions listed above" : ""}.`] : ["Hai chuỗi giống nhau ngay từ đầu: <b>0</b> lần đổi.", "The strings were equal from the start: <b>0</b> swaps."], { ...end, lines: answer ? [10] : [], calc: path.slice(1).map((q) => ({ c: "g2", t: `${nodes[q].i} ↔ ${nodes[q].j}` })) });
    push(3, ["Chi phí", "Cost"], [`Xấu nhất vẫn là <b>hàm mũ</b>, nhưng hai ý chính cắt bỏ hầu hết nhánh: ở đây chỉ gặp <b>${nodes.length}</b> chuỗi. Bộ nhớ bằng số chuỗi đã gặp.`, `The worst case is still <b>exponential</b>, but the two key ideas cut most branches: here we met only <b>${nodes.length}</b> string${nodes.length === 1 ? "" : "s"}. Memory grows with the strings seen.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Ít bước nhất” thường là <b>đường đi ngắn nhất</b>: dùng BFS. Nếu thứ tự các bước không quan trọng, hãy <b>cố định một thứ tự</b> để bớt nhánh.", "“Fewest moves” is often a <b>shortest path</b>: use BFS. If the order of moves does not matter, <b>fix one order</b> to cut the branches."], end);
    return { s1, s2, n, nodes, depth: Math.max(answer, 1), answer, steps };
  },

  draw(st, g, { s2, n, nodes, answer }) {
    const { W } = g, side = W >= 640, cw = side ? Math.min(52, (W * .4 - 66) / n) : Math.min(42, (W - 66) / n), benchW = 66 + cw * n, rows = Math.max(answer, 1) + 1;
    const lw = side ? 12 : 10, nw = n * lw + 12, nh = side ? 34 : 26, gapY = side ? 40 : 21, slot = side ? Math.min(nw + 34, (W - benchW - 90) / 4) : Math.min(nw + 12, (W - 34) / 4);
    const treeW = 34 + slot * 4, gapX = side ? Math.min(90, W - benchW - treeW) : 0, left = side ? (W - benchW - gapX - treeW) / 2 : (W - benchW) / 2;
    const treeH = 26 + rows * nh + (rows - 1) * gapY, arc = side ? 62 : 42, bh = arc + cw * 2 + 40, top = side ? Math.max(0, (treeH - bh) / 2) : 0;
    const bx = side && !st.shown && !st.greedy ? (W - benchW) / 2 : left, X = (i) => bx + 66 + (i + .5) * cw, y1 = top + arc + cw / 2, y2 = y1 + cw + 20, s = st.cur;
    // The bench: the current string above the target.
    g.text("lc", bx + 56, y1, ["đang có", "now"], { a: "end", size: 14 });
    g.text("lt", bx + 56, y2, ["đích", "target"], { a: "end", size: 14 });
    [...s2].forEach((c, i) => {
      const ok = s[i] === c, me = st.i === i, pick = st.js.includes(i);
      if (ok) g.line("m" + i, X(i), y1 + cw / 2, X(i), y2 - cw / 2, { c: "g2", w: 4 });
      g.box("c" + i, X(i), y1, cw - 5, cw - 5, { t: s[i], c: me ? "red" : pick ? "g1" : ok ? "g2" : "line", fill: me || pick || ok ? "tint" : "pane", on: me || pick, bold: me || pick, size: cw * .5 });
      g.box("t" + i, X(i), y2, cw - 5, cw - 5, { t: c, c: me ? "red" : ok ? "g2" : "line", fill: ok || me ? "tint" : "pane", on: me, size: cw * .5 });
      g.text("x" + i, X(i), y2 + cw / 2 + 10, String(i), { size: 13, c: me ? "red" : pick ? "g1" : "soft", bold: me || pick });
    });
    const up = y1 - cw / 2 - 1;
    for (const j of st.js) g.line("a" + j, X(j), up, X(st.i), up, { bend: -Math.min(arc - 10, 12 + (j - st.i) * 7), c: "g1", w: 2.5, arrow: true, layer: 2 });
    if (st.every) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) g.line(`e${i}-${j}`, X(i), up, X(j), up, { bend: Math.min(arc - 6, 8 + (j - i) * 6.5), c: "red", w: 1.2, layer: 2 });

    // The search tree, one row per number of swaps. Correct letters are green and bold.
    const tx = side ? left + benchW + gapX : (W - treeW) / 2, ty = (side ? Math.max(0, (bh - treeH) / 2) : bh + 14), Y = (lv) => ty + 26 + nh / 2 + lv * (nh + gapY);
    const node = (key, x, y, str, o = {}) => {
      g.box("n" + key, x, y, nw, nh, { c: "line", ...o });
      [...str].forEach((c, i) => g.text(`l${key}-${i}`, x + (i - (n - 1) / 2) * lw, y, c, { size: side ? 17 : 15, c: c === s2[i] ? "g2" : "ink", bold: c === s2[i], dim: o.dim, from: o.from }));
    };
    const rank = [], wide = Array(rows).fill(0);
    nodes.forEach((x, q) => { rank[q] = wide[x.lv]++; });
    const spot = (q) => [tx + 34 + slot * 2 + (rank[q] - (wide[nodes[q].lv] - 1) / 2) * slot, Y(nodes[q].lv)];
    const head = (count) => {
      g.text("th", tx + 2, ty + 8, ["số lần đổi", "swaps"], { a: "start", size: 14 });
      for (let lv = 0; lv < count; lv++) g.text("lv" + lv, tx + 12, Y(lv), String(lv), { size: 16, bold: true, c: "g3" });
    };
    if (st.greedy) {
      // One more row than the best answer may be needed, so the chain is packed into the same height.
      const step = st.greedy.length > rows ? (rows - 1) * (nh + gapY) / (st.greedy.length - 1) : nh + gapY, tight = Math.max(step, nh + 6), at = (k) => Y(0) + k * tight, cx = tx + 34 + slot * 2;
      g.text("th", tx + 2, ty + 8, ["số lần đổi", "swaps"], { a: "start", size: 14 });
      st.greedy.forEach((str, k) => {
        g.text("lv" + k, tx + 12, at(k), String(k), { size: 16, bold: true, c: k > answer ? "red" : "g3" });
        if (k) g.line("gl" + k, cx, at(k - 1) + nh / 2, cx, at(k) - nh / 2, { c: k > answer ? "red" : "soft", w: 3 });
        node("g" + k, cx, at(k), str, k > answer ? { c: "red", on: true } : {});
        if (k > answer) g.text("ge" + k, cx + nw / 2 + 10, at(k), ["bước thừa", "extra"], { a: "start", size: 14, c: "red", bold: true });
      });
    } else if (st.shown) {
      head(rows);
      const onPath = (a, b) => st.path?.includes(a) && st.path.includes(b);
      for (const [a, b, known] of st.links) { const p = spot(a), q = spot(b), hot = onPath(a, b) && !known;
        // A string met again on the same level or higher: the dashed line runs under the row.
        if (nodes[b].lv <= nodes[a].lv) { g.line(`k${a}-${b}`, p[0], p[1] + nh / 2, q[0], q[1] + nh / 2, { bend: p[0] > q[0] ? 7 : -7, c: a === st.at ? "g1" : "soft", dash: true }); continue; }
        g.line(`k${a}-${b}`, p[0], p[1] + nh / 2, q[0], q[1] - nh / 2, { c: hot ? "g2" : a === st.at ? "g1" : "soft", w: hot ? 5 : 2, dash: known }); }
      nodes.slice(0, st.shown).forEach((x, q) => {
        const now = q === st.at, goal = x.s === s2, way = st.path?.includes(q), past = st.at !== undefined && q < st.at;
        node(q, ...spot(q), x.s, { c: now ? "red" : goal || way ? "g2" : st.fresh?.includes(q) ? "g1" : "line", on: now || way || goal || st.fresh?.includes(q), fill: goal || now ? "tint" : "pane", dim: (past || st.path && !way) && .6, from: st.fresh?.includes(q) ? spot(x.par) : undefined });
      });
    }
    g.text("floor", 0, Math.max(top + bh - 10, ty + treeH - 8), "");
  },
};
