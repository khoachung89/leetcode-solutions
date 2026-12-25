const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2513, Minimize the Maximum of Two Arrays. Each number can go to array 1 only, array 2 only, either one, or neither. For a guessed limit x, three counts tell whether there are enough numbers, and binary search finds the smallest x. Viewers play, pause, step or scrub, switch language, change speed and try random small divisors and sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 3, 4, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 7, 1, 3] },
    ex1: { name: ["Hai số chia giống nhau", "The same divisor twice"], input: [2, 2, 2, 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 6), r(2, 6), r(1, 6), r(1, 6)];
  },
  code: [
    ["b = bội chung nhỏ nhất của d1 và d2", "m = least common multiple of d1 and d2"],
    ["đủ(x):   x − x chia nguyên d1 ≥ u1          (số mảng 1 dùng được)", "enough(x):   x − x div d1 ≥ u1          (usable by array 1)"],
    ["                 x − x chia nguyên d2 ≥ u2          (số mảng 2 dùng được)", "                      x − x div d2 ≥ u2          (usable by array 2)"],
    ["                 x − x chia nguyên b ≥ u1 + u2          (ít nhất một mảng dùng được)", "                      x − x div m ≥ u1 + u2          (usable by at least one)"],
    ["thấp = 1,     cao = 2 × (u1 + u2)", "low = 1,     high = 2 × (u1 + u2)"],
    ["chừng nào thấp < cao:   giữa = (thấp + cao) chia nguyên 2", "while low < high:   mid = (low + high) div 2"],
    ["    đủ(giữa):   cao = giữa,     không đủ:   thấp = giữa + 1", "    enough(mid):   high = mid,     otherwise:   low = mid + 1"],
    ["trả về thấp", "return low"],
  ],

  record([a, b, u, v]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const gc = (x, y) => (y ? gc(y, x % y) : x), m = (a / gc(a, b)) * b, q = (x, d) => x - Math.floor(x / d), ck = (x) => [q(x, a), q(x, b), q(x, m)], nd = [u, v, u + v], ok = (x) => ck(x).every((z, i) => z >= nd[i]); let lo = 1, hi = 2 * (u + v); const h0 = hi, T = []; while (lo < hi) { const x = Math.floor((lo + hi) / 2), o = ok(x); T.push({ x, lo, hi, c: ck(x), o }); if (o) hi = x; else lo = x + 1; } const answer = lo, sm = h0 <= 50;
    let as = null; if (sm) { as = {}; let n1 = u, n2 = v; for (let x = 1; x <= answer; x++) { if (x % a && !(x % b) && n1) { as[x] = 1; n1--; } else if (!(x % a) && x % b && n2) { as[x] = 2; n2--; } } for (let x = 1; x <= answer; x++) if (!as[x] && x % a && x % b) { if (n1) { as[x] = 1; n1--; } else if (n2) { as[x] = 2; n2--; } } }
    push(0, ["Chia số cho hai mảng", "Hand out numbers to two arrays"], [`Mảng 1 cần <b>${num(u)}</b> số không chia hết cho ${num(a)}, mảng 2 cần <b>${num(v)}</b> số không chia hết cho ${num(b)}. Không dùng chung số nào.`, `Array 1 needs <b>${numE(u)}</b> number${es(u)} not divisible by ${numE(a)}, array 2 needs <b>${numE(v)}</b> not divisible by ${numE(b)}. No sharing.`], { x: sm ? answer : 0, pl: true });
    push(0, [`Số lớn nhất nhỏ nhất là ${num(answer)}`, `The smallest possible maximum is ${numE(answer)}`], ["Số nào cũng phải là số nguyên dương.", "All numbers are positive integers."], { x: answer, as: true });
    const nv = u + v; push(1, [`Cần ${num(nv)} số thì lấy 1 tới ${num(nv)}?`, `${numE(nv)} numbers, so 1 to ${numE(nv)}?`], nv < answer ? [`Chưa đủ: có số <b>không mảng nào dùng được</b> hoặc một mảng thiếu số hợp với nó.`, `Not enough: some numbers <b>fit neither array</b>, or one array lacks numbers that suit it.`] : ["Lần này vừa đủ, nhưng thường có số <b>không mảng nào dùng được</b>.", "It works here, but often some numbers <b>fit neither array</b>."], { x: nv, kd: true, c: ck(nv) });
    push(2, ["Mỗi số thuộc một trong bốn loại", "Every number is of one of four kinds"], [`Chỉ mảng 1, chỉ mảng 2, mảng nào cũng được, hoặc <b>bỏ đi</b> (chia hết cho cả hai, tức cho ${num(m)}).`, `Only array 1, only array 2, either, or <b>useless</b> (divisible by both, so by ${numE(m)}).`], { x: Math.max(answer, Math.min(m, h0)), kd: true, lines: [0] });
    push(2, ["Đoán x rồi chỉ cần đếm", "Guess x, then just count"], ["Đủ cho mảng 1, đủ cho mảng 2, và <b>gộp lại cũng đủ</b>. Ba điều này là đủ, vì số dùng chung bù được cho mảng nào thiếu.", "Enough for array 1, for array 2, and <b>enough together</b>. That suffices, since shared numbers fill either gap."], { x: answer, kd: true, c: ck(answer), lines: [1, 2, 3] });
    (T.length > 7 ? [...T.slice(0, 3), ...T.slice(-3)] : T).forEach((t) => { const f = t.c.findIndex((z, i) => z < nd[i]); push(2, t.o ? [`x = ${num(t.x)}: đủ`, `x = ${numE(t.x)}: enough`] : [`x = ${num(t.x)}: không đủ`, `x = ${numE(t.x)}: not enough`], t.o ? ["Thử x <b>nhỏ hơn</b>.", "Try a <b>smaller</b> x."] : [`${["Mảng 1", "Mảng 2", "Gộp lại"][f]} chỉ có ${num(t.c[f])} số, cần ${num(nd[f])}. Phải <b>lớn hơn</b>.`, `${["Array 1 has", "Array 2 has", "Together there are"][f]} only ${numE(t.c[f])}, need ${numE(nd[f])}. Go <b>larger</b>.`], { x: t.x, kd: true, c: t.c, lines: [1, 2, 3, 5, 6] }); });
    end([`Số lớn nhất: <b>${num(answer)}</b>.`, `The maximum: <b>${numE(answer)}</b>.`], ["Mỗi lần thử O(1): <b>O(log(u1 + u2))</b>.", "O(1) per guess: <b>O(log(u1 + u2))</b>."], ["Không cần xếp thật: <b>đếm từng loại</b> rồi tìm nhị phân.", "No need to really assign: <b>count the kinds</b>, then binary search."], { x: answer, as: true, lines: [7] });
    return { answer, steps, a, b, m, nd, sm, h0, as, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { a, b, m, nd, sm, h0, as, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const q = 10, mx = Math.min(h0, 40), R = Math.ceil(Math.min(mx, Math.max(answer, st.x || 1)) / q), rows = Array.from({ length: R }, (_, i) => Array.from({ length: q }, (_, j) => (i * q + j + 1 <= mx ? String(i * q + j + 1) : null))); table("t", rows, (_, i, j) => { const v = i * q + j + 1; if (v > (st.x || 0)) return "-"; if (st.pl) return ""; if (st.as) return as[v] === 1 ? "g0!" : as[v] === 2 ? "g1!" : "-"; const p1 = v % a, p2 = v % b; return p1 && p2 ? "g2" : p1 ? "g0" : p2 ? "g1" : "red"; }, { max: 29, h: 26, size: 13 }); if (st.as) chips("lg", [["mảng 1", "array 1"], ["mảng 2", "array 2"]], (_, i) => (i ? "g1" : "g0"), { size: 12, h: 23 }); else if (st.kd) chips("lg", [["chỉ mảng 1", "array 1"], ["chỉ mảng 2", "array 2"], ["cả hai", "either"], ["bỏ", "none"]], (_, i) => ["g0", "g1", "g2", "red"][i], { size: 11.5, h: 23 }); }
    if (st.c) { note("cn", ["đếm được / cần", "available / needed"], { size: 12.5 }); chips("z", [[`mảng 1: ${st.c[0]} / ${nd[0]}`, `array 1: ${st.c[0]} / ${nd[0]}`], [`mảng 2: ${st.c[1]} / ${nd[1]}`, `array 2: ${st.c[1]} / ${nd[1]}`], [`gộp: ${st.c[2]} / ${nd[2]}`, `both: ${st.c[2]} / ${nd[2]}`]].slice(0, sm ? 3 : 3), (_, i) => (st.c[i] >= nd[i] ? "g2" : "red!"), { size: 12 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
