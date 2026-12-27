const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2367, Number of Arithmetic Triplets. Once the largest number x of a triplet is fixed, the other two must be x − diff and x − 2·diff. Keep the numbers already passed in a set and look both up. Viewers play, pause, step or scrub, switch language, change speed and try random increasing arrays of 5 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 4, 6, 7, 10], 3] },
    ex1: { name: ["Không có bộ nào", "No triplet"], input: [[0, 5, 50], 5] },
    ex2: { name: ["Đứng cách nhau đều", "Evenly spaced"], input: [[4, 5, 6, 7, 8, 9], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const A = []; let v = r(0, 3); for (let i = r(5, 8); i > 0; i--) { A.push(v); v += r(1, 3); } return [A, r(1, 4)];
  },
  code: [
    "seen = set()",
    "count = 0",
    "for x in nums:",
    "    if x - diff in seen and x - 2 * diff in seen:",
    "        count += 1",
    "    seen.add(x)",
    "return count",
  ],

  record([A, d]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, big = n > 14, f = (v) => String(v).replace("-", "−"); let plain = 0, adj = 0, first = null; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[j] - A[i] === d) for (let k = j + 1; k < n; k++) if (A[k] - A[j] === d) { plain++; first = first || [i, j, k]; if (k === i + 2) adj++; }
    const tri = n * (n - 1) * (n - 2) / 6;
    push(0, [`Ba số cách đều nhau ${d}`, `Three numbers, each ${d} apart`], [`Mảng <b>tăng dần</b>. Đếm các bộ ba từ trái sang phải mà mỗi bước tăng đúng <b>${d}</b>.`, `The array is <b>increasing</b>. Count the triplets, left to right, where each step goes up by exactly <b>${d}</b>.`], { i: -1 });
    push(0, plain ? [`Có ${plain} bộ ba`, `There ${plain === 1 ? "is" : "are"} ${plain} triplet${es(plain)}`] : ["Không có bộ nào: 0", "None at all: 0"], plain ? [`Ví dụ ${first.map((i) => A[i]).join(", ")}: mỗi bước tăng ${d}.`, `For example ${first.map((i) => A[i]).join(", ")}: each step goes up by ${d}.`] : ["Không có ba số nào cách đều như vậy.", "No three numbers are spaced that way."], { i: -1, tri: first });
    push(1, ["Chỉ xem ba số đứng liền nhau?", "Only look at three neighbours?"], adj < plain ? [`Cách này chỉ đếm được <b>${adj}</b>, thiếu ${plain - adj}: giữa ba số có thể <b>xen số khác</b>. Còn thử mọi bộ ba thì phải xem ${num(tri)} bộ, O(n³).`, `That counts only <b>${adj}</b> and misses ${plain - adj}: <b>other numbers may stand in between</b>. Trying every triplet means ${numE(tri)} of them, O(n³).`] : [`Ở ví dụ này không sao, nhưng giữa ba số có thể <b>xen số khác</b>. Còn thử mọi bộ ba thì tốn O(n³).`, `It does no harm here, but <b>other numbers may stand in between</b>. Trying every triplet costs O(n³).`], { i: -1 });
    push(1, ["Biết số lớn nhất là biết cả bộ", "The largest number fixes the other two"], [`Nếu số lớn nhất là x thì hai số kia <b>bắt buộc</b> là x − ${d} và x − ${2 * d}. Chỉ còn hỏi: đã gặp hai số đó chưa?`, `If the largest is x, the other two <b>must</b> be x − ${d} and x − ${2 * d}. The only question left: have we met them both?`], { i: -1, rule: true });
    const seen = new Set(); let answer = 0; A.forEach((x, i) => { const a = x - d, b = x - 2 * d, ha = seen.has(a), hb = seen.has(b), ok = ha && hb; if (ok) answer++; if (!big) push(2, ok ? [`x = ${x}: có đủ ${b} và ${a}`, `x = ${x}: both ${b} and ${a} are there`] : [`x = ${x}: thiếu ${ha ? f(b) : hb ? f(a) : `cả ${f(a)} lẫn ${f(b)}`}`, `x = ${x}: ${ha ? `${f(b)} is missing` : hb ? `${f(a)} is missing` : `${f(a)} and ${f(b)} are missing`}`], ok ? [`Thêm bộ ${b}, ${a}, ${x}. Đếm được <b>${answer}</b>.`, `One more triplet: ${b}, ${a}, ${x}. The count is <b>${answer}</b>.`] : [`Không lập được bộ nào kết thúc ở ${x}. Cất ${x} vào tập hợp.`, `No triplet ends at ${x}. Put ${x} into the set.`], { i, seen: [...seen], need: [[b, hb], [a, ha]], ok, count: answer, tri: ok ? [A.indexOf(b), A.indexOf(a), i] : null, lines: ok ? [2, 3, 4, 5] : [2, 3, 5] }); seen.add(x); });
    if (big) push(2, ["Xét từng số như vậy", "Treat every number this way"], [`${n} số.`, `${n} numbers.`], { i: -1, count: answer, lines: [2, 3, 4, 5] });
    if (answer !== plain) throw new Error("recorded run differs from trying every triplet");
    end([`Đếm được <b>${answer}</b> bộ ba.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> triplet${es(answer)}.`], ["Mỗi số tra tập hợp hai lần: <b>O(n)</b> thời gian, <b>O(n)</b> bộ nhớ.", "Two set lookups per number: <b>O(n)</b> time, <b>O(n)</b> memory."], ["Cố định một phần tử mà các phần tử còn lại <b>bị xác định hoàn toàn</b> thì chỉ cần hỏi “đã gặp chưa”, như bài 1.", "When fixing one element <b>determines all the others</b>, just ask “have we met them?”, as in problem 1."], { i: n, seen: [...seen], count: answer });
    return { answer, steps, A, d, n };
  },

  draw(st, g, { A, d, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 40; const T = st.tri, R = cells("a", A.map(String), (v, i) => (T && T.includes(i) ? "g2#" : i === st.i ? "g1#" : i < st.i ? "g0" : st.i < 0 ? "g0" : "line"), { max: 50 });
    if (T) [[T[0], T[1]], [T[1], T[2]]].forEach(([a, b], q) => { const top = R.y - R.h / 2 - 3; g.line("arc" + q, R.X(a), top, R.X(b), top, { c: "g2", w: 2.4, bend: 14, arrow: true }); g.text("pl" + q, (R.X(a) + R.X(b)) / 2, top - 27, "+" + d, { size: 14, bold: true, c: "g2" }); });
    y += 4; const f = (v) => String(v).replace("-", "−");
    if (st.need) { note("nl", ["cần có trong tập hợp", "needed in the set"], { size: 13.5 }); chips("n", st.need.map(([v, ok], q) => `x − ${(2 - q) * d} = ${f(v)}`), (v, i) => (st.need[i][1] ? "g2#" : "red"), { min: 110, h: 32 }); }
    else if (!st.done && !st.rule && st.part < 2) y += 58.6;
    else if (!st.done) { note("rule", [`x − ${2 * d},  x − ${d},  x`, `x − ${2 * d},  x − ${d},  x`], { size: 16, bold: true, c: "ink" }); y += 32; }
    if (st.part >= 2) { note("sl", ["tập hợp các số đã qua", "set of numbers already passed"], { size: 13.5 }); const L = st.seen || []; if (L.length) chips("s", L.map(String), (v) => (st.need && st.need.some((q) => q[0] === +v) ? "g2" : "g0"), { min: 32, h: 28 }); else { g.text("mt", W / 2, y + 16, ["trống", "empty"], { size: 14 }); y += 38; } }
    if (st.count !== undefined && !st.done) note("c", [`đếm được: ${st.count}`, `count: ${st.count}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
