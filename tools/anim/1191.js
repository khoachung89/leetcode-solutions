const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1191, K-Concatenation Maximum Sum. The best stretch either fits in two neighbouring copies or also swallows all copies in between. So run Kadane on two copies and, if the array's sum is positive, add it k − 2 times. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -5, 1, 3], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -2, 1], 5] },
    ex1: { name: ["Tổng mảng âm", "Negative sum"], input: [[3, -4, 2, -3], 3] },
    ex2: { name: ["Chỉ một bản", "A single copy"], input: [[-3, 4, -1], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(-6, 6)), r(1, 6)];
  },
  code: [
    ["Kadane: đang = lớn nhất(đang + x, x),     tốt nhất = lớn nhất(tốt nhất, đang)          (đoạn rỗng được 0)", "Kadane: current = max(current + x, x),     best = max(best, current)          (the empty stretch gives 0)"],
    ["k = 1:     chạy trên 1 bản", "k = 1:     run it on 1 copy"],
    ["k ≥ 2:     chạy trên 2 bản liền nhau", "k ≥ 2:     run it on 2 copies in a row"],
    ["    tổng mảng > 0:     cộng thêm (k − 2) × tổng          (nuốt hết các bản ở giữa)", "    array sum > 0:     add (k − 2) × sum          (swallow all middle copies)"],
    ["trả về tốt nhất mod 1.000.000.007", "return best mod 1,000,000,007"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = k > 1 ? [...A, ...A] : [...A], S = A.reduce((a, b) => a + b, 0), T = [], v = (x) => String(x).replace("-", "−"); let cur = 0, l = 0, best = 0, bw = [0, -1]; D.forEach((x, i) => { const ext = i > 0 && cur > 0; if (cur + x > x) cur += x; else { l = i; cur = x; } const up = cur > best; if (up) { best = cur; bw = [l, i]; } if (T.length < 40) T.push({ i, x, cur, l, best, up, ext }); }); const add = k > 2 && S > 0 ? (k - 2) * S : 0, full = best + add, answer = full % 1000000007, sm = D.length <= 12 && D.every((x) => Math.abs(x) < 100), W1 = bw[1] < 0 ? { l: 0, r: -1 } : { l: bw[0], r: bw[1] };
    push(0, [`Mảng lặp lại ${num(k)} lần`, `The array repeated ${numE(k)} time${es(k)}`], ["Trong mảng dài đó, đoạn liền nhau nào có <b>tổng lớn nhất</b>? Được chọn đoạn rỗng, tổng 0.", "In that long array, which stretch has the <b>largest sum</b>? An empty stretch is allowed and gives 0."], { r: -1, l: 0 });
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `Largest sum: ${numE(answer)}`], full !== answer ? ["Đây là phần dư khi chia cho 1.000.000.007.", "This is the remainder after dividing by 1,000,000,007."] : [`Mảng gốc có tổng ${num(S)}.`, `The array itself sums to ${numE(S)}.`], { r: -1, l: 0 });
    push(1, ["Viết cả mảng dài ra rồi tìm?", "Write out the whole long array?"], [`Ở đây ${num(n * k)} số. Nhưng 100.000 số lặp 100.000 lần là <b>10 tỉ</b> số.`, `${numE(n * k)} number${es(n * k)} here. But 100,000 numbers repeated 100,000 times make <b>10 billion</b>.`], { r: -1, l: 0 });
    if (k > 1) push(2, ["Đoạn tốt nhất trông thế nào?", "What does the best stretch look like?"], ["Hoặc nằm gọn trong <b>2 bản liền nhau</b>, hoặc là đuôi một bản + vài bản nguyên + đầu một bản.", "Either it fits in <b>2 neighbouring copies</b>, or it is one copy's tail + whole copies + one copy's head."], { r: -1, l: 0, lines: [2] }); else push(2, ["Chỉ có một bản", "There is only one copy"], ["Chạy Kadane bình thường.", "Run plain Kadane."], { r: -1, l: 0, lines: [1] });
    if (sm) T.forEach((t) => push(2, t.ext || t.i === 0 ? [`Thêm ${v(t.x)}: tổng ${v(t.cur)}`, `Add ${v(t.x)}: sum ${v(t.cur)}`] : [`Tổng cũ không giúp gì, bắt đầu lại từ ${v(t.x)}`, `The old sum does not help, restart at ${v(t.x)}`], t.up ? [`<b>Tốt nhất tới giờ: ${v(t.best)}</b>.`, `<b>Best so far: ${v(t.best)}</b>.`] : [`Tốt nhất vẫn là ${v(t.best)}.`, `The best is still ${v(t.best)}.`], { r: t.i, l: t.l, cur: t.cur, b: t.best, lines: [0] })); else push(2, ["Kadane trên hai bản", "Kadane on two copies"], [`Được ${num(best)}.`, `It gives ${numE(best)}.`], { r: -1, l: 0, lines: [0, 2] });
    if (k > 2) push(2, S > 0 ? [`Tổng mảng ${num(S)} > 0: chèn thêm ${num(k - 2)} bản`, `Array sum ${numE(S)} > 0: insert ${numE(k - 2)} more cop${k === 3 ? "y" : "ies"}`] : [`Tổng mảng ${num(S)} ≤ 0: không chèn gì`, `Array sum ${numE(S)} ≤ 0: insert nothing`], S > 0 ? [`Chèn vào chỗ nối: ${num(best)} + ${num(k - 2)} × ${num(S)} = <b>${num(full)}</b>.`, `They go in at the seam: ${numE(best)} + ${numE(k - 2)} × ${numE(S)} = <b>${numE(full)}</b>.`] : ["Mỗi bản nguyên ở giữa không làm tổng tăng.", "A whole copy in the middle never raises the sum."], { ...W1, b: best, m: S > 0 ? 1 : 2, lines: [3] });
    end([`<b>${num(answer)}</b>`, `<b>${numE(answer)}</b>`], ["Hai lượt qua mảng, không phụ thuộc k: <b>O(n)</b>.", "Two passes over the array, whatever k is: <b>O(n)</b>."], ["Thứ gì đó <b>lặp lại nhiều lần</b>? Tìm xem mấy bản đầu là đủ, phần giữa tính bằng phép nhân.", "Something <b>repeats many times</b>? See how few copies suffice and handle the middle by multiplying."], { ...W1, b: best, m: k > 2 ? (S > 0 ? 1 : 2) : 0, lines: [4] });
    return { answer, steps, D: sm ? D : [], n, k, S, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { D, n, k, S, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(the array is too long to draw)"]); else { const v = (x) => String(x).replace("-", "−"), N = D.length, gap = N > n ? 12 : 0, u = Math.min(46, (W - 14 - gap) / N), tw = N * u + gap, X = (i) => W / 2 - tw / 2 + (i + 0.5) * u + (i >= n ? gap : 0), y0 = y + 22, inn = (i) => i >= st.l && i <= st.r; if (st.r >= st.l) g.box("w", (X(st.l) + X(st.r)) / 2, y0, X(st.r) - X(st.l) + u, 44, { t: "", r: 9, c: st.cur != null ? "g1" : "g2", fill: "tint", on: true, layer: 0 }); D.forEach((x, i) => g.box("c" + i, X(i), y0, u - 7, 32, { t: v(x), size: u < 32 ? 13.5 : 16, bold: inn(i), r: 7, c: i < n ? "g0" : "g3", fill: inn(i) ? "pane" : "tint", layer: 2 })); g.text("b1", X((n - 1) / 2) , y0 + 34, ["bản 1", "copy 1"], { size: 12.5, c: "g0" }); if (N > n) g.text("b2", (X(n) + X(N - 1)) / 2, y0 + 34, ["bản 2", "copy 2"], { size: 12.5, c: "g3" }); y = y0 + 48; const L = []; if (st.cur != null) L.push(g.t(["đang ", "current "]) + v(st.cur)); if (st.b != null) L.push(g.t(["tốt nhất ", "best "]) + v(st.b)); if (L.length) chips("ch", L, (q, i) => (L.length > 1 && !i ? "g1" : "g2"), { size: 13.5, h: 26 }); if (st.m === 1 && k <= 8) { const kw = Math.min(66, (W - 16) / k), yy = y + 18; for (let q = 0; q < k; q++) { const e = q === 0 || q === k - 1; g.box("k" + q, W / 2 + (q - (k - 1) / 2) * kw, yy, kw - 5, 32, { t: e ? (kw < 48 ? (q ? "→" : "←") : g.t(q ? ["đầu", "head"] : ["đuôi", "tail"])) : "+" + S, size: 14, bold: true, r: 7, c: q === 0 ? "g0" : e ? "g3" : "g2", fill: e ? "tint" : "solid" }); } y = yy + 26; } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
