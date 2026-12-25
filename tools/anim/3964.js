const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3964, Minimum Lights to Illuminate a Road. A difference array marks every lit place in one pass; then the leftmost dark place forces a new lamp, and putting it one step to the right wastes the least. Viewers play, pause, step or scrub, switch language, change speed and try random roads.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 0, 0, 0, 1, 0, 0, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 0, 0, 2, 0]] },
    ex1: { name: ["Đã sáng hết", "Everything is lit"], input: [[0, 2, 0, 0, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 11), () => (r(0, 4) ? 0 : r(1, 3)))];
  },
  code: [
    ["với mỗi đèn i tầm v:   hiệu[i − v] += 1,   hiệu[i + v + 1] −= 1", "for each lamp i of reach v:   diff[i − v] += 1,   diff[i + v + 1] −= 1"],
    ["sáng[i] = tổng cộng dồn của hiệu tới i > 0", "lit[i] = running sum of diff up to i > 0"],
    ["i = 0,  đếm = 0", "i = 0,  count = 0"],
    ["khi i < n:", "while i < n:"],
    ["    nếu sáng[i]:   i += 1", "    if lit[i]:   i += 1"],
    ["    ngược lại:   lắp đèn ở i + 1,   đếm += 1,   i += 3", "    otherwise:   put a lamp at i + 1,   count += 1,   i += 3"],
    ["return đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = Array(n + 1).fill(0); A.forEach((v, i) => { if (v) { D[Math.max(0, i - v)]++; D[Math.min(n - 1, i + v) + 1]--; } }); const R = []; let q = 0; for (let i = 0; i < n; i++) R.push(q += D[i]); const L = R.map((v) => v > 0), log = [], N = []; let i = 0; while (i < n) { if (L[i]) { const a = i; while (i < n && L[i]) i++; log.push({ skip: [a, i - 1] }); } else { N.push(i + 1); log.push({ p: i, at: Math.min(i + 1, n - 1), c: N.length }); i += 3; } }
    const answer = N.length, dark = L.filter((v) => !v).length, lamps = A.map((v, i) => i).filter((i) => A[i]), P = N.map((v) => Math.min(v, n - 1)), g = (a, b) => (a === b ? `${a}` : `${a} đến ${b}`), ge = (a, b) => (a === b ? `${a}` : `${a} to ${b}`);
    push(0, ["Con đường có vài đèn sẵn", "A road with a few lamps"], [lamps.length ? `Đèn tầm v chiếu sáng v ô về mỗi phía. Đang sáng <b>${n - dark}</b>, còn tối <b>${dark}</b> ô.` : `Chưa có đèn nào, cả <b>${n}</b> ô đều tối.`, lamps.length ? `A lamp of reach v lights v places on each side. <b>${n - dark}</b> are lit and <b>${dark}</b> dark.` : `There is no lamp yet, all <b>${n}</b> place${es(n)} are dark.`], { lit: true });
    push(0, ["Lắp thêm ít đèn nhất", "Add as few lamps as possible"], [`Đèn mới chỉ sáng <b>3 ô</b>: chính nó và hai ô bên. Cần ít nhất <b>${answer}</b> đèn.`, `A new lamp lights only <b>3 places</b>: its own and both neighbours. We need at least <b>${answer}</b>.`], { lit: true, put: answer });
    push(1, ["Lấy số ô tối chia cho 3?", "Divide the dark places by 3?"], Math.ceil(dark / 3) < answer ? [`${dark} ô tối chia 3 được ${Math.ceil(dark / 3)}, nhưng chúng <b>bị tách thành từng khúc</b>, nên cần ${answer}.`, `${dark} dark places over 3 gives ${Math.ceil(dark / 3)}, but they are <b>split into stretches</b>, so ${answer} are needed.`] : ["Ở đây tình cờ đúng. Khi các ô tối <b>bị tách thành từng khúc</b> thì công thức này sai.", "It works here by luck. Once the dark places are <b>split into stretches</b>, it fails."], { lit: true });
    push(1, ["Tô sáng từng đèn một?", "Paint each lamp's range?"], ["100.000 đèn, mỗi đèn tô tới 100.000 ô: <b>10 tỉ</b> bước.", "100,000 lamps painting up to 100,000 places each: <b>10 billion</b> steps."], {});
    push(2, ["Chỉ ghi hai đầu mỗi vùng sáng", "Note only the two ends"], [lamps.length ? `Đầu vùng sáng ghi +1, ngay sau cuối vùng ghi −1. <b>Hai phép ghi cho mỗi đèn</b>, rộng mấy cũng vậy.` : "Không có đèn sẵn, nên hàng hiệu <b>toàn 0</b>.", lamps.length ? "+1 where the light begins, −1 just after it ends. <b>Two notes per lamp</b>, however wide." : "With no lamps, the difference row is <b>all 0</b>."], { D: true, lines: [0] });
    push(2, ["Cộng dồn để biết ô nào sáng", "Running sums tell what is lit"], ["Đi từ trái, cộng dần. Ô nào có tổng <b>lớn hơn 0</b> thì đang sáng.", "Add up from the left. A place whose sum is <b>above 0</b> is lit."], { D: true, R: true, lit: true, lines: [1] });
    if (answer) push(2, ["Ô tối đầu tiên quyết định", "The first dark place decides"], ["Phải có đèn mới soi tới nó. Bên trái đã sáng hết, nên đặt đèn <b>lệch sang phải một ô</b> là lợi nhất.", "Some new lamp must reach it. Everything to its left is lit, so <b>one step to the right</b> is the best spot."], { lit: true, put: 0, p: log.find((l) => l.at !== undefined).p, lines: [2, 3] });
    let c = 0; log.slice(0, 9).forEach((l) => { if (l.skip) push(2, [`Ô ${g(...l.skip)}: đã sáng`, `Place ${ge(...l.skip)}: lit already`], ["<b>Đi tiếp</b>, không cần làm gì.", "<b>Move on</b>, nothing to do."], { lit: true, put: c, sk: l.skip, lines: [3, 4] }); else { c = l.c; push(2, [`Ô ${l.p} tối: lắp đèn ở ${l.at}`, `Place ${l.p} is dark: lamp at ${l.at}`], [`Soi luôn ô ${g(l.p, Math.min(n - 1, l.p + 2))}. Đã lắp <b>${l.c}</b> đèn, nhảy tới ô ${l.p + 3 < n ? l.p + 3 : "cuối đường"}.`, `It lights place ${ge(l.p, Math.min(n - 1, l.p + 2))}. <b>${l.c}</b> lamp${es(l.c)} so far; jump to ${l.p + 3 < n ? `place ${l.p + 3}` : "the end"}.`], { lit: true, put: l.c, p: l.p, cur: l.c, lines: [3, 5] }); } });
    end([`Cần thêm ít nhất <b>${answer}</b> đèn.`, `At least <b>${answer}</b> new lamp${es(answer)}.`], ["Hai lượt đi dọc con đường: <b>O(n)</b>.", "Two walks along the road: <b>O(n)</b>."], ["Luôn xử lý <b>chỗ bắt buộc đầu tiên</b>, bằng lựa chọn vươn xa nhất.", "Always handle <b>the first forced spot</b> with the choice that reaches farthest."], { lit: true, put: answer, lines: [6] });
    return { answer, steps, A, D, R, L, N, P, n };
  },

  draw(st, g, { A, D, R, L, N, P, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const newBy = (i) => (st.put ? N.slice(0, st.put).findIndex((v) => Math.abs(v - i) < 2) : -1), top = y + 24, sz = Math.min(20, (W - 60) / n * .7); y = top;
    const c0 = Math.min(46, (W - 8 - 46) / n), side = [["đèn", "lamps"]], rows = [A.map((v) => v || "")]; if (st.D) { rows.push(D.slice(0, n).map((v) => (v > 0 ? "+" + v : v < 0 ? "−" + -v : 0))); side.push(["hiệu", "diff"]); } if (st.R) { rows.push(R); side.push(["tổng", "sum"]); }
    const t = table("t", rows, (v, i, j) => { if (i === 1) return D[j] ? "g3" : ""; if (i === 2) return v > 0 ? "g1" : "soft"; const w = newBy(j); if (w >= 0) return "g2" + (w === st.cur - 1 ? "!" : ""); if (j === st.p) return "red!"; return st.lit ? (L[j] ? "g1" + (st.sk && j >= st.sk[0] && j <= st.sk[1] ? "!" : "") : "soft") : A[j] ? "g1" : ""; }, { top: A.map((_, i) => i), side, sw: 40, max: 46, h: 42 });
    const lamp = (k, j, col) => { g.text(k, t.X(j), top - 12, "▼", { size: 16, c: col, bold: true }); }; A.forEach((v, i) => { if (v) lamp("o" + i, i, "g1"); }); P.slice(0, st.put || 0).forEach((p, i) => lamp("n" + i, p, "g2"));
    note("n1", ["cam: đèn sẵn; xanh lá: đèn mới", "orange: old lamps; green: new lamps"], { size: 13 }); note("n2", ["xám: còn tối; số: tầm của đèn", "grey: dark; numbers: a lamp's reach"], { size: 13 });
    if (st.put !== undefined) chips("c", [[`đèn mới: ${st.put}`, `new lamps: ${st.put}`]], () => (st.put ? "g2" : "")); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
