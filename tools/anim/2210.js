const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2210, Count Hills and Valleys in an Array. Neighbouring equal values act as one point. Judge each run once, at its last element, against the previous different value on the left and the next one on the right. Viewers play, pause, step or scrub, switch language, change speed and try random 6 to 9 heights with flat stretches.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 1, 1, 6, 5, 5, 3, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 1, 1, 6, 5]] },
    ex1: { name: ["Chỉ đi xuống", "Only going down"], input: [[6, 6, 5, 5, 4, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const A = []; const n = r(6, 9); while (A.length < n) { const v = r(1, 7); for (let k = r(0, 2) ? 1 : 2; k--; ) A.push(v); } return [A.slice(0, 9)];
  },
  code: [
    "count, left = 0, nums[0]",
    "for i in range(1, len(nums) - 1):",
    "    x, right = nums[i], nums[i + 1]",
    "    if x == right: continue",
    "    if left < x > right or left > x < right:",
    "        count += 1",
    "    left = x",
    "return count",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, run = [0]; for (let i = 1; i < n; i++) run.push(run[i - 1] + (A[i] !== A[i - 1] ? 1 : 0)); let count = 0, left = A[0], li = 0; const Q = [], mk = {}; for (let i = 1; i < n - 1; i++) { const x = A[i], rr = A[i + 1]; if (x === rr) { Q.push({ i, x, rr, k: "eq", left, li, count, mk: { ...mk } }); continue; } const hill = x > left && x > rr, val = x < left && x < rr, k = hill ? "hill" : val ? "val" : x === left ? "first" : "slope"; if (hill || val) count++; mk[run[i]] = k; Q.push({ i, x, rr, k, left, li, count, mk: { ...mk } }); left = x; li = i; }
    const answer = count, C = A.filter((v, i) => !i || v !== A[i - 1]); { let c = 0; for (let i = 1; i + 1 < C.length; i++) if ((C[i] - C[i - 1]) * (C[i + 1] - C[i]) < 0) c++; if (c !== answer) throw new Error("differs from the squeezed array"); }
    const nv = A.flatMap((v, i) => (i && i < n - 1 && ((v > A[i - 1] && v > A[i + 1]) || (v < A[i - 1] && v < A[i + 1])) ? [i] : [])), W1 = nv.length, H = Object.values(mk).filter((k) => k === "hill").length, V = answer - H, miss = [...Array(n).keys()].filter((i) => ["hill", "val"].includes(mk[run[i]]) && !nv.includes(i));
    push(0, ["Đếm đồi và thung lũng", "Count hills and valleys"], ["Đồi <b>cao hơn</b> cả hai bên, thung lũng <b>thấp hơn</b> cả hai bên. Các số bằng nhau đứng liền nhau tính là <b>một</b>.", "A hill is <b>higher</b> than both sides, a valley <b>lower</b> than both. Equal numbers side by side count as <b>one</b>."], { i: -1 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], answer ? [`Có ${H} đồi và ${V} thung lũng.`, `There ${H === 1 ? "is" : "are"} ${H} hill${es(H)} and ${V} valley${V === 1 ? "" : "s"}.`] : ["Không chỗ nào cao hơn hay thấp hơn cả hai bên.", "No place is higher or lower than both sides."], { i: -1, mk });
    push(1, ["Chỉ so với hai ô kề bên?", "Compare only with the cells right next to it?"], W1 !== answer ? [`Cách đó đếm được <b>${W1}</b>, không phải ${answer}. Đoạn ${miss.slice(0, 4).map((i) => A[i]).join(", ")} bị bỏ sót vì ô kề bên <b>bằng nó</b>.`.replace("Đoạn", miss.length > 4 ? "Chẳng hạn đoạn" : "Đoạn"), `That finds <b>${W1}</b>, not ${answer}. The stretch ${miss.slice(0, 4).map((i) => A[i]).join(", ")} is missed because the cell next to it is <b>equal</b>.`] : ["Ở đây không sai, nhưng với 1, 3, 3, 1 thì bỏ sót: mỗi số 3 đều có một ô kề bên <b>bằng nó</b>.", "It works here, but it misses 1, 3, 3, 1: each 3 has a neighbour <b>equal</b> to it."], { i: -1, nv, miss });
    push(1, ["Coi mỗi đoạn bằng nhau là một điểm", "Treat each flat stretch as one point"], ["Chỉ xét ở <b>ô cuối</b> của đoạn, khi đó bên phải chắc chắn khác. Bên trái thì <b>nhớ sẵn</b> giá trị của đoạn trước.", "Judge it only at its <b>last cell</b>, where the right side surely differs. For the left side, <b>remember</b> the value of the stretch before."], { i: -1 });
    push(2, [`Nhớ bên trái: ${A[0]}`, `Remember the left side: ${A[0]}`], ["Ô đầu không có gì ở bên trái, nên không bao giờ là đồi hay thung lũng.", "The first cell has nothing on its left, so it is never a hill or a valley."], { i: -1, li: 0, mk: {}, c: 0, lines: [0] });
    Q.forEach((q) => push(2, q.k === "eq" ? [`Ô ${q.i}: ô kế tiếp cũng là ${q.x}, chờ`, `Cell ${q.i}: the next one is also ${q.x}, wait`] : q.k === "hill" ? [`${q.left} < ${q.x} > ${q.rr}: một đồi`, `${q.left} < ${q.x} > ${q.rr}: a hill`] : q.k === "val" ? [`${q.left} > ${q.x} < ${q.rr}: một thung lũng`, `${q.left} > ${q.x} < ${q.rr}: a valley`] : q.k === "first" ? [`Ô ${q.i}: vẫn là đoạn đầu tiên`, `Cell ${q.i}: still the first stretch`] : [`${q.left} ${q.left < q.x ? "<" : ">"} ${q.x} ${q.x < q.rr ? "<" : ">"} ${q.rr}: chỉ là dốc`, `${q.left} ${q.left < q.x ? "<" : ">"} ${q.x} ${q.x < q.rr ? "<" : ">"} ${q.rr}: just a slope`], q.k === "eq" ? ["Đoạn bằng nhau chưa hết. Xét ở ô cuối của nó.", "The flat stretch is not over. Judge it at its last cell."] : q.k === "hill" || q.k === "val" ? [`Đếm được <b>${q.count}</b>. Bên trái mới: ${q.x}.`, `Count: <b>${q.count}</b>. The new left side: ${q.x}.`] : q.k === "first" ? ["Bên trái không có số nào khác, nên không tính.", "Nothing different is on its left, so it does not count."] : [`Một bên cao hơn, một bên thấp hơn: không tính. Bên trái mới: ${q.x}.`, `One side is higher, the other lower: no count. The new left side: ${q.x}.`], { i: q.i, li: q.li, k: q.k, mk: q.mk, c: q.count, lines: q.k === "eq" ? [1, 2, 3] : q.k === "hill" || q.k === "val" ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 6] }));
    end([`${H} đồi + ${V} thung lũng = <b>${answer}</b>.`, `${H} hill${es(H)} + ${V} valley${V === 1 ? "" : "s"} = <b>${answer}</b>.`], ["Đi một lượt, chỉ nhớ một số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, remembering one number: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Khi các số bằng nhau gây rối, hãy <b>gộp chúng thành một điểm</b> rồi tìm chỗ đổi chiều. Bài 376 cũng đếm chỗ đổi chiều như vậy.", "When equal values get in the way, <b>merge them into one point</b> and look for changes of direction. Problem 376 counts turns the same way."], { i: -1, mk, lines: [7] });
    return { answer, steps, A, run };
  },

  draw(st, g, { A, run, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 8; const kd = (i) => (st.mk || {})[run[i]], R = bars("b", A, 120, (v, i) => (st.nv ? (st.nv.includes(i) ? "g0#" : st.miss.includes(i) ? "red#" : "line") : st.i >= 0 && run[i] === run[st.i] && i <= st.i ? (st.k === "hill" ? "g2#!" : st.k === "val" ? "g3#!" : "g1#") : i === st.li ? "g1" : kd(i) === "hill" ? "g2" + (st.li === undefined ? "#" : "") : kd(i) === "val" ? "g3" + (st.li === undefined ? "#" : "") : st.li === undefined && !st.mk ? "g0" : st.i >= 0 && i === st.i + 1 ? "g0!" : "g0-"), { max: 48, idx: true });
    if (st.mk) { y += 7; for (let r = 0; r <= run.at(-1); r++) { const k = st.mk[r], a = run.indexOf(r), b = run.lastIndexOf(r), done = !!k; if (done) g.text("m" + r, (R.X(a) + R.X(b)) / 2, y + 6, k === "hill" ? "▲" : k === "val" ? "▼" : "–", { size: 17, bold: true, c: k === "hill" ? "g2" : k === "val" ? "g3" : "soft" }); } y += 21; note("lg", ["▲ đồi · ▼ thung lũng", "▲ hill · ▼ valley"], { size: 13.5 }); }
    if (st.nv) note("lg", st.miss.length ? ["xanh: đếm được · đỏ: bỏ sót", "blue: found · red: missed"] : ["xanh: đếm được", "blue: found"], { size: 13.5 });
    if (st.li !== undefined && !st.done) { note("lf", [`bên trái: ${A[st.li]} (viền cam)`, `left side: ${A[st.li]} (orange outline)`], { size: 13.5 }); note("c", [`đếm được: ${st.c}`, `count: ${st.c}`], { size: 16, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
