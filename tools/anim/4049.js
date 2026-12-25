const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4049, Count Values With Equally Spaced Occurrences II. Which values appear at least three times at perfectly even gaps? For each value it is enough to remember its last position, the gap so far and a count; one uneven step spoils it for good. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 4, 2, 4, 7, 2, 2, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 8, 1, 5, 1, 5, 8, 5]] },
    ex1: { name: ["Không giá trị nào", "None qualifies"], input: [[8, 6, 6, 8, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 9), a = arr(n, () => r(1, 4)), d = r(2, 3), s = r(0, 1); if (r(0, 2)) for (let i = s; i < n; i += d) a[i] = 5; return [a];
  },
  code: [
    ["nhớ = {}      # giá trị → (vị trí cuối, khoảng cách, số lần)", "info = {}      # value → (last position, gap, count)"],
    ["với mỗi vị trí i, số x:", "for each position i, number x:"],
    ["    x mới: nhớ (i, chưa rõ, 1)", "    x is new: store (i, unknown, 1)"],
    ["    khoảng cách mới = i − vị trí cuối", "    new gap = i − last position"],
    ["    lần hai: ghi khoảng cách; khác khoảng cách cũ: hỏng", "    second time: record the gap; differs from the old gap: broken"],
    ["return số giá trị có ≥ 3 lần và không hỏng", "return values with ≥ 3 occurrences and not broken"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = new Map(), log = []; A.forEach((x, i) => { const s = M.get(x); let d = null, why; if (!s) { M.set(x, { last: i, gap: 0, c: 1 }); why = "new"; } else { d = i - s.last; why = s.gap < 0 ? "dead" : !s.gap ? "first" : s.gap === d ? "ok" : "break"; if (!s.gap) s.gap = d; else if (s.gap !== d) s.gap = -1; s.last = i; s.c++; } if (n < 40) log.push({ i, d, why, p: d ? i - d : -1, M: [...M].map(([v, q]) => [v, { ...q }]) }); });
    const good = [...M].filter(([, q]) => q.c >= 3 && q.gap > 0).map(([v]) => v), answer = good.length, many = [...M].filter(([, q]) => q.c >= 3).length, W1 = answer ? [`Có <b>${answer}</b>: ${good.slice(0, 8).map(num).join(", ")}.`, `<b>${answer}</b>: ${good.slice(0, 8).map(numE).join(", ")}.`] : ["Không có giá trị nào: <b>0</b>.", "None: <b>0</b>."];
    push(0, ["Cách đều nhau", "Evenly spaced"], ["Một giá trị được tính nếu nó có mặt <b>ít nhất ba lần</b>, và các lần liền nhau luôn <b>cách nhau cùng một khoảng</b>.", "A value counts if it appears <b>at least three times</b> and consecutive appearances are always <b>the same distance apart</b>."], good.length ? { show: good } : {});
    push(0, ["Có bao nhiêu giá trị như vậy?", "How many such values?"], W1, { show: good });
    push(1, ["Chỉ cần có mặt ba lần?", "Is three times enough?"], many > answer ? [`Có ${many} giá trị xuất hiện từ ba lần trở lên, nhưng <b>${many - answer}</b> trong đó cách nhau không đều.`, `${many} value${es(many)} appear${many === 1 ? "s" : ""} three times or more, but <b>${many - answer}</b> of them ${many - answer === 1 ? "is" : "are"} unevenly spaced.`] : ["Chưa đủ: khoảng cách giữa các lần còn phải <b>bằng nhau</b>.", "Not enough: the gaps between them must also be <b>equal</b>."], {});
    push(1, ["Lưu mọi vị trí rồi kiểm tra?", "Store all positions, then check?"], ["Được, nhưng tốn bộ nhớ không cần thiết. Khi số mới tới, ta thật sự cần nhớ gì?", "It works but wastes memory. When a new number arrives, what do we really need?"], {});
    push(2, ["Nhớ vừa đủ ba điều", "Remember just three things"], ["<b>Vị trí cuối</b> để tính khoảng cách mới, <b>khoảng cách</b> đã thấy để so, và <b>số lần</b>. Lệch một lần là hỏng luôn.", "<b>Last position</b> to compute the new gap, <b>the gap</b> seen so far to compare, and <b>the count</b>. One mismatch breaks it for good."], { lines: [0] });
    log.slice(0, 20).forEach((l) => { const x = A[l.i], q = l.M.find((e) => e[0] === x)[1], T = { new: ["lần đầu gặp", "first seen"], first: [`khoảng cách ${l.d}`, `gap ${l.d}`], ok: [`vẫn cách ${l.d}`, `gap still ${l.d}`], break: ["lệch, hỏng", "uneven, broken"], dead: ["đã hỏng từ trước", "already broken"] }[l.why]; push(2, [`Vị trí ${l.i}, số ${x}: ${T[0]}`, `Position ${l.i}, number ${x}: ${T[1]}`], { new: [`Ghi vị trí ${l.i}, chưa có khoảng cách.`, `Store position ${l.i}; no gap yet.`], first: [`${l.i} − ${l.p} = <b>${l.d}</b>. Từ nay mọi khoảng cách phải bằng ${l.d}.`, `${l.i} − ${l.p} = <b>${l.d}</b>. From now on every gap must be ${l.d}.`], ok: [`${l.i} − ${l.p} = ${l.d}, đúng như cũ. Đã có <b>${q.c}</b> lần.`, `${l.i} − ${l.p} = ${l.d}, as before. <b>${q.c}</b> times so far.`], break: [`${l.i} − ${l.p} = <b>${l.d}</b>, khác khoảng cách cũ.`, `${l.i} − ${l.p} = <b>${l.d}</b>, not the old gap.`], dead: ["Không cần xét nữa.", "No need to look further."] }[l.why], { l, lines: l.why === "new" ? [1, 2] : [1, 3, 4] }); });
    end(W1, ["Một lượt đi qua, mỗi giá trị nhớ ba con số: <b>O(n)</b>.", "One pass, three numbers per value: <b>O(n)</b>."], ["Hãy hỏi: để cập nhật khi có phần tử mới, <b>cần nhớ ít nhất những gì</b>?", "Ask: to update when a new element arrives, <b>what is the least we must remember</b>?"], { show: good, l: n < 40 ? { ...log.at(-1), i: -1 } : undefined, lines: [5] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const kinds = [...new Set(A)], hue = (v) => "g" + kinds.indexOf(v) % 5, l = st.l, top = 50; y = top; const c = cells("a", A, (v, i) => (l && l.i >= 0 ? (i > l.i ? "-" : v === A[l.i] ? hue(v) + (i === l.i ? "!" : "") : "") : st.show ? (st.show.includes(v) ? hue(v) : "-") : hue(v)));
    const arc = (a, b, col, w) => { g.line("r" + a + "_" + b, c.X(a), top, c.X(b), top, { bend: Math.min(34, 8 + (b - a) * 7), c: col, w }); g.text("d" + a + "_" + b, (c.X(a) + c.X(b)) / 2, top - Math.min(34, 8 + (b - a) * 7) - 9, b - a, { size: 13, bold: true, c: col }); };
    if (l && l.i >= 0) { const v = A[l.i], pos = A.map((x, i) => i).filter((i) => i <= l.i && A[i] === v); pos.slice(1).forEach((p, j) => arc(pos[j], p, p === l.i && (l.why === "break") ? "red" : hue(v), p === l.i ? 3.5 : 2)); } else if (st.show) { const v = st.show[0], pos = A.map((x, i) => i).filter((i) => A[i] === v); pos.slice(1).forEach((p, j) => arc(pos[j], p, hue(v), 2.5)); }
    if (l) { const rows = l.M.map(([v, q]) => [v, q.last, q.gap < 0 ? "×" : q.gap || "?", q.c]); table("m", rows, (v, i, j) => { const [k, q] = l.M[i], bad = q.gap < 0; return !j ? hue(k) + (l.i >= 0 && k === A[l.i] ? "!" : "") : bad ? "red-" : q.c >= 3 ? "g2" : ""; }, { max: 74, h: 30, size: 15, top: [["số", "value"], ["vị trí cuối", "last"], ["cách", "gap"], ["số lần", "count"]] }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
