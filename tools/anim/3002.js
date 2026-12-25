const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3002, Maximum Size of a Set After Removals. Think of the values kept, not the ones removed. Each array has n / 2 seats, gives them first to values only it has, and the shared values fill whatever seats are left. Viewers play, pause, step or scrub, switch language, change speed and try random two short arrays of the same even length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 8, 4, 5], [4, 5, 6, 6, 4, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6], [2, 3, 2, 3, 2, 3]] },
    ex1: { name: ["Mọi số giống nhau", "Every number the same"], input: [[1, 1], [1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = 2 * r(1, 4); return [arr(n, () => r(1, 6)), arr(n, () => r(3, 9))];
  },
  code: [
    ["chỗ = n / 2 cho mỗi dãy", "seats = n / 2 for each array"],
    ["riêng1 = số giá trị chỉ dãy 1 có,     riêng2 = chỉ dãy 2 có,     chung = cả hai có", "only1 = values only in array 1,     only2 = only in array 2,     common = in both"],
    ["giữ min(riêng1, chỗ)  +  min(riêng2, chỗ)          (không ai thay được)", "keep min(only1, seats)  +  min(only2, seats)          (nobody else has them)"],
    ["giá trị chung lấp các chỗ còn trống", "common values fill the seats left"],
    ["trả về min(tổng ba phần, n)", "return min(sum of the three parts, n)"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, h = n / 2, S1 = new Set(A), S2 = new Set(B), O1 = [...S1].filter((v) => !S2.has(v)), O2 = [...S2].filter((v) => !S1.has(v)), CM = [...S1].filter((v) => S2.has(v)), a = Math.min(O1.length, h), b = Math.min(O2.length, h), answer = Math.min(a + b + CM.length, n), sm = n <= 10 && [...A, ...B].every((v) => v < 1000); const s1 = O1.slice(0, a), s2 = O2.slice(0, b), f1 = [...s1], f2 = [...s2]; for (const c of CM) { if (f1.length < h) f1.push(c); else if (f2.length < h) f2.push(c); }
    const o = (x) => (sm ? x : {});
    push(0, ["Mỗi dãy bỏ đi đúng một nửa", "Each array drops exactly half"], [`Còn ${num(h)} số mỗi dãy, đổ chung vào một tập hợp. Muốn có <b>nhiều giá trị khác nhau</b> nhất.`, `${numE(h)} stay${h === 1 ? "s" : ""} in each, all poured into one set. Get the most <b>different values</b>.`], {});
    push(0, [`Nhiều nhất ${num(answer)} giá trị`, `At most ${numE(answer)} value${es(answer)}`], ["Các ô xanh lá là số giữ lại.", "Green cells are the ones kept."], o({ f1, f2 }));
    push(1, ["Thử mọi cách bỏ một nửa?", "Try every way to drop half?"], ["Số cách <b>bùng nổ</b>. Hãy nghĩ về giá trị <b>được giữ</b>.", "The ways <b>explode</b>. Think of the values <b>kept</b> instead."], {});
    push(2, ["Ba loại giá trị", "Three kinds of values"], [`Chỉ dãy 1 có: <b>${num(O1.length)}</b>. Cả hai có: <b>${num(CM.length)}</b>. Chỉ dãy 2 có: <b>${num(O2.length)}</b>.`, `Only array 1: <b>${numE(O1.length)}</b>. Both: <b>${numE(CM.length)}</b>. Only array 2: <b>${numE(O2.length)}</b>.`], o({ G: true, lines: [1] }));
    push(2, [`Mỗi dãy có ${num(h)} chỗ`, `Each array has ${numE(h)} seat${es(h)}`], ["Giữ trùng lặp chỉ phí chỗ, nên mỗi chỗ dành cho một giá trị mới.", "Duplicates waste seats, so each seat should hold a new value."], o({ G: true, f1: [], f2: [], lines: [0] }));
    push(2, ["Dãy 1 giữ giá trị riêng trước", "Array 1 keeps its own values first"], O1.length > h ? [`Có ${num(O1.length)} nhưng chỉ ${num(h)} chỗ: giữ <b>${num(a)}</b>.`, `It has ${numE(O1.length)} but ${numE(h)} seat${es(h)}: keep <b>${numE(a)}</b>.`] : [`Giữ được cả <b>${num(a)}</b>. Không ai khác có chúng.`, `All <b>${numE(a)}</b> fit. Nobody else has them.`], o({ G: true, f1: s1, f2: [], lines: [2] }));
    push(2, ["Dãy 2 cũng vậy", "Array 2 does the same"], O2.length > h ? [`Có ${num(O2.length)} nhưng chỉ ${num(h)} chỗ: giữ <b>${num(b)}</b>.`, `It has ${numE(O2.length)} but ${numE(h)} seat${es(h)}: keep <b>${numE(b)}</b>.`] : [`Giữ được cả <b>${num(b)}</b>.`, `All <b>${numE(b)}</b> fit.`], o({ G: true, f1: s1, f2: s2, lines: [2] }));
    push(2, ["Giá trị chung lấp chỗ trống", "Common values fill the rest"], [`Còn ${num(n - a - b)} chỗ cho ${num(CM.length)} giá trị chung: thêm <b>${num(answer - a - b)}</b>.`, `${numE(n - a - b)} seat${es(n - a - b)} left for ${numE(CM.length)} common value${es(CM.length)}: add <b>${numE(answer - a - b)}</b>.`], o({ G: true, f1, f2, lines: [3] }));
    end([`min(${num(a)} + ${num(b)} + ${num(CM.length)}, ${num(n)}) = <b>${num(answer)}</b>.`, `min(${numE(a)} + ${numE(b)} + ${numE(CM.length)}, ${numE(n)}) = <b>${numE(answer)}</b>.`], ["Dựng hai tập hợp: <b>O(n)</b>.", "Build two sets: <b>O(n)</b>."], ["Thứ <b>không ai thay được</b> thì giữ trước, thứ linh hoạt để lấp chỗ.", "Keep what is <b>irreplaceable</b> first, let the flexible ones fill gaps."], o({ f1, f2, lines: [4] }));
    return { answer, steps, A, B, sm, h, O1, O2, CM, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, B, sm, h, O1, O2, CM, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(arrays too long to draw)"]); else { const cl = (v) => (O1.includes(v) ? "g0" : O2.includes(v) ? "g3" : "g1"), row = (k, L, nm) => { note(k + "n", nm, { size: 13 }); cells(k, L, (v) => (st.G ? cl(v) : ""), { idx: false, max: 42, h: 32 }); }; row("a", A, ["dãy 1:", "array 1:"]); row("q", B, ["dãy 2:", "array 2:"]); if (st.G) chips("c", [[`chỉ dãy 1: ${O1.length}`, `only 1: ${O1.length}`], [`cả hai: ${CM.length}`, `both: ${CM.length}`], [`chỉ dãy 2: ${O2.length}`, `only 2: ${O2.length}`]], (_, i) => ["g0", "g1", "g3"][i], { size: 13 }); if (st.f1) { note("sn", ["chỗ giữ lại của dãy 1 và dãy 2:", "seats of array 1 and array 2:"], { size: 13 }); const c = Math.min(40, (W - 40) / (2 * h)), x0 = W / 2 - 10 - h * c, x1 = W / 2 + 10, at = y + 18; [[st.f1, x0], [st.f2, x1]].forEach(([L, x], q) => { for (let i = 0; i < h; i++) g.box("s" + q + "_" + i, x + (i + 0.5) * c, at, c - 5, 30, { t: L[i] == null ? "" : L[i], size: 15, bold: true, r: 6, ...look(L[i] == null ? "~" : st.G ? cl(L[i]) + "!" : "g2!") }); }); y += 42; } }
    if (st.done) ans([`${out} giá trị`, `${outE} ${one ? "value" : "values"}`]);
    g.text("floor", 0, y, "");
  },
};
