const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2442, Count Number of Distinct Integers After Reverse Operations. Put all numbers into a set, then add the reverse of each one. Only values the set has not seen make it grow, and its final size is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[13, 40, 25, 31, 7, 4, 52]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 13, 10, 12, 31]] },
    ex1: { name: ["Số 0 ở cuối biến mất", "Trailing zeros vanish"], input: [[90, 9, 900]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(0, 9) < 3 ? r(1, 9) * 10 : r(1, 150))];
  },
  code: [
    ["tập = mọi số trong mảng", "set = all numbers of the array"],
    ["với mỗi x của mảng gốc:", "for each x of the original array:"],
    ["    r = 0,     chừng nào x > 0:   r = r × 10 + x mod 10,     x = x chia nguyên 10", "    r = 0,     while x > 0:   r = r × 10 + x mod 10,     x = x div 10"],
    ["    thêm r vào tập          (đã có thì không đổi gì)", "    add r to the set          (no change if already there)"],
    ["trả về số phần tử của tập", "return the size of the set"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const rv = (x) => { let q = 0; while (x) { q = q * 10 + (x % 10); x = Math.floor(x / 10); } return q; }, n = A.length, S = new Set(A), s0 = S.size, T = []; A.forEach((x, i) => { const q = rv(x), nw = !S.has(q); S.add(q); if (n <= 9) T.push({ i, x, q, nw, L: [...S], c: S.size }); }); const answer = S.size, sm = n <= 9, sw = 2 * n;
    push(0, ["Thêm số viết ngược của từng số", "Add the reverse of every number"], ["Sau khi thêm, mảng có bao nhiêu <b>giá trị khác nhau</b>? Số 0 ở đầu thì bỏ.", "Afterwards, how many <b>different values</b> are there? Leading zeros are dropped."], {});
    push(0, [`Có ${num(answer)} giá trị khác nhau`, `${numE(answer)} different value${es(answer)}`], [`Mảng gốc đã có <b>${num(s0)}</b>, thêm <b>${num(answer - s0)}</b> giá trị mới.`, `The array already had <b>${numE(s0)}</b>; <b>${numE(answer - s0)}</b> ${answer - s0 === 1 ? "is" : "are"} new.`], { rv: true });
    push(1, ["Dựng mảng dài gấp đôi rồi sắp xếp?", "Build the doubled array and sort it?"], [`Được, nhưng thừa: phải xếp ${num(sw)} số trong khi chỉ cần <b>đếm</b>.`, `It works but does extra: sorting ${numE(sw)} numbers when we only need to <b>count</b>.`], { rv: true });
    push(2, ["Bỏ mọi số vào một tập", "Put the numbers into a set"], ["Tập <b>tự bỏ giá trị trùng</b>. Kích thước của nó chính là đáp án.", "A set <b>drops repeats by itself</b>. Its size is the answer."], { L: sm ? [...new Set(A)] : null, c: s0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${num(t.x)} viết ngược là ${num(t.q)}`, `${numE(t.x)} reversed is ${numE(t.q)}`], t.nw ? [`Chưa có trong tập: <b>thêm vào</b>. Tập có ${t.c} số.`, `Not in the set: <b>add it</b>. The set holds ${t.c}.`] : [t.x === t.q ? "Đọc ngược vẫn vậy, tập không đổi." : "Đã có trong tập, không đổi gì.", t.x === t.q ? "It reads the same backwards; no change." : "Already in the set; no change."], { L: t.L, c: t.c, i: t.i, q: t.q, nw: t.nw, lines: [1, 2, 3] })); else push(2, ["Đảo từng số rồi thêm vào", "Reverse each and add it"], ["Chỉ đảo các số ban đầu.", "Only the original numbers are reversed."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> giá trị khác nhau.`, `<b>${numE(answer)}</b> different value${es(answer)}.`], ["Mỗi số có d chữ số: <b>O(n × d)</b>.", "d digits per number: <b>O(n × d)</b>."], ["Đếm giá trị khác nhau? Dùng <b>tập hợp</b>, khỏi sắp xếp.", "Counting different values? Use a <b>set</b>, no sorting."], { L: sm ? [...S] : null, c: answer, lines: [4] });
    return { answer, steps, A: sm ? A : [], s0, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, s0, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const rv = (x) => +[...String(x)].reverse().join(""), n = A.length, u = st.rv ? n - 1 : st.i == null ? (st.done ? n - 1 : -1) : st.i, first = A.map((v, i) => A.indexOf(v) === i); const C = cells("a", A, (_, i) => (i === st.i ? "g0!" : "g0"), { max: 42, idx: false }), ya = C.y + C.h / 2; y += 16; const D = cells("r", A.map((v, i) => (i <= u ? String(rv(v)) : "")), (_, i) => (i > u ? "~" : i === st.i ? (st.nw ? "g1!" : "soft") : "g3"), { max: 42, idx: false }), yb = D.y - D.h / 2; A.forEach((_, i) => { if (i <= u) g.line("l" + i, C.X(i), ya + 2, C.X(i), yb - 2, { c: i === st.i ? "g1" : "soft", w: 2.2, arrow: true }); }); note("lg", ["trên: mảng gốc, dưới: viết ngược", "top: the array, bottom: reversed"], { size: 12.5 }); if (st.L) { note("sn", [`tập (${st.c})`, `set (${st.c})`], { size: 13, bold: true }); chips("s", st.L.map(String), (v, i) => (i >= s0 ? "g1" : "g2") + (st.q != null && +v === st.q ? "!" : ""), { size: 13, h: 25, min: 28 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
