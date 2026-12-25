const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3724, Minimum Operations to Transform Array. While an element walks from its old value to its new one it passes every value between, and it can be copied at any moment. So the extra last element costs only its distance to the nearest of these walks. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 9, 5], [4, 6, 5, 11]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 8], [1, 7, 3]] },
    ex1: { name: ["Chỉ cần chép", "A copy is all it takes"], input: [[5], [5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5); return [arr(n, () => r(1, 12)), arr(n + 1, () => r(1, 12))];
  },
  code: [
    ["đích = số cuối của nums2", "target = last element of nums2"],
    ["tổng = 1   (một lần chép)", "total = 1   (the single copy)"],
    ["thêm = ∞", "extra = ∞"],
    ["với mỗi vị trí i < n:", "for each place i < n:"],
    ["    tổng += |nums1[i] − nums2[i]|", "    total += |nums1[i] − nums2[i]|"],
    ["    thêm = min(thêm,  khoảng cách từ đích tới đoạn giữa nums1[i] và nums2[i])", "    extra = min(extra,  distance from target to the stretch between nums1[i] and nums2[i])"],
    ["return tổng + thêm", "return total + extra"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = B[n], D = (i) => { const a = Math.min(A[i], B[i]), b = Math.max(A[i], B[i]); return T < a ? a - T : T > b ? T - b : 0; }; let tot = 1, ex = Infinity, at = 0; const L = []; for (let i = 0; i < n; i++) { const w = Math.abs(A[i] - B[i]), d = D(i), up = d < ex; tot += w; if (up) { ex = d; at = i; } L.length < 12 && L.push({ i, w, d, up, tot, ex }); } const answer = tot + ex, sum = tot - 1;
    push(0, ["Biến nums1 thành nums2", "Turn nums1 into nums2"], ["Mỗi thao tác: tăng 1, giảm 1, hoặc <b>chép một phần tử</b> xuống cuối mảng. nums2 dài hơn đúng một.", "One operation: add 1, subtract 1, or <b>copy an element</b> to the end. nums2 is exactly one longer."], {});
    push(0, [`Ít nhất ${num(answer)} thao tác`, `At least ${numE(answer)} operation${es(answer)}`], [`Số cuối cùng cần có là <b>${num(T)}</b>.`, `The last number needed is <b>${numE(T)}</b>.`], { t: n, tg: true, at, cp: true });
    push(1, ["Đi xong hết rồi mới chép?", "Finish walking, then copy?"], ["Có thể phí. <b>Đang đi ngang qua</b> giá trị cần thì chép luôn lúc đó, không tốn thêm.", "That may waste steps. Copy <b>while passing</b> the needed value and it costs nothing extra."], {});
    push(1, ["Cho một phần tử đi vòng qua đích?", "Send an element on a detour to the target?"], ["Đi vòng phải <b>đi rồi quay về</b>, tốn gấp đôi. Chép ở điểm gần nhất rồi chỉnh bản sao chỉ tốn một chiều.", "A detour goes <b>there and back</b>, twice the cost. Copy at the nearest point and move the copy: one way only."], {});
    push(2, ["Phần bắt buộc", "The unavoidable part"], [`Mỗi phần tử phải đi từ nums1[i] tới nums2[i], tổng <b>${num(sum)}</b> bước. Thêm <b>1</b> lần chép.`, `Every element walks from nums1[i] to nums2[i], <b>${numE(sum)}</b> step${es(sum)} in all. Plus <b>1</b> copy.`], { lines: [0, 1, 2] });
    push(2, [`Đích của bản sao: ${num(T)}`, `The copy's target: ${numE(T)}`], ["Hỏi: phần tử nào đi <b>gần đích nhất</b>?", "Which element walks <b>closest to the target</b>?"], { t: 0, tg: true, lines: [0] });
    L.slice(0, 10).forEach((q) => { const i = q.i; push(2, [`Vị trí ${i}: từ ${num(A[i])} đến ${num(B[i])}`, `Place ${i}: from ${numE(A[i])} to ${numE(B[i])}`], q.d ? [`Đi ${num(q.w)} bước. Đích cách đoạn này <b>${num(q.d)}</b>${q.up ? ", gần nhất tới giờ" : `, không gần hơn ${num(q.ex)}`}.`, `It walks ${numE(q.w)} step${es(q.w)}. The target is <b>${numE(q.d)}</b> away${q.up ? ", the nearest so far" : `, no nearer than ${numE(q.ex)}`}.`] : [`Đi ${num(q.w)} bước và <b>${q.w ? "đi qua đúng đích" : "đang đứng ở đích"}</b>: chép không tốn thêm.`, `It walks ${numE(q.w)} step${es(q.w)} and <b>${q.w ? "passes the target" : "stands on the target"}</b>: no extra cost.`], { t: i + 1, tg: true, at: i, s: num(q.tot), e: num(q.ex), lines: [3, 4, 5] }); });
    end([`${num(tot)} + ${num(ex)} = <b>${num(answer)}</b>.`, `${numE(tot)} + ${numE(ex)} = <b>${numE(answer)}</b>.`], ["Một lượt duyệt: <b>thời gian tuyến tính</b>.", "One pass: <b>linear time</b>."], ["Phần tử đi từ a tới b thì <b>ghé mọi giá trị ở giữa</b> miễn phí.", "An element going from a to b <b>visits every value between</b> for free."], { t: n, tg: true, at, cp: true, lines: [6] });
    return { answer, steps, A, B, n, T, lo: Math.min(...A, ...B), hi: Math.max(...A, ...B) };
  },

  draw(st, g, { A, B, n, T, lo, hi, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const x0 = 78, x1 = W - 22, X = (v) => (hi === lo ? (x0 + x1) / 2 : x0 + ((v - lo) / (hi - lo)) * (x1 - x0)), y0 = y + (st.tg ? 34 : 12), R = Math.min(n, 8), dh = 42; if (st.tg) { g.box("tg", X(T), y + 12, 40, 24, { t: T, size: 15, bold: true, r: 8, ...look("g3#") }); g.line("tl", X(T), y + 25, X(T), y0 + R * dh - 4, { c: "g3", w: 2, dash: true, layer: 0 }); }
    for (let i = 0; i < R; i++) { const yy = y0 + i * dh + 18, on = i === st.at, dim = st.t != null && i >= st.t && !on; g.text("l" + i, 29, yy, [`vị trí ${i}`, `place ${i}`], { size: 13, bold: on }); const a = X(A[i]), b = X(B[i]), s = Math.sign(b - a); g.line("ax" + i, x0 - 6, yy, x1 + 6, yy, { c: "line", w: 1 }); if (Math.abs(b - a) > 34) g.line("s" + i, a + s * 15, yy, b - s * 16, yy, { c: "g0", w: on ? 4 : 2.5, arrow: true, layer: 2 }); if (A[i] !== B[i]) g.box("a" + i, a, yy, 26, 26, { t: A[i], size: 14, bold: true, r: 13, ...look(dim ? "" : "g0") }); g.box("b" + i, b, yy, 28, 28, { t: B[i], size: 14, bold: true, r: 14, ...look((dim ? "" : "g2") + (on ? "!" : "")) }); const p = Math.min(Math.max(T, Math.min(A[i], B[i])), Math.max(A[i], B[i])); if (st.tg && on && p !== T) g.line("cp" + i, X(p), yy + 15, X(T), yy + 15, { c: "g1", w: 3, arrow: true, layer: 2 }); }
    y = y0 + R * dh + 6; note("n", st.tg ? ["xanh → xanh lá: đường đi; tím: đích của bản sao; cam: bản sao đi thêm", "blue → green: the walk; purple: the copy's target; orange: the copy's extra steps"] : ["xanh → xanh lá: từ nums1[i] tới nums2[i]", "blue → green: from nums1[i] to nums2[i]"], { size: 13 }); if (st.s) chips("z", [[`tổng = ${st.s}`, `total = ${st.s}`], [`thêm = ${st.e}`, `extra = ${st.e}`]], (v, i) => (i ? "g1" : "g2")); if (st.done) ans([`${answer} thao tác`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
