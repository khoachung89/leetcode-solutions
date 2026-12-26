const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3880, Minimum Absolute Difference Between Two Values. In the closest pair, the later element is matched with the latest opposite value on its left, so one pass that remembers the last 1 and the last 2 is enough. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 0, 1 and 2.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 0, 0, 1, 0, 2, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 0, 2, 0, 1]] },
    ex1: { name: ["Không có số 2", "No 2 at all"], input: [[1, 0, 1, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => [0, 0, 0, 1, 2][r(0, 4)])];
  },
  code: [
    "last1 = last2 = best = -1",
    "for i, v in enumerate(nums):",
    "    if v == 0: continue",
    "    if v == 1: last1, other = i, last2",
    "    else:      last2, other = i, last1",
    "    if other >= 0:",
    "        best = nearer(best, i - other)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let right = -1, rp = null, ones = 0, twos = 0; for (let i = 0; i < n; i++) { if (A[i] === 1) ones++; if (A[i] === 2) twos++; for (let j = 0; j < n; j++) if (A[i] === 1 && A[j] === 2 && (right < 0 || Math.abs(i - j) < right)) { right = Math.abs(i - j); rp = [Math.min(i, j), Math.max(i, j)]; } }
    const f1 = A.indexOf(1), f2 = A.indexOf(2), fd = Math.abs(f1 - f2), S = { a: -1, b: -1, best: -1 };
    push(0, ["Số 1 và số 2 gần nhau nhất cách bao xa?", "How far apart are the closest 1 and 2?"], ["Mảng chỉ có 0, 1 và 2. Khoảng cách là hiệu hai <b>chỉ số</b>. Thiếu số 1 hoặc số 2 thì trả về −1.", "The array holds only 0, 1 and 2. The distance is the difference of <b>indices</b>. With no 1 or no 2, return −1."], { i: -1 });
    push(0, right < 0 ? ["Đáp án: −1", "The answer: −1"] : [`Đáp án: ${right}`, `The answer: ${right}`], right < 0 ? ["Mảng thiếu một trong hai giá trị nên không có cặp nào.", "One of the two values is absent, so there is no pair."] : [`Vị trí ${rp[0]} và ${rp[1]}: ${rp[1]} − ${rp[0]} = <b>${right}</b>.`, `Positions ${rp[0]} and ${rp[1]}: ${rp[1]} − ${rp[0]} = <b>${right}</b>.`], { i: -1, pair: rp, pc: "g2" });
    if (right > 0 && fd > right) push(1, ["Lấy số 1 đầu tiên và số 2 đầu tiên?", "Take the first 1 and the first 2?"], [`Chúng cách nhau <b>${fd}</b>, trong khi có cặp chỉ cách <b>${right}</b>. Cặp gần nhất có thể nằm ở bất kỳ đâu.`, `They are <b>${fd}</b> apart, while another pair is only <b>${right}</b> apart. The closest pair can be anywhere.`], { i: -1, pair: [Math.min(f1, f2), Math.max(f1, f2)], pc: "red" });
    else push(1, ["So mọi số 1 với mọi số 2?", "Compare every 1 with every 2?"], [`Ở đây là ${ones} × ${twos} = <b>${ones * twos}</b> cặp. Mảng dài thì số cặp tăng theo <b>n²</b>.`, `Here that is ${ones} × ${twos} = <b>${ones * twos}</b> pair${es(ones * twos)}. On long arrays the pairs grow like <b>n²</b>.`], { i: -1 });
    push(1, ["Chỉ cần ngó lại số gần nhất bên trái", "Only look back at the nearest one"], ["Đứng ở số <b>phía sau</b> của một cặp: bạn tốt nhất của nó là số đối diện <b>gặp sau cùng</b>. Các số xa hơn chắc chắn thua.", "Stand on the <b>later</b> number of a pair: its best partner is the opposite value <b>seen most recently</b>. Older ones can only be farther."], { i: -1 });
    push(2, ["Chưa gặp số nào", "Nothing seen yet"], ["Nhớ ba thứ: số 1 sau cùng, số 2 sau cùng và khoảng cách tốt nhất.", "Remember three things: the last 1, the last 2 and the best distance."], { i: -1, ...S, m: 1, lines: [0] });
    for (let i = 0; i < n; i++) { const v = A[i]; if (!v) { push(2, [`Vị trí ${i} là 0: bỏ qua`, `Position ${i} holds 0: skip`], ["Số 0 không thuộc cặp nào.", "A 0 belongs to no pair."], { i, ...S, m: 1, lines: [1, 2] }); continue; } const o = v === 1 ? S.b : S.a, w = 3 - v; if (v === 1) S.a = i; else S.b = i; if (o < 0) { push(2, [`Gặp số ${v}, chưa có số ${w}`, `A ${v}, but no ${w} yet`], [`Ghi lại: số ${v} sau cùng ở vị trí <b>${i}</b>.`, `Note it: the last ${v} is at position <b>${i}</b>.`], { i, ...S, m: 1, lines: v === 1 ? [1, 3] : [1, 4] }); continue; } const d = i - o, up = S.best < 0 || d < S.best, was = S.best; if (up) S.best = d; push(2, [`Gặp số ${v}: cách số ${w} gần nhất ${d}`, `A ${v}: the last ${w} is ${d} away`], up ? [`${i} − ${o} = ${d}${was < 0 ? ", cặp đầu tiên" : `, ngắn hơn ${was}`}. Tốt nhất là <b>${d}</b>.`, `${i} − ${o} = ${d}${was < 0 ? ", the first pair" : `, shorter than ${was}`}. The best is <b>${d}</b>.`] : [`${i} − ${o} = ${d}, không ngắn hơn. Vẫn giữ <b>${was}</b>.`, `${i} − ${o} = ${d}, not shorter. Keep <b>${was}</b>.`], { i, ...S, m: 1, pair: [o, i], pc: up ? "g2" : "g1", lines: [v === 1 ? 3 : 4, 5, 6] }); }
    const answer = S.best; if (answer !== right) throw new Error("recorded run differs from all pairs");
    end(answer < 0 ? ["Không có cặp nào: <b>−1</b>.", "There is no pair: <b>−1</b>."] : [`Khoảng cách nhỏ nhất: <b>${answer}</b>.`, `The smallest distance: <b>${answer}</b>.`], ["Đi qua mảng một lượt, nhớ ba số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass and three remembered numbers: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Tìm cặp gần nhau nhất: đứng ở phần tử sau và chỉ <b>nhớ vị trí gặp gần đây nhất</b> của phía bên kia.", "For the closest pair, stand on the later element and <b>remember only the latest position</b> of the other side."], { i: -1, ...S, m: 1, pair: rp, pc: "g2" });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 46;
    const P = st.pair || [], R = cells("a", A, (v, i) => (P.includes(i) ? st.pc + (st.pc === "g2" ? "#" : "!") : (v === 1 ? "g0" : v === 2 ? "g3" : "soft-") + (i === st.i ? "!" : "")), { max: 48 }), top = R.y - R.h / 2 - 3;
    if (st.pair) { const b = 16; g.line("arc", R.X(P[0]), top, R.X(P[1]), top, { bend: b, c: st.pc, w: 2.6 }); g.text("arct", (R.X(P[0]) + R.X(P[1])) / 2, top - b - 12, P[1] - P[0], { size: 16, bold: true, c: st.pc }); }
    if (st.i >= 0) g.line("cur", R.X(st.i) - R.c * .3, y - 4, R.X(st.i) + R.c * .3, y - 4, { c: "g1", w: 3 });
    y += 8;
    const s = (v) => (v < 0 ? "–" : v);
    if (st.m) chips("m", [["số 1 sau cùng: " + s(st.a), "last 1: " + s(st.a)], ["số 2 sau cùng: " + s(st.b), "last 2: " + s(st.b)], ["tốt nhất: " + s(st.best), "best: " + s(st.best)]].map((v) => g.t(v)), (v, i) => ["g0", "g3", "g2"][i], { size: 14 });
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
