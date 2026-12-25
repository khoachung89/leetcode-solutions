const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3412, Find Mirror Score of a String. Every position wants the nearest unused mirror letter behind it, and once used it is gone. Newest first, removed on use, is exactly a stack, one per letter. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aazbczxy"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aczzx"] },
    ex1: { name: ["Không ghép được", "No pair at all"], input: ["abcdef"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(6, 10), () => "aabbccxxyyzz"[r(0, 11)]).join("")];
  },
  code: [
    ["26 ngăn xếp rỗng,   điểm = 0", "26 empty stacks,   score = 0"],
    ["với mỗi chỉ số i,   chữ c = s[i]:", "for each index i,   letter c = s[i]:"],
    ["    ngăn của gương(c) còn phần tử:   j = lấy ở đỉnh,   điểm += i − j", "    the stack of mirror(c) is not empty:   j = pop,   score += i − j"],
    ["    ngược lại:   đặt i lên ngăn của c", "    otherwise:   push i on the stack of c"],
    ["trả về điểm", "return score"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, mr = (c) => String.fromCharCode(219 - c.charCodeAt(0)), S = new Map(), P = [], T = [], sm = n <= 13; let answer = 0; const cp = () => [...S].filter((e) => e[1].length).map(([c, q]) => [c, [...q]]); for (let i = 0; i < n; i++) { const c = s[i], m = mr(c), q = S.get(m); if (q && q.length) { const j = q.pop(); answer += i - j; if (sm) { P.push([j, i]); T.push({ i, c, m, j, S: cp(), a: answer, p: P.length, lf: q.length }); } } else { if (!S.has(c)) S.set(c, []); S.get(c).push(i); if (sm) T.push({ i, c, m, S: cp(), a: answer, p: P.length }); } }
    push(0, ["Mỗi chữ có một chữ gương", "Every letter has a mirror"], ["a với z, b với y, c với x… Mỗi vị trí ghép với chữ gương <b>gần nhất phía trước</b> còn trống, điểm là khoảng cách.", "a and z, b and y, c and x… Each position pairs with <b>the nearest free mirror before it</b>; the score is the distance."], {});
    push(0, [`Tổng điểm: ${num(answer)}`, `Total score: ${numE(answer)}`], P.length ? [`Có ${num(P.length)} cặp ghép được.`, `${numE(P.length)} pair${es(P.length)} formed.`] : sm ? ["Không chữ nào gặp được chữ gương.", "No letter meets its mirror."] : ["Mỗi cặp cộng khoảng cách của nó.", "Each pair adds its distance."], { p: P.length });
    push(1, ["Mỗi vị trí quét ngược tìm chữ gương?", "Scan backward from every position?"], ["Chuỗi 100.000 chữ có thể mất <b>5 tỉ</b> bước.", "A string of 100,000 letters may take <b>5 billion</b> steps."], { p: 0 });
    push(1, ["Nhớ vị trí cuối của mỗi chữ là đủ?", "Is the last place of each letter enough?"], ["Không. Dùng xong vị trí đó thì phải <b>quay về vị trí trước nữa</b>.", "No. After using it you must <b>fall back to the one before</b>."], { p: 0 });
    push(2, ["Mới nhất ra trước", "Newest out first"], ["Gần nhất và dùng một lần: đó là <b>ngăn xếp</b>. Mỗi chữ cái một ngăn.", "Nearest and used once: that is <b>a stack</b>. One per letter."], { p: 0, i: -1, S: [], lines: [0] });
    T.forEach((t) => push(2, t.j != null ? [`${t.c} ở ${t.i} ghép với ${t.m} ở ${t.j}: +${num(t.i - t.j)}`, `${t.c} at ${t.i} pairs with ${t.m} at ${t.j}: +${numE(t.i - t.j)}`] : [`${t.c} ở ${t.i}: chờ`, `${t.c} at ${t.i}: waits`], t.j != null ? [`Lấy chỉ số trên cùng của ngăn ${t.m}. ${t.lf ? `Còn ${num(t.lf)} chữ ${t.m} chờ tiếp.` : `Ngăn ${t.m} đã trống.`}`, `Pop the top of stack ${t.m}. ${t.lf ? `${numE(t.lf)} more ${t.m} still waiting.` : `Stack ${t.m} is now empty.`}`] : [`Chữ gương là ${t.m}, chưa có chữ nào còn trống. <b>Đặt ${t.i} lên ngăn ${t.c}</b>.`, `Its mirror is ${t.m}, and none is free. <b>Push ${t.i} on stack ${t.c}</b>.`], { i: t.i, j: t.j, S: t.S, p: t.p, a: t.a, nw: t.j == null ? t.c : null, lines: [1, t.j != null ? 2 : 3] })); if (!sm) push(2, ["Làm vậy với từng chữ", "Do this for every letter"], ["Có chữ gương đang chờ thì ghép, không thì vào ngăn.", "Pair with a waiting mirror, or join the stack."], { lines: [1, 2, 3] });
    end([`Tổng điểm: <b>${num(answer)}</b>.`, `Total score: <b>${numE(answer)}</b>.`], ["Mỗi chỉ số vào ra ngăn nhiều nhất một lần: <b>O(n)</b>.", "Each index enters and leaves a stack at most once: <b>O(n)</b>."], ["<b>Gần nhất và dùng xong thì bỏ</b>? Nghĩ ngay tới ngăn xếp.", "<b>Nearest, and gone once used</b>? Think of a stack."], { p: P.length, i: n, lines: [4] });
    return { answer, steps, s, sm, P };
  },

  draw(st, g, { s, sm, P, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s.length, co = ["g0", "g1", "g2", "g3", "g4"], pr = P.slice(0, st.p || 0), of = new Map(); pr.forEach(([a, b], q) => { of.set(a, q); of.set(b, q); }); const md = Math.max(1, ...P.map(([a, b]) => b - a)); y += 24 + md * 7; const vt = y; const X = cells("s", [...s], (_, i) => (of.has(i) ? co[of.get(i) % 5] + (i === st.i || i === st.j ? "!" : "") : i === st.i ? "!" : st.i != null && i > st.i ? "-" : ""), { max: 42, h: 34 }); pr.forEach(([a, b], q) => { const h = 12 + (b - a) * 7; g.line("a" + q, X.X(a), vt - 1, X.X(b), vt - 1, { c: co[q % 5], w: b === st.i ? 4 : 2.5, bend: h, layer: 2 }); g.box("d" + q, (X.X(a) + X.X(b)) / 2, vt - h * .92 - 1, String(b - a).length * 8 + 8, 17, { t: b - a, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: co[q % 5] }); });
    if (st.S) { note("n", ["các ngăn xếp (đỉnh ở bên phải):", "the stacks (top on the right):"], { size: 13 }); chips("k", st.S.length ? st.S.map(([c, q]) => `${c}: ${q.join(", ")}`) : [["trống", "empty"]], (_, i) => (!st.S.length ? "-" : st.S[i][0] === st.nw ? "g3!" : "g3"), { size: 14, h: 28 }); } else note("n2", ["số trên cung: khoảng cách", "on each arc: the distance"], { size: 13 }); if (st.a != null && !st.done) chips("z", [[`điểm: ${st.a}`, `score: ${st.a}`]], () => "g4"); }
    if (st.done) ans([`${answer} điểm`, `score ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
