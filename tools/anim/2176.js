const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2176, Count Equal and Divisible Pairs in an Array. With at most 100 numbers there are at most 4950 pairs, so check them all: equal values first, then whether the product of the indexes is divisible by k. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 2, 2, 1, 3], 2] },
    ex1: { name: ["Chỉ số 0 luôn được", "Index 0 always works"], input: [[4, 4, 4], 5] },
    ex2: { name: ["Không có hai số bằng nhau", "No equal numbers"], input: [[1, 2, 3, 4], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(1, 4)), r(2, 6)];
  },
  code: [
    "count = 0",
    "for i in range(n):",
    "    for j in range(i + 1, n):",
    "        if nums[i] == nums[j]:",
    "            if (i * j) % k == 0:",
    "                count += 1",
    "return count",
  ],

  record([A, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = []; let answer = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i] === A[j]) P.push([i, j, (i * j) % k === 0]);
    let plain = 0; for (let j = 1; j < n; j++) for (let i = 0; i < j; i++) if (A[i] === A[j] && Number.isInteger(i * j / k)) plain++;
    const all = n * (n - 1) / 2, ok = P.filter((q) => q[2]).length, bad = P.find((q) => !q[2]);
    push(0, ["Đếm các cặp thỏa hai điều kiện", "Count the pairs that pass two tests"], [`Hai số phải <b>bằng nhau</b>, và <b>tích hai chỉ số</b> phải chia hết cho k = ${k}. Chỉ số bắt đầu từ 0.`, `The two numbers must be <b>equal</b>, and the <b>product of their indexes</b> must be divisible by k = ${k}. Indexes start at 0.`], { m: 0 });
    push(0, [`Đáp án: ${ok} cặp`, `The answer: ${ok} pair${es(ok)}`], ok ? ["Mỗi cung xanh ngọc nối một cặp được tính.", "Each teal arc joins a pair that counts."] : P.length ? [`Có cặp bằng nhau nhưng không tích nào chia hết cho ${k}.`, `Some numbers are equal, but no product is divisible by ${k}.`] : ["Mọi số đều khác nhau nên không có cặp nào.", "All the numbers differ, so there is no pair."], { m: P.length, hide: true });
    push(1, ["Chỉ đếm các cặp bằng nhau?", "Count the equal pairs only?"], bad ? [`Được ${P.length} cặp, <b>sai</b>: cặp ở chỉ số ${bad[0]} và ${bad[1]} có tích <b>${bad[0] * bad[1]}</b>, không chia hết cho ${k}.`, `That gives ${P.length} pair${es(P.length)}, which is <b>wrong</b>: indexes ${bad[0]} and ${bad[1]} multiply to <b>${bad[0] * bad[1]}</b>, not divisible by ${k}.`] : [P.length ? "Ở đây tình cờ vẫn đúng. Nói chung còn phải xét <b>tích chỉ số</b>." : "Ở đây không có cặp nào như thế. Nói chung còn phải xét <b>tích chỉ số</b> nữa.", P.length ? "Here it happens to be right. In general the <b>index product</b> matters too." : "There are none here. In general the <b>index product</b> matters too."], { m: P.length, eq: true });
    push(1, ["Mảng ngắn: cứ xét mọi cặp", "A short array: check every pair"], [`Ở đây chỉ có <b>${all}</b> cặp, dài nhất 100 số cũng chỉ 4.950 cặp. So giá trị trước, <b>bằng nhau rồi mới nhân</b>.`, `Here there are only <b>${all}</b> pairs, and 100 numbers make just 4,950. Compare the values first and <b>multiply only when they are equal</b>.`], { m: 0 });
    push(2, ["Bộ đếm bằng 0", "The count starts at 0"], ["Chọn i từ trái sang phải, j luôn đứng sau i để mỗi cặp chỉ xét một lần.", "Take i from left to right, with j always after i, so each pair is seen once."], { m: 0, cnt: 0, lines: [0] });
    let m = 0;
    for (let i = 0; i + 1 < n; i++) {
      let any = false;
      for (let j = i + 1; j < n; j++) if (A[i] === A[j]) { any = true; m++; const good = P[m - 1][2]; if (good) answer++; push(2, [`${i} × ${j} = ${i * j}: ${good ? "chia hết" : "không chia hết"} cho ${k}`, `${i} × ${j} = ${i * j}: ${good ? "divisible" : "not divisible"} by ${k}`], [`Hai số ${A[i]} ở chỉ số ${i} và ${j}. ` + (good ? (i === 0 ? `Số 0 chia hết cho mọi k. Bộ đếm lên <b>${answer}</b>.` : `Bộ đếm lên <b>${answer}</b>.`) : `Dư ${(i * j) % k}, bỏ qua.`), `Both numbers at indexes ${i} and ${j} are ${A[i]}. ` + (good ? (i === 0 ? `Zero is divisible by every k. The count is now <b>${answer}</b>.` : `The count is now <b>${answer}</b>.`) : `The remainder is ${(i * j) % k}, so skip it.`)], { m, i, j, cnt: answer, lines: good ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] }); }
      if (!any && n <= 12) push(2, [`i = ${i}: phía sau không còn số ${A[i]}`, `i = ${i}: no other ${A[i]} further on`], ["Không có cặp bằng nhau nào nên khỏi phải nhân.", "No equal pair, so nothing to multiply."], { m, i, cnt: answer, lines: [1, 2, 3] });
    }
    if (answer !== plain) throw new Error("recorded run differs from the second count");
    end([`Có <b>${answer}</b> cặp thỏa cả hai điều kiện.`, `<b>${answer}</b> pair${es(answer)} pass${answer === 1 ? "es" : ""} both tests.`], ["Xét mọi cặp: <b>O(n²)</b>, bộ nhớ <b>O(1)</b>. Với n tới 100 là đủ nhanh.", "Every pair is checked: <b>O(n²)</b> time, <b>O(1)</b> memory. Fast enough for n up to 100."], ["Giới hạn nhỏ thì <b>vét cạn là lựa chọn đúng</b>. Nhớ rằng chỉ số 0 cho tích 0, luôn chia hết.", "With small limits, <b>brute force is the right choice</b>. Remember that index 0 gives product 0, always divisible."], { m: P.length, lines: [6] });
    return { answer, steps, A, k, P };
  },

  draw(st, g, { A, k, P, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = A.length, far = Math.max(1, ...P.map(([i, j]) => j - i)), up = P.length ? 16 + far * 8 : 6;
    y += up; const R = cells("a", A, (v, i) => (i === st.i || i === st.j ? "g1#" : st.cnt !== undefined && st.i !== undefined && i < st.i ? "line" : "g0"), { max: 50 });
    P.forEach(([i, j, ok], q) => { if (q >= st.m || (st.hide && !ok)) return; const now = st.i === i && st.j === j; g.line("p" + q, R.X(i) + 3, R.y - 22, R.X(j) - 3, R.y - 22, { bend: 6 + (j - i) * 8, c: st.eq ? "g3" : ok ? "g2" : "red", w: now ? 4 : 2.4, dash: !st.eq && !ok }); });
    const L = P.slice(0, st.m).filter((q) => !st.hide || q[2]);
    y += 2; if (L.length) chips("c", L.map(([i, j]) => `${i} × ${j} = ${i * j}`), (v, q) => (st.eq ? (L[q][2] ? "g3" : "red#") : (L[q][2] ? "g2" : "red~") + (st.j !== undefined && q === L.length - 1 ? "!" : "")), { min: 92 });
    if (st.cnt !== undefined) note("n", [`đếm được: ${st.cnt}`, `count: ${st.cnt}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
