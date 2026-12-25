const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3469, Find Minimum Cost to Remove Array Elements. After every turn exactly one of the three front elements survives and the rest of the array is untouched. So a state is just two numbers, who survived and where the untouched part begins. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 8, 4, 3, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 2, 8, 4]] },
    ex1: { name: ["Lẻ phần tử", "An odd length"], input: [[5, 1, 1, 5, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(1, 9))];
  },
  code: [
    ["f(i, j):   nums[j] là số sống sót,   nums[i …] còn nguyên", "f(i, j):   nums[j] is the survivor,   nums[i …] is untouched"],
    ["hết mảng (i = n):   f = nums[j]", "nothing left (i = n):   f = nums[j]"],
    ["còn một số (i = n − 1):   f = max(nums[j], nums[n − 1])", "one left (i = n − 1):   f = max(nums[j], nums[n − 1])"],
    ["ngược lại, với a = nums[i],   b = nums[i + 1],   c = nums[j]:", "otherwise, with a = nums[i],   b = nums[i + 1],   c = nums[j]:"],
    ["    f = min( max(a, b) + f(i + 2, j)          (giữ c)", "    f = min( max(a, b) + f(i + 2, j)          (keep c)"],
    ["                 max(c, a) + f(i + 2, i + 1)    (giữ b)", "                 max(c, a) + f(i + 2, i + 1)    (keep b)"],
    ["                 max(c, b) + f(i + 2, i) )         (giữ a)", "                 max(c, b) + f(i + 2, i) )         (keep a)"],
    ["đáp án = f(1, 0)", "answer = f(1, 0)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, la = n % 2 ? n : n - 1, sm = n <= 7, F = new Map(), T = [], ch = new Map(); F.set(la, Array.from({ length: la }, (_, j) => (la === n ? A[j] : Math.max(A[j], A[n - 1])))); let nx = F.get(la); for (let i = la - 2; i >= 1; i -= 2) { const a = A[i], b = A[i + 1], cu = []; for (let j = 0; j < i; j++) { const c = A[j], O = [[j, Math.max(a, b), nx[j]], [i + 1, Math.max(c, a), nx[i + 1]], [i, Math.max(c, b), nx[i]]]; let q = 0; O.forEach((o, x) => { if (o[1] + o[2] < O[q][1] + O[q][2]) q = x; }); cu.push(O[q][1] + O[q][2]); if (sm) { ch.set(i + "," + j, O[q]); T.push({ i, j, O, q, v: O[q][1] + O[q][2] }); } } nx = cu; if (sm) F.set(i, cu); } const answer = nx[0], PL = []; if (sm) { let i = 1, j = 0, sp = 0; while (i < la) { const [w, c] = ch.get(i + "," + j), tri = [j, i, i + 1]; sp += c; PL.push({ rm: tri.filter((x) => x !== w), w, c, sp, tri, i }); j = w; i += 2; } const rm = i === n ? [j] : [j, n - 1]; const c = Math.max(...rm.map((x) => A[x])); sp += c; PL.push({ rm, w: -1, c, sp, tri: rm, i }); }
    const g1 = Math.max(A[0], A[1] || 0, A[2] || 0);
    push(0, ["Mỗi lượt xóa hai trong ba số đầu", "Each turn removes two of the first three"], ["Tốn bằng <b>số lớn hơn</b> trong hai số bị xóa. Còn một hoặc hai số thì xóa nốt.", "It costs <b>the larger</b> of the two. With one or two left, remove them all."], {});
    push(0, [`Tổng nhỏ nhất: ${num(answer)}`, `Smallest total: ${numE(answer)}`], sm ? [`Các lượt tốn ${PL.map((p) => num(p.c)).join(" + ")}.`, `The turns cost ${PL.map((p) => numE(p.c)).join(" + ")}.`] : ["Phải chọn khéo ai được giữ lại.", "Choose wisely who stays."], {});
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], ["Mỗi lượt ba cách, khoảng n/2 lượt: <b>3^500</b> với n = 1.000.", "Three ways per turn and about n/2 turns: <b>3^500</b> for n = 1,000."], {});
    push(1, ["Mỗi lượt lấy cách rẻ nhất?", "Take the cheapest option each turn?"], ["Cách rẻ có thể <b>giữ lại một số lớn</b>, sau này phải trả.", "The cheap option may <b>keep a large number</b> you pay for later."], {});
    push(2, ["Sau mỗi lượt có đúng một số sống sót", "Exactly one survives each turn"], ["Phần chưa đụng tới luôn bắt đầu ở <b>vị trí lẻ</b>: 1, 3, 5…", "The untouched part always starts at an <b>odd position</b>: 1, 3, 5…"], { lines: [0] });
    push(2, [la === n ? "Hết mảng: chỉ còn số sống sót" : "Còn một số ở cuối", la === n ? "Nothing left but the survivor" : "One number left at the end"], la === n ? ["Tốn đúng số đó.", "The cost is that very number."] : [`Xóa cả hai, tốn số lớn hơn giữa nó và ${num(A[n - 1])}.`, `Remove both for the larger of it and ${numE(A[n - 1])}.`], { u: 0, base: true, lines: [la === n ? 1 : 2] });
    T.forEach((t, q) => push(2, [`Sống sót ${num(A[t.j])}, còn nguyên từ vị trí ${t.i}: ${num(t.v)}`, `Survivor ${numE(A[t.j])}, untouched from ${t.i}: ${numE(t.v)}`], [`Ba số đầu là ${[t.j, t.i, t.i + 1].map((x) => num(A[x])).join("; ")}. Rẻ nhất khi <b>giữ ${num(A[t.O[t.q][0]])}</b>.`, `The front is ${[t.j, t.i, t.i + 1].map((x) => numE(A[x])).join("; ")}. Cheapest is to <b>keep ${numE(A[t.O[t.q][0]])}</b>.`], { u: q + 1, base: true, cl: [t.i, t.j], O: t.O, q: t.q, lines: [3, 4, 5, 6] }));
    PL.forEach((p, q) => push(2, [`Chơi lại, lượt ${q + 1}: xóa ${p.rm.map((x) => num(A[x])).join(" và ")}`, `Replay, turn ${q + 1}: remove ${p.rm.map((x) => numE(A[x])).join(" and ")}`], p.w >= 0 ? [`Tốn ${num(p.c)}, giữ <b>${num(A[p.w])}</b>. Tổng đã tốn ${num(p.sp)}.`, `Cost ${numE(p.c)}, keeping <b>${numE(A[p.w])}</b>. Spent so far: ${numE(p.sp)}.`] : [`Tốn ${num(p.c)}. Hết mảng, tổng <b>${num(p.sp)}</b>.`, `Cost ${numE(p.c)}. All gone, total <b>${numE(p.sp)}</b>.`], { u: 99, base: true, pl: p, gone: PL.slice(0, q).flatMap((x) => x.rm), pc: p.tri.length > 2 ? [p.i, p.tri[0]] : [la, p.tri[0]], lines: p.w >= 0 ? [4, 5, 6] : [1, 2] }));
    end([`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `Smallest total: <b>${numE(answer)}</b>.`], ["Khoảng n²/4 trạng thái, mỗi trạng thái ba cách: <b>O(n²)</b>.", "About n²/4 states, three options each: <b>O(n²)</b>."], ["Hỏi: <b>sau mỗi lượt, mảng trông thế nào?</b> Đó chính là trạng thái.", "Ask: <b>what does the array look like after a turn?</b> That is your state."], { u: 99, base: true, pc: [1, 0], lines: [7] });
    return { answer, steps, A, n, la, sm, F: [...F].reverse().slice(0, 5), T: T.map((t) => [t.i, t.j]) };
  },

  draw(st, g, { A, n, la, sm, F, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const c = Math.min(46, (W - 70) / n), L = 62, x0 = W / 2 - (n * c + L) / 2 + L, X = (j) => x0 + (j + .5) * c, tri = st.cl ? [st.cl[1], st.cl[0], st.cl[0] + 1] : st.pl ? st.pl.tri : null, kp = st.O ? st.O[st.q][0] : st.pl ? st.pl.w : -1, v0 = y + 20; A.forEach((v, j) => { g.box("a" + j, X(j), v0, c - 5, 34, { t: v, size: 17, bold: true, r: 7, ...look(!tri ? "" : tri.includes(j) ? (j === kp ? "g2!" : "red!") : (st.cl ? j < st.cl[0] : (st.gone || []).includes(j)) ? "-~" : "") }); g.text("i" + j, X(j), v0 + 26, j, { size: 12 }); }); g.text("al", x0 - 8, v0, "nums", { size: 14, a: "end" }); y = v0 + 42; note("n", ["hàng: phần còn nguyên từ i; cột: số sống sót", "row: untouched from i; column: the survivor"], { size: 13 });
    const dn = new Set(T.slice(0, st.u || 0).map((t) => t.join())); F.forEach(([i, row], q) => { const v = y + 15 + q * 33; g.text("r" + i, x0 - 8, v, `i = ${i}`, { size: 13, a: "end", bold: !!st.cl && st.cl[0] === i }); row.forEach((d, j) => { const kn = i === la ? st.base : dn.has(i + "," + j), me = (st.cl || st.pc) && String(st.cl || st.pc) === i + "," + j, fr = st.O && i === st.cl[0] + 2 && st.O.some((o) => o[0] === j); g.box(`f${i}_${j}`, X(j), v, c - 5, 28, { t: kn ? d : "", size: 15, bold: true, r: 6, ...look(!kn ? "~" : me ? "g2!" : fr ? (j === st.O[st.q][0] ? "g4!" : "g4") : i === la ? "" : "g2") }); }); }); y += F.length * 33 + 6;
    if (st.O) chips("o", st.O.map(([w, a, b]) => [`giữ ${A[w]}: ${a} + ${b}`, `keep ${A[w]}: ${a} + ${b}`]), (_, i) => (i === st.q ? "g2!" : ""), { size: 13, h: 27 }); if (st.pl) chips("p", [[`tốn ${st.pl.c}`, `cost ${st.pl.c}`], [`tổng ${st.pl.sp}`, `total ${st.pl.sp}`]], (_, i) => (i ? "g4" : "red"), { size: 14 }); }
    if (st.done) ans([`tổng ${answer}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
