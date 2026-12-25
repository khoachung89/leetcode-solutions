const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1753, Maximum Score From Removing Stones. Every turn uses two stones, and at least one of them is not from the largest pile. Those two limits give the answer, and always taking from the two largest piles reaches it. Viewers play, pause, step or scrub, switch language, change speed and try random three piles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 5, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 4, 6] },
    ex1: { name: ["Một đống quá lớn", "One pile is too large"], input: [1, 2, 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 9), r(1, 9), r(1, 9)];
  },
  code: [
    ["xếp ba đống:     x ≤ y ≤ z", "sort the piles:     x ≤ y ≤ z"],
    ["z ≥ x + y:     trả về x + y          (viên nào của x, y cũng ghép với z)", "z ≥ x + y:     return x + y          (each stone of x, y pairs with z)"],
    ["ngược lại:     trả về ⌊(x + y + z) / 2⌋          (dùng gần hết mọi viên)", "otherwise:     return ⌊(x + y + z) / 2⌋          (nearly all stones used)"],
  ],

  record([a, b, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [x, y0, z] = [a, b, c].sort((p, q) => p - q), tot = a + b + c, big = z >= x + y0, answer = big ? x + y0 : Math.floor(tot / 2), sm = z <= 9, T = [], P = [a, b, c]; if (sm) for (;;) { const o = [0, 1, 2].sort((i, j) => P[j] - P[i] || i - j); if (!P[o[1]]) break; P[o[0]]--; P[o[1]]--; T.push({ p: P.slice(), t: [o[0], o[1]] }); } const nv = x + Math.min(y0 - x, z), ed = sm ? T[T.length - 1].p : P, left = tot - 2 * answer;
    push(0, ["Lấy sỏi từ hai đống khác nhau", "Take stones from two piles"], ["Mỗi lượt lấy <b>một viên ở hai đống khác nhau</b>, được 1 điểm. Hết khi còn dưới hai đống có sỏi. Nhiều điểm nhất?", "Each turn takes <b>one stone from two different piles</b> for 1 point. It ends with fewer than two piles left. The best score?"], { p: [a, b, c] });
    push(0, [`Nhiều nhất ${num(answer)} điểm`, `At most ${numE(answer)} point${es(answer)}`], [left ? `Còn thừa ${num(left)} viên.` : "Không thừa viên nào.", left ? `${numE(left)} stone${es(left)} left over.` : "No stone is left over."], { p: ed });
    push(1, ["Dọn hai đống nhỏ trước?", "Clear the two small piles first?"], nv < answer ? [`Vậy chỉ được <b>${num(nv)}</b> điểm: đống lớn còn lại một mình, <b>không có gì để ghép</b>.`, `That scores only <b>${numE(nv)}</b>: the large pile is left alone with <b>nothing to pair</b>.`] : ["Ở đây không thua, nhưng thường thì đống lớn sẽ <b>còn lại một mình</b>, không có gì để ghép.", "No loss here, but usually the large pile <b>ends up alone</b> with nothing to pair."], { p: sm ? [a, b, c] : [a, b, c], sml: [0, 1, 2].sort((i, j) => [a, b, c][i] - [a, b, c][j] || i - j).slice(0, 2) });
    push(2, ["Chặn thứ nhất: mỗi lượt tốn 2 viên", "Limit one: a turn costs 2 stones"], [`Có ${num(tot)} viên, nên nhiều nhất <b>⌊${num(tot)} / 2⌋ = ${num(Math.floor(tot / 2))}</b> lượt.`, `With ${numE(tot)} stones, at most <b>⌊${numE(tot)} / 2⌋ = ${numE(Math.floor(tot / 2))}</b> turn${es(Math.floor(tot / 2))}.`], { p: [a, b, c], lines: [2] });
    push(2, ["Chặn thứ hai: hai đống nhỏ", "Limit two: the two smaller piles"], [`Mỗi lượt có ít nhất một viên <b>không</b> từ đống lớn nhất, nên nhiều nhất <b>${num(x)} + ${num(y0)} = ${num(x + y0)}</b> lượt.`, `Each turn uses at least one stone <b>not</b> from the largest pile, so at most <b>${numE(x)} + ${numE(y0)} = ${numE(x + y0)}</b> turns.`], { p: [a, b, c], two: true, lines: [0, 1] });
    if (sm) T.forEach((t, i) => push(2, [`Lượt ${i + 1}: lấy ở hai đống lớn nhất`, `Turn ${i + 1}: the two largest piles`], [i === T.length - 1 ? `Được ${i + 1} điểm, <b>đúng bằng mức chặn</b>.` : `Các đống được san dần. Còn ${t.p.join(", ")}.`, i === T.length - 1 ? `${i + 1} point${es(i + 1)}, <b>exactly the limit</b>.` : `The piles even out. Left: ${t.p.join(", ")}.`], { p: t.p, t: t.t, pt: i + 1, lines: [big ? 1 : 2] })); else push(2, ["Luôn lấy ở hai đống lớn nhất", "Always use the two largest"], ["Cách này đạt đúng mức chặn nhỏ hơn.", "That reaches the smaller limit exactly."], { p: [a, b, c], lines: [big ? 1 : 2] });
    end([`Nhiều nhất <b>${num(answer)}</b> điểm.`, `At most <b>${numE(answer)}</b> point${es(answer)}.`], ["Một phép tính: <b>O(1)</b>, khỏi mô phỏng.", "One formula: <b>O(1)</b>, no simulation."], ["Tìm <b>các mức chặn</b> trước, rồi chỉ ra một cách chơi <b>đạt tới</b> chúng.", "First find <b>the limits</b>, then show a way of playing that <b>reaches</b> them."], { p: ed, lines: [big ? 1 : 2] });
    return { answer, steps, A: [a, b, c], sm, z, bi: [a, b, c].lastIndexOf(z), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, sm, z, bi, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều sỏi để vẽ)", "(too many stones to draw)"]); else { const C = ["g0", "g1", "g3"], d = Math.min(24, 180 / z), yb = y + 10 + z * d, X = (i) => W / 2 + (i - 1) * Math.min(100, W / 3.4); A.forEach((n, i) => { for (let q = 0; q < n; q++) { const here = q < st.p[i], took = st.t && st.t.includes(i) && q === st.p[i], c = st.two ? (i === bi ? "line" : C[i]) : st.sml && st.sml.includes(i) ? "red" : C[i]; g.box(`s${i}_${q}`, X(i), yb - (q + 0.5) * d, d - 3, d - 3, { t: "", r: (d - 3) / 2, c: here ? c : took ? "g2" : "line", fill: here ? "tint" : took ? "solid" : "none", dash: !here && !took }); } g.text("n" + i, X(i), yb + 15, String(st.p[i]), { size: 18, bold: true, c: C[i] }); }); g.line("ax", X(0) - 34, yb + 1, X(2) + 34, yb + 1, { c: "soft", w: 1.6 }); y = yb + 34; if (st.pt) chips("p", [[`điểm: ${st.pt}`, `points: ${st.pt}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([`${out} điểm`, outE]);
    g.text("floor", 0, y, "");
  },
};
