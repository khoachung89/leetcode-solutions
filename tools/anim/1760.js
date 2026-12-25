const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1760, Minimum Limit of Balls in a Bag. Turn the question round. For a fixed largest size c, a bag of x needs (x − 1) / c splits, rounded down, and more room never needs more splits, so binary search c. Viewers play, pause, step or scrub, switch language, change speed and try random bags and operations.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 9, 3], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[9], 2] },
    ex1: { name: ["Đủ lượt để chia thành từng quả", "Enough to split into singles"], input: [[1, 3, 2], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(1, 16)), r(1, 8)];
  },
  code: [
    ["thấp = 1,     cao = túi lớn nhất", "low = 1,     high = the largest bag"],
    ["khi thấp < cao:     c = ⌊(thấp + cao) / 2⌋", "while low < high:     c = ⌊(low + high) / 2⌋"],
    ["    lượt = tổng ⌊(x − 1) / c⌋          (mỗi phần không quá c quả)", "    ops = sum of ⌊(x − 1) / c⌋          (no piece above c balls)"],
    ["    lượt ≤ giới hạn:     cao = c", "    ops ≤ allowed:     high = c"],
    ["    ngược lại:     thấp = c + 1", "    otherwise:     low = c + 1"],
    ["trả về thấp", "return low"],
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, mx = Math.max(...A), nd = (c) => A.reduce((a, x) => a + Math.floor((x - 1) / c), 0), pc = (c) => A.map((x) => { const L = []; let q = x; while (q > c) { L.push(c); q -= c; } L.push(q); return L; }); let lo = 1, hi = mx; const T = []; while (lo < hi) { const c = Math.floor((lo + hi) / 2), o = nd(c), ok = o <= K; if (ok) hi = c; else lo = c + 1; T.push({ c, o, ok, lo, hi }); } const answer = lo, sm = n <= 6 && mx <= 30, H = A.map((x) => [x]); let hm = null; if (sm) { for (let s = 0; s < K; s++) { let a = 0, b = 0; H.forEach((L, i) => L.forEach((v, j) => { if (v > H[a][b]) { a = i; b = j; } })); const v = H[a][b]; if (v < 2) break; H[a].splice(b, 1, Math.floor(v / 2), Math.ceil(v / 2)); } hm = Math.max(...H.flat()); }
    push(0, ["Làm túi lớn nhất nhỏ đi", "Shrink the largest bag"], [`Mỗi lượt chia một túi thành hai túi khác rỗng. Được làm nhiều nhất <b>${num(K)}</b> lượt. Túi lớn nhất nhỏ nhất là bao nhiêu?`, `Each move splits a bag into two non-empty ones. With at most <b>${numE(K)}</b> move${es(K)}, how small can the largest bag be?`], { G: sm ? A.map((x) => [x]) : [] });
    push(0, [`Nhỏ nhất là ${num(answer)}`, `The smallest is ${numE(answer)}`], [`Cần ${num(nd(answer))} lượt chia.`, `It takes ${numE(nd(answer))} split${es(nd(answer))}.`], { G: sm ? pc(answer) : [], c: answer });
    push(1, ["Cứ chia đôi túi lớn nhất?", "Keep halving the largest?"], hm != null && hm > answer ? [`Chia đôi thì túi lớn nhất còn <b>${num(hm)}</b>. Chia lệch thành từng phần ${num(answer)} lại tốt hơn.`, `Halving leaves <b>${numE(hm)}</b> as the largest. Cutting pieces of ${numE(answer)} does better.`] : ["Ở đây không thua, nhưng với túi 9 và 2 lượt, chia đôi còn 4 trong khi <b>3, 3, 3</b> mới tốt nhất.", "No loss here, but with a bag of 9 and 2 moves halving leaves 4, while <b>3, 3, 3</b> is best."], { G: sm ? (hm > answer ? H : A.map((x) => [x])) : [], c: answer, bad: hm > answer });
    push(2, ["Hỏi ngược: cho phép tới c thì tốn mấy lượt?", "Ask back: with limit c, how many moves?"], ["Túi x phải thành ⌈x / c⌉ phần, tức <b>⌊(x − 1) / c⌋</b> lần chia. c càng lớn càng ít lượt, nên <b>tìm nhị phân</b>.", "A bag of x becomes ⌈x / c⌉ pieces, so <b>⌊(x − 1) / c⌋</b> splits. Larger c needs fewer, so <b>binary search</b>."], { G: sm ? A.map((x) => [x]) : [], r: [1, mx], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`c = ${t.c}: ${t.o} lượt, đủ`, `c = ${t.c}: ${t.o} move${es(t.o)}, fits`] : [`c = ${t.c}: ${t.o} lượt, quá`, `c = ${t.c}: ${t.o} moves, too many`], [`${A.map((x) => Math.floor((x - 1) / t.c)).join(" + ")} = <b>${t.o}</b>, được phép ${K}. ${t.ok ? `Thử nhỏ hơn: cao = ${t.hi}.` : `Phải lớn hơn: thấp = ${t.lo}.`}`, `${A.map((x) => Math.floor((x - 1) / t.c)).join(" + ")} = <b>${t.o}</b>, allowed ${K}. ${t.ok ? `Try smaller: high = ${t.hi}.` : `Must be larger: low = ${t.lo}.`}`], { G: pc(t.c), c: t.c, o: t.o, ok: t.ok, r: [t.lo, t.hi], lines: t.ok ? [1, 2, 3] : [1, 2, 4] })); else push(2, ["Tìm nhị phân trên c", "Binary search on c"], [`Chỉ ${T.length} lần thử.`, `Only ${T.length} tr${T.length === 1 ? "y" : "ies"}.`], { lines: [1, 2, 3, 4] });
    end([`Túi lớn nhất nhỏ nhất là <b>${num(answer)}</b>.`, `The largest bag can be as small as <b>${numE(answer)}</b>.`], ["Với M là túi lớn nhất: <b>O(n log M)</b>.", "With M the largest bag: <b>O(n log M)</b>."], ["“Làm cái lớn nhất nhỏ nhất”? <b>Đoán đáp án</b>, kiểm tra xem có đủ không, rồi tìm nhị phân.", "“Minimise the maximum”? <b>Guess the answer</b>, check whether it fits, and binary search."], { G: sm ? pc(answer) : [], c: answer, lines: [5] });
    return { answer, steps, A: sm ? A : [], K, n, mx, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, K, n, mx, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các túi quá lớn để vẽ)", "(bags too large to draw)"]); else { const x0 = 40, rh = Math.min(44, 190 / n), mp = Math.max(...st.G.map((L) => L.length)), gp = 4, k = (W - x0 - 14 - gp * (mp - 1)) / mx, C = ["g0", "g3", "g4"]; st.G.forEach((L, i) => { const Yi = y + 8 + (i + 0.5) * rh; let x = x0; g.text("n" + i, 20, Yi, String(A[i]), { size: 16, bold: true, c: "soft" }); L.forEach((v, j) => { const w = v * k, big = st.bad && v > st.c, c = big ? "red" : st.ok === false ? "g1" : st.c ? "g2" : C[0]; g.box(`p${i}_${j}`, x + w / 2, Yi, w - 1, rh - 10, { t: w > 9 * String(v).length + 6 ? String(v) : "", size: 15, bold: true, r: 6, c, fill: "tint", on: big }); x += w + gp; }); }); y += n * rh + 20; if (st.o != null) chips("c", [[`lượt: ${st.o} / ${K}`, `moves: ${st.o} / ${K}`], [`c từ ${st.r[0]} tới ${st.r[1]}`, `c from ${st.r[0]} to ${st.r[1]}`]], (v, i) => (i ? "g3" : st.ok ? "g2" : "red"), { size: 14, h: 28 }); else if (st.r) chips("c", [[`c từ ${st.r[0]} tới ${st.r[1]}`, `c from ${st.r[0]} to ${st.r[1]}`]], () => "g3", { size: 14, h: 28 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
