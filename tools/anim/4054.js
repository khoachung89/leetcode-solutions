const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4054, Count Shadow Pairs I. Pair a bar with a taller one to its right, as long as nothing lower stands between them. Looking right from a bar, everything up to the first lower bar counts, except bars of equal height. Viewers play, pause, step or scrub, switch language, change speed and try random bars.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 3, 6, 4, 2, 4, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 7, 6, 6, 7]] },
    ex1: { name: ["Chỉ giảm", "Only falling"], input: [[4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 7))];
  },
  code: [
    ["thấp[i] = vị trí đầu tiên bên phải i có số nhỏ hơn     # ngăn xếp", "low[i] = first position right of i with a smaller number     # stack"],
    ["với mỗi i:", "for each i:"],
    ["    cửa_sổ = thấp[i] − i − 1", "    window = low[i] − i − 1"],
    ["    bằng = số phần tử bằng nums[i] trong cửa sổ      # tìm nhị phân", "    equal = elements equal to nums[i] in the window      # binary search"],
    ["    đếm += cửa_sổ − bằng", "    count += window − equal"],
    ["return đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, low = Array(n).fill(n), st = []; A.forEach((x, i) => { while (st.length && A[st.at(-1)] > x) low[st.pop()] = i; st.push(i); }); let answer = 0; const log = A.map((x, i) => { let eq = 0; for (let j = i + 1; j < low[i]; j++) if (A[j] === x) eq++; const add = low[i] - i - 1 - eq; answer += add; return { i, s: low[i], eq, add, tot: answer }; }); let up = 0; for (let i = 0; i < n && n < 500; i++) for (let j = i + 1; j < n; j++) if (A[i] < A[j]) up++;
    const ex = log.find((l) => l.add), blocked = log.find((l) => A.slice(l.s).some((v) => v > A[l.i])), j0 = blocked ? A.findIndex((v, j) => j > blocked.s && v > A[blocked.i]) : -1;
    push(0, ["Nhìn sang phải tới cột cao hơn", "Look right to a taller bar"], ["Cặp (i, j) được tính khi cột j <b>cao hơn</b> cột i, và giữa chúng <b>không có cột nào thấp hơn</b> cột i.", "A pair (i, j) counts when bar j is <b>taller</b> than bar i and <b>no bar between them is lower</b> than bar i."], ex ? { l: { ...ex, one: true } } : {});
    push(0, ["Có bao nhiêu cặp?", "How many pairs?"], [`Có <b>${num(answer)}</b> cặp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b>.`], {});
    push(1, ["Chỉ cần đếm cặp tăng?", "Just count rising pairs?"], blocked ? [`Có ${up} cặp tăng, nhưng cột ${blocked.i} (cao ${A[blocked.i]}) không ghép được với cột ${j0}: cột ${blocked.s} <b>thấp hơn chen giữa</b>.`, `There are ${up} rising pairs, but bar ${blocked.i} (height ${A[blocked.i]}) cannot pair with bar ${j0}: the <b>lower bar</b> ${blocked.s} stands between.`] : ["Ở đây tình cờ đúng. Thường thì một cột <b>thấp hơn chen giữa</b> sẽ chặn cặp đó.", "It works here by luck. Usually a <b>lower bar in between</b> blocks some pairs."], blocked ? { bad: [blocked.i, blocked.s, j0] } : {});
    push(1, ["Thử mọi cặp?", "Try every pair?"], ["100.000 cột có <b>5 tỉ</b> cặp.", "100,000 bars make <b>5 billion</b> pairs."], {});
    push(2, ["Cột thấp hơn đầu tiên là bức tường", "The first lower bar is a wall"], ["Đi từ i sang phải, gặp cột thấp hơn thì <b>mọi thứ sau nó bị chặn</b>. Trước nó, cột nào cũng bằng hoặc cao hơn i.", "Walking right from i, the first lower bar <b>blocks everything beyond</b>. Before it, every bar is equal to or taller than i."], { lines: [0] });
    push(2, ["Tìm tường cho mọi cột bằng ngăn xếp", "Find every wall with a stack"], ["Một ngăn xếp các cột đang chờ: cột mới thấp hơn đỉnh thì chính nó là <b>bức tường</b> của các cột bị lấy ra.", "A stack of waiting bars: when a new bar is lower than the top, it is <b>the wall</b> of every bar popped."], { lines: [0] });
    log.slice(0, 16).forEach((l) => push(2, [`Cột ${l.i}, cao ${A[l.i]}: ${l.add} cặp`, `Bar ${l.i}, height ${A[l.i]}: ${l.add} pair${es(l.add)}`], [`${l.s < n ? `Tường ở ${l.s}` : "Không có tường"}: cửa sổ ${l.s - l.i - 1} cột, trừ ${l.eq} cột bằng nó. Thêm <b>${l.add}</b>, tổng ${l.tot}.`, `${l.s < n ? `Wall at ${l.s}` : "No wall"}: ${l.s - l.i - 1} bar${es(l.s - l.i - 1)} in the window, minus ${l.eq} equal. Add <b>${l.add}</b>, total ${l.tot}.`], { l, lines: [1, 2, 3, 4] }));
    end([`Có <b>${num(answer)}</b> cặp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> pair${es(answer)}.`], ["Ngăn xếp <b>O(n)</b>, đếm số bằng nhau bằng tìm nhị phân: tổng <b>O(n log n)</b>.", "The stack is <b>O(n)</b>, equal bars are counted by binary search: <b>O(n log n)</b> in all."], ["“Không có gì nhỏ hơn ở giữa” nghĩa là <b>dừng ở phần tử nhỏ hơn đầu tiên</b>. Ngăn xếp đơn điệu tìm ra nó.", "“Nothing smaller between” means <b>stop at the first smaller element</b>. A monotonic stack finds it."], { lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const l = st.l, b = st.bad; y = 6; const c = bars("a", A, 130, (v, i) => (b ? (i === b[0] ? "g0!" : i === b[1] ? "red#" : i === b[2] ? "g1!" : "-") : !l ? "g0" : i === l.i ? "g0!" : i > l.i && i < l.s ? (v > A[l.i] ? "g2" : "g1") : i === l.s ? "red!" : "-"), { idx: true });
    const i0 = b ? b[0] : l ? l.i : -1; if (i0 >= 0) { const to = b ? b[2] : Math.min(l.s, n - 1); g.line("h", c.X(i0) - c.c / 2, c.Y(A[i0]), c.X(to) + c.c / 2 - 4, c.Y(A[i0]), { c: b ? "red" : "g0", dash: true, layer: 2 }); }
    if (l || b) note("lg", b ? ["đỏ: cột thấp hơn chen giữa", "red: the lower bar in between"] : ["xanh lá: ghép được, cam: bằng nhau, đỏ: tường", "green: pairs, orange: equal, red: wall"]);
    if (l && !l.one) chips("t", [[`thêm ${l.add}`, `add ${l.add}`], [`tổng ${l.tot}`, `total ${l.tot}`]], (v, i) => (i ? "" : "g2"));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
