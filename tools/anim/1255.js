const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1255, Maximum Score Words Formed by Letters. Each word is either skipped or spelled with the remaining tiles, and the page draws the whole decision tree. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a backtracking tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["xxxz", "ax", "bx", "cx"], ["z", "a", "b", "c", "x", "x", "x"], [4, 4, 4, ...Array(20).fill(0), 5, 0, 10]] },
    dog: { name: ["Có từ thiếu chữ", "A word that never fits"], input: [["dog", "cat", "dad", "good"], ["a", "a", "c", "d", "d", "d", "g", "o", "o"], [1, 0, 9, 5, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 2, ...Array(11).fill(0)]] },
    one: { name: ["Một từ", "One word"], input: [["ab"], ["b", "a", "c"], [2, 5, 7, ...Array(23).fill(0)]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), L = () => "abcd"[R(4)]; return [Array.from({ length: 3 + R(2) }, () => Array.from({ length: 1 + R(3) }, L).join("")), Array.from({ length: 5 + R(3) }, L), Array.from({ length: 26 }, (_, i) => (i < 4 ? 1 + R(9) : 0))]; },
  code: [
    "def dfs(i):",
    "    if i == len(words): return 0",
    ["    best = dfs(i + 1)                 # bỏ từ i", "    best = dfs(i + 1)                 # skip word i"],
    ["    if left còn đủ chữ cho words[i]:", "    if left has the letters of words[i]:"],
    ["        left -= chữ của words[i]", "        left -= letters of words[i]"],
    ["        best = max(best, value[i] + dfs(i + 1))   # lấy", "        best = max(best, value[i] + dfs(i + 1))   # take"],
    ["        left += chữ của words[i]      # trả lại", "        left += letters of words[i]   # put back"],
    "    return best",
  ],

  record([words, letters, score]) {
    const n = words.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), P = (c) => score[c.charCodeAt(0) - 97], val = words.map((w) => [...w].reduce((t, c) => t + P(c), 0)), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const used = letters.map(() => -1), ch = [], ev = []; let best = 0, bestSet = [];
    // a node of the tree is the string of choices made so far: "0" skip, "1" take
    (function dfs(i, sum) { const id = ch.join(""); if (i === n) { const up = sum > best; if (up) { best = sum; bestSet = ch.flatMap((c, k) => (c ? [k] : [])); } ev.push({ id, leaf: true, sum, up, best, used: used.slice() }); return; }
      ch.push(0); dfs(i + 1, sum); ch.pop();
      const got = []; let miss = null; for (const c of words[i]) { const k = letters.findIndex((x, q) => x === c && used[q] < 0); if (k < 0) { miss = c; break; } used[k] = i; got.push(k); }
      if (miss) { got.forEach((k) => (used[k] = -1)); ev.push({ id: id + "1", fail: miss, i, best, used: used.slice(), none: !letters.includes(miss) }); } else { ch.push(1); dfs(i + 1, sum + val[i]); ch.pop(); got.forEach((k) => (used[k] = -1)); } })(0, 0);
    const answer = best, count = (z) => { const m = {}; [...z].forEach((c) => (m[c] = (m[c] || 0) + 1)); return m; }, bag = count(letters.join(""));
    if (n <= 12) { let m = 0; for (let q = 0; q < 1 << n; q++) { const z = words.filter((_, i) => q >> i & 1).join(""), c = count(z); if (Object.keys(c).every((k) => c[k] <= (bag[k] || 0))) m = Math.max(m, [...z].reduce((t, x) => t + P(x), 0)); } if (m !== answer) throw new Error(`all subsets give ${m}, not ${answer}`); }
    const take = (set) => { const u = letters.map(() => -1); set.forEach((i) => { for (const c of words[i]) u[letters.findIndex((x, q) => x === c && u[q] < 0)] = i; }); return u; };
    const gre = [], left = { ...bag }; val.map((v, i) => i).sort((a, b) => val[b] - val[a]).forEach((i) => { const c = count(words[i]); if (Object.keys(c).every((k) => c[k] <= (left[k] || 0))) { Object.keys(c).forEach((k) => (left[k] -= c[k])); gre.push(i); } }); const gv = gre.reduce((t, i) => t + val[i], 0), nm = (z) => z.slice().sort((a, b) => a - b).map((i) => words[i]).join(", ");
    const win = [...ev].reverse().find((e) => e.leaf && e.sum === answer && e.up) || ev.find((e) => e.leaf), pickU = take(bestSet), marks = (set) => words.map((_, i) => (set.includes(i) ? 1 : 0));

    push(0, ["Ghép từ bằng các chữ có sẵn", "Spell words from your tiles"], ["Mỗi ô chữ có <b>điểm ghi bên dưới</b> và chỉ dùng <b>một lần</b>. Chọn các từ ghép được để tổng điểm <b>lớn nhất</b>.", "Each tile has <b>its points below</b> and is used <b>once</b>. Choose words you can spell for the <b>highest</b> total."], {});
    push(1, ["Lấy từ nhiều điểm nhất trước?", "Take the best word first?"], !gre.length ? ["Ở đây <b>không ghép được từ nào</b>.", "Here <b>no word can be spelled</b>."] : gv < answer ? [`Lấy ${nm(gre)} được <b>${gv}</b>, rồi hết chữ. Cách tốt nhất được <b>${answer}</b>.`, `Taking ${nm(gre)} gives <b>${gv}</b> and then the tiles run out. The best is <b>${answer}</b>.`] : [`Ở đây cũng được ${gv}, nhưng <b>không phải lúc nào cũng đúng</b>: một từ dài có thể ăn hết chữ của vài từ khác.`, `Here it also gives ${gv}, but it is <b>not always right</b>: one long word may eat the tiles of several others.`], { used: take(gre), marks: marks(gre), bad: gv < answer });
    push(2, ["Mỗi từ: bỏ hoặc lấy", "Each word: skip or take"], ["Có tối đa <b>14 từ</b>, nên thử hết được. Cây đi từ trên xuống, mỗi tầng một từ: <b>trái là bỏ, phải là lấy</b>.", "There are at most <b>14 words</b>, so try everything. The tree goes down one word per level: <b>left skips, right takes</b>."], { t: 0, lines: [0] });
    ev.slice(0, 26).forEach((e, k) => { const c = [...e.id].map(Number), set = c.flatMap((q, i) => (q ? [i] : [])), x = { t: k + 1, id: e.id, used: e.used, marks: c, best: e.best };
      if (e.fail) { const w = words[e.i], pre = set.slice(0, -1); push(2, [`Lấy ${w}? Không đủ chữ`, `Take ${w}? Not enough tiles`], e.none ? [`Không có chữ <b>${e.fail}</b> nào. <b>Cắt nhánh</b> này.`, `There is no <b>${e.fail}</b> tile at all. <b>Cut</b> this branch.`] : [`${pre.length ? `Đã lấy ${nm(pre)} nên không` : "Không"} còn đủ chữ <b>${e.fail}</b>. <b>Cắt nhánh</b> này.`, `${pre.length ? `With ${nm(pre)} taken, there` : "There"} are not enough <b>${e.fail}</b> tiles. <b>Cut</b> this branch.`], { ...x, fail: true, cur: e.i, lines: [3] }); }
      else push(2, set.length ? [`Lấy ${nm(set)}: ${e.sum} điểm`, `Take ${nm(set)}: ${s(e.sum, "point", "points")}`] : ["Bỏ hết: 0 điểm", "Skip all: 0 points"], [`${e.up ? "<b>Tốt nhất mới</b>" : "Không hơn cách tốt nhất"}: ${e.best}. ${k < ev.length - 1 ? "Trả chữ lại rồi <b>thử nhánh khác</b>." : "Đã hết nhánh."}`, `${e.up ? "<b>New best</b>" : "No better than the best"}: ${e.best}. ${k < ev.length - 1 ? "Put the tiles back and <b>try another branch</b>." : "No branches are left."}`], { ...x, lines: k < ev.length - 1 ? [1, 2, 5, 6] : [1, 7] }); });
    if (ev.length > 26) push(2, ["Thử tiếp các nhánh còn lại", "Try the remaining branches"], [`Tất cả <b>${ev.length} đầu nhánh</b>.`, `<b>${ev.length} branch ends</b> in all.`], { t: ev.length, best: answer, lines: [2, 5] });
    const fin = { t: ev.length, id: win.id, used: pickU, marks: marks(bestSet), best: answer, end: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], bestSet.length ? [`Lấy <b>${nm(bestSet)}</b>: ${bestSet.length > 1 ? `${bestSet.map((i) => val[i]).join(" + ")} = ` : ""}${answer} điểm.`, `Take <b>${nm(bestSet)}</b>: ${bestSet.length > 1 ? `${bestSet.map((i) => val[i]).join(" + ")} = ` : ""}${s(answer, "point", "points")}.`] : ["Không có cách nào được điểm.", "No choice scores any points."], { ...fin, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Tối đa 2ⁿ cách chọn từ, mỗi cách xét vài chữ. Với 14 từ chỉ khoảng <b>16 nghìn</b> cách.", "At most 2ⁿ choices of words with a few letters each. For 14 words that is only about <b>16 thousand</b>."], fin);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi số món nhỏ, cứ <b>thử bỏ và lấy</b> từng món. Nhớ <b>trả lại</b> những gì đã dùng trước khi thử nhánh khác.", "With few items, just <b>try skipping and taking</b> each one. Always <b>undo</b> what you used before the next branch."], fin);
    return { answer, steps, words, letters, val, P, ev };
  },

  draw(st, g, { words, letters, val, P, ev }) {
    const { W } = g, side = W > 640, cx = W / 2, n = words.length, L = letters.length, tw = Math.min(42, (W - 6) / L), C = (i) => `g${i % 5}`;
    letters.forEach((c, q) => { const u = st.used ? st.used[q] : -1, x = cx + (q - (L - 1) / 2) * tw; g.box("l" + q, x, 22, tw - 5, 36, { t: c, size: 18, bold: true, c: st.bad && u >= 0 ? "red" : u >= 0 ? C(u) : "soft", fill: u >= 0 ? "tint" : "pane", on: u >= 0 }); g.text("p" + q, x, 52, String(P(c)), { size: 14 }); });
    const ww = Math.min(120, (W - 6) / n), yw = 88;
    words.forEach((w, i) => { const m = st.marks?.[i], cur = st.fail && st.cur === i; g.box("w" + i, cx + (i - (n - 1) / 2) * ww, yw, ww - 6, 34, { t: `${w}: ${val[i]}`, size: 15, bold: true, c: cur || (st.bad && m) ? "red" : m || !st.marks ? C(i) : "soft", fill: m === 0 || cur ? "pane" : "tint", on: !!m || cur, dash: cur, dim: st.marks && !m && !cur }); });
    const y0 = 128, lh = Math.min(40, 160 / n), lx = side ? 0 : 0, ls = ev.map((e) => e.id), lw = Math.min(56, (W - 10 - lx) / ls.length), pos = {}, Y = (d) => y0 + d * lh;
    g.text("floor", 0, Y(n) + 24, "");
    if (st.t === undefined) return;
    // leaves left to right by their choices, parents centred over their children
    const ord = ls.slice().sort((a, b) => (a < b ? -1 : 1)); ord.forEach((id, k) => (pos[id] = cx + (k - (ls.length - 1) / 2) * lw));
    const inner = new Set(); ls.forEach((id) => { for (let k = 0; k < id.length; k++) inner.add(id.slice(0, k)); }); [...inner].sort((a, b) => b.length - a.length).forEach((id) => { const z = [pos[id + "0"], pos[id + "1"]].filter((x) => x !== undefined); pos[id] = z.reduce((t, x) => t + x, 0) / z.length; });
    const seen = new Set([""]); ev.slice(0, st.t).forEach((e) => { for (let k = 1; k <= e.id.length; k++) seen.add(e.id.slice(0, k)); });
    const on = (id) => st.id !== undefined && st.id.startsWith(id), byId = {}; ev.forEach((e) => (byId[e.id] = e));
    Object.keys(pos).forEach((id) => { if (!id) return; const p = id.slice(0, -1), hot = on(id), sk = id.endsWith("0"), c = hot ? (st.fail ? "red" : "g1") : "soft"; g.line("e" + id, pos[p], Y(p.length), pos[id], Y(id.length) - (byId[id] ? 11 : 0), { c, w: hot ? 3.5 : 1.6, dash: sk, dim: !seen.has(id), layer: 0 }); });
    Object.keys(pos).forEach((id) => { const e = byId[id], v = seen.has(id), hot = on(id); if (!e) g.box("o" + id, pos[id], Y(id.length), 11, 11, { c: hot ? (st.fail ? "red" : "g1") : v ? "g0" : "soft", fill: v ? "solid" : "pane", r: 6, dim: !v, layer: 1 }); else g.box("o" + id, pos[id], Y(id.length), Math.min(36, lw - 3), 24, { t: v ? (e.fail ? "✕" : String(e.sum)) : "", size: 14, bold: true, c: !v ? "soft" : e.fail ? "red" : hot ? "g1" : e.sum === st.best && e.up ? "g2" : "g0", fill: v ? "tint" : "pane", on: hot, dim: !v, r: 5, layer: 1 }); });
  },
};
