const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4140, Count Pairs With Equal Digit Sum and Index Gap. Pairs at least d apart with the same digit sum: as the right end moves on, one more left index becomes far enough away and joins a counter keyed by digit sum. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 30, 5, 21, 14, 3, 111], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[13, 23, 5, 31], 2] },
    ex1: { name: ["Khoảng cách 1", "Gap of 1"], input: [[12, 21, 30, 3], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8), pool = [3, 12, 21, 30, 5, 14, 23, 41, 50, 7, 16, 25]; return [arr(n, () => pool[r(0, 11)]), r(1, 3)];
  },
  code: [
    ["tổng[i] = tổng chữ số của nums[i]", "sum[i] = digit sum of nums[i]"],
    ["đếm = {}, đáp án = 0", "count = {}, answer = 0"],
    ["với mỗi đầu phải j:", "for each right end j:"],
    ["    nếu j − d ≥ 0: đếm[tổng[j−d]] += 1", "    if j − d ≥ 0: count[sum[j−d]] += 1"],
    ["    đáp án += đếm[tổng[j]]", "    answer += count[sum[j]]"],
    ["return đáp án", "return answer"],
  ],

  record([A, d]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.map((x) => [...String(x)].reduce((a, c) => a + +c, 0)), m = {}; let answer = 0; const log = A.map((_, j) => { if (j >= d) m[S[j - d]] = (m[S[j - d]] || 0) + 1; const add = m[S[j]] || 0; answer += add; return { j, add, tot: answer, m: n < 20 ? { ...m } : 0 }; });
    let any = 0; const c0 = {}; S.forEach((s) => { any += c0[s] || 0; c0[s] = (c0[s] || 0) + 1; }); let ex = null; for (let j = 0; j < Math.min(n, 20) && !ex; j++) for (let i = 0; i <= j - d; i++) if (S[i] === S[j]) { ex = [i, j]; break; }
    push(0, ["Cùng tổng chữ số, cách nhau đủ xa", "Same digit sum, far enough apart"], [`Đếm các cặp vị trí cách nhau <b>ít nhất ${d}</b> mà tổng các chữ số <b>bằng nhau</b>.${ex ? ` Ví dụ ${A[ex[0]]} và ${A[ex[1]]}: tổng đều là ${S[ex[0]]}.` : ""}`, `Count the pairs of positions <b>at least ${d}</b> apart whose digit sums are <b>equal</b>.${ex ? ` For example ${A[ex[0]]} and ${A[ex[1]]}: both sum to ${S[ex[0]]}.` : ""}`], { ex });
    push(0, ["Có bao nhiêu cặp?", "How many pairs?"], [`Ở đây có <b>${num(answer)}</b> cặp.`, `Here there ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> pair${es(answer)}.`], { ex });
    push(1, ["Chỉ gom theo tổng chữ số?", "Just group by digit sum?"], any > answer ? [`Gom vậy được <b>${num(any)}</b> cặp, nhưng <b>${num(any - answer)}</b> cặp trong đó đứng quá gần nhau.`, `That gives <b>${numE(any)}</b> pairs, but <b>${numE(any - answer)}</b> of them stand too close together.`] : ["Ở đây tình cờ đúng, vì không có cặp nào đứng quá gần. Thường thì phải để ý <b>khoảng cách</b>.", "It happens to work here, as no pair is too close. Usually the <b>gap</b> matters."], {});
    push(1, ["Thử mọi cặp?", "Try every pair?"], ["100.000 số có <b>5 tỉ</b> cặp.", "100,000 numbers have <b>5 billion</b> pairs."], {});
    push(2, ["Đứng ở đầu phải, nhìn lại", "Stand at the right end, look back"], [`Đứng ở j thì bạn cặp phải nằm từ 0 đến <b>j − ${d}</b>. Khi j đi thêm một bước, vùng đó chỉ <b>thêm đúng một số</b>.`, `From j, partners lie at 0 to <b>j − ${d}</b>. When j moves one step, that zone gains <b>exactly one number</b>.`], { lines: [0] });
    push(2, ["Đếm sẵn theo tổng chữ số", "Keep counts by digit sum"], ["Trong vùng đó chỉ cần biết: mỗi tổng chữ số đã có <b>bao nhiêu số</b>. Một bảng đếm là đủ.", "In that zone we only need <b>how many numbers</b> have each digit sum. One table of counts does it."], { lines: [1] });
    log.forEach((l) => { const { j, add, tot } = l, k = j - d; push(2, [`Đầu phải ${j}: thêm ${add}`, `Right end ${j}: add ${add}`], [`${k >= 0 ? `${A[k]} vừa đủ xa, đưa vào bảng (tổng ${S[k]}). ` : "Chưa có số nào đủ xa. "}${A[j]} có tổng ${S[j]}, bảng đang có <b>${add}</b> số như vậy. Tổng cộng ${num(tot)}.`, `${k >= 0 ? `${A[k]} is now far enough and enters the table (sum ${S[k]}). ` : "Nothing is far enough yet. "}${A[j]} sums to ${S[j]}, and the table holds <b>${add}</b> such number${es(add)}. Total ${numE(tot)}.`], { ...l, lines: k >= 0 ? [2, 3, 4] : [2, 4] }); });
    end([`Có <b>${num(answer)}</b> cặp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> pair${es(answer)}.`], ["Một lượt đi qua: <b>100.000</b> bước. Tổng chữ số không quá 81 nên bảng chỉ có 82 ô.", "One pass: <b>100,000</b> steps. Digit sums stay below 82, so the table has only 82 cells."], ["Có điều kiện khoảng cách thì hãy <b>trì hoãn việc đưa vào bảng</b>: một số chỉ vào bảng khi đã đủ xa.", "With a distance rule, <b>delay the insertion</b>: a number enters the table only once it is far enough."], { ex, lines: [5] });
    return { answer, steps, A, S, d };
  },

  draw(st, g, { A, S, d, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const run = st.j !== undefined, kinds = [...new Set(S)], hue = (s) => "g" + kinds.indexOf(s) % 5;
    const hot = (i) => (run ? (i === st.j ? hue(S[i]) + "!" : i > st.j ? "-" : i <= st.j - d ? hue(S[i]) : "~") : st.ex ? (st.ex.includes(i) ? hue(S[i]) + "!" : "") : hue(S[i]));
    note("cap", [`khoảng cách ít nhất ${d}`, `at least ${d} apart`]);
    cells("a", A, (v, i) => hot(i), { idx: false }); cells("s", S, (v, i) => (run && i > st.j ? "-" : ""), { h: 26, size: 15 }); y -= 6; note("sc", ["tổng chữ số và vị trí", "digit sum and position"]);
    if (run) { note("tc", ["đã đủ xa, đếm theo tổng chữ số", "far enough, counted by digit sum"]); const k = Object.keys(st.m).map(Number); if (k.length) chips("m", k.map((s) => [`tổng ${s}: ${st.m[s]}`, `sum ${s}: ${st.m[s]}`]), (v, i) => hue(k[i]) + (k[i] === S[st.j] ? "!" : "")); else chips("e", [["trống", "empty"]], () => "-"); chips("t", [[`thêm ${st.add}, tổng cộng ${st.tot}`, `add ${st.add}, total ${st.tot}`]], () => "g2"); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
