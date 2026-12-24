const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 839, Similar String Groups. Two words at a time are laid over each other letter by letter, a line joins them when one swap turns one into the other, and union-find merges their groups. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["stop", "post", "pots", "spot", "tops", "opts"]] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [["tars", "rats", "arts", "star"]] },
    one: { name: ["Chung một nhóm", "All in one group"], input: [["abcd", "badc", "bacd", "abdc"]] },
  },
  random() {
    const R = (k) => Math.floor(Math.random() * k), base = ["tars", "stop", "care", "leaf"][R(4)], words = [base], n = 4 + R(3);
    while (words.length < n) {
      const w = [...words[R(words.length)]];
      for (let k = R(3) + 1; k--;) { const i = R(4), j = R(4); [w[i], w[j]] = [w[j], w[i]]; }
      if (!words.includes(w.join(""))) words.push(w.join(""));
    }
    return [words];
  },
  code: [
    "parent = list(range(n)); groups = n",
    "",
    "def similar(a, b):",
    "    diff = sum(x != y for x, y in zip(a, b))",
    ["    return diff in (0, 2)        # các từ cùng bộ chữ", "    return diff in (0, 2)        # words share the same letters"],
    "",
    "for i in range(n):",
    "    for j in range(i + 1, n):",
    "        ri, rj = find(i), find(j)",
    "        if ri != rj and similar(strs[i], strs[j]):",
    "            parent[ri] = rj",
    "            groups -= 1",
    "return groups",
  ],

  record([words]) {
    const n = words.length, steps = [], parent = words.map((_, i) => i), links = [];
    const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
    const top = (x, p = parent) => { while (p[x] !== x) x = p[x]; return x; };
    const diff = (a, b) => [...a].map((c, i) => c === b[i] ? -1 : i).filter((i) => i >= 0), near = (i, j) => { const d = diff(words[i], words[j]).length; return d === 0 || d === 2; };
    // Colours: a group gets one when it has two words, and keeps it while it lives.
    const paint = {};
    const colours = () => {
      const by = {};
      words.forEach((_, i) => (by[top(i)] ??= []).push(i));
      const used = new Set(), out = Array(n).fill(null);
      for (const g of Object.values(by)) if (g.length > 1) { const old = g.map((i) => paint[i]).find((c) => c !== undefined && !used.has(c)); if (old !== undefined) { used.add(old); g.forEach((i) => out[i] = old); } }
      for (const g of Object.values(by)) if (g.length > 1 && out[g[0]] === null) { let c = 0; while (used.has(c)) c++; used.add(c); g.forEach((i) => out[i] = c); }
      out.forEach((c, i) => { if (c === null) delete paint[i]; else paint[i] = c; });
      return out;
    };
    let groups = n, shown = colours();
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, parent: [...parent], links: links.map((x) => [...x]), col: shown, ...extra });
    const cmp = (a, b, more = {}) => ({ a, b, diff: diff(a, b), ...more });
    const many = (k) => [`${k} nhóm`, `${k} group${k > 1 ? "s" : ""}`];

    // Independent answer: walk along every similar pair.
    const pairs = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (near(i, j)) pairs.push([i, j]);
    const home = Array(n).fill(-1);
    let truth = 0;
    words.forEach((_, s) => { if (home[s] < 0) { const q = [s]; home[s] = truth; for (const u of q) for (const [i, j] of pairs) for (const [x, y] of [[i, j], [j, i]]) if (x === u && home[y] < 0) { home[y] = truth; q.push(y); } truth++; } });
    const sizes = Array(truth).fill(0);
    home.forEach((h) => sizes[h]++);
    let next = 0;
    const tint = sizes.map((s) => s > 1 ? next++ : null), final = home.map((h) => tint[h]);

    /* 1. the problem */
    const L = words[0].length, two = pairs.find(([i, j]) => words[i] !== words[j]), far = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!near(i, j)) far.push([i, j]);
    push(0, ["Các từ có cùng bộ chữ", "Words made of the same letters"], [`Có ${n} từ, từ nào cũng gồm đúng ${L} chữ cái ấy, chỉ <b>khác thứ tự</b>.`, `There ${n > 1 ? `are ${n} words` : "is 1 word"}. ${n > 1 ? "All use" : "It uses"} the same ${L} letters, only <b>the order may differ</b>.`]);
    if (two) push(0, ["Tương tự: đổi chỗ một lần là giống", "Similar: one swap makes them equal"], [`Đổi chỗ hai chữ trong “${words[two[0]]}” là ra “${words[two[1]]}”. Hai từ này <b>tương tự</b> nhau. Hai từ giống hệt cũng tính là tương tự.`, `Swap two letters of “${words[two[0]]}” and you get “${words[two[1]]}”. These two are <b>similar</b>. Two equal words count as similar too.`], { cmp: cmp(words[two[0]], words[two[1]]), pair: two, ok: true });
    push(0, ["Đếm số nhóm", "Count the groups"], [`Nối mọi cặp tương tự bằng một đường. Các từ <b>đi tới được nhau</b> qua các đường nối là một nhóm. Ở đây có <b>${many(truth)[0]}</b>.`, `Draw a line between every similar pair. Words that can <b>reach each other</b> along lines form a group. Here: <b>${many(truth)[1]}</b>.`], { links: pairs, col: final });

    /* 2. the trap */
    const heads = [], g = [];
    words.forEach((_, i) => { let k = heads.findIndex((h) => near(h, i)); if (k < 0) { k = heads.length; heads.push(i); } g.push(k); });
    const gs = heads.map((_, k) => g.filter((x) => x === k).length);
    next = 0;
    const gt = gs.map((s) => s > 1 ? next++ : null), wrong = { col: g.map((k) => gt[k] === null ? null : gt[k] % 5), links: words.map((_, i) => [heads[g[i]], i]).filter(([a, b]) => a !== b) };
    push(1, ["Chỉ so với từ đầu nhóm?", "Compare only with a group's first word?"], [`Mẹo nghe hợp lý: từ mới tương tự <b>từ đầu tiên</b> của nhóm nào thì vào nhóm đó, không thì mở nhóm mới. Kết quả: ${many(heads.length)[0]}.`, `It sounds fine: a new word joins a group if it is similar to that group's <b>first word</b>, otherwise it opens a new group. Result: ${many(heads.length)[1]}.`], wrong);
    const miss = pairs.find(([i, j]) => g[i] !== g[j]);
    if (miss) push(1, [`Sai: ${heads.length} nhóm thay vì ${truth}`, `Wrong: ${heads.length} groups instead of ${truth}`], [`“${words[miss[0]]}” và “${words[miss[1]]}” tương tự nhau mà lại bị tách ra hai nhóm. Mẹo này không xét đủ các cặp nên <b>bỏ sót đường nối</b> này.`, `“${words[miss[0]]}” and “${words[miss[1]]}” are similar, yet they ended up in two groups. The shortcut does not look at every pair, so it <b>misses this line</b>.`], { ...wrong, cmp: cmp(words[miss[0]], words[miss[1]]), pair: miss, ok: true });
    else push(1, ["Lần này may mắn, lần khác thì không", "Lucky here, not in general"], ["Với ví dụ này kết quả vẫn đúng. Nhưng xét tars, rats, arts: tars và arts <b>không tương tự</b>, vậy mà vẫn chung nhóm nhờ rats ở giữa.", "On this input the count is right. But take tars, rats, arts: tars and arts are <b>not similar</b>, yet they share a group through rats in the middle."], { ...wrong, cmp: cmp("tars", "arts") });
    push(1, ["Tương tự không có tính bắc cầu", "Similar does not carry over"], [`A tương tự B, B tương tự C, nhưng A và C có thể khác nhau nhiều. Vì vậy phải xét <b>mọi cặp</b>: ở đây là ${n} × ${n - 1} / 2 = ${n * (n - 1) / 2}.`, `A is similar to B and B to C, but A and C may differ a lot. So <b>every pair</b> matters: here ${n} × ${n - 1} / 2 = ${n * (n - 1) / 2}.`]);

    /* 3. the solution */
    const show = two ? cmp(words[two[0]], words[two[1]]) : cmp("tars", "rats");
    push(2, ["Thử tương tự: đếm chỗ khác nhau", "Test for similar: count the differences"], ["Đặt hai từ chồng lên nhau. Vì cùng bộ chữ, <b>khác đúng 2 vị trí</b> nghĩa là hai chữ ấy bị tráo cho nhau. Khác 0 là giống hệt. Khác từ 3 trở lên thì một lần đổi không đủ.", "Lay one word over the other. With the same letters, <b>exactly 2 different places</b> means those two letters are crossed. 0 means equal. With 3 or more, one swap is not enough."], { cmp: show, lines: [2, 3, 4] });
    const chip = () => [{ c: "g0", t: `groups = <strong>${groups}</strong>` }];
    push(2, ["Lúc đầu mỗi từ là một nhóm", "At first every word is its own group"], ["Bảng parent ghi mỗi từ đang <b>trỏ tới ai</b>. Từ trỏ vào chính nó là đại diện nhóm. Hai từ cùng nhóm khi có cùng đại diện.", "The table parent says whom each word <b>points to</b>. A word pointing to itself represents its group. Two words share a group when their representative is the same."], { calc: chip(), lines: [0] });
    let skipped = [];
    const flush = () => {
      if (!skipped.length) return;
      const k = skipped.length, list = skipped.slice(0, 3).map(([i, j]) => `“${words[i]}” – “${words[j]}”`).join(", ") + (k > 3 ? "…" : "");
      push(2, [k > 1 ? `Bỏ qua ${k} cặp` : "Bỏ qua, đã cùng nhóm", k > 1 ? `Skip ${k} pairs` : "Skip, already in one group"], [`${list}: <b>đã cùng nhóm</b>, không cần so từng chữ nữa.`, `${list}: <b>already in the same group</b>, so there is no need to compare letters.`], { skip: skipped, calc: chip(), lines: [6, 7, 8, 9] });
      skipped = [];
    };
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const ri = find(i), rj = find(j), d = diff(words[i], words[j]).length, title = [`“${words[i]}” và “${words[j]}”`, `“${words[i]}” and “${words[j]}”`];
      if (ri === rj) { skipped.push([i, j]); continue; }
      flush();
      if (near(i, j)) {
        const both = words.filter((_, k) => top(k) === ri).length > 1 && words.filter((_, k) => top(k) === rj).length > 1;
        parent[ri] = rj; groups--; links.push([i, j]);
        shown = colours();
        push(2, title, [`${d ? "Khác <b>đúng 2 vị trí</b>" : "<b>Giống hệt</b>"}, vậy là tương tự. ${both ? "Hai nhóm nhập làm một" : "Nối lại"}: đại diện ${ri} trỏ sang ${rj}, còn ${many(groups)[0]}.`, `${d ? "They differ in <b>exactly 2 places</b>" : "They are <b>equal</b>"}, so they are similar. ${both ? "Two groups become one" : "Join them"}: representative ${ri} now points to ${rj}, leaving ${many(groups)[1]}.`], { cmp: cmp(words[i], words[j]), pair: [i, j], ok: true, set: ri, calc: chip(), lines: [6, 7, 8, 9, 10, 11] });
      } else push(2, title, [`Khác <b>${d} vị trí</b>, một lần đổi chỗ không đủ. Không nối.`, `They differ in <b>${d} places</b>, so one swap is not enough. No line.`], { cmp: cmp(words[i], words[j]), pair: [i, j], calc: chip(), lines: [6, 7, 8, 9] });
    }
    flush();
    if (groups !== truth) throw new Error("union-find differs from walking the lines");

    /* 4. the result */
    push(3, [`Kết quả: ${many(groups)[0]}`, `Result: ${many(groups)[1]}`], [`Bắt đầu với ${many(n)[0]}, nối thành công ${n - groups} lần, mỗi lần bớt một nhóm: ${n} − ${n - groups} = <b>${groups}</b>.`, `We began with ${many(n)[1]} and joined ${n - groups} time${n - groups === 1 ? "" : "s"}, one group fewer each time: ${n} − ${n - groups} = <b>${groups}</b>.`], { lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cặp so tối đa m chữ: thời gian <b>O(n² · m)</b>. Với 300 từ là 44.850 cặp, chạy rất nhanh. Bảng parent tốn O(n) bộ nhớ.", "Each pair compares at most m letters: <b>O(n² · m)</b> time. For 300 words that is 44,850 pairs, still fast. The table parent takes O(n) memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quan hệ “nối được với nhau qua trung gian” là bài đếm <b>nhóm liên thông</b>: mỗi vật là một điểm, mỗi cặp hợp lệ là một cạnh, rồi dùng Union-Find.", "“Linked through others” means counting <b>connected groups</b>: each item is a point, each valid pair is a line, and Union-Find does the rest."]);
    return { answer: groups, steps, words };
  },

  draw(st, g, { words }) {
    const { W } = g, n = words.length, side = W >= 640, L = Math.max(4, words[0].length), s = Math.min(side ? 58 : 34, (side ? W * .4 : W - 10) / L - 4), vgap = side ? 44 : 28;
    const panelW = Math.max(L * (s + 4), side ? 300 : 200), gap = side ? Math.min(90, W * .07) : 0, tcw = side ? 46 : 40, tableW = (side ? 70 : 60) + n * tcw;
    const leftW = Math.max(panelW, side ? tableW : 0), graphW = side ? Math.min(560, W - leftW - gap) : W, x0 = side ? (W - leftW - gap - graphW) / 2 : 0, mid = side ? x0 + leftW / 2 : W / 2;
    // Two words laid over each other.
    const top = s / 2 + 3, low = top + s + vgap, c = st.cmp;
    if (c) {
      const X = (k) => mid + (k - (c.a.length - 1) / 2) * (s + 4), okay = c.diff.length === 0 || c.diff.length === 2;
      [[c.a, top], [c.b, low]].forEach(([w, y], r) => [...w].forEach((ch, k) => {
        const bad = c.diff.includes(k);
        g.box(`l${r}_${k}`, X(k), y, s, s, { t: ch, size: s * .52, c: bad ? okay ? "g0" : "red" : "line", on: bad, fill: bad ? "tint" : "pane", bold: bad });
      }));
      for (let k = 0; k < c.a.length; k++) {
        if (!c.diff.includes(k)) g.line("q" + k, X(k), top + s / 2 + 3, X(k), low - s / 2 - 3, { c: "line", w: 2 });
        else if (c.diff.length === 2) g.line("q" + k, X(k), top + s / 2 + 3, X(c.diff.find((x) => x !== k)), low - s / 2 - 3, { c: "g0", w: 4 });
      }
      const d = c.diff.length;
      g.text("verdict", mid, low + s / 2 + 15, d ? okay ? ["khác 2 vị trí, chữ bị tráo: tương tự", "2 places differ, letters crossed: similar"] : [`khác ${d} vị trí: không tương tự`, `${d} places differ: not similar`] : ["giống hệt nhau: tương tự", "equal words: similar"], { c: okay ? "g0" : "red", bold: true, size: side ? 16 : 14 });
    } else g.text("idle", mid, (top + low) / 2, st.skip ? ["Cùng nhóm: không cần so chữ", "Same group: no letters to compare"] : st.part === 3 ? ["Đã xét xong mọi cặp", "Every pair has been checked"] : ["Chưa so cặp nào", "No pair on the table yet"], { size: side ? 16 : 14 });
    const panelH = low + s / 2 + 26;

    // The words as points, similar pairs as lines.
    const pw = Math.max(words[0].length * (side ? 13 : 9.5) + 20, 44), ph = side ? 40 : 30, gx = side ? x0 + leftW + gap + graphW / 2 : W / 2, rx = Math.min((graphW - pw) / 2 - 4, side ? 210 : 122), ry = side ? 130 : 64;
    const gy = side ? ry + ph / 2 + 20 : panelH + ry + ph / 2 + 16, P = (i) => { const a = -Math.PI / 2 + 2 * Math.PI * (i + (n % 2 ? 0 : .5)) / n; return n > 1 ? [gx + rx * Math.cos(a) * (n === 4 ? 1.1 : 1), gy + ry * Math.sin(a) * (n === 4 ? 1.1 : 1)] : [gx, gy]; };
    const hot = (i, j) => st.pair && st.pair[0] === i && st.pair[1] === j;
    for (const [i, j] of st.links) if (!hot(i, j)) g.line(`e${Math.min(i, j)}_${Math.max(i, j)}`, ...P(i), ...P(j), { c: st.col[i] === null ? "soft" : "g" + st.col[i], w: 4 });
    if (st.pair) g.line(`e${st.pair[0]}_${st.pair[1]}`, ...P(st.pair[0]), ...P(st.pair[1]), { c: "red", w: st.ok ? 5 : 2, dash: !st.ok });
    for (const [i, j] of st.skip || []) g.line(`s${i}_${j}`, ...P(i), ...P(j), { c: "soft", w: 1.5, dash: true });
    const cut = st.pair && !st.ok;
    if (cut) { const [a, b] = st.pair.map(P); g.text("cut", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, "✕", { c: "red", bold: true, size: 20 }); }
    words.forEach((w, i) => {
      const [x, y] = P(i), on = st.pair?.includes(i), k = st.col[i];
      g.box("w" + i, x, y, pw, ph, { t: w, size: side ? 20 : 16, r: ph / 2, c: on ? "red" : k === null ? "soft" : "g" + k, fill: k === null ? "pane" : "tint", on: on || k !== null, edge: 1.5, bold: on });
      g.text("i" + i, x, y + (Math.sin(-Math.PI / 2 + 2 * Math.PI * (i + (n % 2 ? 0 : .5)) / n) < -.05 ? -1 : 1) * (ph / 2 + 10), String(i), { size: 13 });
    });

    // Who points to whom.
    const run = st.part > 1, ty = side ? panelH + 34 : gy + ry + ph / 2 + 34, tx = mid - tableW / 2, cx = (i) => tx + tableW - (n - i - .5) * tcw;
    g.text("tn", cx(0) - tcw / 2 - 8, ty, ["từ số", "word"], { a: "end", size: 14, dim: !run && .5 });
    g.text("tp", cx(0) - tcw / 2 - 8, ty + (side ? 32 : 24), "parent", { a: "end", size: 14, c: "ink", dim: !run && .5 });
    words.forEach((_, i) => {
      g.text("th" + i, cx(i), ty, String(i), { size: 14, dim: !run && .5 });
      const k = st.col[i];
      g.box("tc" + i, cx(i), ty + (side ? 32 : 24), tcw - 4, side ? 32 : 24, { t: run ? String(st.parent[i]) : "", size: side ? 17 : 14, c: st.set === i ? "red" : run && k !== null ? "g" + k : "line", on: st.set === i, fill: run && k !== null ? "tint" : "pane", dim: !run && .5 });
    });
    g.text("floor", 0, side ? gy + ry + ph / 2 + 22 : ty + 34, "");
  },
};
