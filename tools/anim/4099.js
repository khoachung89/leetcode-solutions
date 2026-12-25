const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4099, Minimum Operations to Sort With Locked Indices. Sort a permutation by adjacent swaps while some positions are locked. A lock may stay only if it is already a perfect wall; every other lock must be opened, and the swaps equal the inversions. Viewers play, pause, step or scrub, switch language, change speed and try random permutations.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 3, 6, 4, 5], [0, 1, 1, 0, 0, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 2], [1, 0, 1], 2] },
    ex1: { name: ["Không đủ lượt mở", "Too few unlocks"], input: [[2, 3, 1], [1, 0, 0], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 7), a = arr(n, (i) => i + 1); for (let q = r(1, 6); q--;) { const i = r(0, n - 2); [a[i], a[i + 1]] = [a[i + 1], a[i]]; } return [a, arr(n, () => (r(0, 9) < 4 ? 1 : 0)), r(0, 4)];
  },
  code: [
    ["cần = 0, lớn_nhất = 0", "need = 0, prefix_max = 0"],
    ["với mỗi vị trí i:", "for each position i:"],
    ["    lớn_nhất = max(lớn_nhất, nums[i])", "    prefix_max = max(prefix_max, nums[i])"],
    ["    bị khóa mà không phải (nums[i] = i+1 = lớn_nhất): cần += 1", "    locked but not (nums[i] = i+1 = prefix_max): need += 1"],
    ["nếu cần > k: return −1", "if need > k: return −1"],
    ["nghịch_thế = số cặp lớn đứng trước bé", "inversions = pairs with the larger one first"],
    ["return nghịch_thế + cần", "return inversions + need"],
  ],

  record([A, K, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let need = 0, mx = 0, inv = 0; const st = []; A.forEach((v, i) => { mx = Math.max(mx, v); const ok = v === i + 1 && mx === i + 1; if (K[i] && !ok) need++; st.push({ i, mx, ok, need }); }); const big = A.map((v, i) => { let c = 0; for (let j = 0; j < i; j++) if (A[j] > v) c++; inv += c; return c; }); const open = A.map((_, i) => (K[i] && !st[i].ok ? 1 : 0)), answer = need > k ? -1 : inv + need;
    const lockd = st.filter((q) => K[q.i]), W1 = answer < 0 ? [`Phải mở <b>${need}</b> khóa mà chỉ được ${k}: trả về <b>−1</b>.`, `<b>${need}</b> lock${es(need)} must open but only ${k} may: return <b>−1</b>.`] : [`Ít nhất <b>${answer}</b> thao tác.`, `At least <b>${answer}</b> operation${es(answer)}.`];
    push(0, ["Đổi chỗ hai ô kề nhau", "Swap two neighbours"], ["Muốn sắp tăng dần, mỗi lần đổi chỗ hai ô kề nhau. Nhưng ô <b>bị khóa</b> (đỏ) thì không được đụng tới.", "Sort ascending by swapping neighbours. But a <b>locked</b> cell (red) may not take part."], {});
    push(0, [`Được mở khóa tối đa ${k} ô`, `Up to ${k} cell${es(k)} may be unlocked`], [`Mỗi lần mở khóa cũng tính là 1 thao tác. ${W1[0]}`, `Each unlocking also counts as 1 operation. ${W1[1]}`], {});
    push(1, ["Mở hết mọi khóa?", "Open every lock?"], lockd.length > need ? [`Có ${lockd.length} khóa nhưng chỉ cần mở <b>${need}</b>. Mở thừa là tốn thêm thao tác.`, `There are ${lockd.length} locks but only <b>${need}</b> must open. Opening more wastes operations.`] : ["Có khi thừa: một ô khóa <b>đã đúng chỗ</b> và không ai cần đi qua thì cứ để yên.", "Often wasteful: a locked cell that is <b>already right</b>, with nobody needing to cross, can stay locked."], {});
    push(1, ["Ô khóa đã đúng số thì để yên?", "Right number, so leave it locked?"], ["Chưa đủ. Với 3 2 1, số 2 đã đúng chỗ, nhưng 3 và 1 phải <b>đi ngang qua nó</b>.", "Not enough. In 3 2 1 the 2 is right, but 3 and 1 must <b>pass across it</b>."], {});
    push(2, ["Ô khóa là một bức tường", "A locked cell is a wall"], ["Không số nào vượt qua được. Nó chỉ được ở lại nếu bên trái có <b>đúng các số nhỏ hơn</b>: tức là nums[i] = i + 1 và số lớn nhất tính tới đó cũng là i + 1.", "Nothing can cross it. It may stay only if its left side holds <b>exactly the smaller numbers</b>: nums[i] = i + 1 and the largest so far is also i + 1."], { w: -1, lines: [0] });
    st.forEach((q) => { if (!K[q.i] && n > 4 && q.i < n - 1) return; push(2, K[q.i] ? (q.ok ? [`Ô ${q.i}: khóa được giữ`, `Cell ${q.i}: the lock may stay`] : [`Ô ${q.i}: buộc phải mở`, `Cell ${q.i}: must open`]) : [`Ô ${q.i}: không khóa`, `Cell ${q.i}: not locked`], K[q.i] ? [`Số ở đây là ${A[q.i]}, cần ${q.i + 1}. Lớn nhất tới đây là ${q.mx}. ${q.ok ? "Đúng là <b>bức tường hoàn hảo</b>." : `Phải mở, tổng <b>${q.need}</b> khóa.`}`, `It holds ${A[q.i]} and should hold ${q.i + 1}. The largest so far is ${q.mx}. ${q.ok ? "A <b>perfect wall</b>." : `It must open: <b>${q.need}</b> so far.`}`] : [`Lớn nhất tới đây là ${q.mx}, không phải mở gì.`, `The largest so far is ${q.mx}; nothing to open.`], { w: q.i, need: q.need, mx: q.mx, lines: [1, 2, 3] }); });
    if (need > k) push(2, ["Không đủ lượt mở khóa", "Not enough unlocks"], [`Cần ${need}, chỉ có ${k}.`, `${need} needed, only ${k} allowed.`], { w: n, need, lines: [4] });
    else { push(2, ["Số lần đổi chỗ = số cặp ngược", "Swaps = pairs in the wrong order"], ["Mỗi lần đổi hai ô kề nhau sửa được đúng <b>một cặp ngược</b> (số lớn đứng trước số bé). Các bức tường không cản cặp nào cả.", "Each swap of neighbours fixes exactly <b>one wrong pair</b> (larger before smaller). The walls block none of them."], { w: n, need, p: -1, lines: [5] }); let t = 0; A.forEach((v, i) => { t += big[i]; if (big[i] && i < 12) push(2, [`Số ${v}: ${big[i]} số lớn hơn đứng trước`, `${v}: ${big[i]} larger before it`], [`Số cặp ngược tới giờ: <b>${t}</b>.`, `Wrong pairs so far: <b>${t}</b>.`], { w: n, need, p: i, t, lines: [5] }); }); }
    end(answer < 0 ? W1 : [`${inv} lần đổi chỗ + ${need} lần mở khóa = <b>${answer}</b>.`, `${inv} swap${es(inv)} + ${need} unlock${es(need)} = <b>${answer}</b>.`], ["Đếm cặp ngược bằng cây Fenwick: <b>O(n log n)</b>.", "Counting wrong pairs with a Fenwick tree: <b>O(n log n)</b>."], ["Hãy hỏi một vật cản <b>được phép ở lại khi nào</b>. Phần còn lại là bài đếm cặp ngược quen thuộc.", "Ask <b>when an obstacle may stay</b>. What remains is the familiar count of inversions."], { w: n, need, t: answer < 0 ? undefined : inv, lines: answer < 0 ? [4] : [6] });
    return { answer, steps, A, K, k, open, n };
  },

  draw(st, g, { A, K, k, open, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const run = st.w !== undefined, i0 = st.p;
    cells("a", A, (v, i) => (i0 !== undefined && i0 >= 0 ? (i === i0 ? "g0!" : i < i0 && A[i] > A[i0] ? "g1" : i > i0 ? "-" : "") : run && i === st.w ? "g0!" : run && st.mx === v && i <= st.w ? "g1" : ""), { idx: false });
    y -= 4; cells("k", A.map((_, i) => (K[i] ? (run && i <= st.w ? (open[i] ? ["mở", "open"] : ["giữ", "stay"]) : ["khóa", "lock"]) : "")), (v, i) => (!K[i] ? "-" : run && i <= st.w ? (open[i] ? "g1" : "g2#") : "red"), { h: 28, size: 13.5 });
    note("s", ["phải thành 1, 2, 3, … theo thứ tự", "should become 1, 2, 3, … in order"]);
    if (run) chips("t", [[`phải mở ${st.need || 0} / được ${k}`, `must open ${st.need || 0} / may ${k}`], ...(st.t !== undefined ? [[`cặp ngược ${st.t}`, `wrong pairs ${st.t}`]] : [])], (v, i) => (i ? "g0" : (st.need || 0) > k ? "red" : "g1"));
    if (st.done) ans([`đáp án ${answer < 0 ? "−1" : answer}`, `answer ${answer < 0 ? "−1" : answer}`]);
    g.text("floor", 0, y, "");
  },
};
