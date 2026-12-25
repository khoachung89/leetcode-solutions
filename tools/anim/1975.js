const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1975, Maximum Matrix Sum. Flipping along a chain of neighbours changes only its two ends, so any two signs can be flipped together. Only the parity of the negatives stays, and if it is odd the smallest magnitude stays negative. Viewers play, pause, step or scrub, switch language, change speed and try random small square matrices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, -2, 5], [1, 3, -6], [-7, 2, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, -1], [-1, 1]]] },
    ex1: { name: ["Có số 0", "With a zero"], input: [[[0, -5], [-3, -4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 4); return [arr(n, () => arr(n, () => r(-9, 9)))];
  },
  code: [
    ["tổng = tổng các trị tuyệt đối", "total = sum of the absolute values"],
    ["âm = số phần tử âm,     bé = trị tuyệt đối nhỏ nhất", "neg = how many are negative,     low = the smallest absolute value"],
    ["âm chẵn:     trả về tổng", "neg even:     return total"],
    ["âm lẻ:     trả về tổng − 2 × bé", "neg odd:     return total − 2 × low"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, F = A.flat(), ab = F.reduce((a, v) => a + Math.abs(v), 0), neg = F.filter((v) => v < 0).length, low = F.reduce((a, v) => Math.min(a, Math.abs(v)), Infinity), answer = ab - (neg % 2 ? 2 * low : 0), sm = n <= 5 && Math.max(...F.map(Math.abs)) <= 999, s = (v) => String(v).replace("-", "−"), now = F.reduce((a, v) => a + v, 0);
    const M = A.map((x) => x.slice()), sp = () => M.map((x) => x.slice()), T = []; const go = (a, b) => { const P = [a]; let [i, j] = a; while (i !== b[0]) { i += b[0] > i ? 1 : -1; P.push([i, j]); } while (j !== b[1]) { j += b[1] > j ? 1 : -1; P.push([i, j]); } M[a[0]][a[1]] *= -1; M[b[0]][b[1]] *= -1; return P; }; if (sm) { const N = []; M.forEach((x, i) => x.forEach((v, j) => { if (v < 0) N.push([i, j]); })); while (N.length > 1) { const a = N.shift(), b = N.shift(), va = M[a[0]][a[1]], vb = M[b[0]][b[1]]; const P = go(a, b); T.push({ P, va, vb, M: sp() }); } if (N.length) { let c = null; M.forEach((x, i) => x.forEach((v, j) => { if (Math.abs(v) === low && !c) c = [i, j]; })); const a = N[0]; if (Math.abs(M[a[0]][a[1]]) !== low) { const va = M[a[0]][a[1]], vb = M[c[0]][c[1]], P = go(a, c); T.push({ P, va, vb, mv: true, M: sp() }); } } M.forEach((x) => x.forEach((v, j) => { if (v === 0) x[j] = 0; })); }
    push(0, ["Đổi dấu hai ô kề nhau", "Flip two neighbouring signs"], ["Mỗi thao tác đổi dấu <b>cả hai</b> ô kề cạnh, làm bao nhiêu lần cũng được. Tổng lớn nhất là bao nhiêu?", "Each operation flips the signs of <b>both</b> squares sharing an edge, as often as you like. How large can the sum get?"], { M: A });
    push(0, [`Tổng lớn nhất là ${s(num(answer))}`, `The largest sum is ${s(numE(answer))}`], [`Lúc đầu tổng là ${s(num(now))}.`, `At the start it is ${s(numE(now))}.`], { M: sm ? M : [] });
    push(1, ["Làm dương hết mọi số?", "Make everything positive?"], neg % 2 && low ? [`Sẽ được ${num(ab)}, nhưng <b>không làm nổi</b>: có ${num(neg)} số âm, mà mỗi thao tác đổi đúng hai dấu.`, `That would give ${numE(ab)}, but <b>it is impossible</b>: there are ${numE(neg)} negatives, and each operation flips exactly two signs.`] : [`Ở đây được, vì ${neg % 2 ? "có số 0 nhận dấu âm thừa" : "số phần tử âm là <b>chẵn</b>"}. Nếu lẻ mà không có số 0 thì luôn còn một số âm.`, `It works here because ${neg % 2 ? "a zero takes the spare minus" : "the number of negatives is <b>even</b>"}. If odd and with no zero, one negative always remains.`], { M: A });
    push(2, ["Đổi dấu được hai ô bất kỳ", "Any two squares can be flipped"], ["Đi theo một chuỗi ô kề nhau: ô ở giữa bị đổi <b>hai lần nên như cũ</b>, chỉ hai đầu đổi dấu.", "Follow a chain of neighbours: inner squares flip <b>twice and stay</b>, only the two ends change."], { M: A, c: 0 });
    if (sm) T.forEach((t) => push(2, t.mv ? [`Chuyển dấu âm sang số nhỏ nhất, ${low}`, `Move the minus to the smallest, ${low}`] : [`Đổi ${s(t.va)} và ${s(t.vb)}`, `Flip ${s(t.va)} and ${s(t.vb)}`], t.mv ? ["Còn đúng một số âm, để nó ở chỗ <b>mất ít nhất</b>.", "One negative is left; put it where it <b>costs least</b>."] : [`Đi qua ${t.P.length - 1} thao tác, hai số âm thành dương. Ô cam bị đổi hai lần.`, `${t.P.length - 1} operation${es(t.P.length - 1)}, and two negatives turn positive. Orange squares flip twice.`], { M: t.M, P: t.P, c: 1, lines: [1] })); else push(2, [`Có ${num(neg)} số âm`, `${numE(neg)} negative${es(neg)}`], ["Ghép từng cặp cho thành dương.", "Turn them positive in pairs."], { lines: [1] });
    push(2, neg % 2 ? [`${num(neg)} số âm: lẻ`, `${numE(neg)} negative${es(neg)}: odd`] : [`${num(neg)} số âm: chẵn`, `${numE(neg)} negative${es(neg)}: even`], neg % 2 ? [low ? `Mất 2 × ${num(low)}: ${num(ab)} − ${num(2 * low)} = <b>${num(answer)}</b>.` : `Số 0 nhận dấu âm thừa, không mất gì: <b>${num(answer)}</b>.`, low ? `It costs 2 × ${numE(low)}: ${numE(ab)} − ${numE(2 * low)} = <b>${numE(answer)}</b>.` : `The zero takes the spare minus for free: <b>${numE(answer)}</b>.`] : [`Mọi số đều dương: tổng trị tuyệt đối <b>${num(ab)}</b>.`, `Everything positive: the sum of absolute values, <b>${numE(ab)}</b>.`], { M: sm ? M : [], lw: neg % 2 === 1, lines: [0, 1, neg % 2 ? 3 : 2] });
    end([`Tổng lớn nhất <b>${s(num(answer))}</b>.`, `The largest sum is <b>${s(numE(answer))}</b>.`], ["Một lượt qua ma trận: <b>O(n²)</b>.", "One pass over the matrix: <b>O(n²)</b>."], ["Thao tác theo cặp? Tìm cái <b>không đổi</b>: ở đây là tính chẵn lẻ của số phần tử âm.", "Operations in pairs? Look for what <b>never changes</b>: here the parity of negatives."], { M: sm ? M : [], lw: neg % 2 === 1, lines: [neg % 2 ? 3 : 2] });
    return { answer, steps, n, sm, out: s(num(answer)), outE: s(numE(answer)), low, answer };
  },

  draw(st, g, { n, sm, out, outE, low }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(ma trận quá lớn để vẽ)", "(matrix too large to draw)"]); else { const s = Math.min(54, (W - 20) / n, 230 / n), X = (j) => W / 2 + (j - (n - 1) / 2) * s, y0 = y + 4, Y = (i) => y0 + (i + 0.5) * s; let lwd = false; st.M.forEach((row, i) => row.forEach((v, j) => { const e = st.P && [st.P[0], st.P[st.P.length - 1]].some((q) => q[0] === i && q[1] === j), md = st.P && !e && st.P.some((q) => q[0] === i && q[1] === j), lw = st.lw && !lwd && Math.abs(v) === low && v <= 0; if (lw) lwd = true; g.box(`a${i}_${j}`, X(j), Y(i), s - 13, s - 13, { t: String(v).replace("-", "−"), size: Math.abs(v) > 99 ? 13 : Math.min(19, s - 25), bold: true, r: 7, c: md ? "g1" : v < 0 ? "red" : "g2", fill: lw ? "solid" : v < 0 || e || md ? "tint" : "pane", on: e || lw }); })); if (st.P) for (let k = 1; k < st.P.length; k++) g.line("p" + k, X(st.P[k - 1][1]), Y(st.P[k - 1][0]), X(st.P[k][1]), Y(st.P[k][0]), { c: "g1", w: 5, layer: 0 }); y = y0 + n * s + 10; const sum = st.M.flat().reduce((a, b) => a + b, 0), ng = st.M.flat().filter((v) => v < 0).length; if (st.part < 3) chips("c", [[`tổng: ${String(sum).replace("-", "−")}`, `sum: ${String(sum).replace("-", "−")}`], [`số âm: ${ng}`, `negatives: ${ng}`]], (v, i) => (i ? "red" : "g2"), { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
