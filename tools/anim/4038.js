const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4038, Count Integers Appearing in a Single Block. A value forms one block exactly when the span from its first to its last position is as long as its number of occurrences. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 3, 1, 2, 2, 1]] },
    ex1: { name: ["Khối bị chen giữa", "A block broken in two"], input: [[7, 7, 8, 8, 7]] },
    ex2: { name: ["Mọi số khác nhau", "All different"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const A = []; while (A.length < 4 || Math.random() < .6 && A.length < 8) { const v = r(1, 5); for (let k = r(1, 2); k--; ) A.push(v); } return [A];
  },
  code: [
    "first, last, count = {}, {}, {}",
    "for i, x in enumerate(nums):",
    "    first.setdefault(x, i)",
    "    last[x] = i",
    "    count[x] = count.get(x, 0) + 1",
    "return sum(1 for x in count",
    "           if last[x] - first[x] + 1 == count[x])",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(), S = [], snap = () => [...M].map(([v, q]) => [v, ...q]); A.forEach((x, i) => { const q = M.get(x), neu = !q; M.set(x, q ? [q[0], i, q[2] + 1] : [i, i, 1]); S.push({ i, x, neu, M: snap() }); });
    const F = snap(); let answer = 0; const Q = F.map(([v, a, b, c]) => { const yes = b - a + 1 === c; if (yes) answer++; return { v, a, b, c, yes, cnt: answer }; });
    const runs = A.filter((v, i) => !i || A[i - 1] !== v), plain = F.filter(([v]) => runs.filter((u) => u === v).length === 1).length; if (plain !== answer) throw new Error("recorded run differs from counting blocks");
    const ls = (a) => a.slice(0, 8).join(", ") + (a.length > 8 ? ", …" : ""), good = Q.filter((q) => q.yes), bad = Q.find((q) => !q.yes), win = good.flatMap((q) => A.map((v, i) => (v === q.v ? i : -1)).filter((i) => i >= 0));
    push(0, ["Giá trị nào nằm gọn trong một khối?", "Which values sit in a single block?"], ["Đếm các <b>giá trị khác nhau</b> mà mọi lần xuất hiện đều đứng <b>liền nhau</b>, không bị số khác chen giữa.", "Count the <b>distinct values</b> whose occurrences all stand <b>together</b>, with nothing else in between."], {});
    push(0, [`Đáp án: ${answer}`, `Answer: ${answer}`], good.length ? [`Giá trị đạt: <b>${ls(good.map((q) => q.v))}</b>.`, `Values that qualify: <b>${ls(good.map((q) => q.v))}</b>.`] : ["Không giá trị nào đạt.", "No value qualifies."], { win });
    push(1, ["Cái bẫy: đếm số khối", "The trap: count the blocks"], bad ? [`Mảng có ${runs.length} khối, nhưng số ${bad.v} nằm ở <b>nhiều khối</b> (từ vị trí ${bad.a} tới ${bad.b}), nên không khối nào của nó được tính. Đáp án là ${answer}.`, `There are ${runs.length} blocks, but ${bad.v} is in <b>several blocks</b> (from index ${bad.a} to ${bad.b}), so none of them counts. The answer is ${answer}.`] : ["Đếm khối chỉ đúng khi không giá trị nào quay lại. Còn quét lại mảng cho từng giá trị thì tốn O(n × số giá trị).", "Counting blocks is right only if no value comes back. Scanning again for each value costs O(n × number of values)."], bad ? { x: bad.v, seg: [bad.a, bad.b], no: true } : {});
    push(1, ["So độ dài với số lần", "Compare length with count"], ["Đoạn từ <b>lần đầu</b> tới <b>lần cuối</b> dài last − first + 1. Bằng đúng <b>số lần xuất hiện</b> thì trong đoạn không có số nào khác.", "The span from <b>first</b> to <b>last</b> has length last − first + 1. If that equals the <b>count</b>, nothing else is inside."], {});
    if (A.length <= 12) S.forEach((q) => { const e = q.M.find(([v]) => v === q.x); push(2, [q.neu ? `Vị trí ${q.i}: gặp số ${q.x} lần đầu` : `Vị trí ${q.i}: lại gặp số ${q.x}`, q.neu ? `Index ${q.i}: first time we see ${q.x}` : `Index ${q.i}: ${q.x} again`], q.neu ? [`Đầu và cuối đều là ${q.i}, số lần là 1.`, `First and last are both ${q.i}, the count is 1.`] : [`Dời cuối tới <b>${q.i}</b>, số lần thành <b>${e[3]}</b>.`, `Move last to <b>${q.i}</b>; the count becomes <b>${e[3]}</b>.`], { M: q.M, i: q.i, x: q.x, lines: q.i ? [1, 2, 3, 4] : [0, 1, 2, 3, 4] }); }); else push(2, ["Ghi đầu, cuối, số lần", "Record first, last, count"], [`${F.length} giá trị khác nhau.`, `${F.length} distinct value${es(F.length)}.`], { M: F, lines: [1, 2, 3, 4] });
    Q.slice(0, 12).forEach((q) => push(2, q.yes ? [`Số ${q.v}: dài ${q.b - q.a + 1} = ${q.c} lần, đếm`, `${q.v}: length ${q.b - q.a + 1} = count ${q.c}, yes`] : [`Số ${q.v}: dài ${q.b - q.a + 1}, chỉ ${q.c} lần`, `${q.v}: length ${q.b - q.a + 1}, count only ${q.c}`], [`${q.b} − ${q.a} + 1 = <b>${q.b - q.a + 1}</b>. ${q.yes ? "Không có số nào chen giữa." : "Có số khác chen giữa: bỏ."}`, `${q.b} − ${q.a} + 1 = <b>${q.b - q.a + 1}</b>. ${q.yes ? "Nothing else is in between." : "Something else is in between: skip."}`], { M: F, x: q.v, seg: [q.a, q.b], no: !q.yes, chk: true, cnt: q.cnt, lines: [5, 6] }));
    end([`<b>${answer}</b> giá trị.`, `<b>${answer}</b> value${es(answer)}.`], ["Một lượt duyệt, ba con số cho mỗi giá trị: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "One pass, three numbers per value: time <b>O(n)</b>, memory <b>O(n)</b>."], ["Hỏi về đoạn chứa một giá trị? Thường chỉ cần <b>vị trí đầu, vị trí cuối và số lần</b>. Họ hàng: bài 697.", "Asked about the span of a value? Its <b>first, last and count</b> are usually enough. A relative: problem 697."], { M: F, win, good: good.map((q) => q.v), lines: [5, 6] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y = 8;
    const col = st.no ? "red" : "g2", R = cells("a", A.map(String), (v, i) => (st.win ? (st.win.includes(i) ? "g2#" : "g0") : st.seg ? (A[i] === st.x ? col + "#" : i > st.seg[0] && i < st.seg[1] ? "g0" : "g0-") : i === st.i ? "g1#" : st.i !== undefined && i > st.i ? "line" : "g0"), { max: 46, h: 36 });
    if (st.seg) g.box("seg", (R.X(st.seg[0]) + R.X(st.seg[1])) / 2, R.y, (st.seg[1] - st.seg[0] + 1) * R.c + 1, 46, { t: "", c: col, fill: "none", dash: true, r: 9, layer: 0 });
    y += 6;
    if (st.M) table("m", st.M.map((q) => q.map(String)), (v, i, j) => (st.M[i][0] === st.x ? (st.chk ? col : "g1") + (j ? "" : "#") : st.good && st.good.includes(st.M[i][0]) ? "g2" : j ? "line" : "g0"), { top: [["số", "value"], ["đầu", "first"], ["cuối", "last"], ["số lần", "count"]].map((t) => g.t(t)), max: 68, h: 30 });
    if (st.chk) note("c", [`đếm được: ${st.cnt}`, `count: ${st.cnt}`], { size: 14.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
