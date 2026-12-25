const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1775, Equal Sum Arrays With Minimum Number of Operations. Only the gap between the sums matters. Raising a small-side value to 6 or lowering a large-side value to 1 closes part of it, so use the biggest closings first. Viewers play, pause, step or scrub, switch language, change speed and try random two arrays of dice values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 6, 4, 6], [3, 4, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6], [1, 1, 2, 2, 2, 2]] },
    ex1: { name: ["Không thể bằng nhau", "Cannot be made equal"], input: [[1, 1, 1, 1, 1, 1, 1], [6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(1, 6)), arr(r(1, 7), () => r(1, 6))];
  },
  code: [
    ["một mảng dài hơn 6 lần mảng kia:     trả về −1", "one array over 6 times as long:     return −1"],
    ["hở = hiệu hai tổng", "gap = difference of the sums"],
    ["mức[g] = số phần tử thu hẹp được g          (bên nhỏ: 6 − x,     bên lớn: x − 1)", "room[g] = values able to close g          (small side: 6 − x,     large side: x − 1)"],
    ["với g = 5, 4, …, 1,     khi hở > 0:", "for g = 5, 4, …, 1,     while gap > 0:"],
    ["    lấy = min(mức[g],     ⌈hở / g⌉)", "    take = min(room[g],     ⌈gap / g⌉)"],
    ["    lượt + lấy,     hở − lấy × g", "    moves + take,     gap − take × g"],
    ["trả về lượt", "return moves"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const su = (L) => L.reduce((a, b) => a + b, 0), sa = su(A), sb = su(B), no = 6 * A.length < B.length || 6 * B.length < A.length, sw = sa <= sb, gain = [0, 0, 0, 0, 0, 0], d = Math.abs(sa - sb), ga = A.map((x) => (sw ? 6 - x : x - 1)), gb = B.map((x) => (sw ? x - 1 : 6 - x)); ga.forEach((v) => gain[v]++); gb.forEach((v) => gain[v]++); let answer = 0, rem = d; if (no) answer = -1; else for (let q = 5; q > 0 && rem > 0; q--) { const t = Math.min(gain[q], Math.ceil(rem / q)); answer += t; rem -= t * q; } const sm = A.length <= 8 && B.length <= 8, U = []; if (sm && !no) { const all = [...ga.map((v, i) => [v, 0, i]), ...gb.map((v, i) => [v, 1, i])].sort((a, b) => b[0] - a[0] || a[1] - b[1] || a[2] - b[2]); let q = d; for (const [v, s, i] of all) { if (q <= 0) break; const use = Math.min(v, q), old = (s ? B : A)[i], up = (s === 0) === sw; q -= use; U.push({ s, i, use, v, old, nw: up ? old + use : old - use, q }); } } const low = (sw ? ga : gb).slice().sort((a, b) => b - a); let o1 = 0, q1 = d; for (const v of low) { if (q1 <= 0) break; q1 -= v; o1++; } const nsA = num(sa), lw = sw ? ["trên", "top"] : ["dưới", "bottom"];
    push(0, ["Làm hai tổng bằng nhau", "Make the two sums equal"], [`Mỗi lượt đổi một số bất kỳ thành một số từ <b>1 tới 6</b>. Hai tổng đang là <b>${num(sa)}</b> và <b>${num(sb)}</b>. Ít nhất mấy lượt?`, `Each move turns any value into one from <b>1 to 6</b>. The sums are <b>${numE(sa)}</b> and <b>${numE(sb)}</b>. How few moves?`], { k: 0 });
    push(0, no ? ["Không thể: −1", "Impossible: −1"] : [`Ít nhất ${num(answer)} lượt`, `At least ${numE(answer)} move${es(answer)}`], no ? ["Mảng dài toàn số 1 vẫn còn lớn hơn mảng ngắn toàn số 6.", "The long array of all 1s still beats the short one of all 6s."] : ["Các số vừa đổi được tô đậm.", "Changed values are filled in."], { k: U.length });
    push(1, ["Chỉ nâng mảng nhỏ hơn?", "Only raise the smaller array?"], no ? ["Nâng hết lên 6 vẫn không đủ.", "Even all 6s are not enough."] : q1 > 0 ? [`Nâng hết mảng ${lw[0]} lên 6 vẫn <b>còn thiếu ${num(q1)}</b>. Phải hạ cả mảng kia nữa.`, `Raising the whole ${lw[1]} array to 6 still <b>falls short by ${numE(q1)}</b>. Lower the other one too.`] : o1 > answer ? [`Vậy mất <b>${num(o1)}</b> lượt. Hạ một số lớn bên kia có khi <b>lợi hơn</b>.`, `That takes <b>${numE(o1)}</b> moves. Lowering a large value on the other side may <b>close more</b>.`] : ["Ở đây thì đủ tốt, nhưng thường thì hạ một số lớn bên kia <b>lợi hơn</b>.", "Good enough here, but often lowering a large value on the other side <b>closes more</b>."], { k: 0 });
    push(2, no ? ["Kiểm tra độ dài trước", "Check the lengths first"] : [`Chỉ có độ hở ${num(d)} là quan trọng`, `Only the gap of ${numE(d)} matters`], no ? [`${num(Math.max(A.length, B.length))} số so với ${num(Math.min(A.length, B.length))} số: dài hơn quá <b>6 lần</b>.`, `${numE(Math.max(A.length, B.length))} values against ${numE(Math.min(A.length, B.length))}: more than <b>6 times</b> as long.`] : ["Số bên nhỏ nâng lên 6 thu hẹp <b>6 − x</b>. Số bên lớn hạ xuống 1 thu hẹp <b>x − 1</b>. Dùng mức lớn trước.", "A small-side value raised to 6 closes <b>6 − x</b>. A large-side value lowered to 1 closes <b>x − 1</b>. Use the largest first."], { k: 0, G: !no, lines: no ? [0] : [1, 2] });
    if (sm) U.forEach((t, j) => push(2, [`Đổi ${t.old} thành ${t.nw}: hở còn ${t.q}`, `Turn ${t.old} into ${t.nw}: gap ${t.q}`], [t.use < t.v ? `Có thể thu hẹp ${t.v} nhưng chỉ cần <b>${t.use}</b>, nên đổi vừa đủ.` : `Mức lớn nhất còn lại là <b>${t.v}</b>.`, t.use < t.v ? `It could close ${t.v}, but only <b>${t.use}</b> is needed.` : `The largest closing left is <b>${t.v}</b>.`], { k: j + 1, G: true, now: j, q: t.q, lines: [3, 4, 5] })); else if (!no) push(2, ["Đếm theo mức, khỏi sắp xếp", "Count by size, no sorting"], ["Chỉ có 5 mức nên đếm là đủ.", "Only 5 sizes, so counting is enough."], { k: 0, lines: [3, 4, 5] });
    end(no ? ["Không thể làm bằng nhau: <b>−1</b>.", "They cannot be made equal: <b>−1</b>."] : [`Cần ít nhất <b>${num(answer)}</b> lượt.`, `At least <b>${numE(answer)}</b> move${es(answer)}.`], ["Một lượt đếm rồi 5 bước: <b>O(n + m)</b>.", "One counting pass, then 5 steps: <b>O(n + m)</b>."], ["Đổi bài toán thành <b>lấp một khoảng hở</b>, rồi lấy phần lấp lớn nhất trước.", "Turn it into <b>closing a gap</b>, then take the biggest pieces first."], { k: U.length, G: false, lines: [no ? 0 : 6] });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], ga, gb, U, d, no, sm, sa, sb, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, B, ga, gb, U, d, no, sm, sa, sb, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hai mảng quá lớn để vẽ)", "(arrays too large to draw)"]); else { const mk = (L, s) => { const V = L.slice(); U.slice(0, st.k).forEach((t) => { if (t.s === s) V[t.i] = t.nw; }); return V; }, VA = mk(A, 0), VB = mk(B, 1), S = (L) => L.reduce((a, b) => a + b, 0), m = Math.max(A.length, B.length), u = Math.min(40, (W - 96) / m), x0 = (W - 62 - u * m) / 2 + 8, X = (i) => x0 + (i + 0.5) * u, row = (key, yy, V, G, s, c) => { V.forEach((v, i) => { const j = U.findIndex((t) => t.s === s && t.i === i), dn = j >= 0 && j < st.k; g.box(key + i, X(i), yy, u - 5, 32, { t: String(v), size: 17, bold: true, r: 6, c: dn ? "g1" : c, fill: dn ? "solid" : "tint", on: st.now === j && dn }); if (st.G) g.text(key + "g" + i, X(i), yy + 25, "↔" + G[i], { size: 12.5, bold: true, c: dn ? "soft" : G[i] >= 4 ? "g1" : "soft" }); }); g.text(key + "s", x0 + m * u + 28, yy, "= " + S(V), { size: 17, bold: true, c }); }; const y0 = y + 22, y1 = y0 + 66; row("a", y0, VA, ga, 0, "g0"); row("b", y1, VB, gb, 1, "g3"); y = y1 + 40; const q = Math.abs(S(VA) - S(VB)), bw = Math.min(280, W - 60), f = d ? q / d : 0; if (!no && !st.done) { g.box("m0", W / 2, y + 10, bw, 18, { t: "", r: 5, c: "line", fill: "pane", layer: 0 }); if (f > 0) g.box("m1", W / 2 - bw / 2 + (bw * f) / 2, y + 10, bw * f, 18, { t: "", r: 5, c: "red", fill: "tint" }); y += 26; chips("q", [[`hở: ${q}`, `gap: ${q}`], [`lượt: ${st.k}`, `moves: ${st.k}`]], (v, i) => (i ? "g1" : q ? "red" : "g2"), { size: 14, h: 27 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
