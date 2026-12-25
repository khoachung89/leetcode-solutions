const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2028, Find Missing Observations. The mean gives away the total, so the missing dice must add up to a known number. It is possible exactly when that number lies between n and 6n, and spreading it evenly always works. Viewers play, pause, step or scrub, switch language, change speed and try random dice rolls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 1, 6, 2], 4, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 4, 3], 4, 2] },
    ex1: { name: ["Không thể", "Impossible"], input: [[1, 2, 3, 4], 6, 4] },
  },
  raw: (x) => x,
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const R = arr(r(1, 6), () => r(1, 6)), n = r(1, 6); let t = R.reduce((a, b) => a + b, 0); for (let i = 0; i < n; i++) t += r(1, 6); return [R, Math.max(1, Math.min(6, Math.round(t / (R.length + n)))), n];
  },
  code: [
    ["cần = mean × (m + n) − tổng các lần đã biết", "need = mean × (m + n) − sum of the known rolls"],
    ["nếu cần < n   hoặc   cần > 6n:     trả về mảng rỗng", "if need < n   or   need > 6n:     return an empty array"],
    ["gốc = ⌊cần / n⌋,     dư = cần mod n", "base = ⌊need / n⌋,     extra = need mod n"],
    ["trả về  dư  viên có giá trị  gốc + 1,     còn lại là  gốc", "return  extra  dice showing  base + 1,     the others  base"],
  ],

  record([R, mean, n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = R.length, s = R.reduce((a, b) => a + b, 0), tot = mean * (m + n), need = tot - s, ok = need >= n && need <= 6 * n, b = Math.floor(need / n), e = ((need % n) + n) % n, answer = ok ? Array.from({ length: n }, (_, i) => (i < e ? b + 1 : b)) : [], sm = m <= 14 && n <= 14, ra = Math.min(6, Math.max(1, mean));
    push(0, ["Tìm lại những lần tung bị mất", "Find the missing rolls"], [`Biết ${num(m)} lần tung và <b>trung bình của tất cả là ${num(mean)}</b>. Còn thiếu ${num(n)} lần: chúng có thể là gì?`, `We know ${numE(m)} roll${es(m)} and <b>the mean of all, ${numE(mean)}</b>. ${numE(n)} ${n === 1 ? "is" : "are"} missing: what could ${n === 1 ? "it" : "they"} be?`], {});
    push(0, ok ? ["Một đáp án", "One answer"] : ["Không thể", "Impossible"], ok ? ["Có thể có nhiều đáp án, chỉ cần một.", "There may be several; any one will do."] : ["Trả về mảng rỗng.", "Return an empty array."], { f: ok ? n : 0, v: ok ? answer : null });
    push(1, [`Điền toàn ${num(mean)} cho đúng trung bình?`, `Fill in ${numE(mean)}s to match the mean?`], s !== mean * m ? [`Không được: ${num(m)} lần đã biết có tổng ${num(s)}, không phải ${num(mean)} × ${num(m)} = ${num(mean * m)}. Phần còn lại phải <b>bù chênh lệch</b>.`, `No: the known roll${es(m)} add${m === 1 ? "s" : ""} up to ${numE(s)}, not ${numE(mean)} × ${numE(m)} = ${numE(mean * m)}. The rest must <b>make up the difference</b>.`] : ["Lần này được, vì các lần đã biết đúng bằng trung bình. Nói chung phần còn lại phải <b>bù chênh lệch</b>.", "It works here, as the known ones match the mean. In general the rest must <b>make up the difference</b>."], { f: n, v: Array(Math.min(n, 14)).fill(ra), bad: s !== mean * m });
    push(2, ["Trung bình cho biết tổng", "The mean gives the total"], [`Tất cả ${num(m + n)} lần phải có tổng ${num(mean)} × ${num(m + n)} = <b>${num(tot)}</b>.`, `All ${numE(m + n)} must add up to ${numE(mean)} × ${numE(m + n)} = <b>${numE(tot)}</b>.`], { a: 1, lines: [0] });
    push(2, [`Phần thiếu phải có tổng ${num(need)}`.replace("-", "−"), `The missing ones add up to ${numE(need)}`.replace("-", "−")], [`${num(tot)} − ${num(s)} = ${num(need)}.`.replace("-", "−"), `${numE(tot)} − ${numE(s)} = ${numE(need)}.`.replace("-", "−")], { a: 2, lines: [0] });
    push(2, ok ? [`${num(n)} ≤ ${num(need)} ≤ ${num(6 * n)}: làm được`, `${numE(n)} ≤ ${numE(need)} ≤ ${numE(6 * n)}: possible`] : [`${num(need)} nằm ngoài ${num(n)} … ${num(6 * n)}`.replace("-", "−"), `${numE(need)} is outside ${numE(n)} … ${numE(6 * n)}`.replace("-", "−")], ok ? [`${num(n)} viên cho tổng ít nhất ${num(n)} (toàn 1), nhiều nhất ${num(6 * n)} (toàn 6).`, `${numE(n)} ${n === 1 ? "die gives" : "dice give"} at least ${numE(n)} (all 1) and at most ${numE(6 * n)} (all 6).`] : ["Toàn 1 vẫn quá nhiều, hoặc toàn 6 vẫn chưa đủ.", "All 1s is too much already, or all 6s is still too little."], { a: 3, ok, lines: [1] });
    if (ok) { push(2, ["Chia đều", "Spread evenly"], [`Mỗi viên nhận ⌊${num(need)} / ${num(n)}⌋ = <b>${num(b)}</b>.`, `Each gets ⌊${numE(need)} / ${numE(n)}⌋ = <b>${numE(b)}</b>.`], { a: 3, ok, f: n, v: Array(Math.min(n, 14)).fill(b), lines: [2] }); push(2, e ? [`Còn dư ${num(e)}: thêm 1 cho ${num(e)} viên`, `${numE(e)} left: add 1 to ${numE(e)}`] : ["Chia vừa hết", "It divides exactly"], [e ? "Không viên nào vượt quá 6." : "Không phải thêm gì nữa.", e ? "No die goes above 6." : "Nothing more to add."], { a: 3, ok, f: n, v: answer.slice(0, 14), e, lines: [3] }); }
    end(ok ? [n <= 8 ? `Đáp án: <b>${answer.join(", ")}</b>.` : `Đáp án có ${num(n)} viên, giá trị ${b}${e ? ` hoặc ${b + 1}` : ""}.`, n <= 8 ? `The answer: <b>${answer.join(", ")}</b>.` : `${numE(n)} dice showing ${b}${e ? ` or ${b + 1}` : ""}.`] : ["Không thể: <b>mảng rỗng</b>.", "Impossible: <b>an empty array</b>."], ["Cộng một lượt rồi chia: <b>O(m + n)</b>.", "One sum, one division: <b>O(m + n)</b>."], ["Cho trung bình tức là <b>cho tổng</b>. Muốn hợp lệ thì <b>chia đều nhất có thể</b>.", "Being given a mean means <b>being given the sum</b>. To stay valid, <b>spread it evenly</b>."], { f: ok ? n : 0, v: ok ? answer.slice(0, 14) : null, a: 2, lines: [ok ? 3 : 1] });
    return { answer, steps, R: sm ? R : [], n, sm, ok, s0: s, tt: tot, nd: need, on: n <= 8 ? answer.join(", ") : "…", answer };
  },

  draw(st, g, { R, n, sm, ok, s0, tt, nd, on, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều lần tung để vẽ)", "(too many rolls to draw)"]); else { const die = (key, x, yy, d, v, c, o = {}) => { g.box(key, x, yy, d, d, { t: v == null ? "?" : "", size: 17, bold: true, r: d / 5, c, fill: o.fill || "tint", dash: v == null, on: !!o.on }); if (v == null) return; const q = d * 0.26, P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[v] || []; P.forEach(([a, b], z) => g.box(key + "p" + z, x + a * q, yy + b * q, d * 0.18, d * 0.18, { t: "", r: d * 0.09, c, fill: "solid", layer: 2 })); }; const row = (k, L, c, f) => { const per = Math.max(1, Math.min(7, L.length)), d = Math.min(38, (W - 10) / per - 6); L.forEach((v, i) => { const rw = Math.floor(i / per), inr = Math.min(per, L.length - rw * per); die(k + i, W / 2 + ((i % per) - (inr - 1) / 2) * (d + 6), y + d / 2 + 2 + rw * (d + 7), d, v, c, f(i)); }); y += Math.ceil(L.length / per) * (d + 7) + 6; }; note("n1", ["đã biết", "known"], { size: 13 }); row("r", R, "g0", () => ({})); note("n2", ["bị mất", "missing"], { size: 13 }); row("m", Array.from({ length: n }, (_, i) => (st.v ? st.v[i] : null)), st.bad ? "red" : "g2", (i) => ({ on: st.e != null && i < st.e, fill: st.v ? "tint" : "none" })); const mn = (v) => String(v).replace("-", "−"); if (st.a) chips("c", [[`tổng: ${tt}`, `total: ${tt}`], ...(st.a > 1 ? [[`đã có: ${s0}`, `known: ${s0}`], [`cần: ${mn(nd)}`, `need: ${mn(nd)}`]] : [])], (v, i) => i === 2 ? (st.a > 2 && !ok ? "red!" : "g2!") : i ? "g0" : "ink", { size: 14, h: 27 }); }
    if (st.done) ans(ok ? [on, on] : ["mảng rỗng", "empty array"]);
    g.text("floor", 0, y, "");
  },
};
