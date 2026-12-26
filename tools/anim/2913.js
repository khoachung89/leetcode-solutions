const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2913, Subarrays Distinct Element Sum of Squares I. Fix the left end and push the right end one place at a time. The set of values only gains one number, so its size is ready at once for every subarray. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 5 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1]] },
    ex1: { name: ["Toàn số giống nhau", "All the same number"], input: [[5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => r(1, 4))];
  },
  code: [
    "total = 0",
    "for i in range(n):",
    "    seen = set()",
    "    for j in range(i, n):",
    "        seen.add(nums[j])",
    "        total += len(seen) * len(seen)",
    "return total",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let answer = 0; for (let i = 0; i < n; i++) { const s = new Set(); for (let j = i; j < n; j++) { const had = s.has(A[j]); s.add(A[j]); answer += s.size ** 2; S.push({ i, j, had, s: [...s], d: s.size, t: answer }); } }
    let plain = 0, long = 0, read = 0; for (let i = 0; i < n; i++) for (let j = i; j < n; j++) { plain += A.slice(i, j + 1).filter((v, q, w) => w.indexOf(v) === q).length ** 2; long += (j - i + 1) ** 2; read += j - i + 1; } if (plain !== answer) throw new Error("growing the set differs from rebuilding it");
    const m = S.length, trap = long !== answer, ex = S.findIndex((q) => q.d < q.j - q.i + 1), q0 = S[ex], all = S.at(n - 1);
    push(0, ["Đếm số khác nhau, bình phương, rồi cộng", "Count distinct values, square, add up"], ["Với <b>mỗi đoạn liền nhau</b>, đếm xem có bao nhiêu <b>giá trị khác nhau</b>, bình phương lên, rồi cộng tất cả lại.", "For <b>every contiguous stretch</b>, count its <b>distinct values</b>, square that count, and add everything up."], {});
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], [`Có ${num(m)} đoạn. Hàng là chỗ bắt đầu i, cột là chỗ kết thúc j. Cả mảng có ${all.d} giá trị khác nhau, góp ${all.d}² = ${num(all.d ** 2)}.`, `There ${m === 1 ? "is" : "are"} ${numE(m)} stretch${m === 1 ? "" : "es"}. Rows are the start i, columns the end j. The whole array has ${all.d} distinct value${es(all.d)} and gives ${all.d}² = ${numE(all.d ** 2)}.`], { k: m });
    push(1, trap ? [`Bình phương độ dài: ra ${num(long)}, sai`, `Squaring lengths gives ${numE(long)}, wrong`] : ["Đếm lại từ đầu cho mỗi đoạn?", "Count afresh for every stretch?"], trap ? [`Số trùng chỉ được tính <b>một lần</b>. Đoạn ${A.slice(q0.i, q0.j + 1).join(", ")} dài ${q0.j - q0.i + 1} nhưng chỉ có <b>${q0.d}</b> giá trị khác nhau.`, `A repeated number counts <b>once</b>. The stretch ${A.slice(q0.i, q0.j + 1).join(", ")} has length ${q0.j - q0.i + 1} but only <b>${q0.d}</b> distinct value${es(q0.d)}.`] : [`Phải đọc lại ${num(read)} số cho ${num(m)} đoạn, tức là <b>O(n³)</b>.`, `That reads ${numE(read)} number${es(read)} for ${numE(m)} stretch${m === 1 ? "" : "es"}, <b>O(n³)</b>.`], trap ? { i: q0.i, j: q0.j, bad: 1 } : {});
    push(1, ["Kéo dài thêm một số, giữ nguyên tập hợp", "Add one number, keep the set"], [`Đoạn dài hơn chỉ có thêm <b>đúng một số</b>. Bỏ số đó vào tập đang có là biết ngay kích thước: ${num(m)} lần thêm thay vì đọc lại ${num(read)} số.`, `A longer stretch has <b>just one more number</b>. Drop it into the current set and the size is known: ${numE(m)} addition${es(m)} instead of reading ${numE(read)} number${es(read)}.`], {});
    S.forEach((q, t) => push(2, q.i === q.j ? [`Bắt đầu từ vị trí ${q.i}: chỉ có ${q.s[0]}`, `Start at position ${q.i}: just ${q.s[0]}`] : q.had ? [`Thêm ${A[q.j]}: đã có, vẫn ${q.d}`, `Add ${A[q.j]}: already there, still ${q.d}`] : [`Thêm ${A[q.j]}: số mới, thành ${q.d}`, `Add ${A[q.j]}: new, now ${q.d}`], [`${q.i === q.j ? "Tập hợp mới tinh. " : ""}Cộng ${q.d}² = ${q.d ** 2}. Tổng: <b>${num(q.t)}</b>.`, `${q.i === q.j ? "A fresh set. " : ""}Add ${q.d}² = ${q.d ** 2}. Total: <b>${numE(q.t)}</b>.`], { i: q.i, j: q.j, s: q.s, k: t + 1, t: q.t, lines: q.i === q.j ? (q.i ? [1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5]) : [3, 4, 5] }));
    end([`Tổng các bình phương: <b>${num(answer)}</b>.`, `The sum of the squares: <b>${numE(answer)}</b>.`], ["Mỗi đoạn một lần thêm: <b>O(n²)</b> thời gian, O(n) bộ nhớ.", "One addition per stretch: <b>O(n²)</b> time, O(n) memory."], ["Hai đoạn chỉ hơn nhau một phần tử? <b>Cập nhật</b> kết quả cũ, đừng tính lại. n rất lớn thì xem bài 2916.", "Do two stretches differ by one item? <b>Update</b> the old result, do not start over. For a very large n, see problem 2916."], { k: m, lines: [6] });
    return { answer, steps, A, S, n };
  },

  draw(st, g, { A, S, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const i = st.i ?? -1, j = st.j ?? -2; cells("a", A, (v, q) => (q >= i && q <= j && i >= 0 ? (st.bad ? "red#" : q === j ? "g1#" : "g1") : "g0"), { max: 52, h: 38 });
    if (n <= 7) { const R = A.map((_, a) => A.map((_, b) => (b < a ? null : ""))); S.forEach((q, t) => { if (st.k > t) R[q.i][q.j] = q.d + "²"; });
    if (st.k) { y += 4; table("t", R, (v, a, b) => (v === "" ? "line~" : a === i && b === j ? "g2#" : "g2"), { max: 52, h: 34, size: 16, top: A.map((_, b) => "j=" + b), side: A.map((_, a) => "i=" + a), sw: 34 }); } }
    if (st.s) { y += 2; note("sl", [`tập hợp: { ${st.s.join(", ")} }`, `set: { ${st.s.join(", ")} }`], { size: 15, bold: true, c: "g1" }); note("tt", [`tổng: ${st.t}`, `total: ${st.t}`], { size: 15.5, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
