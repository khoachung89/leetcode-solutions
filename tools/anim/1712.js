const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1712, Ways to Split Array Into Three Subarrays. Fix the first cut. Running totals never go down, so the good second cuts form one stretch, and both of its ends only move right as the first cut does. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of non-negative numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 3, 2, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2, 2, 5, 0]] },
    ex1: { name: ["Không cắt được", "No way to split"], input: [[3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => r(0, 6))];
  },
  code: [
    ["T[j] = tổng j số đầu,     tất cả = T[n],     cách = 0", "T[j] = sum of the first j numbers,     all = T[n],     ways = 0"],
    ["với vết cắt thứ nhất i = 1, 2, …:", "for the first cut i = 1, 2, …:"],
    ["    3 × T[i] > tất cả:     dừng          (phần trái đã quá lớn)", "    3 × T[i] > all:     stop          (the left part is too big)"],
    ["    đầu = j nhỏ nhất > i     có T[j] ≥ 2 × T[i]          (giữa ≥ trái)", "    from = smallest j > i     with T[j] ≥ 2 × T[i]          (middle ≥ left)"],
    ["    cuối = j lớn nhất < n     có 2 × T[j] ≤ tất cả + T[i]          (giữa ≤ phải)", "    to = largest j < n     with 2 × T[j] ≤ all + T[i]          (middle ≤ right)"],
    ["    cách + số j từ đầu tới cuối", "    ways + how many j from from to to"],
    ["trả về cách mod 1.000.000.007", "return ways mod 1,000,000,007"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [0], T = []; A.forEach((v) => S.push(S[S.length - 1] + v)); const al = S[n], sm = n <= 10 && al <= 999; let w = 0, a = 0, b = 0, ex = null; for (let i = 1; i < n - 1; i++) { if (3 * S[i] > al) { T.push({ i, stop: true, w }); break; } a = Math.max(a, i + 1); while (a < n && S[a] < 2 * S[i]) a++; b = Math.max(b, a); while (b < n && 2 * S[b] <= al + S[i]) b++; w += b - a; if (b > a && !ex) ex = [i, a]; if (T.length < 14) T.push({ i, a, b, w }); } const answer = w % 1000000007, all = ((n - 1) * (n - 2)) / 2;
    push(0, ["Cắt mảng thành ba phần tăng dần", "Cut into three non-decreasing parts"], ["Ba phần liền nhau, không rỗng, với <b>tổng trái ≤ tổng giữa ≤ tổng phải</b>. Có mấy cách cắt?", "Three contiguous non-empty parts with <b>left sum ≤ middle sum ≤ right sum</b>. How many ways to cut?"], {});
    push(0, [`Có ${num(answer)} cách`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ex ? [`Ví dụ các tổng ${num(S[ex[0]])}, ${num(S[ex[1]] - S[ex[0]])}, ${num(al - S[ex[1]])}.`, `For example sums ${numE(S[ex[0]])}, ${numE(S[ex[1]] - S[ex[0]])}, ${numE(al - S[ex[1]])}.`] : ["Không cách nào thỏa mãn.", "No way satisfies it."], { i: ex ? ex[0] : null, js: ex ? [ex[1]] : null });
    push(1, ["Thử mọi cặp vết cắt?", "Try every pair of cuts?"], [`Ở đây có ${num(all)} cặp. Với 100.000 số là gần <b>5 tỉ</b> cặp.`, `Here ${all === 1 ? "is" : "are"} ${numE(all)} pair${es(all)}. With 100,000 numbers it is nearly <b>5 billion</b>.`], {});
    push(2, ["Cộng dồn, và cố định vết cắt thứ nhất", "Running totals, and fix the first cut"], ["Các số không âm nên cộng dồn <b>không bao giờ giảm</b>. Vì vậy các vết cắt thứ hai hợp lệ nằm <b>liền thành một đoạn</b>.", "Numbers are not negative, so totals <b>never go down</b>. Hence the good second cuts form <b>one unbroken stretch</b>."], { ps: true, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.stop ? [`Phần trái ${S[t.i]}: quá một phần ba, dừng`, `Left ${S[t.i]}: over a third, stop`] : [`Phần trái ${S[t.i]}: ${t.b - t.a} vết cắt thứ hai`, `Left ${S[t.i]}: ${t.b - t.a} second cut${es(t.b - t.a)}`], t.stop ? [`3 × ${S[t.i]} > ${al}. Đi tiếp phần trái chỉ <b>lớn thêm</b>.`, `3 × ${S[t.i]} > ${al}. Going on, the left part only <b>grows</b>.`] : [`Cần cộng dồn từ <b>${2 * S[t.i]}</b> tới <b>${num(Math.floor((al + S[t.i]) / 2))}</b>. Tổng số cách: ${t.w}.`, `The total must be from <b>${2 * S[t.i]}</b> to <b>${numE(Math.floor((al + S[t.i]) / 2))}</b>. Ways so far: ${t.w}.`], { ps: true, i: t.i, js: t.stop ? [] : Array.from({ length: t.b - t.a }, (_, q) => t.a + q), w: t.w, stop: t.stop, lines: t.stop ? [1, 2] : [1, 3, 4, 5] })); else push(2, ["Hai đầu đoạn chỉ tiến", "Both ends only move forward"], ["Vết cắt thứ nhất sang phải thì hai đầu đoạn cũng sang phải.", "As the first cut moves right, so do both ends."], { lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> cách cắt.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> way${es(answer)}.`], ["Mỗi đầu đoạn đi qua mảng một lần: <b>O(n)</b>.", "Each end crosses the array once: <b>O(n)</b>."], ["Cố định một thứ, thứ kia tạo thành <b>một đoạn liền</b>? Đếm bằng hai con trỏ.", "Fix one thing and the other forms <b>a stretch</b>? Count with two pointers."], { ps: true, lines: [6] });
    return { answer, steps, A: sm ? A : [], S: sm ? S : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, S, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(52, (W - 32) / n), x0 = W / 2 - (u * n) / 2 - 6, P = (j) => x0 + j * u, ya = y + 30, one = st.js && st.js.length === 1 && !st.ps; A.forEach((v, k) => { const lf = st.i != null && k < st.i, rt = one && k >= st.js[0]; g.box("a" + k, P(k + 0.5), ya, u - 10, 36, { t: String(v), size: 18, bold: true, r: 6, c: lf ? "g0" : one ? (rt ? "g3" : "g2") : "line", fill: lf || one ? "tint" : "pane" }); }); if (st.i != null) g.line("ci", P(st.i), ya - 26, P(st.i), ya + 26, { c: st.stop ? "red" : "g0", w: 4, layer: 2 }); (st.js || []).forEach((j) => g.line("cj" + j, P(j), ya - 26, P(j), ya + 26, { c: "g2", w: 3, dash: !one, layer: 2 })); y = ya + 34; if (st.ps) { const yb = y + 16; for (let j = 1; j <= n; j++) { const on = st.js && st.js.includes(j), me = st.i === j; g.box("s" + j, P(j), yb, Math.min(34, u - 4), 26, { t: String(S[j]), size: 14.5, bold: true, r: 6, c: me ? (st.stop ? "red" : "g0") : on ? "g2" : "line", fill: me || on ? "tint" : "pane", on: me || on }); } y = yb + 24; if (st.w != null) chips("w", [[`số cách: ${st.w}`, `ways: ${st.w}`]], () => "g2", { size: 14, h: 27 }); } }
    if (st.done) ans([`${out} cách`, outE]);
    g.text("floor", 0, y, "");
  },
};
