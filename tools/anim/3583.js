const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3583, Count Special Triplets. Fix the middle x. Both ends must be 2x and are chosen independently, so multiply how many 2x lie on the left by how many lie on the right, using two running counters. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 8, 4, 6, 2, 8, 3, 4, 8, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 4, 2, 8, 4]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 10), () => [1, 2, 4, 2, 4, 3, 6, 0, 8][r(0, 8)])];
  },
  code: [
    ["phải = đếm mọi giá trị,   trái = rỗng,   đáp án = 0", "right = counts of all values,   left = empty,   answer = 0"],
    ["với mỗi số x      (đứng giữa):", "for each number x      (the middle):"],
    ["    phải[x] −= 1", "    right[x] −= 1"],
    ["    đáp án += trái[2x] · phải[2x]", "    answer += left[2x] · right[2x]"],
    ["    trái[x] += 1", "    left[x] += 1"],
    ["return đáp án   (mod 10⁹ + 7)", "return answer   (mod 10⁹ + 7)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, L = new Map(), R = new Map(), T = [], q0 = (m, v) => m.get(v) || 0; A.forEach((v) => R.set(v, q0(R, v) + 1)); let s = 0; A.forEach((x, j) => { R.set(x, q0(R, x) - 1); const a = q0(L, 2 * x), b = q0(R, 2 * x); s = (s + a * b) % 1000000007; L.set(x, q0(L, x) + 1); if (T.length < 16) T.push({ j, x, a, b, s }); }); const answer = s, ex = T.find((t) => t.a * t.b), e1 = ex ? { j: ex.j, one: [A.indexOf(2 * ex.x), A.lastIndexOf(2 * ex.x)] } : {};
    push(0, ["Bộ ba: hai đầu gấp đôi số giữa", "Triples: both ends double the middle"], ["Ba vị trí theo thứ tự, số đầu và số cuối đều bằng <b>hai lần</b> số giữa.", "Three positions in order, the first and last both equal to <b>twice</b> the middle."], e1);
    push(0, [`Có ${num(answer)} bộ`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ["Khác vị trí thì tính là bộ khác nhau.", "Different positions count as different triples."], e1);
    push(1, ["Thử mọi bộ ba vị trí?", "Try every three positions?"], ["Số bộ ba tăng theo <b>n³</b>.", "Triples grow as <b>n³</b>."], {});
    push(1, ["Coi chừng số 0", "Watch out for 0"], ["Hai lần 0 vẫn là 0. Phải <b>bớt chính nó ra</b> trước khi đếm bên phải.", "Twice 0 is 0. <b>Remove the number itself</b> before counting on the right."], {});
    push(2, ["Cố định số đứng giữa", "Fix the middle number"], ["Biết số giữa là biết hai đầu. Chọn bên trái và bên phải <b>độc lập</b> nên nhân lại.", "The middle fixes both ends. Left and right are chosen <b>independently</b>, so multiply."], { t: 0, lines: [0] });
    T.forEach((t) => push(2, [`Giữa là ${num(t.x)}: cần số ${num(2 * t.x)}`, `Middle ${numE(t.x)}: look for ${numE(2 * t.x)}`], t.a * t.b ? [`Trái có ${t.a}, phải có ${t.b}: thêm ${t.a} · ${t.b} = <b>${t.a * t.b}</b>.`, `${t.a} on the left, ${t.b} on the right: ${t.a} · ${t.b} = <b>${t.a * t.b}</b> more.`] : [`Trái có ${t.a}, phải có ${t.b}: không thêm được gì.`, `${t.a} on the left, ${t.b} on the right: nothing to add.`], { j: t.j, a: t.a, b: t.b, s: num(t.s), lines: [1, 2, 3, 4] }));
    end([`Có <b>${num(answer)}</b> bộ ba.`, `<b>${numE(answer)}</b> triple${es(answer)}.`], ["Một lượt với hai bảng đếm: <b>O(n)</b>.", "One pass with two counters: <b>O(n)</b>."], ["Bộ ba? Thử <b>cố định số ở giữa</b> rồi nhân số cách hai bên.", "Triples? Try <b>fixing the middle</b> and multiplying the two sides."], { lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 14) note("b", ["(mảng quá dài để vẽ)", "(too long to draw)"]); else { const j = st.j, on = j != null, x2 = on ? 2 * A[j] : null, hit = (i) => on && i !== j && A[i] === x2 && (!st.one || st.one.includes(i)), mc = Math.min(50, (W - 10) / n), big = Math.max(...A) > 999; y += 46; const at = y + 2, q = cells("a", A, (v, i) => (!on ? "" : i === j ? "g1!" : hit(i) ? (i < j ? "g0!" : "g2!") : "-"), { max: mc, h: 42, size: big ? 9 : 18 }); if (on) A.forEach((v, i) => { if (hit(i)) g.line("l" + i, q.X(j), at, q.X(i), at, { c: i < j ? "g0" : "g2", w: 3, arrow: true, bend: (i < j ? -1 : 1) * (10 + 5 * Math.abs(i - j)), layer: 2 }); });
    if (st.s != null) chips("z", [[`trái: ${st.a}`, `left: ${st.a}`], [`phải: ${st.b}`, `right: ${st.b}`], [`tổng: ${st.s}`, `total: ${st.s}`]], (_, i) => ["g0", "g2", "g4"][i]); }
    if (st.done) ans([`${answer} bộ ba`, `${answer} triple${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
