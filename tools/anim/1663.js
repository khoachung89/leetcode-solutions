const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1663, Smallest String With A Given Numeric Value. The first letters matter most, so keep them all at a and push the extra value to the far right, 25 at a time. Viewers play, pause, step or scrub, switch language, change speed and try random lengths and totals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 72] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 27] },
    ex1: { name: ["Vừa khít toàn chữ a", "Exactly all a"], input: [4, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9); return [n, r(n, r(0, 1) ? 26 * n : Math.min(26 * n, 3 * n))];
  },
  code: [
    ["kết quả = n chữ a,     dư = k − n", "result = n letters a,     extra = k − n"],
    ["i = n − 1          (từ cuối)", "i = n − 1          (from the end)"],
    ["trong khi dư > 0:", "while extra > 0:"],
    ["    thêm = min(25, dư)", "    add = min(25, extra)"],
    ["    ô i lên thêm bậc,     dư − thêm,     i − 1", "    cell i goes up by add,     extra − add,     i − 1"],
    ["trả về kết quả", "return result"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = Array(n).fill(1), T = []; let ex = k - n; for (let i = n - 1; ex > 0; i--) { const a = Math.min(25, ex); V[i] += a; ex -= a; if (n <= 10) T.push({ i, a, ex, V: V.slice() }); } const ch = (v) => String.fromCharCode(96 + v), answer = V.map(ch).join(""), sm = n <= 10, q = Math.floor(k / n), rm = k % n, EV = Array.from({ length: sm ? n : 0 }, (_, i) => q + (i >= n - rm ? 1 : 0)), es1 = EV.map(ch).join(""), sh = n <= 24 ? answer : answer.slice(0, 20) + "…";
    push(0, [`Chuỗi ${num(n)} chữ, tổng giá trị ${num(k)}`, `${numE(n)} letter${es(n)} worth ${numE(k)}`], ["a đáng giá 1, b 2, …, z 26. Tìm chuỗi <b>đứng đầu trong từ điển</b> có đúng độ dài và tổng đó.", "a is worth 1, b 2, …, z 26. Find the string that comes <b>first in the dictionary</b> with this length and total."], { V: sm ? Array(n).fill(0) : [] });
    push(0, [sm ? `Đáp án: ${answer}` : "Đáp án", sm ? `Answer: ${answer}` : "Answer"], n <= 6 ? [`${V.join(" + ")} = ${k}.`, `${V.join(" + ")} = ${k}.`] : [`Tổng đúng ${num(k)}.`, `The total is exactly ${numE(k)}.`], { V: sm ? V : [] });
    push(1, ["Chia đều cho các chữ?", "Share the value evenly?"], sm && es1 !== answer ? [`Được <b>${es1}</b>. Đúng tổng, nhưng đứng sau ${answer} trong từ điển, vì <b>chữ đầu đã lớn hơn</b> mức cần thiết.`, `That gives <b>${es1}</b>. Right total, but after ${answer} in the dictionary: an <b>early letter is larger</b> than needed.`] : ["Đúng tổng nhưng các chữ đầu có thể <b>lớn hơn mức cần thiết</b>.", "Right total, but the first letters may be <b>larger than needed</b>."], { V: EV, bad: true });
    push(2, ["Toàn chữ a, phần dư dồn về cuối", "All a, extra goes to the end"], [`Đặt ${num(n)} chữ a, còn dư ${num(k)} − ${num(n)} = <b>${num(k - n)}</b>. Chữ càng về sau càng ít quan trọng, nên <b>nâng từ phải sang trái</b>.`, `Place ${numE(n)} letter${es(n)} a, leaving ${numE(k)} − ${numE(n)} = <b>${numE(k - n)}</b>. Later letters matter less, so <b>raise from right to left</b>.`], { V: sm ? Array(n).fill(1) : [], ex: num(k - n), exE: numE(k - n), lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Vị trí ${t.i}: thêm ${t.a}, thành ${ch(1 + t.a)}`, `Position ${t.i}: add ${t.a}, now ${ch(1 + t.a)}`], t.a === 25 ? [`Đầy tới <b>z</b>. Còn dư ${t.ex}.`, `Full, up to <b>z</b>. ${t.ex} left.`] : [`Dư chỉ còn chừng đó, đặt hết vào đây. Các chữ trước <b>vẫn là a</b>.`, `That was all the extra. The letters before <b>stay a</b>.`], { V: t.V, i: t.i, ex: String(t.ex), exE: String(t.ex), lines: [2, 3, 4] })); else push(2, ["Mỗi ô nhận tối đa 25", "Each cell takes up to 25"], ["Hết dư thì dừng, phần trước vẫn toàn a.", "Stop when nothing is left; the front stays all a."], { V: [], lines: [2, 3, 4] });
    end([`Chuỗi nhỏ nhất: <b>${sh}</b>.`, `The smallest string: <b>${sh}</b>.`], ["Mỗi ô một lần: <b>O(n)</b>.", "Each cell once: <b>O(n)</b>."], ["Muốn chuỗi nhỏ nhất: <b>đầu nhẹ, cuối nặng</b>. Dồn phần dư về phía cuối.", "For the smallest string, keep <b>the front light and the back heavy</b>."], { V: sm ? V : [], lines: [5] });
    return { answer, steps, n, k, sm, sh, answer };
  },

  draw(st, g, { n, sm, sh }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); } else { const u = Math.min(46, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, H = 130, yb = y + H + 6; st.V.forEach((v, i) => { const h = Math.max(2, (v / 26) * H), now = st.i === i; g.box("f" + i, X(i), yb - H / 2, u - 8, H, { t: "", r: 4, c: "line", fill: "pane", dash: true, layer: 0 }); g.box("b" + i, X(i), yb - h / 2, u - 8, h, { t: "", r: 4, c: st.bad ? "red" : v > 1 ? "g1" : "g0", fill: "tint", on: now }); g.box("c" + i, X(i), yb + 24, u - 5, 34, { t: v ? String.fromCharCode(96 + v) : "", size: 20, bold: true, r: 7, c: st.bad ? "red" : v > 1 ? "g1" : v ? "g0" : "line", fill: v ? "tint" : "pane", on: now }); if (v > 2) g.text("v" + i, X(i), yb - Math.min(h, H - 4) + 13 + (h < 20 ? -22 : 0), String(v), { size: 13, bold: true }); }); y = yb + 46; }
    if (st.ex != null) chips("ex", [[`còn dư ${st.ex}`, `${st.exE} left`]], () => "g3", { size: 15, h: 28 });
    if (st.done) ans(sh);
    g.text("floor", 0, y, "");
  },
};
