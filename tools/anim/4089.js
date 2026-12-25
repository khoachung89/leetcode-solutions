const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4089, Count Subarrays With Loose Bounds. Every number of the subarray must lie between two bounds. A number outside cuts the array, and a clean run that has reached length L adds exactly L subarrays ending there. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 7, 3, 2, 5, 9, 4], 1, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 7, 3], 1, 5] },
    ex1: { name: ["Khoảng rỗng", "Empty range"], input: [[3, 3, 4], 5, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 9)), r(1, 4), r(4, 8)];
  },
  code: [
    ["tổng = 0, dài = 0", "total = 0, run = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    nếu minK ≤ x ≤ maxK: dài += 1, tổng += dài", "    if minK ≤ x ≤ maxK: run += 1, total += run"],
    ["    ngược lại: dài = 0", "    otherwise: run = 0"],
    ["return tổng", "return total"],
  ],

  record([A, a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ok = (x) => x >= a && x <= b, log = []; let run = 0, answer = 0; A.forEach((x, i) => { run = ok(x) ? run + 1 : 0; answer += run; if (n < 40) log.push({ i, run, tot: answer }); }); const out = A.find((x) => !ok(x)), good = A.filter(ok).length;
    push(0, ["Mọi số đều nằm trong khoảng", "Every number within bounds"], [`Đếm các đoạn liền nhau mà <b>mọi số</b> đều từ ${num(a)} đến ${num(b)}.${a > b ? " Khoảng này rỗng, không số nào lọt vào." : ""}`, `Count the subarrays in which <b>every number</b> lies from ${numE(a)} to ${numE(b)}.${a > b ? " This range is empty; no number fits." : ""}`], {});
    push(0, ["Có bao nhiêu đoạn?", "How many subarrays?"], [`Có <b>${num(answer)}</b> đoạn.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b>.`], {});
    push(1, ["Chỉ cần đếm số nằm trong khoảng?", "Just count the numbers in range?"], good !== answer ? [`Có ${good} số trong khoảng, nhưng các số <b>đứng liền nhau còn ghép thành đoạn dài hơn</b>. Đúng là ${num(answer)}.`, `${good} number${good === 1 ? " is" : "s are"} in range, but neighbours also <b>join into longer subarrays</b>. It is ${numE(answer)}.`] : ["Ở đây tình cờ đúng. Khi có hai số trong khoảng đứng liền nhau thì còn các <b>đoạn dài hơn</b>.", "It works here by luck. When two such numbers stand together there are <b>longer subarrays</b> too."], {});
    push(1, ["Thử mọi đoạn?", "Try every subarray?"], ["100.000 số có <b>5 tỉ</b> đoạn.", "100,000 numbers have <b>5 billion</b> subarrays."], {});
    push(2, ["Số ngoài khoảng cắt đứt mảng", "A number outside cuts the array"], [out !== undefined ? `Không đoạn nào được đi qua số ${num(out)}. Mảng vỡ thành các <b>khúc sạch</b>.` : "Ở đây không số nào ra ngoài, cả mảng là một <b>khúc sạch</b>.", out !== undefined ? `No subarray may pass through ${numE(out)}. The array falls apart into <b>clean runs</b>.` : "Nothing is outside here: the whole array is one <b>clean run</b>."], { lines: [0] });
    log.forEach((l) => push(2, l.run ? [`Số ${A[l.i]}: thêm ${l.run}`, `${A[l.i]}: add ${l.run}`] : [`Số ${A[l.i]} ở ngoài: đứt`, `${A[l.i]} is outside: cut`], l.run ? [`Khúc sạch dài ${l.run}, nên có <b>${l.run}</b> đoạn kết thúc ở đây. Tổng ${num(l.tot)}.`, `The clean run has length ${l.run}, so <b>${l.run}</b> subarray${es(l.run)} end${l.run === 1 ? "s" : ""} here. Total ${numE(l.tot)}.`] : [`Không đoạn nào kết thúc ở đây. Đếm lại từ 0. Tổng vẫn ${num(l.tot)}.`, `No subarray ends here. Start again from 0. Total stays ${numE(l.tot)}.`], { l, lines: l.run ? [1, 2] : [1, 3] }));
    end([`Tổng là <b>${num(answer)}</b>.`, `The total is <b>${numE(answer)}</b>.`], ["Một lượt đi qua: <b>O(n)</b>. Kết quả có thể tới 5 tỉ nên cần số 64 bit.", "One pass: <b>O(n)</b>. The result can reach 5 billion, so use 64 bits."], ["Đếm đoạn theo <b>đầu phải</b>: khúc sạch dài bao nhiêu thì có bấy nhiêu đoạn kết thúc ở đó.", "Count subarrays by their <b>right end</b>: a clean run of length L gives L of them."], { lines: [4] });
    return { answer, steps, A, a, b };
  },

  draw(st, g, { A, a, b, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const l = st.l, ok = (x) => x >= a && x <= b; note("cap", [`khoảng cho phép: ${a} đến ${b}`, `allowed: ${a} to ${b}`]);
    const c = cells("a", A, (v, i) => (l ? (i > l.i ? "-" : !ok(v) ? "red" + (i === l.i ? "!" : "") : i > l.i - l.run ? "g2" + (i === l.i ? "!" : "") : "") : st.part || st.done ? (ok(v) ? "g2" : "red") : ok(v) ? "" : "red"));
    if (l) { for (let k = 0; k < l.run; k++) { const p = c.X(l.i - k), q = c.X(l.i); g.box("s" + k, (p + q) / 2, y + 7, q - p + c.c - 10, 9, { r: 4, c: "g2", fill: "solid" }); y += 14; } y += 6; note("sn", l.run ? ["các đoạn kết thúc ở đây", "subarrays ending here"] : ["không đoạn nào kết thúc ở đây", "no subarray ends here"]); chips("t", [[`khúc dài ${l.run}`, `run ${l.run}`], [`tổng ${l.tot}`, `total ${l.tot}`]], (v, i) => (i ? "g0" : l.run ? "g2" : "red")); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
