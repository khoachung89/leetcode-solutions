const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2904, Shortest and Lexicographically Smallest Beautiful String. A shortest block with k ones starts and ends with a one. Slide a window that drops extra ones and leading zeros, and compare each candidate by length first, then alphabetically. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1001101011", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["100011001", 3] },
    ex1: { name: ["Không đủ số 1", "Not enough ones"], input: ["000", 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 12), () => r(0, 1)).join(""), r(1, 4)];
  },
  code: [
    ["tốt = rỗng,     trái = 0,     số1 = 0", "best = empty,     left = 0,     ones = 0"],
    ["với mỗi đầu phải r:", "for each right end r:"],
    ["    s[r] = 1:   số1 += 1", "    s[r] = 1:   ones += 1"],
    ["    chừng nào số1 > k hoặc s[trái] = 0:   bỏ s[trái],   trái += 1", "    while ones > k or s[left] = 0:   drop s[left],   left += 1"],
    ["    số1 = k:   so cửa sổ với tốt          (ngắn hơn, rồi nhỏ hơn theo từ điển)", "    ones = k:   compare the window with best          (shorter, then alphabetically smaller)"],
    ["trả về tốt", "return best"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 14, T = []; let answer = "", B = null, one = 0, l = 0, tot = 0; const ca = []; for (let q = 0; q < n; q++) { if (s[q] === "1") { one++; tot++; } const f = l; while (one > k || (l <= q && s[l] === "0")) { if (s[l] === "1") one--; l++; } if (one === k) { const c = s.slice(l, q + 1), why = !B ? 0 : c.length < answer.length ? 1 : c.length === answer.length ? (c < answer ? 2 : c === answer ? 5 : 3) : 4, up = why < 3; if (s[q] === "1") { ca.push(c); T.push({ l, r: q, f, c, why, old: answer, up }); } if (up) { answer = c; B = [l, q]; } if (s[q] === "1") T.at(-1).b = answer; } } const sh = (x) => (x.length > 16 ? x.slice(0, 16) + "…" : x);
    push(0, [`Chuỗi con ngắn nhất có đúng ${num(k)} số 1`, `Shortest substring with exactly ${numE(k)} one${es(k)}`], ["Nếu dài bằng nhau thì lấy chuỗi <b>nhỏ hơn theo từ điển</b>.", "On equal length take the <b>alphabetically smaller</b> one."], {});
    push(0, answer ? [`Đó là ${sh(answer)}`, `It is ${sh(answer)}`] : ["Không có chuỗi nào", "There is none"], answer ? [`Dài <b>${answer.length}</b>.`, `Its length is <b>${answer.length}</b>.`] : [`Cả chuỗi chỉ có ${tot} số 1: trả về <b>chuỗi rỗng</b>.`, `The string has only ${tot} one${es(tot)}: return the <b>empty string</b>.`], { B });
    push(1, ["Sinh mọi chuỗi con?", "Generate every substring?"], ["Đếm lại số 1 mỗi lần: <b>O(n³)</b>.", "Recounting ones each time: <b>O(n³)</b>."], {});
    push(2, ["Bắt đầu và kết thúc bằng số 1", "It starts and ends with a 1"], ["Số 0 ở mép chỉ làm <b>dài thêm</b>. Vậy ứng viên là đoạn từ một số 1 tới số 1 thứ k kể từ nó.", "A 0 at the edge only adds <b>length</b>. So a candidate runs from a 1 to the k-th 1 from there."], { on1: true, lines: [0] });
    const TT = T.length > 9 ? [...T.slice(0, 7), T.at(-1)] : T; TT.forEach((t) => push(2, [`Ứng viên ${sh(t.c)}`, `Candidate ${sh(t.c)}`], [["Ứng viên đầu tiên: <b>nhớ lại</b>.", "The first candidate: <b>keep it</b>."], [`Ngắn hơn ${sh(t.old)}: <b>đổi</b>.`, `Shorter than ${sh(t.old)}: <b>switch</b>.`], [`Dài bằng ${sh(t.old)} nhưng <b>nhỏ hơn theo từ điển</b>: đổi.`, `As long as ${sh(t.old)} but <b>alphabetically smaller</b>: switch.`], [`Dài bằng ${sh(t.old)} nhưng lớn hơn theo từ điển: bỏ.`, `As long as ${sh(t.old)} but alphabetically larger: skip.`], [`Dài hơn ${sh(t.old)}: bỏ.`, `Longer than ${sh(t.old)}: skip.`], ["Giống chuỗi đang giữ.", "The same as the one kept."]][t.why], { w: [t.l, t.r], up: t.up, b: sh(t.b), lines: [1, 2, 3, 4] })); if (!T.length) push(2, ["Không bao giờ đủ số 1", "There are never enough ones"], [`Cần ${num(k)}, chỉ có ${num(tot)}.`, `${numE(k)} needed, only ${numE(tot)} there.`], { on1: true, lines: [1, 2] });
    end(answer ? [`Đáp án: <b>${sh(answer)}</b>.`, `The answer: <b>${sh(answer)}</b>.`] : ["Đáp án: <b>chuỗi rỗng</b>.", "The answer: the <b>empty string</b>."], ["Cửa sổ đi một lượt, mỗi lần so chuỗi O(n): <b>O(n²)</b>.", "One pass of the window, O(n) per comparison: <b>O(n²)</b>."], ["Tìm thứ <b>ngắn nhất</b>? Hỏi mép của nó phải là gì, sẽ bớt được rất nhiều ứng viên.", "Looking for the <b>shortest</b>? Ask what its edges must be; few candidates remain."], { B, lines: [5] });
    return { answer, steps, s, k, sm, empty: !answer, out: sh(answer) };
  },

  draw(st, g, { s, k, sm, empty, out }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const R = st.w || st.B, C = cells("a", [...s], (v, i) => (R ? (i >= R[0] && i <= R[1] ? (st.w ? (st.up ? "g2!" : "g1!") : "g2!") : "-") : st.on1 && v === "1" ? "g0" : ""), { max: 42 }); if (st.w) { g.line("w", C.X(R[0]) - C.c / 2 + 3, y + 3, C.X(R[1]) + C.c / 2 - 3, y + 3, { c: st.up ? "g2" : "g1", w: 3.2 }); y += 14; } }
    chips("z", [`k = ${k}`, ...(st.b ? [[`tốt nhất: ${st.b}`, `best: ${st.b}`]] : [])], (_, i) => (i ? "g2" : "soft"), { size: 14 });
    if (st.done) ans(empty ? ["rỗng", "empty"] : out);
    g.text("floor", 0, y, "");
  },
};
