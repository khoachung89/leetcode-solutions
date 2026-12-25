const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1288, Remove Covered Intervals. Sort by start, and for equal starts put the longer first. Then an interval is covered exactly when it ends no later than the farthest end seen so far. Viewers play, pause, step or scrub, switch language, change speed and try random small sets of intervals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 6], [2, 5], [1, 4], [2, 8], [7, 10]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 4], [3, 6], [2, 8]]] },
    ex1: { name: ["Một khoảng phủ hết", "One covers all"], input: [[[1, 2], [1, 9], [3, 4], [5, 9]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = {}, o = []; for (let q = r(1, 7); q--;) { const a = r(0, 9), b = a + r(1, 6); if (!S[a + "," + b]) { S[a + "," + b] = 1; o.push([a, b]); } } return [o];
  },
  code: [
    ["xếp theo điểm đầu tăng dần,     cùng điểm đầu thì khoảng dài đứng trước", "sort by start,     and for equal starts the longer one first"],
    ["xa nhất = −1,     giữ = 0", "farthest = −1,     kept = 0"],
    ["với mỗi khoảng [đầu, cuối]:", "for each interval [start, end]:"],
    ["    cuối > xa nhất:     giữ + 1,     xa nhất = cuối", "    end > farthest:     kept + 1,     farthest = end"],
    ["    không thì nó nằm trọn trong một khoảng trước đó     →     bỏ", "    otherwise it lies inside an earlier one     →     drop it"],
    ["trả về giữ", "return kept"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, id = A.map((_, i) => i).sort((x, y) => A[x][0] - A[y][0] || A[y][1] - A[x][1]), T = [], kp = Array(n).fill(false); let mx = -1, by = -1, answer = 0; id.forEach((i, k) => { const [a, b] = A[i], ok = b > mx; if (ok) { answer++; kp[i] = true; } T.push({ i, a, b, ok, m0: mx, by, k: answer }); if (ok) { mx = b; by = i; } }); const bad = A.map((_, i) => i).sort((x, y) => A[x][0] - A[y][0] || A[x][1] - A[y][1]); let bm = -1, bc = 0; bad.forEach((i) => { if (A[i][1] > bm) { bm = A[i][1]; bc++; } }); const lo = Math.min(...A.map((x) => x[0])), hi = Math.max(...A.map((x) => x[1])), sm = n <= 8 && hi - lo <= 22, iv = (i) => `[${A[i][0]}, ${A[i][1]}]`, tw = bc !== answer ? id.find((i, k) => k && A[id[k - 1]][0] === A[i][0]) : -1;
    push(0, ["Bỏ các khoảng bị phủ", "Remove covered intervals"], ["Khoảng nào <b>nằm trọn trong một khoảng khác</b> thì bị bỏ. Còn lại bao nhiêu khoảng?", "An interval <b>lying entirely inside another</b> is removed. How many remain?"], { so: 0 });
    push(0, [`Còn ${num(answer)} khoảng`, `${numE(answer)} interval${es(answer)} left`], ["Khoảng bị bỏ có viền đứt.", "Removed ones have a dashed outline."], { so: 0, k: n });
    push(1, ["Xếp theo điểm đầu là đủ?", "Is sorting by start enough?"], tw >= 0 && sm ? [`Hai khoảng ${iv(id[id.indexOf(tw) - 1])} và ${iv(tw)} <b>cùng điểm đầu</b>. Khoảng ngắn mà đứng trước thì được giữ nhầm: đếm ra ${num(bc)}.`, `${iv(id[id.indexOf(tw) - 1])} and ${iv(tw)} <b>start together</b>. If the shorter comes first it is kept by mistake: the count becomes ${numE(bc)}.`] : ["Khi hai khoảng <b>cùng điểm đầu</b>, khoảng ngắn đứng trước sẽ được giữ nhầm. So mọi cặp thì đúng nhưng chậm.", "When two <b>start together</b>, the shorter one in front is kept by mistake. Comparing all pairs is right but slow."], { so: 0, tw: tw >= 0 ? [tw, id[id.indexOf(tw) - 1]] : [] });
    push(2, ["Khoảng có thể phủ mình phải đứng trước", "Whoever may cover you must come first"], ["Điểm đầu nhỏ đứng trước; bằng nhau thì <b>khoảng dài đứng trước</b>. Khi đó chỉ cần nhớ <b>điểm cuối xa nhất</b> đã gặp.", "Smaller starts first; on a tie <b>the longer first</b>. Then only the <b>farthest end</b> so far has to be remembered."], { so: 1, lines: [0, 1] });
    if (sm) T.forEach((t, z) => push(2, t.ok ? [`[${t.a}, ${t.b}]: giữ`, `[${t.a}, ${t.b}]: keep`] : [`[${t.a}, ${t.b}]: bị phủ`, `[${t.a}, ${t.b}]: covered`], t.ok ? [t.m0 < 0 ? "Khoảng đầu tiên luôn được giữ." : `${t.b} &gt; ${t.m0}: thò ra ngoài mọi khoảng trước đó.`, t.m0 < 0 ? "The first one is always kept." : `${t.b} &gt; ${t.m0}: it sticks out of all earlier ones.`] : [`${t.b} ≤ ${t.m0}: nằm trọn trong ${iv(t.by)}.`, `${t.b} ≤ ${t.m0}: entirely inside ${iv(t.by)}.`], { so: 1, k: z + 1, cu: t.i, m0: t.m0, kc: t.k, lines: t.ok ? [2, 3] : [2, 4] })); else push(2, ["Quét một lượt", "One pass"], ["Mỗi khoảng một phép so sánh.", "One comparison each."], { so: 1, lines: [2, 3, 4] });
    end([`<b>${num(answer)}</b> khoảng.`, `<b>${numE(answer)}</b> interval${es(answer)}.`], ["Sắp xếp rồi quét một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Bài về khoảng: <b>sắp xếp trước</b>, và nghĩ kỹ khi hai đầu bằng nhau.", "With intervals, <b>sort first</b>, and think hard about equal ends."], { so: 1, k: n, lines: [5] });
    return { answer, steps, A: sm ? A : [], id, kp, lo, hi, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, id, kp, lo, hi, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều khoảng để vẽ)", "(too many intervals to draw)"]); else { const k = Math.min(30, (W - 50) / (hi - lo)), x0 = W / 2 - ((hi - lo) * k) / 2, X = (v) => x0 + (v - lo) * k, h = 34, y0 = y + 20, sp = hi - lo > 14 ? 5 : 1; for (let v = lo; v <= hi; v++) if ((v - lo) % sp === 0) { g.text("t" + v, X(v), y + 7, String(v), { size: 12, c: "soft" }); g.line("tl" + v, X(v), y0 - 3, X(v), y0 + n * h, { c: "line", w: 0.8 }); } A.forEach(([a, b], i) => { const p = st.so ? id.indexOf(i) : i, dn = st.k != null && id.indexOf(i) < st.k, cu = st.cu === i, tw = (st.tw || []).includes(i), c = tw ? "red" : dn ? (kp[i] ? "g2" : "red") : "g0", wd = (b - a) * k, tx = `${a}–${b}`; g.box("i" + i, (X(a) + X(b)) / 2, y0 + (p + 0.5) * h, Math.max(wd - 2, 4), 25, { t: wd > 46 ? tx : "", size: 13.5, bold: true, r: 6, c, fill: dn && !kp[i] ? "none" : "tint", dash: dn && !kp[i], on: cu || tw }); }); if (st.m0 != null && st.m0 >= 0) { g.line("mx", X(st.m0), y0 - 2, X(st.m0), y0 + n * h, { c: "g1", w: 3, dash: true, layer: 2 }); } y = y0 + n * h + 8; if (st.kc != null) chips("c", [g.t(["xa nhất: ", "farthest: "]) + (st.m0 < 0 ? "−1" : st.m0), g.t(["giữ: ", "kept: "]) + st.kc], (v, i) => (i ? "g2" : "g1"), { size: 14.5, h: 28 }); }
    if (st.done) ans([`còn ${out}`, `${outE} left`]);
    g.text("floor", 0, y, "");
  },
};
