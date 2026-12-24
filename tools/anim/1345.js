const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1345, Jump Game IV. A breadth-first search spreads from the first place, and each group of equal values is used only once. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like an array and breadth-first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 2, 4, 1, 1, 5, 1, 4, 1]] },
    walk: { name: ["Không số nào trùng", "No equal values"], input: [[1, 2, 3, 4, 5]] },
    twin: { name: ["Hai đầu bằng nhau", "Equal ends"], input: [[7, 6, 9, 6, 9, 6, 9, 7]] },
  },
  random() { const n = 7 + Math.floor(Math.random() * 4), k = 4 + Math.floor(Math.random() * 2); return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * k))]; },
  code: [
    ["same = mỗi giá trị -> các vị trí có nó", "same = each value -> the places holding it"],
    "dist[0] = 0;  queue = [0]",
    "while queue:",
    "    i = queue.popleft()",
    ["    ứng viên = same.pop(arr[i]) + [i-1, i+1]   # nhóm chỉ dùng một lần", "    candidates = same.pop(arr[i]) + [i-1, i+1]   # a group is used once"],
    ["    for j trong ứng viên, chưa tới:", "    for j in candidates, not reached yet:"],
    "        dist[j] = dist[i] + 1",
    "        if j == n - 1: return dist[j]",
    "        queue.append(j)",
  ],

  record([arr]) {
    const n = arr.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), m = (x) => (x < 0 ? "−" + -x : String(x));
    const same = new Map(); arr.forEach((v, i) => same.set(v, [...(same.get(v) || []), i])); const groups = [...same].map(([v, z]) => ({ v, z })), dist = Array(n).fill(-1), par = Array(n).fill(-1), q = [0], pops = []; dist[0] = 0; let found = n === 1;
    const left = new Map(same); while (!found) { const i = q.shift(), fresh = left.has(arr[i]), c = [...(left.get(arr[i]) || []), i - 1, i + 1], got = [], used0 = [...same.keys()].filter((v) => !left.has(v)); left.delete(arr[i]); for (const j of c) if (j >= 0 && j < n && dist[j] < 0) { dist[j] = dist[i] + 1; par[j] = i; got.push(j); if (j === n - 1) { found = true; break; } q.push(j); } pops.push({ i, got, fresh, used: fresh ? [...used0, arr[i]] : used0, dist: dist.slice(), q: q.slice(), grp: fresh ? same.get(arr[i]).filter((j) => j !== i) : [] }); }
    const ans = dist[n - 1], path = [n - 1]; while (path[0] > 0) path.unshift(par[path[0]]);
    if (n <= 300) { const d = Array(n).fill(Infinity); d[0] = 0; for (let ch = true; ch;) { ch = false; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((Math.abs(i - j) === 1 || arr[i] === arr[j]) && d[i] + 1 < d[j]) { d[j] = d[i] + 1; ch = true; } } if (d[n - 1] !== ans) throw new Error(`relaxing every move gives ${d[n - 1]}, not ${ans}`); }

    push(0, ["Nhảy từ đầu tới cuối", "Jump from first to last"], ["Từ một ô, nhảy sang <b>ô bên trái, ô bên phải</b>, hoặc tới <b>bất kỳ ô nào có cùng số</b>. Tới ô cuối cần ít nhất mấy bước?", "From a cell, jump <b>one left, one right</b>, or to <b>any cell with the same number</b>. What is the fewest jumps to the last cell?"], {});
    push(1, ["Nhóm trùng số rất đông", "Groups can be huge"], ["Loang từng bước là đúng hướng. Nhưng 50\u00a0000 ô <b>cùng một số</b> mà ô nào cũng nhìn lại cả nhóm thì mất <b>2,5 tỉ lượt nhìn</b>.", "Spreading step by step is right. But with 50,000 cells of <b>one same number</b>, each looking at the whole group again, that is <b>2.5 billion looks</b>."], {});
    push(2, ["Mỗi nhóm chỉ dùng một lần", "Use each group once"], ["Ô đầu tiên của một nhóm đã nhảy tới <b>cả nhóm</b> rồi. Lần sau nhìn lại chẳng thêm được gì, nên <b>xóa nhóm đó đi</b>.", "The first cell of a group already jumps to <b>the whole group</b>. Looking again adds nothing, so <b>throw the group away</b>."], { dist: [0, ...Array(n - 1).fill(-1)], used: [], q: n > 1 ? [0] : [], lines: [0, 1] });
    if (n <= 10) pops.forEach((p) => { const { i, got, fresh, grp } = p, big = grp.length > 0, last = got.includes(n - 1); push(2, [`Ô ${i} (số ${m(arr[i])}), cách ${dist[i]} bước`, `Cell ${i} (number ${m(arr[i])}), ${dist[i]} ${dist[i] === 1 ? "jump" : "jumps"} away`], got.length ? [`${big ? `Dùng <b>nhóm số ${m(arr[i])}</b> rồi bỏ nhóm. ` : fresh ? "" : `Nhóm số ${m(arr[i])} <b>đã dùng rồi</b>, chỉ nhìn hai bên. `}${last ? `Tới được <b>ô cuối</b>` : `Tới thêm ô <b>${got.join(", ")}</b>`}, cách ${dist[i] + 1} bước.`, `${big ? `Use <b>the group of ${m(arr[i])}s</b>, then drop it. ` : fresh ? "" : `The group of ${m(arr[i])}s is <b>already used</b>, so only look left and right. `}${last ? "It reaches <b>the last cell</b>" : `New: ${got.length > 1 ? "cells" : "cell"} <b>${got.join(", ")}</b>`}, ${dist[i] + 1} ${dist[i] === 0 ? "jump" : "jumps"} away.`] : [`${big || fresh ? "" : `Nhóm số ${m(arr[i])} <b>đã dùng rồi</b>. `}Quanh nó <b>không còn ô mới</b>.`, `${big || fresh ? "" : `The group of ${m(arr[i])}s is <b>already used</b>. `}There is <b>nothing new</b> around it.`], { ...p, now: i, lines: last ? [3, 4, 5, 6, 7] : got.length ? [3, 4, 5, 6, 8] : [3, 4, 5] }); });
    else push(2, ["Loang tới ô cuối", "Spread to the last cell"], [`Cứ lấy ô chờ lâu nhất ra và nhảy, tới ô cuối sau <b>${ans} bước</b>.`, `Keep taking the cell that waited longest and jump. The last cell is reached in <b>${ans} ${ans === 1 ? "jump" : "jumps"}</b>.`], { dist, lines: [2, 3, 4, 5, 6, 7, 8] });
    const E = { dist, path };
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], n === 1 ? ["Chỉ có một ô, <b>đã ở cuối rồi</b>: 0 bước.", "There is a single cell, so we are <b>already at the end</b>: 0 jumps."] : [`Đường ngắn nhất: ô ${path.join(" → ")}, hết <b>${ans} bước</b>.`, `A shortest way: cells ${path.join(" → ")}, taking <b>${ans} ${ans === 1 ? "jump" : "jumps"}</b>.`], { ...E, lines: n === 1 ? [1] : [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô ra khỏi hàng chờ một lần, mỗi nhóm được đọc một lần: <b>khoảng n bước</b>.", "Each cell leaves the queue once and each group is read once: <b>about n steps</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Ít bước nhất, bước nào cũng như nhau: <b>loang theo lớp</b>. Nhóm nối nhau chằng chịt thì <b>dùng xong là bỏ</b>.", "Fewest equal moves: <b>spread layer by layer</b>. When a group is all linked together, <b>use it once and drop it</b>."], E);
    return { answer: ans, steps, arr, n, groups, m, par };
  },

  draw(st, g, { arr, n, groups, m, par }) {
    const { W } = g, side = W > 640, N = Math.min(n, 11), w = Math.min(side ? 68 : 46, (W - 4) / N), X = (k) => W / 2 + (k - (N - 1) / 2) * w, y = 102, cs = ["soft", "g0", "g3", "g4"], lng = Math.max(...arr.slice(0, N).map((v) => m(v).length));
    for (let k = 0; k < N; k++) { const d = st.dist ? st.dist[k] : -1, nw = st.got?.includes(k), now = st.now === k, on = st.path?.includes(k), end = k === n - 1; g.box("a" + k, X(k), y, w - 6, 36, { t: m(arr[k]), size: lng > 4 ? 10 : lng > 3 ? 13 : 18, bold: true, c: now || on ? "g1" : nw ? "g2" : d >= 0 ? "g0" : end ? "g2" : "soft", fill: now || on || nw || d >= 0 ? "tint" : "pane", on: now || nw || on, dash: end && d < 0, r: 5 }); g.text("i" + k, X(k), y + 30, String(k), { size: 14 }); if (st.dist) g.box("d" + k, X(k), y + 58, Math.min(32, w - 6), 28, { t: d >= 0 ? String(d) : "", size: 16, bold: true, c: now || on ? "g1" : nw ? "g2" : d >= 0 ? "g0" : "soft", fill: d >= 0 ? "tint" : "pane", r: 4 }); }
    const arc = (key, a, b, c) => { if (a < N && b < N) g.line(key, X(a) + Math.sign(b - a) * 5, y - 21, X(b), y - 23, { bend: Math.sign(b - a) * (14 + Math.abs(a - b) * (side ? 8 : 7)), arrow: true, c, w: 2.5 }); };
    if (st.got) st.got.forEach((j) => arc("g" + j, st.now, j, "g2")); if (st.path) st.path.slice(1).forEach((j, k) => arc("p" + j, st.path[k], j, "g1"));
    if (st.dist) g.text("dl", X(0) - w / 2 + 3, y + 84, ["số bước tới mỗi ô", "jumps to each cell"], { size: 14, a: "start" });
    const gy = y + 116; if (st.used) { const G = groups.slice(0, side ? 8 : 6), per = side ? Math.min(G.length, 5) : 3, gw = side ? 150 : W / 3; G.forEach(({ v, z }, k) => { const u = st.used.includes(v), hot = st.fresh && st.now !== undefined && arr[st.now] === v, inR = G.length - Math.floor(k / per) * per, c = Math.min(per, inR); g.box("G" + k, W / 2 + ((k % per) - (c - 1) / 2) * gw, gy + Math.floor(k / per) * 36, gw - 8, 29, { t: z.length > 4 ? [`số ${m(v)}: ${z.length} ô`, `${m(v)}: ${z.length} cells`] : [`số ${m(v)}: ô ${z.join(", ")}`, `${m(v)}: at ${z.join(", ")}`], size: 14, c: hot ? "g1" : u ? "soft" : "g3", fill: hot || !u ? "tint" : "none", dim: u && !hot, dash: u && !hot, on: !!hot, r: 4 }); }); }
    g.text("floor", 0, gy + 56, "");
  },
};
