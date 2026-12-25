const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3645, Maximum Total from Optimal Activation Order. The moment L are active, every item with limit L is gone, so each limit yields at most L items. Going up through the limits, that maximum is always reached: take the L largest of each group. Viewers play, pause, step or scrub, switch language, change speed and try random items with limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 5, 2, 7, 6, 3], [2, 3, 1, 3, 2, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 1, 5, 2], [3, 3, 2, 3]] },
    ex1: { name: ["Cùng một giới hạn", "All the same limit"], input: [[4, 2, 6], [1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [arr(n, () => r(1, 9)), arr(n, () => r(1, 3))];
  },
  code: [
    ["gom các phần tử theo giới hạn", "group the items by limit"],
    ["tổng = 0", "total = 0"],
    ["với mỗi giới hạn L:", "for each limit L:"],
    ["    sắp nhóm L theo giá trị giảm dần", "    sort group L by value, largest first"],
    ["    tổng += tổng của L giá trị đầu", "    total += sum of its first L values"],
    ["return tổng", "return total"],
  ],

  record([V, Li]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = V.length, Ls = [...new Set(Li)].sort((a, b) => a - b), G = Ls.map((L) => V.map((v, i) => [v, i]).filter(([, i]) => Li[i] === L).sort((a, b) => b[0] - a[0] || a[1] - b[1])), s = Array(n).fill(0), T = []; let tot = 0; G.forEach((q, gi) => q.slice(0, Ls[gi]).forEach(([v, i]) => { s[i] = 1; tot += v; const c = s.filter((x) => x === 1).length, gone = []; const mid = [...s]; for (let j = 0; j < n; j++) if (Li[j] <= c && (s[j] === 0 || s[j] === 1)) { s[j] = s[j] === 1 ? 2 : 3; gone.push(j); } T.push({ i, v, L: Ls[gi], gi, c, mid, s: [...s], gone: gone.length, tot }); })); const answer = tot, z = Array(n).fill(0), fin = s.map((x) => (x === 1 ? 2 : x));
    push(0, ["Bật từng phần tử để lấy giá trị", "Activate items to collect their values"], ["Chỉ bật được khi số đang bật <b>ít hơn giới hạn</b> của nó. Mỗi hàng dưới đây là một giới hạn.", "Allowed only while the active count is <b>below its limit</b>. Each row below is one limit."], { s: z });
    push(0, ["Chạm mức x thì cả loạt bị loại", "Reaching x removes a whole batch"], [`Khi có x phần tử đang bật, mọi phần tử giới hạn <b>≤ x</b> mất hẳn, cả đang bật. Tổng lớn nhất: <b>${num(answer)}</b>.`, `With x active, every item of limit <b>≤ x</b> is gone, active ones too. The best total: <b>${numE(answer)}</b>.`], { s: fin });
    push(1, ["Bật phần tử giá trị cao trước?", "Highest value first?"], ["Nó có thể đẩy số đang bật lên và <b>loại mất</b> các phần tử giới hạn nhỏ.", "It may raise the count and <b>wipe out</b> items with small limits."], { s: z });
    push(1, ["Thử mọi thứ tự?", "Try every order?"], ["Có <b>n!</b> thứ tự. Nhưng thứ tự không quan trọng như ta tưởng.", "There are <b>n!</b> orders. But order matters less than it seems."], { s: z });
    push(2, ["Mỗi giới hạn L cho nhiều nhất L phần tử", "Each limit L yields at most L items"], ["Bật đủ L phần tử thì cả nhóm L <b>biến mất</b>. Vậy nên lấy L giá trị lớn nhất.", "Once L are active, group L <b>disappears</b>. So take its L largest values."], { s: z, lines: [0, 3] });
    T.slice(0, 14).forEach((t) => push(2, [`Giới hạn ${num(t.L)}: bật giá trị ${num(t.v)}`, `Limit ${numE(t.L)}: activate value ${numE(t.v)}`], t.gone ? [`Đang bật <b>${t.c}</b>: mọi phần tử giới hạn ≤ ${t.c} bị loại. Tổng ${num(t.tot)}.`, `<b>${t.c}</b> active: every limit ≤ ${t.c} is removed. Total ${numE(t.tot)}.`] : [`Đang bật <b>${t.c}</b>, chưa ai bị loại. Tổng ${num(t.tot)}.`, `<b>${t.c}</b> active, nobody removed. Total ${numE(t.tot)}.`], { s: t.s, cur: t.i, c: t.s.filter((x) => x === 1).length, tot: num(t.tot), lines: [2, 3, 4] }));
    push(2, ["Các nhóm có cản nhau không?", "Do the groups get in the way?"], ["Không. Đi từ giới hạn nhỏ lên, phần tử cũ <b>tự bị loại</b> trước khi chiếm chỗ nhóm sau.", "No. Going up through the limits, older items <b>drop out</b> before they could block a later group."], { s: fin, lines: [2] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `Largest total: <b>${numE(answer)}</b>.`], ["Gom nhóm rồi sắp xếp: <b>O(n log n)</b>.", "Group, then sort: <b>O(n log n)</b>."], ["Bài xếp lịch rối? Tìm <b>chặn trên cho từng nhóm</b> rồi chỉ ra là đạt được.", "A tangled schedule? Bound <b>each group</b>, then show the bound is reachable."], { s: fin, lines: [5] });
    return { answer, steps, Ls, G };
  },

  draw(st, g, { Ls, G, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sw = 88, mx = Math.max(...G.map((q) => q.length)), c = Math.min(50, (W - sw - 6) / mx), x0 = (W - sw - mx * c) / 2 + sw, h = 38; G.forEach((q, gi) => { const yy = y + gi * (h + 10) + h / 2 + 2; g.text("l" + gi, x0 - sw / 2 - 4, yy, [`giới hạn ${Ls[gi]}`, `limit ${Ls[gi]}`], { size: 14, bold: true, c: "ink" }); q.forEach(([v, i], j) => { const s = st.s[i], cu = i === st.cur; g.box("b" + i, x0 + (j + .5) * c, yy, c - 6, h, { t: v, size: Math.min(17, c * .42), bold: true, r: 7, ...look(s === 1 ? "g1!" : s === 2 ? "g2" + (cu ? "!" : "") : s === 3 ? "-~" : "") }); }); const L = Ls[gi]; if (L < q.length) g.line("cut" + gi, x0 + L * c, yy - h / 2 - 3, x0 + L * c, yy + h / 2 + 3, { c: "red", w: 2.5, dash: true, layer: 2 }); });
    y += G.length * (h + 10) + 6; note("n", ["cam: đang bật; xanh: đã cộng, đã tắt", "orange: active; green: counted, now gone"], { size: 13 }); if (G.some((q, i) => q.length > Ls[i])) note("n2", ["vạch đỏ: chỉ lấy được các số bên trái", "red cut: only values to its left can be taken"], { size: 13 });
    if (st.tot && !st.done) chips("z", [[`đang bật: ${st.c}`, `active: ${st.c}`], [`tổng: ${st.tot}`, `total: ${st.tot}`]], (_, i) => (i ? "g2" : "g1")); if (st.done) ans([`tổng ${answer}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
