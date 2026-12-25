const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3788, Maximum Score of a Split. Each cut needs two numbers, the sum on its left and the smallest on its right. Prepare the smallest-of-the-rest from right to left, then slide the cut while the sum runs along. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, -2, 5, -1, -6, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, -1, 3, -4, -5]] },
    ex1: { name: ["Điểm âm", "A negative score"], input: [[-7, -5, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(-9, 9))];
  },
  code: [
    ["minPhải[n − 1] = nums[n − 1]", "minRight[n − 1] = nums[n − 1]"],
    ["với i = n − 2 → 0:   minPhải[i] = min(nums[i], minPhải[i + 1])", "for i = n − 2 → 0:   minRight[i] = min(nums[i], minRight[i + 1])"],
    ["tổng = 0,   tốt nhất = −∞", "sum = 0,   best = −∞"],
    ["với mỗi nhát cắt ngay sau i (i < n − 1):", "for each cut right after i (i < n − 1):"],
    ["    tổng += nums[i]", "    sum += nums[i]"],
    ["    tốt nhất = max(tốt nhất, tổng − minPhải[i + 1])", "    best = max(best, sum − minRight[i + 1])"],
    ["return tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [...A]; for (let i = n - 2; i >= 0; i--) S[i] = Math.min(A[i], S[i + 1]); let s = 0, b = -Infinity, at = 0; const L = []; for (let i = 0; i < n - 1; i++) { s += A[i]; const v = s - S[i + 1], up = v > b; if (up) { b = v; at = i; } L.push({ i, s, v, up, b }); } const answer = b, m = (v) => num(v).replace("-", "−"), e = (v) => numE(v).replace("-", "−"), p = (v, f) => (v < 0 ? `(${f(v)})` : f(v)), T = L[at];
    push(0, ["Cắt mảng làm hai phần", "Cut the array in two"], ["Điểm = <b>tổng phần trái</b> − <b>số nhỏ nhất phần phải</b>. Cả hai phần đều có ít nhất một số.", "Score = <b>sum of the left part</b> − <b>smallest of the right part</b>. Neither part may be empty."], { cut: at });
    push(0, [`Điểm lớn nhất: ${m(answer)}`, `The largest score: ${e(answer)}`], [`Cắt sau vị trí ${at}: ${m(T.s)} − ${p(S[at + 1], m)} = <b>${m(T.v)}</b>.`, `Cut after place ${at}: ${e(T.s)} − ${p(S[at + 1], e)} = <b>${e(T.v)}</b>.`], { cut: at });
    push(1, ["Mỗi nhát cắt tính lại từ đầu?", "Recompute everything for each cut?"], ["100.000 nhát cắt, mỗi nhát quét cả mảng: <b>10 tỉ</b> bước.", "100,000 cuts, each scanning the array: <b>10 billion</b> steps."], {});
    push(1, ["Khởi tạo tốt nhất bằng 0?", "Start best at 0?"], ["Sai: điểm <b>có thể âm</b>. Phải bắt đầu từ −∞.", "Wrong: scores <b>can be negative</b>. Start from −∞."], {});
    push(2, ["Chuẩn bị: số nhỏ nhất từ i về cuối", "Prepare: the smallest from i to the end"], [`Đi từ phải sang. Cuối mảng là chính nó: <b>${m(A[n - 1])}</b>.`, `Walk from the right. The last one is itself: <b>${e(A[n - 1])}</b>.`], { sf: n - 1, at: n - 1, lines: [0] });
    for (let i = n - 2; i >= 1 && n - i < 9; i--) push(2, [`minPhải[${i}] = ${m(S[i])}`, `minRight[${i}] = ${e(S[i])}`], [`min(${m(A[i])}, ${m(S[i + 1])}) = <b>${m(S[i])}</b>.`, `min(${e(A[i])}, ${e(S[i + 1])}) = <b>${e(S[i])}</b>.`], { sf: i, at: i, lines: [1] });
    push(2, ["Giờ trượt nhát cắt từ trái sang", "Now slide the cut from left to right"], ["Tổng bên trái chỉ <b>cộng thêm một số</b> mỗi lần.", "The left sum just <b>gains one number</b> each time."], { sf: 1, lines: [2] });
    L.slice(0, 9).forEach((q) => push(2, [`Cắt sau vị trí ${q.i}`, `Cut after place ${q.i}`], [`${m(q.s)} − ${p(S[q.i + 1], m)} = <b>${m(q.v)}</b>${q.up ? ", tốt nhất tới giờ" : `, không hơn ${m(q.b)}`}.`, `${e(q.s)} − ${p(S[q.i + 1], e)} = <b>${e(q.v)}</b>${q.up ? ", the best so far" : `, no better than ${e(q.b)}`}.`], { sf: 1, cut: q.i, s: m(q.s), v: m(q.v), up: q.up, lines: [3, 4, 5] }));
    end([`Lớn nhất là <b>${m(answer)}</b>.`, `The largest is <b>${e(answer)}</b>.`], ["Một lượt phải sang trái, một lượt trái sang phải: <b>thời gian tuyến tính</b>.", "One pass each way: <b>linear time</b>."], ["Mỗi vị trí cắt cần thông tin hai bên? Dùng <b>tiền tố và hậu tố</b> tính sẵn.", "A cut needs facts from both sides? Precompute <b>prefix and suffix</b> values."], { sf: 1, cut: at, lines: [6] });
    return { answer, steps, A, S, n };
  },

  draw(st, g, { A, S, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), c = Math.min(54, (W - 16) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, k = st.cut, mi = k == null ? -1 : A.indexOf(S[k + 1], k + 1);
    note("a", k == null ? ["mảng nums", "nums"] : ["cam: phần trái; tím: nhỏ nhất bên phải", "orange: left part; purple: smallest on the right"], { size: 13 }); const y0 = y + 18; A.forEach((v, i) => { g.box("a" + i, X(i), y0, c - 6, 36, { t: M(v), size: 16, bold: true, r: 6, ...look(k == null ? (st.at === i ? "g0!" : "") : i <= k ? "g1" : i === mi ? "g3!" : "") }); g.text("i" + i, X(i), y0 + 29, i, { size: 12.5 }); });
    if (k != null) g.line("ct", X(k) + c / 2, y0 - 24, X(k) + c / 2, y0 + 26, { c: "red", w: 3, layer: 2 }); y = y0 + 44;
    if (st.sf != null) { note("sn", ["nhỏ nhất từ i về cuối", "smallest from i to the end"], { size: 13 }); const y1 = y + 18; for (let i = 1; i < n; i++) g.box("s" + i, X(i), y1, c - 6, 32, { t: i >= st.sf ? M(S[i]) : "", size: 15, r: 6, ...look(i < st.sf ? "~" : k != null ? (i === k + 1 ? "g3!" : "-") : st.at === i ? "g3!" : "g3") }); y = y1 + 26; }
    if (st.v != null) chips("v", [[`tổng trái = ${st.s}`, `left sum = ${st.s}`], [`điểm = ${st.v}`, `score = ${st.v}`]], (v, i) => (i ? (st.up ? "g2!" : "") : "g1")); if (st.done) ans([`điểm ${M(answer)}`, `score ${M(answer)}`]);
    g.text("floor", 0, y, "");
  },
};
