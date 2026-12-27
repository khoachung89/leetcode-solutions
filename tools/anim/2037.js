const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2037, Minimum Number of Moves to Seat Everyone. On a line, two crossing assignments can be swapped without getting longer, so sort both arrays and match them in order. Viewers play, pause, step or scrub, switch language, change speed and try random groups of 3 or 4 students.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 5], [2, 7, 4]] },
    ex1: { name: ["Có ghế trùng chỗ", "Seats at the same spot"], input: [[2, 2, 6, 6], [1, 3, 2, 6]] },
    ex2: { name: ["Ngồi sẵn rồi", "Already seated"], input: [[5], [5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 4); return [arr(n, () => r(1, 10)), arr(n, () => r(1, 10))];
  },
  code: [
    ["sắp xếp seats và students", "sort seats and students"],
    ["tổng = 0", "total = 0"],
    ["với từng cặp (ghế, học sinh) theo thứ tự:", "for each (seat, student) in order:"],
    ["    tổng += |ghế − học sinh|", "    total += |seat − student|"],
    ["trả về tổng", "return total"],
  ],

  record([A, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, by = (L) => L.map((_, i) => i).sort((a, b) => L[a] - L[b] || a - b), sa = by(A), sb = by(B), P = sb.map((b, i) => [sa[i], b]), d = ([a, b]) => Math.abs(A[a] - B[b]), sum = (Q) => Q.reduce((s, p) => s + d(p), 0), answer = sum(P);
    if (n <= 7) { let best = 1e9; const go = (i, used, c) => { if (i === n) { best = Math.min(best, c); return; } for (let a = 0; a < n; a++) if (!(used >> a & 1)) go(i + 1, used | 1 << a, c + Math.abs(A[a] - B[i])); }; go(0, 0, 0); if (best !== answer) throw new Error("recorded run differs from trying every matching"); }
    const free = A.map(() => true), G = B.map((v, b) => { let k = -1; A.forEach((s, a) => { if (free[a] && (k < 0 || Math.abs(s - v) < Math.abs(A[k] - v))) k = a; }); free[k] = false; return [k, b]; }), gs = sum(G), none = { P: [], k: -1 }, one = n === 1;
    push(0, ["Mỗi học sinh một ghế, đi ít bước nhất", "A seat for each student, fewest moves"], ["Ghế và học sinh nằm trên một trục số. Dịch một học sinh đi <b>một đơn vị</b> là một bước.", "Seats and students stand on a number line. Moving a student by <b>one unit</b> is one move."], none);
    push(0, [`Đáp án: ${answer} bước`, `The answer: ${answer} move${es(answer)}`], answer ? [`Ghép như hình: ${P.map(d).join(" + ")} = <b>${answer}</b>.`, `Matched as shown: ${P.map(d).join(" + ")} = <b>${answer}</b>.`] : ["Ai cũng đứng sẵn ở ghế, không phải đi bước nào.", "Everyone already stands at a seat, so nobody moves."], { P, k: -1 });
    push(1, ["Ai cũng chạy tới ghế trống gần nhất?", "Everyone runs to the nearest free seat?"], gs === answer ? [`Lần lượt từng người chọn ghế gần nhất: ở đây cũng ra <b>${gs}</b>, nhưng người chọn trước có thể <b>chiếm mất</b> ghế của người sau.`, `One by one, each takes the nearest free seat: here that also gives <b>${gs}</b>, but an early student can <b>take the seat</b> a later one needs.`] : [`Lần lượt từng người chọn: ${G.map(d).join(" + ")} = <b>${gs}</b>, nhiều hơn ${answer}. Người chọn trước <b>chiếm mất</b> ghế của người sau.`, `One by one: ${G.map(d).join(" + ")} = <b>${gs}</b>, more than ${answer}. An early student <b>takes the seat</b> a later one needs.`], { P: G, k: -1, bad: gs !== answer });
    push(1, ["Hai đường bắt chéo thì đổi ghế cho nhau", "If two paths cross, swap the seats"], ["Đổi xong tổng quãng đường <b>không bao giờ dài hơn</b>. Vậy luôn có cách tốt nhất mà không đường nào bắt chéo.", "After the swap the total is <b>never longer</b>. So some best matching has no crossing at all."], none);
    push(2, ["Sắp xếp cả hai hàng", "Sort both rows"], [`Ghế: <b>${sa.map((i) => A[i]).join(", ")}</b>. Học sinh: <b>${sb.map((i) => B[i]).join(", ")}</b>. Ghép theo thứ tự thì không bắt chéo.`, `Seats: <b>${sa.map((i) => A[i]).join(", ")}</b>. Students: <b>${sb.map((i) => B[i]).join(", ")}</b>. Matching in order never crosses.`], { ...none, g: 1, t: 0, lines: [0, 1] });
    let t = 0; P.forEach((p, i) => { const s = A[p[0]], v = B[p[1]]; t += d(p); push(2, [`Học sinh ở ${v} tới ghế ${s}: ${d(p)} bước`, `Student at ${v} to seat ${s}: ${d(p)} move${es(d(p))}`], [`Thứ ${i + 1} ghép với thứ ${i + 1}: |${s} − ${v}| = <b>${d(p)}</b>. Tổng ${t}.`, `Number ${i + 1} with number ${i + 1}: |${s} − ${v}| = <b>${d(p)}</b>. Total ${t}.`], { P: P.slice(0, i + 1), k: i, g: 1, t, lines: [2, 3] }); });
    end([`Tổng cộng <b>${answer}</b> bước.`, `<b>${answer}</b> move${es(answer)} in total.`], ["Tốn nhất là sắp xếp: <b>O(n log n)</b>. Thử mọi cách ghép thì phải tới n! lần.", "Sorting costs the most: <b>O(n log n)</b>. Trying every matching would take n! tries."], ["Ghép hai nhóm trên một đường thẳng: <b>sắp xếp cả hai rồi ghép theo thứ tự</b>. Chứng minh bằng cách đổi chỗ hai cặp bắt chéo.", "Matching two groups on a line: <b>sort both and pair in order</b>. The proof swaps two crossing pairs."], { P, k: -1, g: 1, t: answer, lines: [4] });
    return { answer, steps, A, B, n, D: A.map((a) => B.map((b) => Math.abs(a - b))) };
  },

  draw(st, g, { A, B, n, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lo = Math.min(...A, ...B), hi = Math.max(...A, ...B), one = lo === hi, u = one ? 0 : Math.min(52, (W - 44) / (hi - lo)), X = (v) => (one ? W / 2 : W / 2 + (v - (lo + hi) / 2) * u), lev = (L, i) => L.slice(0, i).filter((v) => v === L[i]).length, ma = Math.max(...A.map((_, i) => lev(A, i))), mb = Math.max(...B.map((_, i) => lev(B, i))), bw = Math.min(30, one ? 30 : u - 3 > 22 ? u - 3 : 24), h = 26;
    g.text("ls", 4, y + 12, ["ghế", "seats"], { size: 14, bold: true, a: "start", c: "g3" }); y += 24; const ya = y + ma * 29 + h / 2, yb = ya + 104, inA = st.P.map((p) => p[0]), inB = st.P.map((p) => p[1]);
    A.forEach((v, i) => g.box("s" + i, X(v), ya - lev(A, i) * 29, bw, h, { t: String(v), size: 15, bold: true, r: 5, ...look("g3" + (inA.includes(i) ? "#" : "")) }));
    B.forEach((v, i) => g.box("p" + i, X(v), yb + lev(B, i) * 29, bw, h, { t: String(v), size: 15, bold: true, r: 13, ...look("g0" + (inB.includes(i) ? "#" : "")) }));
    st.P.forEach(([a, b], i) => g.line("l" + b, X(B[b]), yb - h / 2 - 3, X(A[a]), ya + h / 2 + 3, { c: st.bad ? "red" : i === st.k ? "g1" : "g2", w: i === st.k ? 4 : 2.6, arrow: true }));
    y = yb + mb * 29 + h / 2 + 6; g.text("lt", 4, y + 8, ["học sinh", "students"], { size: 14, bold: true, a: "start", c: "g0" }); y += 26;
    if (st.P.length) chips("c", st.P.map(([a, b]) => `${B[b]} → ${A[a]}: ${D[a][b]}`), (v, i) => (st.bad ? "red" : i === st.k ? "g1" : "g2"), { size: 14, h: 28 });
    if (st.g && !st.done) note("t", [`tổng: ${st.t}`, `total: ${st.t}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
