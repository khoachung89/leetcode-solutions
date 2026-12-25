const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1029, Two City Scheduling. Send everybody to B first. Moving one person to A changes the bill by a − b, whoever else moves, so move the half with the smallest differences. Viewers play, pause, step or scrub, switch language, change speed and try random an even number of people with two prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 8], [2, 5], [6, 4], [4, 9], [1, 2], [5, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[10, 20], [30, 200], [400, 50], [30, 20]]] },
    ex1: { name: ["Hai người", "Two people"], input: [[[1, 2], [3, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(1, 4), () => [r(1, 30), r(1, 30)])];
  },
  code: [
    ["xếp mọi người theo a − b tăng dần", "sort the people by a − b, smallest first"],
    ["nửa đầu đi A, nửa sau đi B", "first half to A, second half to B"],
    ["trả về tổng chi phí", "return the total cost"],
  ],

  record([C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = C.length, h = N / 2, df = C.map(([a, b]) => a - b), od = C.map((_, i) => i).sort((p, q) => df[p] - df[q] || p - q), sB = C.reduce((s, c) => s + c[1], 0), go = Array(N).fill(1); let t = sB; const S = []; od.slice(0, h).forEach((i) => { go[i] = 0; const p = t; t += df[i]; S.push({ i, p, t, go: [...go] }); }); const answer = t, ch = C.map(([a, b]) => (a <= b ? 0 : 1)), ca = ch.filter((x) => !x).length, sm = N <= 8, id = C.map((_, i) => i), w = (x) => (x < 0 ? "− " + num(-x) : "+ " + num(x)), we = (x) => (x < 0 ? "− " + numE(-x) : "+ " + numE(x));
    push(0, [`Đưa ${num(h)} người tới A, ${num(h)} người tới B`, `Fly ${numE(h)} to A and ${numE(h)} to B`], ["Mỗi người có hai giá vé. Chọn sao cho <b>tổng tiền nhỏ nhất</b>, mỗi thành phố đúng một nửa số người.", "Everyone has two ticket prices. Choose for the <b>least total</b>, with exactly half of the people in each city."], { o: id });
    push(0, [`Rẻ nhất: ${num(answer)}`, `The cheapest: ${numE(answer)}`], ["Ô tô màu là vé được mua.", "The coloured boxes are the tickets bought."], { o: id, go, ok: 1 });
    push(1, ["Ai rẻ ở đâu thì đi đó?", "Everyone to their cheaper city?"], ca !== h ? [`Có ${num(ca)} người muốn đi A, ${num(N - ca)} người đi B: <b>lệch số lượng</b>. Phải ép vài người đổi, mà ép ai?`, `${numE(ca)} want A and ${numE(N - ca)} want B: <b>the numbers are off</b>. Some must switch, but who?`] : ["Lần này vừa đúng một nửa. Nhưng khi lệch số lượng thì phải ép vài người đổi, mà ép ai?", "This time it is exactly half. When the numbers are off, some must switch, but who?"], { o: id, go: ch, bad: ca !== h });
    push(2, [`Giả sử tất cả đi B: ${num(sB)}`, `Say all go to B: ${numE(sB)}`], ["Chuyển một người sang A làm tổng đổi đúng <b>a − b</b>, dù những người khác đi đâu.", "Moving one person to A changes the total by exactly <b>a − b</b>, wherever the others go."], { o: id, go: Array(N).fill(1), df: 1, t: sB });
    push(2, ["Xếp theo a − b", "Sort by a − b"], ["Càng nhỏ thì chuyển sang A càng có lợi.", "The smaller it is, the better the move to A."], { o: od, go: Array(N).fill(1), df: 1, t: sB, lines: [0] });
    if (sm) S.forEach((s, k) => push(2, [`Người ${s.i + 1} sang A: ${num(s.p)} ${w(df[s.i])} = ${num(s.t)}`, `Person ${s.i + 1} to A: ${numE(s.p)} ${we(df[s.i])} = ${numE(s.t)}`], k === h - 1 ? [`Đủ ${num(h)} người, dừng lại.`, `That makes ${numE(h)}, stop.`] : [`Cần chuyển thêm ${num(h - k - 1)} người.`, `${numE(h - k - 1)} more to move.`], { o: od, go: s.go, df: 1, t: s.t, u: s.i, lines: [1] })); else push(2, ["Nửa đầu sang A", "The first half goes to A"], [`${num(h)} người.`, `${numE(h)} people.`], { o: od, go, df: 1, t: answer, lines: [1] });
    end([`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `The least total: <b>${numE(answer)}</b>.`], ["Chỉ cần sắp xếp: <b>O(n log n)</b>.", "Only a sort is needed: <b>O(n log n)</b>."], ["Chọn một nửa? Đưa tất cả về <b>một mốc chung</b> rồi chọn theo <b>phần chênh lệch</b>.", "Choosing half? Start all from <b>one common base</b>, then pick by <b>the difference</b>."], { o: od, go, df: 1, ok: 1 });
    return { answer, steps, C: sm ? C : [], df0: df, N, h, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { C, df0, N, h, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều người để vẽ)", "(too many people to draw)"]); else { const sw = 46, u = Math.min(50, (W - sw - 8) / N), x0 = W / 2 - (N * u + sw) / 2 + sw, ps = []; st.o.forEach((i, p) => { ps[i] = p; }); const X = (i) => x0 + (ps[i] + 0.5) * u, ys = [y + 34, y + 72, y + 112], fs = (s) => Math.max(11, Math.min(15.5, ((u - 8) / s.length) * 1.65)); g.text("ra", x0 - 8, ys[0], ["vé A", "to A"], { size: 13, bold: true, c: "g1", a: "end" }); g.text("rb", x0 - 8, ys[1], ["vé B", "to B"], { size: 13, bold: true, c: "g0", a: "end" }); if (st.df) g.text("rd", x0 - 8, ys[2], ["a − b", "a − b"], { size: 13, bold: true, c: "g3", a: "end" }); C.forEach(([a, b], i) => { g.text("p" + i, X(i), y + 8, String(i + 1), { size: 12.5, bold: st.u === i, c: st.u === i ? "ink" : "soft" }); [a, b].forEach((v, k) => { const on = st.go && st.go[i] === k; g.box("c" + i + "." + k, X(i), ys[k], u - 5, 33, { t: String(v), size: fs(String(v)), bold: true, r: 7, c: on ? (k ? "g0" : "g1") : "line", fill: on ? "tint" : "pane", on: st.u === i && k === 0 }); }); if (st.df) { const t = String(df0[i]).replace("-", "−"); g.box("d" + i, X(i), ys[2], u - 5, 28, { t, size: fs(t), bold: true, r: 14, c: "g3", fill: "tint", on: st.u === i }); } }); y = ys[st.df ? 2 : 1] + 22; const nA = st.go ? st.go.filter((x) => !x).length : 0; if (st.t != null) chips("ch", [g.t(["tổng: ", "total: "]) + st.t, "A: " + nA + "/" + h], (v, i) => ["g2", "g1"][i], { size: 14, h: 27 }); else if (st.go && !st.done) note("nn", [`A: ${nA} người, B: ${N - nA} người`, `A: ${nA}, B: ${N - nA}`], { size: 14, bold: true, c: st.bad ? "red" : "g2" }); else if (!st.done) note("nn", ["mỗi cột là một người", "each column is one person"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
