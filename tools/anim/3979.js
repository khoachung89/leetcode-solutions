const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3979, Maximum Valid Pair Sum. Fix the right end; its best partner is the largest number at least k places to the left, and that running maximum follows k steps behind. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 3, 6, 8, 2], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 5, 2, 8], 2] },
    ex1: { name: ["Hai số lớn đứng quá gần", "The two largest are too close"], input: [[1, 9, 8, 2, 3], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 9); return [arr(n, () => r(1, 20)), r(1, n - 1)];
  },
  code: [
    ["lớn = 0,  tốt = 0", "big = 0,  best = 0"],
    ["với j = k … n − 1:", "for j = k … n − 1:"],
    ["    lớn = max(lớn, nums[j − k])        (ô mới được phép)", "    big = max(big, nums[j − k])        (newly allowed cell)"],
    ["    tốt = max(tốt, lớn + nums[j])", "    best = max(best, big + nums[j])"],
    ["return tốt", "return best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, log = []; let g = -1, best = 0, w = null; for (let j = k; j < n; j++) { const nw = j - k, up = g < 0 || A[nw] > A[g]; if (up) g = nw; const s = A[g] + A[j], hit = s > best; if (hit) { best = s; w = [g, j]; } log.push({ j, nw, g, up, s, hit, best }); }
    const answer = best, top = A.map((v, i) => i).sort((a, b) => A[b] - A[a]).slice(0, 2).sort((a, b) => a - b), close = top[1] - top[0] < k;
    push(0, ["Hai số cách nhau ít nhất k ô", "Two numbers at least k places apart"], [`Chọn hai vị trí cách nhau <b>từ ${k} ô trở lên</b>.`, `Pick two places <b>${k} or more</b> apart.`], {});
    push(0, ["Tổng lớn nhất", "The largest sum"], [`${num(A[w[0]])} + ${num(A[w[1]])} = <b>${num(answer)}</b>, ở vị trí ${w[0]} và ${w[1]}.`, `${numE(A[w[0]])} + ${numE(A[w[1]])} = <b>${numE(answer)}</b>, at places ${w[0]} and ${w[1]}.`], { pair: w });
    push(1, ["Lấy hai số lớn nhất?", "Take the two largest?"], close ? [`${num(A[top[0]])} và ${num(A[top[1]])} chỉ cách nhau ${top[1] - top[0]} ô, <b>chưa đủ ${k}</b>.`, `${numE(A[top[0]])} and ${numE(A[top[1]])} are only ${top[1] - top[0]} apart, <b>not ${k}</b>.`] : ["Ở đây tình cờ được, nhưng hai số lớn nhất <b>có thể đứng quá gần nhau</b>.", "It works here by luck, but the two largest <b>may stand too close</b>."], { pair: top, bad: close });
    push(1, ["Thử mọi cặp?", "Try every pair?"], ["100.000 số có khoảng <b>5 tỉ</b> cặp.", "100,000 numbers make about <b>5 billion</b> pairs."], {});
    push(2, ["Cố định số bên phải", "Fix the number on the right"], [`Với vị trí j, bên trái được phép chọn từ 0 đến j − ${k}. Chỉ cần <b>số lớn nhất</b> trong đó.`, `For place j, the left one may be anywhere from 0 to j − ${k}. Only <b>the largest</b> there matters.`], { lines: [0] });
    log.slice(0, 11).forEach((l) => push(2, [`j = ${l.j}: ${num(A[l.g])} + ${num(A[l.j])} = ${num(l.s)}`, `j = ${l.j}: ${numE(A[l.g])} + ${numE(A[l.j])} = ${numE(l.s)}`], [`Ô ${l.nw} vừa được phép: ${l.up ? `<b>${num(A[l.nw])}</b> là số lớn nhất mới` : `${num(A[l.nw])} không hơn ${num(A[l.g])}`}. ${l.hit ? `Tổng tốt nhất: <b>${num(l.best)}</b>.` : `Tốt nhất vẫn ${num(l.best)}.`}`, `Cell ${l.nw} is now allowed: ${l.up ? `<b>${numE(A[l.nw])}</b> is the new largest` : `${numE(A[l.nw])} does not beat ${numE(A[l.g])}`}. ${l.hit ? `Best sum: <b>${numE(l.best)}</b>.` : `The best stays ${numE(l.best)}.`}`], { j: l.j, ok: l.nw, g: l.g, s: l.s, best: l.best, lines: [1, 2, 3] }));
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest sum is <b>${numE(answer)}</b>.`], ["Một lượt duyệt, nhớ <b>hai con số</b>.", "One pass, remembering <b>two numbers</b>."], ["Cặp (i, j) có khoảng cách: <b>cố định một đầu</b>, giữ sẵn giá trị tốt nhất cho đầu kia.", "For a pair with a distance rule, <b>fix one end</b> and keep the best value for the other."], { pair: w, lines: [4] });
    return { answer, steps, A, k, n };
  },

  draw(st, g, { A, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const top = y + 40; y = top; const c = cells("a", A, (v, i) => (st.pair ? (st.pair.includes(i) ? (st.bad ? "red!" : "g2!") : "") : st.j === undefined ? "" : i === st.j ? "g1!" : i === st.g ? "g2!" : i <= st.ok ? "g0" : "-"), { max: 56 });
    const q = st.pair || (st.j !== undefined ? [st.g, st.j] : null); if (q) { const a = c.X(q[0]), b = c.X(q[1]), m = st.bad ? "red" : "g2"; g.line("p0", a, top, a, top - 14, { c: m, w: 2.5 }); g.line("p1", a, top - 14, b, top - 14, { c: m, w: 2.5 }); g.line("p2", b, top - 14, b, top, { c: m, w: 2.5 }); g.text("pt", (a + b) / 2, top - 26, [`cách ${q[1] - q[0]}`, `${q[1] - q[0]} apart`], { size: 14, bold: true, c: m }); }
    note("k", [`cần cách ít nhất ${k}`, `at least ${k} apart`]); if (st.j !== undefined) { note("lg", ["xanh dương: được phép; xanh lá: lớn nhất", "blue: allowed; green: the largest of them"], { size: 13 }); chips("s", [[`tổng ${st.s}`, `sum ${st.s}`], [`tốt nhất ${st.best}`, `best ${st.best}`]], (v, i) => (i && st.best === answer ? "g2" : "")); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
