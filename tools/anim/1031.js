const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1031, Maximum Sum of Two Non-Overlapping Subarrays. One of the two stretches lies wholly to the left. Slide the right one along and remember the best left one seen so far; then do the same with the roles swapped. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 9, 8, 2, 5, 3], 1, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 6, 5, 2, 2, 5, 1, 9, 4], 1, 2] },
    ex1: { name: ["Hai đoạn dài bằng nhau", "Two equal lengths"], input: [[3, 1, 2, 7, 1, 4], 2, 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(1, 3), b = r(1, 3); return [arr(r(a + b, 9), () => r(0, 12)), a, b];
  },
  code: [
    ["làm hai lần: đoạn dài L đứng trước M,     rồi đoạn dài M đứng trước L", "do it twice: length L before length M,     then length M before length L"],
    ["    trượt đoạn bên phải từ trái sang:", "    slide the right stretch along:"],
    ["        trái tốt nhất = lớn hơn của (nó, đoạn bên trái vừa lọt vào)", "        best left = max(itself, the left stretch that now fits)"],
    ["        đáp án = lớn hơn của (nó, trái tốt nhất + đoạn bên phải)", "        answer = max(itself, best left + right stretch)"],
    ["trả về đáp án", "return the answer"],
  ],

  record([A, L, M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, pf = [0]; A.forEach((v) => pf.push(pf.at(-1) + v)); const sm1 = (a, l) => pf[a + l] - pf[a]; let ans0 = -1, bst = null; const S = [[], []]; [[L, M], [M, L]].forEach(([a, b], q) => { let bl = -1, bp = 0; for (let s = a; s + b <= n; s++) { const nw = sm1(s - a, a); let up = false; if (nw > bl) { bl = nw; bp = s - a; up = true; } const t = bl + sm1(s, b); let im = false; if (t > ans0) { ans0 = t; bst = [bp, a, s, b]; im = true; } S[q].push({ s, bl, bp, up, r: sm1(s, b), t, im, b: ans0, a, w: b }); } }); const answer = ans0; let g1 = 0; for (let i = 0; i + L <= n; i++) if (sm1(i, L) > sm1(g1, L)) g1 = i; let g2 = -1; for (let i = 0; i + M <= n; i++) if ((i + M <= g1 || i >= g1 + L) && (g2 < 0 || sm1(i, M) > sm1(g2, M))) g2 = i; const gt = g2 < 0 ? -1 : sm1(g1, L) + sm1(g2, M), sm = n <= 11 && Math.max(...A) < 1000, few = S[0].length + S[1].length <= 14;
    push(0, [`Hai đoạn dài ${num(L)} và ${num(M)}, tổng lớn nhất`, `Two stretches, ${numE(L)} and ${numE(M)} long, largest sum`], ["Hai đoạn liền nhau trong mảng, <b>không chồng lên nhau</b>. Đoạn nào đứng trước cũng được.", "Two contiguous stretches that <b>do not overlap</b>. Either one may come first."], {});
    push(0, [`Tổng lớn nhất là ${num(answer)}`, `The largest sum is ${numE(answer)}`], [`${num(sm1(bst[0], bst[1]))} + ${num(sm1(bst[2], bst[3]))}.`, `${numE(sm1(bst[0], bst[1]))} + ${numE(sm1(bst[2], bst[3]))}.`], { l: [bst[0], bst[1]], q: [bst[2], bst[3]], ok: 1 });
    push(1, [`Lấy đoạn dài ${num(L)} tốt nhất trước?`, `Take the best stretch of ${numE(L)} first?`], gt < 0 ? ["Nó còn chắn hết chỗ của đoạn kia: <b>không đặt được</b>.", "It even leaves no room for the other one: <b>impossible</b>."] : gt < answer ? [`Được ${num(sm1(g1, L))} + ${num(sm1(g2, M))} = <b>${num(gt)}</b>, chưa phải lớn nhất. Nó chen vào giữa chỗ tốt của đoạn kia.`, `That gives ${numE(sm1(g1, L))} + ${numE(sm1(g2, M))} = <b>${numE(gt)}</b>, not the largest. It sits right in the other one's best place.`] : [`Lần này cũng ra ${num(gt)}, nhưng nó có thể chen vào chỗ tốt nhất của đoạn kia.`, `It gives ${numE(gt)} here too, but it may take the other one's best place.`], g2 < 0 ? { l: [g1, L], bad: 1 } : { l: [g1, L], q: [g2, M], bad: gt < answer });
    push(2, ["Chỉ có hai thứ tự", "There are only two orders"], ["Một đoạn nằm hẳn bên trái đoạn kia. Trượt đoạn bên phải, và <b>nhớ đoạn bên trái tốt nhất</b> đã gặp.", "One stretch lies wholly left of the other. Slide the right one, and <b>remember the best left one</b> so far."], { lines: [0] });
    if (sm && few) S.forEach((o, q) => { if (q && L === M) return; o.forEach((t, k) => push(2, [`Trái dài ${t.a}, phải dài ${t.w}: ${num(t.bl)} + ${num(t.r)} = ${num(t.t)}`, `Left ${t.a}, right ${t.w} long: ${numE(t.bl)} + ${numE(t.r)} = ${numE(t.t)}`], [`${t.up ? (k ? "Đoạn bên trái vừa lọt vào <b>tốt hơn</b>, nhớ nó. " : "Đoạn bên trái đầu tiên. ") : "Đoạn bên trái cũ vẫn tốt nhất. "}${t.im ? "<b>Đáp án mới.</b>" : ""}`, `${t.up ? (k ? "The left stretch that now fits is <b>better</b>, remember it. " : "The first left stretch. ") : "The old left stretch is still the best. "}${t.im ? "<b>A new best.</b>" : ""}`], { l: [t.bp, t.a], q: [t.s, t.w], b: t.b, bl: t.bl, lines: [1, 2, 3] })); }); else push(2, ["Trượt một lượt cho mỗi thứ tự", "One slide for each order"], [`${num(S[0].length)} vị trí mỗi lượt.`, `${numE(S[0].length)} positions each.`], { lines: [1, 2, 3] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest sum: <b>${numE(answer)}</b>.`], ["Hai lượt quét, mỗi bước O(1) nhờ tổng cộng dồn: <b>O(n)</b>.", "Two passes, O(1) per step with running sums: <b>O(n)</b>."], ["Hai thứ không chồng nhau? <b>Cố định thứ tự</b>, quét cái bên phải, nhớ <b>cái bên trái tốt nhất</b>.", "Two things that must not overlap? <b>Fix the order</b>, sweep the right one, remember <b>the best left one</b>."], { l: [bst[0], bst[1]], q: [bst[2], bst[3]], ok: 1 });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(46, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, cy = y + 26, at = ([a, l], i) => i >= a && i < a + l, su = ([a, l]) => A.slice(a, a + l).reduce((s, v) => s + v, 0), cl = st.bad ? "red" : "g1", cq = st.bad ? "red" : "g0"; [["L", st.l, cl], ["Q", st.q, cq]].forEach(([k, w, c]) => { if (!w) return; g.box("w" + k, X(w[0] + (w[1] - 1) / 2), cy, w[1] * u - 1, 48, { r: 9, c, fill: "pane", on: true, layer: 0 }); g.text("s" + k, X(w[0] + (w[1] - 1) / 2), cy + 36, String(su(w)), { size: 15, bold: true, c }); }); A.forEach((v, i) => { const c = st.l && at(st.l, i) ? cl : st.q && at(st.q, i) ? cq : "line"; g.box("c" + i, X(i), cy, u - 7, 36, { t: String(v), size: Math.max(11, Math.min(17, ((u - 10) / String(v).length) * 1.6)), bold: true, r: 6, c, fill: c === "line" ? "pane" : "tint" }); }); y = cy + 50; if (st.b != null) { chips("ch", [g.t(["trái tốt nhất: ", "best left: "]) + st.bl, g.t(["đáp án: ", "answer: "]) + st.b], (v, i) => ["g1", "g2"][i], { size: 14, h: 28 }); } else if (st.l && st.q && !st.done) note("sm", [`tổng ${su(st.l) + su(st.q)}`, `sum ${su(st.l) + su(st.q)}`], { size: 14.5, bold: true, c: st.bad ? "red" : "g2" }); }
    if (st.done) ans([`tổng ${out}`, `sum ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
