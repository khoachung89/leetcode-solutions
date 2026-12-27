const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1941, Check if All Characters Have Equal Number of Occurrences. Count every letter once, ignore the letters that never appear, and check that only one distinct count remains. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 8 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abacbc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaabb"] },
    ex1: { name: ["Chỉ một chữ cái", "A single letter"], input: ["zzzz"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = "abcdehkmnrst", k = r(2, 3), used = []; while (used.length < k) { const c = L[r(0, 11)]; if (!used.includes(c)) used.push(c); } const m = r(2, 8 / k | 0), A = used.flatMap((c) => arr(m, () => c)); if (r(0, 1)) A[r(0, A.length - 1)] = used[0]; for (let i = A.length - 1; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } return [A.join("")];
  },
  code: [
    "counts = [0] * 26",
    "for ch in s:",
    "    counts[ord(ch) - 97] += 1",
    "return len({c for c in counts if c > 0}) == 1",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = Array(26).fill(0), S = [], L = "abcdefghijklmnopqrstuvwxyz"; for (let i = 0; i < n; i++) { const j = s.charCodeAt(i) - 97; C[j]++; if (S.length < 60) S.push({ i, j, C: [...C] }); }
    const seen = [...L].filter((_, j) => C[j]), U = [...new Set(C.filter((x) => x))].sort((a, b) => a - b), answer = U.length === 1; if (answer !== [...s].every((c) => s.split(c).length === s.split(s[0]).length)) throw new Error("recorded run differs from recounting every letter");
    const zc = 26 - seen.length, zero = { C: Array(26).fill(0), i: -1, j: -1 }, fin = { C: [...C], i: -1, j: -1, cmp: 1 }, a = seen[0], b = seen.find((c) => C[L.indexOf(c)] !== C[L.indexOf(a)]), cn = (c) => C[L.indexOf(c)], sh = n > 14 ? s.slice(0, 14) + "…" : s;
    push(0, ["Các chữ có xuất hiện đều nhau không?", "Does every letter appear equally often?"], [`Xét những chữ <b>có mặt</b> trong "${sh}": số lần xuất hiện của chúng có bằng nhau hết không?`, `Look at the letters <b>present</b> in "${sh}": do they all appear the same number of times?`], { ...zero, hide: 1 });
    push(0, answer ? ["Đáp án: có", "The answer: yes"] : ["Đáp án: không", "The answer: no"], answer ? [seen.length === 1 ? `Chỉ có chữ ${a}, xuất hiện ${num(U[0])} lần.` : `Cả ${num(seen.length)} chữ khác nhau đều xuất hiện <b>${num(U[0])}</b> lần.`, seen.length === 1 ? `Only the letter ${a} is there, ${numE(U[0])} time${es(U[0])}.` : `All ${numE(seen.length)} different letters appear <b>${numE(U[0])}</b> time${es(U[0])}.`] : [`${a} xuất hiện ${num(cn(a))} lần còn ${b} xuất hiện ${num(cn(b))} lần.`, `${a} appears ${numE(cn(a))} time${es(cn(a))} but ${b} appears ${numE(cn(b))} time${es(cn(b))}.`], { ...zero, hide: 1 });
    push(1, answer && zc ? ["So cả 26 ô với nhau: sai", "Compare all 26 boxes: wrong"] : ["So cả 26 ô với nhau?", "Compare all 26 boxes?"], zc ? [`${num(zc)} chữ <b>không có mặt</b> đếm được 0. So cả chúng thì chuỗi nào thiếu chữ cũng thành "không đều"${answer ? ", trong khi đáp án là có" : ""}.`, `${numE(zc)} letter${es(zc)} <b>never appear${zc === 1 ? "s" : ""}</b> and ${zc === 1 ? "has" : "have"} the count 0. Including them makes any string with a missing letter "uneven"${answer ? ", although the answer is yes" : ""}.`] : ["Chuỗi này có đủ 26 chữ nên không sao, nhưng thiếu một chữ là có ô bằng 0 và kết luận sai.", "This string has all 26 letters, so it works here, but one missing letter leaves a 0 and breaks it."], { ...fin, cmp: 0, zero: 1 });
    push(1, ["Đếm một lượt, bỏ các ô bằng 0", "Count once, ignore the zeros"], ["Vị trí không quan trọng, chỉ cần <b>số lần</b>. Các số khác 0 phải chỉ có <b>một giá trị duy nhất</b>.", "Positions do not matter, only the <b>counts</b>. The nonzero counts must have <b>one single value</b>."], { ...zero });
    push(2, ["26 ô đếm, tất cả bằng 0", "26 counters, all 0"], ["Mỗi chữ cái một ô.", "One box for each letter."], { ...zero, lines: [0] });
    S.forEach((q) => push(2, [`Gặp ${s[q.i]}: ô ${s[q.i]} thành ${num(q.C[q.j])}`, `Read ${s[q.i]}: its box becomes ${numE(q.C[q.j])}`], [q.C[q.j] === 1 ? `Lần đầu thấy ${s[q.i]}.` : `Lần thứ ${num(q.C[q.j])} thấy ${s[q.i]}.`, q.C[q.j] === 1 ? `The first ${s[q.i]} so far.` : `That makes ${numE(q.C[q.j])} of ${s[q.i]}.`], { C: q.C, i: q.i, j: q.j, lines: [1, 2] }));
    push(2, answer ? [`Chỉ có một giá trị: ${num(U[0])}`, `Only one value: ${numE(U[0])}`] : [`Có ${num(U.length)} giá trị khác nhau: ${U.map(num).join(", ")}`, `${numE(U.length)} different values: ${U.map(numE).join(", ")}`], answer ? ["Bỏ các ô 0, mọi ô còn lại bằng nhau: <b>true</b>.", "Without the zeros, every box left is the same: <b>true</b>."] : ["Bỏ các ô 0, các ô còn lại vẫn lệch nhau: <b>false</b>.", "Even without the zeros, the boxes differ: <b>false</b>."], { ...fin, lines: [3] });
    end(answer ? [`<b>true</b>: mọi chữ có mặt đều xuất hiện ${num(U[0])} lần.`, `<b>true</b>: every letter present appears ${numE(U[0])} time${es(U[0])}.`] : [`<b>false</b>: số lần xuất hiện là ${U.map(num).join(", ")}.`, `<b>false</b>: the counts are ${U.map(numE).join(", ")}.`], ["Đọc chuỗi một lượt: <b>O(n)</b>. Bộ đếm luôn 26 ô: <b>O(1)</b>.", "One pass over the string: <b>O(n)</b>. Always 26 counters: <b>O(1)</b>."], ["Chỉ cần tần suất thì <b>đếm vào mảng</b>. Muốn biết có bằng nhau hết không, bỏ chúng vào một <b>tập hợp</b> và xem có đúng một phần tử.", "When only frequencies matter, <b>count into an array</b>. To see if all are equal, put them in a <b>set</b> and check for exactly one element."], fin);
    return { answer, steps, s, U, L, answer };
  },

  draw(st, g, { s, U, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    cells("s", [...s], (v, i) => (i === st.i ? "g1#" : st.i >= 0 && i < st.i ? "g0" : st.i >= 0 ? "line" : "g0"), { idx: false, max: 44 }); y += 4;
    if (!st.hide) { const lookC = (j) => (st.zero ? (st.C[j] ? "g0" : "red") : j === st.j ? "g1#" : !st.C[j] ? "line-" : st.cmp ? (answer ? "g2#" : st.C[j] === U[0] ? "g3#" : "g4#") : "g0"); for (const h of [0, 1]) { table("c" + h + "x", [st.C.slice(h * 13, h * 13 + 13).map(String)], (v, i, j) => lookC(h * 13 + j), { top: [...L.slice(h * 13, h * 13 + 13)], max: 40, h: 32 }); y += 2; }
    note("lg", st.zero ? ["đỏ: các ô 0 làm hỏng phép so", "red: the zeros that spoil the comparison"] : st.cmp ? [`các số lần khác 0: ${U.join(", ")}`, `nonzero counts: ${U.join(", ")}`] : [" ", " "], { size: 14, bold: true, c: st.zero ? "red" : "ink" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
