const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4048, Count Values With Equally Spaced Occurrences I. Collect the list of positions of every value in one pass, then a value counts when its list has exactly three positions with two equal gaps. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 9, 4, 9, 2, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 8, 1, 5, 1, 5, 8, 5]] },
    ex1: { name: ["Bốn lần thì không tính", "Four times does not count"], input: [[8, 8, 8, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 3))];
  },
  code: [
    "pos = {}   # value -> its indexes",
    "for i, x in enumerate(nums):",
    "    pos.setdefault(x, []).append(i)",
    "count = 0",
    "for idx in pos.values():",
    "    if len(idx) == 3 and idx[1] - idx[0] == idx[2] - idx[1]:",
    "        count += 1",
    "return count",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(), S = [], snap = () => [...M].map(([v, l]) => [v, [...l]]); A.forEach((x, i) => { M.has(x) ? M.get(x).push(i) : M.set(x, [i]); S.push({ i, x, L: snap() }); });
    const L = snap(); let answer = 0; const Q = L.map(([v, l], r) => { const yes = l.length === 3 && l[1] - l[0] === l[2] - l[1]; if (yes) answer++; return { r, v, l, yes, cnt: answer }; });
    let plain = 0; for (let m = 1; m < A.length; m++) for (let d = 1; d <= m; d++) if (A[m - d] === A[m] && A[m + d] === A[m] && A.filter((v) => v === A[m]).length === 3) plain++;
    if (plain !== answer) throw new Error("recorded run differs from trying every middle");
    const three = L.filter(([, l]) => l.length === 3).length, good = Q.filter((q) => q.yes), ls = (a) => a.slice(0, 8).join(", ") + (a.length > 8 ? ", …" : ""), bad = Q.find((q) => q.l.length === 3 && !q.yes);
    push(0, ["Xuất hiện đúng 3 lần, cách đều nhau", "Exactly three times, equally spaced"], ["Đếm các <b>giá trị khác nhau</b> có đúng ba lần xuất hiện và lần giữa nằm <b>chính giữa</b> hai lần kia.", "Count the <b>distinct values</b> that occur exactly three times, the middle one <b>halfway</b> between the others."], { L: [] });
    push(0, [`Đáp án: ${answer}`, `Answer: ${answer}`], good.length ? [`Giá trị đạt: <b>${ls(good.map((q) => q.v))}</b>.`, `Values that qualify: <b>${ls(good.map((q) => q.v))}</b>.`] : ["Không giá trị nào đạt.", "No value qualifies."], { L: [], win: good.flatMap((q) => q.l) });
    push(1, ["Cái bẫy: chỉ đếm số lần", "The trap: only count occurrences"], bad ? [`Có ${three} giá trị xuất hiện 3 lần. Nhưng số ${bad.v} ở vị trí ${ls(bad.l)}: hai khoảng cách là ${bad.l[1] - bad.l[0]} và ${bad.l[2] - bad.l[1]}, <b>không đều</b>.`, `${three} value${es(three)} occur${three === 1 ? "s" : ""} 3 times. But ${bad.v} is at ${ls(bad.l)}: the gaps are ${bad.l[1] - bad.l[0]} and ${bad.l[2] - bad.l[1]}, <b>not equal</b>.`] : ["Đếm số lần thôi chưa đủ: còn phải biết <b>vị trí</b> để so hai khoảng cách. Và phải <b>đúng</b> 3 lần.", "A count alone is not enough: we need the <b>positions</b> to compare the two gaps. And it must be <b>exactly</b> 3."], bad ? { L: [], arc: bad.l, no: true } : { L: [] });
    push(1, ["Gom vị trí theo giá trị", "Group positions by value"], ["Quét lại mảng cho từng giá trị thì phí. Đi một lượt, ghi mỗi vị trí vào <b>danh sách của giá trị đó</b>.", "Scanning again for each value is wasteful. Go once and add each position to <b>that value's list</b>."], { L: [] });
    if (A.length <= 12) S.forEach((q) => push(2, [`Vị trí ${q.i}: số ${q.x}`, `Index ${q.i}: value ${q.x}`], [`Danh sách của ${q.x} giờ là <b>${ls(q.L.find(([v]) => v === q.x)[1])}</b>.`, `The list of ${q.x} is now <b>${ls(q.L.find(([v]) => v === q.x)[1])}</b>.`], { L: q.L, i: q.i, x: q.x, lines: q.i ? [1, 2] : [0, 1, 2] })); else push(2, ["Gom hết các vị trí", "Group all positions"], [`${L.length} giá trị khác nhau.`, `${L.length} distinct value${es(L.length)}.`], { L, lines: [1, 2] });
    Q.slice(0, 12).forEach((q) => { const [a, b, c] = q.l, k = q.l.length; push(2, q.yes ? [`Số ${q.v}: cách đều, đếm`, `${q.v}: equal gaps, count it`] : k === 3 ? [`Số ${q.v}: không cách đều`, `${q.v}: gaps differ`] : [`Số ${q.v}: có ${k} lần, bỏ`, `${q.v}: ${k} time${es(k)}, skip`], k === 3 ? [`${b} − ${a} = <b>${b - a}</b>, ${c} − ${b} = <b>${c - b}</b>.`, `${b} − ${a} = <b>${b - a}</b>, ${c} − ${b} = <b>${c - b}</b>.`] : ["Phải đúng 3 lần.", "It must be exactly 3."], { L, x: q.v, arc: k === 3 ? q.l : null, no: !q.yes, yes: q.yes, chk: true, cnt: q.cnt, lines: q.yes ? [4, 5, 6] : q.r ? [4, 5] : [3, 4, 5] }); });
    end([`<b>${answer}</b> giá trị.`, `<b>${answer}</b> value${es(answer)}.`], ["Một lượt gom, một lượt xét: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "One pass to group, one to check: time <b>O(n)</b>, memory <b>O(n)</b>."], ["Điều kiện chỉ phụ thuộc <b>vị trí của từng giá trị</b>? Gom chỉ số bằng bảng băm rồi xét riêng từng danh sách.", "Does the rule depend only on <b>where each value sits</b>? Group indexes in a hash table, then check each list alone."], { L, win: good.flatMap((q) => q.l), good: good.map((q) => q.v), lines: [7] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y = 46;
    const col = st.no ? "red" : "g2", R = cells("a", A.map(String), (v, i) => (st.win && st.win.includes(i) ? "g2#" : st.arc ? (st.arc.includes(i) ? col + "#" : "g0-") : i === st.i ? "g1#" : st.chk && A[i] === st.x ? "red" : st.i !== undefined && i > st.i ? "line" : "g0"), { max: 46, h: 36 });
    if (st.arc) [0, 1].forEach((k) => { const a = R.X(st.arc[k]), b = R.X(st.arc[k + 1]), t = R.y - 20; g.line("arc" + k, a + 3, t, b - 3, t, { c: col, w: 3, bend: 12 }); g.text("gap" + k, (a + b) / 2, t - 27, st.arc[k + 1] - st.arc[k], { size: 15, bold: true, c: col }); });
    y += 4;
    if (st.L.length) { note("h", ["giá trị: các vị trí", "value: its positions"], { size: 13.5 }); chips("l", st.L.map(([v, l]) => `${v}: ${l.join(", ")}`), (t, k) => (st.L[k][0] === st.x ? (st.chk ? (st.no ? "red!" : "g2!") : "g1!") : st.good && st.good.includes(st.L[k][0]) ? "g2" : "g0"), { size: 15 }); }
    if (st.chk) note("c", [`đếm được: ${st.cnt}`, `count: ${st.cnt}`], { size: 14.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
