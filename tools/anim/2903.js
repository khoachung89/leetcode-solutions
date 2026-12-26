const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2903, Find Indices With Index and Value Difference I. For each right index only the smallest and the largest value far enough to the left can give the biggest gap, so two remembered indices replace the inner loop. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, 3, 5, 2, 7, 9], 2, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 1, 4, 1], 2, 4] },
    ex1: { name: ["Không có cặp nào", "No such pair"], input: [[1, 2, 3], 2, 4] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(0, 12)), r(1, 3), r(3, 10)];
  },
  code: [
    "lo = hi = 0",
    "for j in range(indexDifference, len(nums)):",
    "    i = j - indexDifference",
    "    if nums[i] < nums[lo]: lo = i",
    "    if nums[i] > nums[hi]: hi = i",
    "    if nums[j] - nums[lo] >= valueDifference: return [lo, j]",
    "    if nums[hi] - nums[j] >= valueDifference: return [hi, j]",
    "return [-1, -1]",
  ],

  record([A, D, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let lo = 0, hi = 0, answer = [-1, -1]; for (let j = D; j < n; j++) { const i = j - D, nl = A[i] < A[lo], nh = A[i] > A[hi]; if (nl) lo = i; if (nh) hi = i; const a = A[j] - A[lo], b = A[hi] - A[j], hit = a >= V ? lo : b >= V ? hi : -1; S.push({ i, j, lo, hi, nl, nh, a, b, hit }); if (hit >= 0) { answer = [hit, j]; break; } }
    let any = false, near = null; for (let j = 0; j < n; j++) for (let i = 0; i <= j; i++) if (Math.abs(A[i] - A[j]) >= V) { if (j - i >= D) any = true; else if (!near && i < j) near = [i, j]; } const [p, q] = answer, found = p >= 0; if (found !== any || (found && (q - p < D || Math.abs(A[p] - A[q]) < V))) throw new Error("the pair is not valid, or one was missed");
    const P = `[${answer.join(", ")}]`.replace(/-/g, "−"), pl = (x) => (x === 1 ? "" : "s"), pairs = Math.max(0, n - D) * (Math.max(0, n - D) + 1) / 2;
    push(0, [`Cách ít nhất ${num(D)} chỗ, chênh ít nhất ${num(V)}`, `At least ${numE(D)} place${pl(D)} apart, at least ${numE(V)} in value`], ["Tìm <b>một cặp vị trí bất kỳ</b> thỏa cả hai điều kiện. Không có thì trả về [−1, −1].", "Find <b>any one pair of positions</b> that meets both conditions. If there is none, return [−1, −1]."], {});
    push(0, found ? [`Một đáp án: ${P}`, `One answer: ${P}`] : ["Không có cặp nào: [−1, −1]", "No such pair: [−1, −1]"], found ? [`Cách nhau ${num(q - p)} chỗ, giá trị ${num(A[p])} và ${num(A[q])} chênh nhau ${num(Math.abs(A[p] - A[q]))}.`, `They are ${numE(q - p)} place${pl(q - p)} apart, and the values ${numE(A[p])} and ${numE(A[q])} differ by ${numE(Math.abs(A[p] - A[q]))}.`] : ["Mọi cặp đều quá gần nhau hoặc chênh lệch quá ít.", "Every pair is too close together or too close in value."], { w: found ? answer : [] });
    push(1, near ? [`${num(A[near[0]])} và ${num(A[near[1]])} chênh đủ, nhưng quá gần`, `${numE(A[near[0]])} and ${numE(A[near[1]])} differ enough but sit too close`] : ["Thử mọi cặp?", "Try every pair?"], near ? [`Vị trí ${near[0]} và ${near[1]} chỉ cách ${num(near[1] - near[0])} chỗ. Phải thỏa <b>cả hai</b> điều kiện, mà thử mọi cặp thì tốn <b>O(n²)</b>.`, `Positions ${near[0]} and ${near[1]} are only ${numE(near[1] - near[0])} place${pl(near[1] - near[0])} apart. <b>Both</b> conditions must hold, and trying every pair costs <b>O(n²)</b>.`] : [`Có tới ${num(pairs)} cặp đủ xa để thử. Mảng dài gấp đôi thì số cặp gấp khoảng bốn: <b>O(n²)</b>.`, `Up to ${numE(pairs)} pair${pl(pairs)} ${pairs === 1 ? "is" : "are"} far enough apart. Double the array and the pairs grow about fourfold: <b>O(n²)</b>.`], near ? { bad: near } : {});
    push(1, ["Chỉ cần nhớ số nhỏ nhất và lớn nhất", "Only the smallest and largest matter"], [`Với mỗi j, chênh lệch lớn nhất luôn đạt được ở số <b>nhỏ nhất</b> hoặc <b>lớn nhất</b> trong các số đứng trước nó ít nhất ${num(D)} chỗ.`, `For each j, the biggest gap is always with the <b>smallest</b> or the <b>largest</b> of the numbers at least ${numE(D)} place${pl(D)} before it.`], {});
    if (!S.length) push(2, ["Mảng quá ngắn", "The array is too short"], [`Không có hai vị trí nào cách nhau ${num(D)} chỗ, vòng lặp không chạy.`, `No two positions are ${numE(D)} places apart, so the loop never runs.`], { lines: [0, 1] });
    S.forEach((s, t) => { const what = !t ? [`Vị trí ${s.i} mở đầu, vừa là min vừa là max.`, `Position ${s.i} comes first, both min and max.`] : s.nl ? [`${num(A[s.i])} thành min mới.`, `${numE(A[s.i])} is the new min.`] : s.nh ? [`${num(A[s.i])} thành max mới.`, `${numE(A[s.i])} is the new max.`] : [`${num(A[s.i])} không đổi min hay max.`, `${numE(A[s.i])} changes neither min nor max.`], g0 = Math.max(s.a, s.b), far = s.a >= s.b ? s.lo : s.hi; push(2, s.hit >= 0 ? [`j = ${s.j}: ${num(A[s.j])} và ${num(A[s.hit])} chênh ${num(Math.abs(A[s.j] - A[s.hit]))}, đủ`, `j = ${s.j}: ${numE(A[s.j])} and ${numE(A[s.hit])} differ by ${numE(Math.abs(A[s.j] - A[s.hit]))}, enough`] : [`j = ${s.j}: ${num(A[s.j])} chênh nhiều nhất ${num(g0)}`, `j = ${s.j}: ${numE(A[s.j])} differs by at most ${numE(g0)}`], [`${what[0]} ${s.hit >= 0 ? `Trả về ngay <b>[${s.hit}, ${s.j}]</b>.` : `Chênh với ${num(A[far])} là ${num(g0)}, chưa tới ${num(V)}.`}`, `${what[1]} ${s.hit >= 0 ? `Return <b>[${s.hit}, ${s.j}]</b> right away.` : `The gap to ${numE(A[far])} is ${numE(g0)}, below ${numE(V)}.`}`], { i: s.i, j: s.j, lo: s.lo, hi: s.hi, hit: s.hit, lines: [...(t ? [] : [0]), 1, 2, 3, 4, 5, ...(s.hit >= 0 && s.a >= V ? [] : [6])] }); });
    end(found ? [`Một cặp hợp lệ: <b>${P}</b>.`, `A valid pair: <b>${P}</b>.`] : ["Không có cặp nào: <b>[−1, −1]</b>.", "There is no such pair: <b>[−1, −1]</b>."], ["Mỗi vị trí chỉ so với min và max: <b>O(n)</b> thời gian, O(1) bộ nhớ. Giải được luôn bài 2905.", "Each position meets only the min and the max: <b>O(n)</b> time, O(1) memory. It also solves problem 2905."], ["Cần chênh lệch lớn với các số phía trước? Chỉ nhớ <b>min và max</b> của phần đầu, cập nhật dần, như bài 121.", "Need a big gap to earlier numbers? Remember only the <b>min and max</b> of the front part, as in problem 121."], { w: found ? answer : [], lines: found ? [S.at(-1).a >= V ? 5 : 6] : [7] });
    return { answer, steps, A, D, V, n, P };
  },

  draw(st, g, { A, D, V, n, P }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const j = st.j ?? -1, w = st.w || [], bad = st.bad || [];
    const R = cells("a", A, (v, t) => (bad.includes(t) ? "red#" : w.includes(t) ? "g2#" : j < 0 ? "g0" : t === j ? (st.hit >= 0 ? "g2#" : "g1#") : t === st.hit ? "g2#" : t === st.lo || t === st.hi ? "g3#" : t <= st.i ? "g3" : t < j ? "line~" : "g0"), { max: 50, h: 40 });
    if (j >= 0) { g.text("lo", R.X(st.lo), y + 6, "min", { size: 13, bold: true, c: "g3" }); g.text("hi", R.X(st.hi), y + (st.lo === st.hi ? 22 : 6), "max", { size: 13, bold: true, c: "g3" }); g.text("jj", R.X(j), y + 6, "j", { size: 13.5, bold: true, c: st.hit >= 0 ? "g2" : "g1" }); y += 36; note("lg", ["tím: đủ xa để ghép với j, nét đứt: quá gần", "purple: far enough from j, dashed: too close"], { size: 13, c: "soft" }); }
    note("need", [`cần: cách ≥ ${D}, chênh ≥ ${V}`, `needed: distance ≥ ${D}, gap ≥ ${V}`], { size: 14.5, bold: true, c: "g0" });
    if (st.done) ans(P);
    g.text("floor", 0, y, "");
  },
};
